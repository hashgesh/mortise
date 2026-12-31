import ts from 'typescript';
import { messages, type Locale, type Messages } from '../i18n';
import { NoErrorThrown } from '../content/noError';
import type { Exercise, Files, StructureCheck, TestCase } from '../content/types';

export type Phase = 1 | 2;
export interface Check { name: string; ok: boolean; detail?: string }
export type FileStatus = keyof Messages['status'];
export interface Report {
  passed: boolean;
  tests: Check[];
  structure: Check[];
  /** Phase 2 only: file status compared with the end of phase 1. */
  changes: { file: string; status: FileStatus }[];
}

const parse = (name: string, code: string) =>
  ts.createSourceFile(name, code, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TS);

const printer = ts.createPrinter({ removeComments: true });
/** Used to compare code while ignoring comments and whitespace. */
const normalize = (name: string, code: string) =>
  printer.printFile(parse(name, code)).replace(/\s+/g, ' ').trim();

function load(files: Files, entry: string, t: Messages): Record<string, any> {
  const cache: Record<string, { exports: Record<string, any> }> = {};
  const requireFile = (file: string) => {
    if (cache[file]) return cache[file].exports;
    const out = ts.transpileModule(files[file], {
      fileName: file,
      reportDiagnostics: true,
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
    });
    const error = out.diagnostics?.find((d) => d.category === ts.DiagnosticCategory.Error);
    if (error) {
      const line = error.file ? error.file.getLineAndCharacterOfPosition(error.start ?? 0).line + 1 : 0;
      throw new Error(`${file}:${line} ${ts.flattenDiagnosticMessageText(error.messageText, ' ')}`);
    }
    const module = (cache[file] = { exports: {} });
    new Function('require', 'module', 'exports', out.outputText)(
      (spec: string) => requireFile(resolve(files, spec, file, t)),
      module,
      module.exports,
    );
    return module.exports;
  };
  return requireFile(entry);
}

