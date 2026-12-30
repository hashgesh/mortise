import type { Locale } from '../i18n';
import { toEnglish } from './samples.en';

const raw = import.meta.glob<string>('./samples/*/*.txt', { query: '?raw', import: 'default', eager: true });

export const languages = [
  { id: 'java', name: 'Java', hl: 'java' },
  { id: 'cs', name: 'C#', hl: 'csharp' },
  { id: 'ts', name: 'TypeScript', hl: 'typescript' },
  { id: 'py', name: 'Python', hl: 'python' },
  { id: 'go', name: 'Go', hl: 'go' },
  { id: 'cpp', name: 'C++', hl: 'cpp' },
  { id: 'rs', name: 'Rust', hl: 'rust' },
] as const;

export type LanguageId = (typeof languages)[number]['id'];

export const sample = (topic: string, kind: 'bad' | 'good', lang: LanguageId, locale: Locale): string => {
  const code = raw[`./samples/${topic}/${kind}.${lang}.txt`] ?? '';
  return locale === 'en' ? toEnglish(code) : code;
};
