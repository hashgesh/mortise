import type { ReactNode } from 'react';
import { useMessages } from '../store';

export interface Side {
  picture: ReactNode;
  result: string;
  /** Code lines. A note says what happened to a line. */
  code: { text: string; note?: string; mood?: 'bad' | 'good' }[];
}

/** The top of a lesson: what the topic is, then an example where a bad design and the right one meet the same request. */
export function Compare({ text, bad, good }: { text: { definition: string; more: string; example: string; lead: string }; bad: Side; good: Side }) {
  const t = useMessages().visual;
  return (
    <section className="visual" aria-label={t.title}>
      <h2>{t.definition}</h2>
      <p className="definition">{text.definition}</p>
      <p className="more">{text.more}</p>
      <h2>{t.example}: {text.example}</h2>
      <p className="lead">{text.lead}</p>
      <div className="pair">
        {([['worse', t.bad, bad], ['better', t.good, good]] as const).map(([name, title, side]) => (
          <figure key={name} className={name}>
            <figcaption>{title}</figcaption>
            {side.picture}
            <p>{side.result}</p>
            <pre>{side.code.map((line, i) => <span key={i} data-mood={line.mood}>{line.text}{line.note && <em>  ← {line.note}</em>}{'\n'}</span>)}</pre>
          </figure>
        ))}
      </div>
    </section>
  );
}