function resolve(files: Files, spec: string, from: string, t: Messages): string {
  const base = spec.replace(/^\.\//, '').replace(/\.(js|ts)$/, '');
  const file = `${base}.ts`;
  if (!spec.startsWith('./') || !Object.hasOwn(files, file)) {
    throw new Error(t.importMissing(from, spec));
  }
  return file;
}

/** Finds files where a single function branches on more than one variant. */
function findVariantBranching(files: Files, variants: string[]): string[] {
  const isVariant = (n: ts.Expression) => ts.isStringLiteralLike(n) && variants.includes(n.text);
  const equality = new Set([
    ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.EqualsEqualsToken,
    ts.SyntaxKind.ExclamationEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsToken,
  ]);
  return Object.keys(files).filter((name) => {
    const counts = new Map<ts.Node, number>();
    const visit = (node: ts.Node, scope: ts.Node) => {
      const inner = ts.isFunctionLike(node) ? node : scope;
      const hit =
        (ts.isCaseClause(node) && isVariant(node.expression)) ||
        (ts.isBinaryExpression(node) && equality.has(node.operatorToken.kind) &&
          (isVariant(node.left) || isVariant(node.right)));
      if (hit) counts.set(inner, (counts.get(inner) ?? 0) + 1);
      ts.forEachChild(node, (child) => visit(child, inner));
    };
    const source = parse(name, files[name]);
    visit(source, source);
    return [...counts.values()].some((n) => n > 1);
  });
}

/** Files from `targets` that `from` imports, directly or through other files. Type imports count too. */
function findDependencies(files: Files, from: string, targets: string[]): string[] {
  const seen = new Set<string>();
  const follow = (name: string) => {
    if (seen.has(name) || !Object.hasOwn(files, name)) return;
    seen.add(name);
    for (const { fileName } of ts.preProcessFile(files[name], true, true).importedFiles) {
      follow(`${fileName.replace(/^\.\//, '').replace(/\.(js|ts)$/, '')}.ts`);
    }
  };
  follow(from);
  return targets.filter((f) => seen.has(f));
}

function runTests(files: Files, exercise: Exercise, cases: TestCase[], t: Messages) {
  let exports: Record<string, any>;
  try {
    exports = load(files, exercise.entry, t);
    if (typeof exports[exercise.factory] !== 'function') {
      throw new Error(t.exportMissing(exercise.entry, exercise.factory));
    }
  } catch (e) {
    return { tests: [{ name: t.loadFailed, ok: false, detail: message(e) }], usesCore: false };
  }
  let usesCore = false;
  const tests = cases.map(({ name, run }): Check => {
    try {
      const output: string[] = [];
      const subject = exports[exercise.factory]((line: string) => { output.push(line); });
      const Core = load(files, exercise.core.file, t)[exercise.core.className];
      // Modules are loaded separately, so names in the prototype chain are compared instead of class identity.
      // The factory returns either the core object or a plain object that holds some.
      for (const candidate of [subject, ...Object.values(subject ?? {})]) {
        if (typeof candidate !== 'object' || !candidate) continue;
        for (let p = Object.getPrototypeOf(candidate); p; p = Object.getPrototypeOf(p)) {
          if (Core && p.constructor?.name === exercise.core.className) usesCore = true;
        }
      }
      run(subject, output);
      return { name, ok: true };
    } catch (e) {
      return { name, ok: false, detail: e instanceof NoErrorThrown ? t.noErrorThrown : message(e) };
    }
  });
  return { tests, usesCore };
}

/** All nodes of a file that satisfy the test. */
function findNodes<T extends ts.Node>(files: Files, file: string, test: (node: ts.Node) => node is T): T[] {
  const found: T[] = [];
  const visit = (node: ts.Node) => {
    if (test(node)) found.push(node);
    ts.forEachChild(node, visit);
  };
  visit(parse(file, files[file] ?? ''));
  return found;
}

/** How many `if`s of the same function surround this one, itself included. `else if` stays on the same level. */
function ifDepth(node: ts.IfStatement): number {
  let depth = 1;
  for (let child: ts.Node = node, parent = node.parent; parent && !ts.isFunctionLike(parent); child = parent, parent = parent.parent) {
    if (ts.isIfStatement(parent) && !(parent.elseStatement === child && ts.isIfStatement(child))) depth++;
  }
  return depth;
}

/** Whether a number is the value of a constant, a class field, an object property, a parameter default or an enum member. */
function isNamed(number: ts.NumericLiteral): boolean {
  const { parent } = number;
  return ts.isVariableDeclaration(parent) || ts.isPropertyDeclaration(parent) || ts.isPropertyAssignment(parent) || ts.isParameter(parent) || ts.isEnumMember(parent);
}

/** What breaks the rule: names of files, classes, identifiers or numbers. Empty if it holds. */
function findProblems(check: StructureCheck, exercise: Exercise, files: Files): string[] {
  const { file, className } = exercise.core;
  switch (check.kind) {
    case 'branching': return findVariantBranching(files, check.variants);
    case 'independent': return findDependencies(files, file, check.files);
    case 'extended': {
      const parents = Object.keys(files).flatMap((f) => findNodes(files, f, ts.isHeritageClause))
        .filter((h) => h.token === ts.SyntaxKind.ExtendsKeyword && h.types[0]?.expression.getText() === className);
      return parents.length < check.count ? [file] : [];
    }
    case 'constructs': {
      const created = findNodes(files, file, ts.isNewExpression).map((n) => n.expression.getText());
      return check.classes.filter((name) => created.includes(name));
    }
    case 'mentions': {
      const used = findNodes(files, file, ts.isIdentifier).map((n) => n.text);
      return check.names.filter((name) => used.includes(name));
    }
    case 'nested':
      return Object.keys(files).filter((f) => findNodes(files, f, ts.isIfStatement).some((node) => ifDepth(node) > check.depth));
    case 'repeated': {
      const numbers = Object.keys(files).flatMap((f) => findNodes(files, f, ts.isNumericLiteral)).map((n) => n.text);
      return check.values.filter((value) => numbers.filter((n) => n === value).length > 1);
    }
    case 'unnamed': {
      const bare = findNodes(files, file, ts.isNumericLiteral).filter((n) => !['0', '1'].includes(n.text) && !isNamed(n));
      return [...new Set(bare.map((n) => n.text))];
    }
    case 'untouched': {
      const given: Files = { ...exercise.files, ...exercise.change.files };
      return check.files.filter((f) => f in files && normalize(f, files[f]) !== normalize(f, given[f]));
    }
  }
}

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

export function evaluate(exercise: Exercise, files: Files, phase: Phase, baseline?: Files, locale: Locale = 'tr'): Report {
  const t = messages[locale];
  const cases = phase === 1 ? exercise.tests : [...exercise.tests, ...exercise.change.tests];
  const { tests, usesCore } = runTests(files, exercise, cases, t);
  const { file: coreFile, className } = exercise.core;

  const structure: Check[] = [
    ...exercise.checks.map((check): Check => {
      const found = findProblems(check, exercise, files);
      return { name: check.name, ok: !found.length, detail: found.length ? `${found.join(', ')}: ${check.detail}` : undefined };
    }),
    {
      name: t.usesCore(className),
      ok: usesCore,
      detail: usesCore ? undefined : t.mustReturn(exercise.factory, className),
    },
  ];

  const changes: Report['changes'] = [];
  if (phase === 2 && baseline) {
    for (const file of [...new Set([...Object.keys(baseline), ...Object.keys(files)])].sort()) {
      const status: FileStatus =
        !(file in baseline) ? 'new'
        : !(file in files) ? 'deleted'
        : normalize(file, baseline[file]) === normalize(file, files[file]) ? 'same'
        : 'changed';
      changes.push({ file, status });
    }
    const same = changes.find((c) => c.file === coreFile)?.status === 'same';
    structure.push({
      name: t.coreSame(coreFile),
      ok: same,
      detail: same
        ? undefined
        : exercise.coreAdvice,
    });
  }

  return { passed: [...tests, ...structure].every((c) => c.ok), tests, structure, changes };
}
