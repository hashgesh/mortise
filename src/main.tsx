import { StrictMode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { topicById, tracks } from './content';
import type { Topic } from './content/types';
import { locales, type Locale } from './i18n';
import { setLast, setLocale, setTheme, useMessages, useStore } from './store';
import './style.css';
import { applyTheme, builtIn, readThemeFiles, type ThemeFiles } from './theme';
import { CodeView } from './ui/CodeView';
import { ExampleView } from './ui/ExampleView';
import { examples } from './ui/examples';
import { LessonView } from './ui/LessonView';
import { PracticeView } from './ui/PracticeView';
import { QuizView } from './ui/QuizView';
import { Sidebar } from './ui/Sidebar';
import { SortView } from './ui/SortView';

const tabIds = ['ders', 'ornek', 'kod', 'quiz', 'uygula'] as const;
type Tab = (typeof tabIds)[number];
const tabsOf = (topic: Topic) => tabIds.filter((tab) => (tab !== 'uygula' || topic.exercise || topic.sort) && (tab !== 'kod' || topic.lesson?.bad) && (tab !== 'ornek' || examples[topic.id]));

function App() {
  const { locale, learned, last, theme } = useStore();
  const t = useMessages();
  const [hash, setHash] = useState(location.hash || last);
  const [sidebar, setSidebar] = useState(() => innerWidth > 760);
  const [files, setFiles] = useState<ThemeFiles>({ themes: [], problems: [] });
  const search = useRef<HTMLInputElement>(null);

  const [, id = 'srp', wanted = 'ders'] = /^#(.+)-(ders|ornek|kod|quiz|uygula)$/.exec(hash) ?? [];
  const topic = topicById(id, locale) ?? topicById('srp', locale)!;
  const tab: Tab = tabsOf(topic).find((x) => x === wanted) ?? 'ders';
  const all = tracks[locale].flatMap((x) => x.topics);
  const index = all.indexOf(topic);
  const open = (topicId: string, view: Tab = 'ders') => { location.hash = `#${topicId}-${view}`; };

  const run = useCallback((command: string) => {
    const [name, value] = command.split(/:(.*)/s);
    if (name === 'sidebar') setSidebar((shown) => !shown);
    if (name === 'locale') setLocale(value as Locale);
    if (name === 'theme') setTheme(value);
    if (name === 'tab' && tabsOf(topic).includes(value as Tab)) open(topic.id, value as Tab);
    if (name === 'next' && all[index + 1]) open(all[index + 1].id);
    if (name === 'prev' && all[index - 1]) open(all[index - 1].id);
    if (name === 'evaluate') document.querySelector<HTMLButtonElement>('#evaluate')?.click();
    if (name === 'search') {
      setSidebar(true);
      setTimeout(() => search.current?.select());
    }
  }, [topic, index, all]);

  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => { setLast(`#${topic.id}-${tab}`); }, [topic.id, tab]);
  useEffect(() => window.desktop?.onCommand(run), [run]);
  useEffect(() => {
    document.documentElement.lang = locale;
    window.desktop?.setLocale(locale);
  }, [locale]);
  useLayoutEffect(() => {
    window.desktop?.setTheme(applyTheme(theme, files.themes));
  }, [theme, files]);
  useEffect(() => window.desktop?.onThemes((list) => setFiles((previous) => readThemeFiles(list, previous))), []);
  useEffect(() => window.desktop?.setThemeList(files.themes.map(({ id: x, name }) => ({ id: x, name }))), [files]);
  useEffect(() => { document.title = `${topic.name} - ${t.appName}`; }, [topic, t]);

  const View = { ders: LessonView, ornek: ExampleView, kod: CodeView, quiz: QuizView, uygula: topic.sort ? SortView : PracticeView }[tab];
  return (
    <div className="app" data-sidebar={sidebar || undefined}>
      {sidebar && <Sidebar current={topic.id} searchRef={search} onOpen={(x) => { open(x); if (innerWidth <= 760) setSidebar(false); }} />}
      <div className="workspace">
        <header className="toolbar">
          <button className="icon" aria-label={t.toggleSidebar} title={`${t.toggleSidebar} (Ctrl+B)`} aria-pressed={sidebar} onClick={() => run('sidebar')}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" /><path d="M6 2.5v11" /></svg>
          </button>
          <h1>{topic.name}</h1>
          <div className="segments" role="tablist">
            {tabsOf(topic).map((x) => (
              <button key={x} role="tab" aria-selected={x === tab} title={`Ctrl+${tabIds.indexOf(x) + 1}`} onClick={() => open(topic.id, x)}>{t.tabs[x]}</button>
            ))}
          </div>
        </header>
        <main className={`view ${tab}${tab === 'uygula' && topic.sort ? ' sorting' : ''}`} key={`${topic.id}-${tab}-${tab === 'uygula' ? locale : ''}`}><View topic={topic} /></main>
      </div>
      <footer className="status">
        <span>{t.progress(all.filter((x) => learned[x.id]).length, all.length)}</span>
        <progress max={all.length} value={all.filter((x) => learned[x.id]).length} aria-hidden />
        {files.problems.length > 0 && <span className="problem" role="alert" title={files.problems.map(t.themeProblem).join('\n')}>{t.themeProblem(files.problems[0])}</span>}
        {window.desktop && <button onClick={() => window.desktop?.openThemeFolder()}>{t.themeFolder}</button>}
        <select id="theme" aria-label={t.theme} title={t.theme} value={[...builtIn, ...files.themes.map((f) => f.id)].includes(theme) ? theme : 'system'} onChange={(e) => setTheme(e.target.value)}>
          {builtIn.map((x) => <option key={x} value={x}>{t.themes[x]}</option>)}
          {files.themes.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
        </select>
        <select id="locale" aria-label={t.interfaceLanguage} title={t.interfaceLanguage} value={locale} onChange={(e) => setLocale(e.target.value as Locale)}>
          {locales.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
