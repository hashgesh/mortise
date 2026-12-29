import { useMemo, type CSSProperties } from 'react';
import { languages, sample } from '../content/samples';
import type { Topic } from '../content/types';
import { setLanguage, useMessages, useStore } from '../store';
import { highlightLines } from './highlight';

export function CodeView({ topic }: { topic: Topic }) {
  const { language } = useStore();
  const t = useMessages();
  return (
    <>
      <div className="subbar" role="group" aria-label={t.programmingLanguage}>
        {languages.map((l) => <button key={l.id} aria-pressed={l.id === language} onClick={() => setLanguage(l.id)}>{l.name}</button>)}
      </div>
      <Pane title={t.bad} topic={topic.id} kind="bad" note={topic.lesson!.bad} />
      <Pane title={t.good} topic={topic.id} kind="good" note={topic.lesson!.good} />
    </>
  );
}

function Pane({ title, topic, kind, note }: { title: string; topic: string; kind: 'bad' | 'good'; note: string }) {
  const { language, locale } = useStore();
  const { hl } = languages.find((l) => l.id === language) ?? languages[0];
  const lines = useMemo(() => {
    const code = sample(topic, kind, language, locale).trimEnd();
    const html = highlightLines(code, hl);
    // Sarılan satırın devamı, satırın kendi girintisinden iki karakter içeride başlar.
    return code.split('\n').map((line, i) => ({ html: html[i], indent: line.search(/\S|$/) + 2 + (line.match(/^\t*/)![0].length * 3) }));
  }, [topic, kind, language, locale, hl]);
  return (
    <section className={`pane ${kind}`}>
      <header><h2>{title}</h2><p>{note}</p></header>
      {/* highlight.js kodu kendisi escape eder */}
      <pre tabIndex={0}>{lines.map(({ html, indent }, i) => <code key={i} style={{ '--indent': `${indent}ch` } as CSSProperties} dangerouslySetInnerHTML={{ __html: html || ' ' }} />)}</pre>
    </section>
  );
}
