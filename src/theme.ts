import { colorFields, parseThemeFile, syntaxFields, type Base, type FileTheme, type ThemeProblem } from './themeFile';

export const builtIn = ['system', 'light', 'dark', 'sepia', 'contrast'] as const;
export type BuiltIn = (typeof builtIn)[number];
const bases: Partial<Record<string, Base>> = { light: 'light', dark: 'dark', sepia: 'light', contrast: 'dark' };

const root = document.documentElement;
const inherited = root.dataset.theme;
const variableNames = [...Object.values(colorFields), ...Object.values(syntaxFields)];

/** Applies the theme to the page and returns what the desktop window needs to know. */
export function applyTheme(id: string, files: FileTheme[]) {
  const custom = files.find((f) => f.id === id);
  const base = custom?.base ?? bases[id];
  const scheme = base ?? inherited;
  if (scheme) root.dataset.theme = scheme;
  else delete root.dataset.theme;
  root.dataset.palette = custom ? 'file' : id;
  variableNames.forEach((name) => root.style.removeProperty(name));
  Object.entries(custom?.variables ?? {}).forEach(([name, value]) => root.style.setProperty(name, value));
  const background = custom?.variables['--bg'] ?? { sepia: '#f8f0df', contrast: '#000000' }[id];
  return { theme: id, base: base ?? 'system', background };
}

export interface ThemeFiles { themes: FileTheme[]; problems: ThemeProblem[] }

/** Keeps the last valid version of a broken file, so the look does not reset while it is being edited. */
export function readThemeFiles(files: { file: string; text: string }[], previous: ThemeFiles): ThemeFiles {
  const result: ThemeFiles = { themes: [], problems: [] };
  for (const { file, text } of files) {
    const parsed = parseThemeFile(file, text);
    if ('id' in parsed) result.themes.push(parsed);
    else {
      result.problems.push(parsed);
      const last = previous.themes.find((t) => t.id === `file:${file}`);
      if (last) result.themes.push(last);
    }
  }
  return result;
}
