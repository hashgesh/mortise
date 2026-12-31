import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { topicById } from '../content';
import type { Files } from '../content/types';
import { evaluate } from './evaluate';
import { solutions } from './exercises.solutions';

const failed = (r: ReturnType<typeof evaluate>) => [...r.tests, ...r.structure].filter((c) => !c.ok).map((c) => c.name);
const exercise = (id: string, locale: 'tr' | 'en' = 'tr') => topicById(id, locale)!.exercise!;

/** Type errors, as the editor would show them. */
function typeErrors(files: Files) {
  const options: ts.CompilerOptions = { strict: true, noEmit: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, types: [], lib: ['lib.es2022.d.ts'] };
  const host = ts.createCompilerHost(options);
  const own = (path: string) => files[path.replace(/^\/x\//, '')];
  const { readFile, fileExists, getSourceFile } = host;
  host.readFile = (p) => own(p) ?? readFile(p);
  host.fileExists = (p) => own(p) !== undefined || fileExists(p);
  host.directoryExists = () => true;
  host.getSourceFile = (p, v) => (own(p) !== undefined ? ts.createSourceFile(p, own(p), v, true) : getSourceFile(p, v));
  const program = ts.createProgram(Object.keys(files).map((f) => `/x/${f}`), options, host);
  return ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' '));
}

const player: Files = {
  'player.ts': `export interface Mode { next(index: number, count: number): number; previous(index: number, count: number): number }
export class Player {
  private index = 0;
  private mode: Mode;
  constructor(private tracks: string[], private modes: Record<string, Mode>, first: string) { this.mode = modes[first]; }
  get current() { return this.tracks[this.index]; }
  setMode(name: string) {
    const mode = this.modes[name];
    if (!mode) throw new Error(name);
    this.mode = mode;
  }
  next() { this.index = this.mode.next(this.index, this.tracks.length); return this.current; }
  previous() { this.index = this.mode.previous(this.index, this.tracks.length); return this.current; }
}`,
  'modes.ts': `import type { Mode } from './player';
export const order: Mode = { next: (i, n) => Math.min(i + 1, n - 1), previous: (i) => Math.max(i - 1, 0) };
export const repeatAll: Mode = { next: (i, n) => (i + 1) % n, previous: (i, n) => (i - 1 + n) % n };
export const repeatOne: Mode = { next: (i) => i, previous: (i) => i };`,
  'main.ts': `import { order, repeatAll, repeatOne } from './modes';
import { Player } from './player';
export const createPlayer = () => new Player(['Intro', 'Verse', 'Bridge', 'Outro'], { order, 'repeat-all': repeatAll, 'repeat-one': repeatOne }, 'order');`,
};
const playerReverse: Files = {
  ...player,
  'reverse.ts': `import { repeatAll } from './modes';
export const reverse = { next: repeatAll.previous, previous: repeatAll.next };`,
  'main.ts': `import { reverse } from './reverse';\n` + player['main.ts'].replace(' }, ', ', reverse }, '),
};

const starter = exercise('observer').files;
const auction: Files = {
  ...starter,
  'auction.ts': `import type { BidPlaced } from './types';
type Listener = (event: BidPlaced) => void;
export class Auction {
  private listeners = new Set<Listener>();
  private leader?: { bidder: string; amount: number };
  get highest() { return this.leader?.amount ?? 0; }
  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }
  bid(bidder: string, amount: number) {
    if (amount <= this.highest) throw new Error('low');
    const previousBidder = this.leader?.bidder;
    this.leader = { bidder, amount };
    for (const listener of [...this.listeners]) listener({ bidder, amount, previousBidder });
  }
}`,
  'main.ts': `import { Auction } from './auction';
import { Mailer } from './mailer';
import { Screen } from './screen';
import type { Output } from './types';
export function createAuction(output: Output) {
  const auction = new Auction();
  const screen = new Screen(output);
  const mailer = new Mailer(output);
  auction.subscribe((e) => screen.show(e.bidder, e.amount));
  auction.subscribe((e) => { if (e.previousBidder) mailer.outbid(e.previousBidder, e.amount); });
  return auction;
}`,
};
const auctionGuard: Files = {
  ...auction,
  'main.ts': auction['main.ts'].replace('  return', "  auction.subscribe((e) => { if (e.amount >= 1000) output(`guard: ${e.bidder} ${e.amount}`); });\n  return"),
};

