/** Kullanıcının tema dosyaları: ~/.mortise/themes/*.json. Biçim: desktop/theme.schema.json */
export type Base = 'light' | 'dark';

/** JSON alanı -> arayüzdeki CSS değişkeni */
export const colorFields = {
  background: '--bg', panel: '--chrome', text: '--ink', mutedText: '--soft', border: '--line', hover: '--hover',
  accent: '--blue', accentText: '--on-blue', link: '--link', highlight: '--accent', success: '--ok', error: '--bad',
} as const;
export const syntaxFields = {
  keyword: '--hl-keyword', string: '--hl-string', number: '--hl-number', comment: '--hl-comment', name: '--hl-name',
} as const;

export interface FileTheme { id: string; name: string; base: Base; variables: Record<string, string> }
export type ThemeProblem =
  | { file: string; kind: 'json'; detail: string }
  | { file: string; kind: 'shape' }
  | { file: string; kind: 'unknown' | 'color' | 'base'; detail: string };

/** Küçük harfli #rrggbb döndürür; #rgb kısaltmasını açar. */
function hex(value: unknown): string | undefined {
  if (typeof value !== 'string' || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) return undefined;
  const digits = value.slice(1).toLowerCase();
  return '#' + (digits.length === 3 ? [...digits].map((d) => d + d).join('') : digits);
}

function luminance(color: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const readableOn = (color: string) => (luminance(color) < 0.179 ? '#ffffff' : '#000000');

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

export function parseThemeFile(file: string, text: string): FileTheme | ThemeProblem {
  let data: unknown;
  try {
    data = JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch (e) {
    return { file, kind: 'json', detail: (e as Error).message };
  }
  if (!isObject(data) || !isObject(data.colors ?? {}) || !isObject(data.syntax ?? {})) return { file, kind: 'shape' };
  if (data.base !== undefined && data.base !== 'light' && data.base !== 'dark') return { file, kind: 'base', detail: String(data.base) };

  const variables: Record<string, string> = {};
  for (const [group, fields] of [['colors', colorFields], ['syntax', syntaxFields]] as const) {
    for (const [key, value] of Object.entries((data[group] ?? {}) as Record<string, unknown>)) {
      if (!Object.hasOwn(fields, key)) return { file, kind: 'unknown', detail: `${group}.${key}` };
      const color = hex(value);
      if (!color) return { file, kind: 'color', detail: `${group}.${key}: ${JSON.stringify(value)}` };
      variables[(fields as Record<string, string>)[key]] = color;
    }
  }
  const bg = variables['--bg'];
  const base = (data.base as Base | undefined) ?? (bg && readableOn(bg) === '#ffffff' ? 'dark' : 'light');
  if (variables['--blue']) variables['--on-blue'] ??= readableOn(variables['--blue']);
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim().slice(0, 60) : file.replace(/\.json$/i, '');
  return { id: `file:${file}`, name, base, variables };
}
