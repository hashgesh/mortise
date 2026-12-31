import type { ReactNode } from 'react';
import { useMessages } from '../store';

export interface Side {
  picture: ReactNode;
  result: string;
  /** Code lines. A note says what happened to a line. */
  code: { text: string; note?: string; mood?: 'bad' | 'good' }[];
}

/** An example where a bad design and the right one meet the same request. */
export function Compare({ text, titles, bad, good }: { text: { example: string; lead: string }; titles?: { bad: string; good: string }; bad: Side; good: Side }) {
  const t = useMessages().visual;
  return (
    <section className="visual" aria-label={t.title}>
      <h2>{text.example}</h2>
      <p className="lead">{text.lead}</p>
      <div className="pair">
        {([['worse', titles?.bad ?? t.bad, bad], ['better', titles?.good ?? t.good, good]] as const).map(([name, title, side]) => (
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
