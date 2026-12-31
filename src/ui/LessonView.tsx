import { tracks } from '../content';
import type { Topic } from '../content/types';
import { useMessages, useStore } from '../store';
import { examples } from './examples';

export function LessonView({ topic }: { topic: Topic }) {
  const lesson = topic.lesson!;
  const { locale } = useStore();
  const t = useMessages();
  const antipattern = tracks[locale].find((x) => x.id === 'antipatterns')!.topics.includes(topic);
  const group = tracks[locale].flatMap((x) => x.groups ?? []).find((g) => g.topics.includes(topic));
  const example = examples[topic.id];
  const text = example && t[example.text];
  return (
    <>
      {text && (
        <header className="hero">
          <h2>{t.visual.definition}</h2>
          {/* The words between two asterisks are the key of the definition. */}
          <p className="definition">{text.definition.split('*').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</p>
          <p>{text.more}</p>
          <a className="button" href={`#${topic.id}-ornek`}>{t.visual.open}</a>
        </header>
      )}
      <article tabIndex={0}>
        <h2>{t.idea}</h2>
        {lesson.idea.map((p) => <p key={p}>{p}</p>)}
        <h2>{antipattern ? t.notAProblem : lesson.bad ? t.notNeeded : t.keepShort}</h2>
        <ul>{lesson.avoidWhen.map((a) => <li key={a}>{a}</li>)}</ul>
        <p className="row">{lesson.bad && <a className="button primary" href={`#${topic.id}-kod`}>{t.openCode}</a>}<a className="button" href={`#${topic.id}-quiz`}>{t.openQuiz}</a></p>
      </article>
      <aside>
        <h2>{t.problem}</h2>
        <p>{lesson.problem}</p>
        {group && <><h2>{t.category}</h2><p><b>{group.name}.</b> {group.summary}</p></>}
        {lesson.further.length > 0 && <h2>{t.further}</h2>}
        <ul>{lesson.further.map((f) => <li key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{f.label}</a></li>)}</ul>
      </aside>
    </>
  );
}
