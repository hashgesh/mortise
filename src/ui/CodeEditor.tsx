import EditorWorker from 'monaco-editor/editor/editor.worker?worker';
import TsWorker from 'monaco-editor/language/typescript/ts.worker?worker';
import { useEffect, useRef } from 'react';
import type { Files } from '../content/types';
import * as monaco from './monaco';

self.MonacoEnvironment = {
  getWorker: (_, label) => (label === 'typescript' ? new TsWorker() : new EditorWorker()),
};
monaco.typescript.typescriptDefaults.setCompilerOptions({
  target: monaco.typescript.ScriptTarget.ES2020,
  module: monaco.typescript.ModuleKind.ESNext,
  moduleResolution: monaco.typescript.ModuleResolutionKind.NodeJs,
  lib: ['lib.es2022.d.ts'],
  strict: true,
});
monaco.typescript.typescriptDefaults.setEagerModelSync(true);

monaco.editor.defineTheme('sepia', { base: 'vs', inherit: true, rules: [], colors: { 'editor.background': '#f8f0df', 'editor.lineHighlightBorder': '#d3c3a4', 'editorLineNumber.foreground': '#6b5b45' } });
monaco.editor.defineTheme('koyu', { base: 'vs-dark', inherit: true, rules: [], colors: { 'editor.background': '#1c1d22' } });

const uri = (file: string) => monaco.Uri.parse(`file:///egzersiz/${file}`);

const editorTheme = () => {
  const { palette } = document.documentElement.dataset;
  if (palette === 'sepia') return 'sepia';
  if (palette === 'contrast') return 'hc-black';
  if (palette === 'file') {
    const read = (name: string) => document.documentElement.style.getPropertyValue(name);
    const color = (key: string, name: string, alpha = '') => (read(name) ? { [key]: read(name) + alpha } : {});
    const rule = (token: string, name: string) => (read(name) ? [{ token, foreground: read(name).slice(1) }] : []);
    monaco.editor.defineTheme('dosya', {
      base: isDark() ? 'vs-dark' : 'vs', inherit: true,
      rules: [...rule('keyword', '--hl-keyword'), ...rule('string', '--hl-string'), ...rule('number', '--hl-number'), ...rule('comment', '--hl-comment'), ...rule('type', '--hl-name')],
      colors: { ...color('editor.background', '--bg'), ...color('editor.foreground', '--ink'), ...color('editorLineNumber.foreground', '--soft'), ...color('editor.lineHighlightBorder', '--line'), ...color('editorWidget.background', '--chrome'), ...color('editor.selectionBackground', '--blue', '55') },
    });
    return 'dosya';
  }
  return isDark() ? 'koyu' : 'vs';
};

const isDark = () => {
  const forced = document.documentElement.dataset.theme;
  return forced ? forced === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
};

interface Props { files: Files; active: string; onChange: (file: string, code: string) => void }

export default function CodeEditor({ files, active, onChange }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const editor = useRef<monaco.editor.IStandaloneCodeEditor>(null);
  const change = useRef(onChange);
  change.current = onChange;

  useEffect(() => {
    const ed = monaco.editor.create(host.current!, {
      model: null, autoDetectHighContrast: false, automaticLayout: true, minimap: { enabled: false }, fontSize: 13, lineHeight: 20,
      scrollBeyondLastLine: false, tabSize: 2, padding: { top: 8 }, fixedOverflowWidgets: true,
      lineNumbersMinChars: 3, scrollbar: { alwaysConsumeMouseWheel: false },
    });
    editor.current = ed;
    const applyTheme = () => monaco.editor.setTheme(editorTheme());
    applyTheme();
    const media = matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', applyTheme);
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-palette', 'style'] });
    return () => {
      media.removeEventListener('change', applyTheme);
      themeObserver.disconnect();
      ed.dispose();
      monaco.editor.getModels().forEach((m) => m.dispose());
    };
  }, []);

  // Sync the files with the editor models.
  useEffect(() => {
    for (const model of monaco.editor.getModels()) {
      if (model.uri.path.startsWith('/egzersiz/') && !(model.uri.path.slice(10) in files)) model.dispose();
    }
    for (const [file, code] of Object.entries(files)) {
      const model = monaco.editor.getModel(uri(file));
      if (!model) {
        const created = monaco.editor.createModel(code, 'typescript', uri(file));
        created.onDidChangeContent(() => change.current(file, created.getValue()));
      } else if (model.getValue() !== code) model.setValue(code);
    }
    const target = monaco.editor.getModel(uri(active));
    if (editor.current && editor.current.getModel() !== target) editor.current.setModel(target);
  }, [files, active]);

  // Monaco only rechecks the file being edited. Recheck all of them when files are added, removed
  // or switched, so imports are not reported as missing.
  const names = Object.keys(files).join();
  useEffect(() => monaco.typescript.typescriptDefaults.setExtraLibs([]), [names, active]);

  return <div className="editor" ref={host} />;
}