/** The project after each phase, with the files that arrive with the request. */
const solved = (id: string) => {
  const ex = exercise(id);
  const first: Files = { ...ex.files, ...solutions[id].first };
  const start: Files = { ...first, ...ex.change.files };
  return { ex, first, start, second: { ...start, ...solutions[id].second } as Files };
};

describe('every exercise', () => {
  it.each(['ocp', 'strategy', 'observer', ...Object.keys(solutions)])('%s starter files have no type errors', (id) => {
    expect(typeErrors(exercise(id).files)).toEqual([]);
    expect(typeErrors(exercise(id, 'en').files)).toEqual([]);
  }, 30_000);
  it.each([['strategy', player, playerReverse], ['observer', auction, auctionGuard]] as const)('%s accepts a good solution in both phases', (id, first, second) => {
    expect(typeErrors(second)).toEqual([]);
    for (const locale of ['tr', 'en'] as const) {
      expect(failed(evaluate(exercise(id, locale), first, 1, undefined, locale))).toEqual([]);
      expect(failed(evaluate(exercise(id, locale), second, 2, first, locale))).toEqual([]);
      expect(evaluate(exercise(id, locale), first, 2, first, locale).passed).toBe(false);
    }
  }, 30_000);
});

describe('Strategy exercise', () => {
  const ex = exercise('strategy');
  it('rejects only the branching in the starter code', () => {
    expect(failed(evaluate(ex, ex.files, 1))).toEqual(['Mod adına göre dallanma yok']);
  });
  it('catches modes kept inside Player on the new request', () => {
    const inside = (extra = '') => ({ 'player.ts': player['modes.ts'].replace(/import.*\n/, '') + player['player.ts'].replace('private modes: Record<string, Mode>, first: string', '')
      .replace('this.mode = modes[first];', 'this.mode = order;').replace('this.modes[name]', `(({ order, 'repeat-all': repeatAll, 'repeat-one': repeatOne${extra} }) as Record<string, Mode>)[name]`),
      'main.ts': ex.files['main.ts'] });
    expect(failed(evaluate(ex, inside(), 1))).toEqual([]);
    const r = evaluate(ex, inside(', reverse: { next: repeatAll.previous, previous: repeatAll.next }'), 2, inside());
    expect(failed(r)).toEqual(['player.ts yeni istekte değişmedi']);
  });
});

describe('Observer exercise', () => {
  const ex = exercise('observer');
  const independent = ex.checks[0].name;
  it('keeps the starter behavior but asks for subscriptions and independence', () => {
    expect(failed(evaluate(ex, ex.files, 1))).toEqual([...ex.tests.slice(3).map((c) => c.name), independent]);
  });
  it('catches a dependency hidden behind another file', () => {
    const files = { ...auction, 'notify.ts': `export { Screen } from './screen';`, 'auction.ts': `import './notify';\n` + auction['auction.ts'] };
    const r = evaluate(ex, files, 1);
    expect(failed(r)).toEqual([independent]);
    expect(r.structure[0].detail).toMatch(/^screen\.ts: /);
  });
  it('catches listeners skipped by removing from the list while looping', () => {
    const files = { ...auction, 'auction.ts': auction['auction.ts'].replace('new Set<Listener>()', '[] as Listener[]').replace('.add(', '.push(')
      .replace('this.listeners.delete(listener)', 'this.listeners.splice(this.listeners.indexOf(listener), 1)').replace('[...this.listeners]', 'this.listeners') };
    expect(failed(evaluate(ex, files, 1))).toEqual([ex.tests[5].name]);
  });
});

