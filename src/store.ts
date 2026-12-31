import { useSyncExternalStore } from 'react';
import type { LanguageId } from './content/samples';
import type { Files } from './content/types';
import { messages, type Locale } from './i18n';
import type { Phase } from './engine/evaluate';

export interface Workspace { files: Files; phase: Phase; baseline?: Files; done: boolean }
/** `placed` holds the bin chosen for each card, by number. */
export interface Sorting { phase: Phase; placed: Record<number, string>; done: boolean }
interface State {
  learned: Record<string, boolean>;
  practiced: Record<string, boolean>;
  work: Record<string, Workspace>;
  sorting: Record<string, Sorting>;
  language: LanguageId;
  locale: Locale;
  last: string;
  /** Built-in theme name or file:<name>.json */
  theme: string;
}

const KEY = 'mortise/v1';
const preferred: Locale = globalThis.navigator?.languages?.some((l) => l.startsWith('tr')) ? 'tr' : 'en';
const empty: State = { learned: {}, practiced: {}, work: {}, sorting: {}, language: 'java', locale: preferred, last: '#srp-ders', theme: 'system' };

function read(): State {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return empty;
  }
}

let state = read();
const listeners = new Set<() => void>();

export function update(change: (s: State) => State) {
  state = change(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // If storage is unavailable, progress only lasts for this session.
  }
  listeners.forEach((l) => l());
}

export const useStore = () =>
  useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => state);

export const useMessages = () => messages[useStore().locale];
export const markLearned = (id: string) => update((s) => ({ ...s, learned: { ...s.learned, [id]: true } }));
export const markPracticed = (id: string) => update((s) => ({ ...s, practiced: { ...s.practiced, [id]: true } }));
export const saveWork = (id: string, w: Workspace) => update((s) => ({ ...s, work: { ...s.work, [id]: w } }));
export const saveSort = (id: string, sorting: Sorting) => update((s) => ({ ...s, sorting: { ...s.sorting, [id]: sorting } }));
export const setLanguage = (language: LanguageId) => update((s) => ({ ...s, language }));
export const setLocale = (locale: Locale) => update((s) => ({ ...s, locale }));
export const setLast = (last: string) => update((s) => ({ ...s, last }));
export const setTheme = (theme: string) => update((s) => ({ ...s, theme }));