describe('principle, pattern and antipattern exercises', () => {
  it.each(Object.keys(solutions))('%s accepts a good solution in both phases', (id) => {
    const { first, start, second } = solved(id);
    expect(typeErrors(first)).toEqual([]);
    expect(typeErrors(second)).toEqual([]);
    for (const locale of ['tr', 'en'] as const) {
      const ex = exercise(id, locale);
      expect(failed(evaluate(ex, first, 1, undefined, locale))).toEqual([]);
      expect(failed(evaluate(ex, second, 2, start, locale))).toEqual([]);
      // Each new test must need new code. Tests that guard old behavior already pass.
      expect(evaluate(ex, start, 2, start, locale).passed).toBe(false);
    }
  }, 60_000);

  it.each([
    ['factory-method', [], [0, 1]],
    ['builder', [2, 3, 4, 5, 6], [0]],
    ['singleton', [1, 2], [0]],
    ['adapter', [], [0]],
    ['decorator', [], [0]],
    ['abstract-factory', [3], [0]],
    ['prototype', [4], [0]],
    ['god-object', [], [0]],
    ['composite', [0, 2, 3], [0]],
    ['facade', [4], [0]],
    ['proxy', [4], [0]],
    ['srp', [3, 4], [0]],
    ['lsp', [1, 2], [0]],
    ['isp', [1], [0]],
    ['dip', [], [0]],
    ['bridge', [4], [0]],
    ['spaghetti-code', [4, 5], [0, 1]],
    ['golden-hammer', [3, 4], [0]],
    ['lava-flow', [1, 2], [0, 1]],
    ['copy-paste-programming', [2, 4], [0, 1]],
    ['singleton-addiction', [1, 2], [0]],
    ['premature-optimization', [3, 4], [0]],
    ['anemic-domain-model', [3], [0]],
    ['magic-numbers', [3], [0]],
    ['flyweight', [1], [0]],
    ['chain-of-responsibility', [], [0]],
    ['command', [3, 4], [0]],
    ['interpreter', [4, 5], [0]],
    ['iterator', [2, 3], [0]],
    ['mediator', [2], [0]],
    ['memento', [1, 2, 3], [0]],
    ['state', [4], [0]],
    ['template-method', [1], [0, 1]],
    ['visitor', [2], [0]],
  ] as const)('%s starter code fails only what has to be improved', (id, tests, checks) => {
    const ex = exercise(id);
    expect(failed(evaluate(ex, ex.files, 1))).toEqual([...tests.map((i) => ex.tests[i].name), ...checks.map((i) => ex.checks[i].name)]);
  });

  const change = (id: string, file: string, from: string, to: string) => {
    const { ex, first } = solved(id);
    expect(first[file]).toContain(from);
    return failed(evaluate(ex, { ...first, [file]: first[file].replace(from, to) }, 1));
  };
  it('catches a builder that shares its list with finished meetings', () => {
    expect(change('builder', 'builder.ts', '[...this.people]', 'this.people')).toEqual([exercise('builder').tests[6].name]);
  });
  it('catches a card that shares its items with its copy', () => {
    expect(change('prototype', 'cards.ts', 'this.items.map((item) => ({ ...item }))', '[...this.items]')).toEqual([exercise('prototype').tests[4].name]);
  });
  it('catches a drawing that leaks into an older save', () => {
    expect(change('memento', 'canvas.ts', '[...this.lines]', 'this.lines')).toEqual([1, 2, 3].map((i) => exercise('memento').tests[i].name));
  });
  it('catches pages loaded before they are needed', () => {
    expect(change('iterator', 'headlines.ts', '*[Symbol.iterator]() {', '*[Symbol.iterator]() { this.server.page(2);')).toEqual([1, 4].map((i) => exercise('iterator').tests[i].name));
  });
  it('explains a missing error in the app language', () => {
    const detail = (locale: 'tr' | 'en') => evaluate(exercise('state', locale), exercise('state').files, 1, undefined, locale).tests[4].detail;
    expect(detail('tr')).toBe('Hata vermesi gerekiyordu, vermedi.');
    expect(detail('en')).toBe('It should have thrown an error, but it did not.');
  });
  it('accepts else-if chains and separate ifs, but no if inside another', () => {
    const nested = (body: string) => {
      const { ex, first } = solved('spaghetti-code');
      const files = { ...first, 'extra.ts': `export function extra(a: boolean, b: boolean) { ${body} }` };
      return failed(evaluate(ex, files, 1));
    };
    expect(nested('if (a) return 1; else if (b) return 2; if (b) return () => { if (a) return 3; }; return 4;')).toEqual([]);
    expect(nested('if (a) return 1; else { if (b) return 2; } return 3;')).toEqual([exercise('spaghetti-code').checks[0].name]);
  });
  it('accepts numbers named by a constant in the same file, and asks for settings on the new request', () => {
    const ex = exercise('magic-numbers');
    const named = ex.files['machine.ts'].replace('export', 'const GRAMS = 7, ML = 40, CELSIUS = 95, CLEANING = 90;\nexport').replace('* 7', '* GRAMS').replace('* 40', '* ML').replace('{95}', '{CELSIUS}').replace('>= 95', '>= CLEANING');
    expect(failed(evaluate(ex, { ...ex.files, 'machine.ts': named }, 1))).toEqual([]);
    expect(failed(evaluate(ex, { ...ex.files, 'machine.ts': named.replace('ML}', '40}') }, 1))).toEqual([ex.checks[0].name]);
  });
  it('catches a rule copied into three helpers', () => {
    const { ex, first } = solved('copy-paste-programming');
    expect(failed(evaluate(ex, { ...first, 'copy.ts': first['userName.ts'] }, 1))).toEqual([ex.checks[1].name]);
  });
  it('catches kiosks that do not share a counter', () => {
    expect(change('singleton', 'main.ts', "new Kiosk('B', counter)", "new Kiosk('B', new Counter())")).toEqual([0, 2].map((i) => exercise('singleton').tests[i].name));
  });
  it('catches a counter that is still global, created next to the factory', () => {
    const { ex, first } = solved('singleton');
    const main = first['main.ts'].replace('  const counter = new Counter();\n', '').replace('export', 'const counter = new Counter();\nexport');
    expect(failed(evaluate(ex, { ...first, 'main.ts': main }, 1))).toEqual([1, 2].map((i) => ex.tests[i].name));
  });
  it('catches a changed library, but not a new comment in it', () => {
    expect(change('adapter', 'smsGate.ts', 'code: 21', 'code: 22')).toEqual([exercise('adapter').checks[1].name]);
    expect(change('adapter', 'smsGate.ts', 'code: 21', '/* bad number */ code: 21')).toEqual([]);
  });
  it('catches a deleted library', () => {
    const { ex, start, second } = solved('adapter');
    const { 'chatHub.ts': _, ...rest } = second;
    expect(evaluate(ex, rest, 2, start).passed).toBe(false);
  });
  it('catches tidying done inside the cache', () => {
    const { ex, start, second } = solved('decorator');
    const main = second['main.ts'].replace('new Tidy(new Fallback(new Cached(new Translator(output))))', 'new Fallback(new Cached(new Tidy(new Translator(output))))');
    const names = failed(evaluate(ex, { ...second, 'main.ts': main }, 2, start));
    expect(names).toEqual([1, 2].map((i) => ex.change.tests[i].name));
  });
  it('catches a fee rule that stayed in Library', () => {
    const { ex, first } = solved('god-object');
    const inside = (max: string) => ({ ...first,
      'fees.ts': first['fees.ts'].replace('days: number', 'fee: number').replace(/ {4}const fee.*\n/, ''),
      'library.ts': first['library.ts'].replace('charge(name, days)', `charge(name, Math.min(${max}, Math.max(0, days - 14) * 2))`) });
    expect(failed(evaluate(ex, inside('Infinity'), 1))).toEqual([]);
    expect(failed(evaluate(ex, inside('20'), 2, inside('Infinity')))).toEqual(['library.ts yeni istekte değişmedi']);
  });
  it('catches a new feature added to the core class', () => {
    const { ex, start, second } = solved('singleton');
    const r = evaluate(ex, { ...second, 'kiosk.ts': second['kiosk.ts'] + 'export const extra = 1;' }, 2, start);
    expect(failed(r)).toEqual(['kiosk.ts yeni istekte değişmedi']);
  });
});
