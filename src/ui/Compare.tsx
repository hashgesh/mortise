import type { ReactNode } from 'react';
import { useMessages } from '../store';

export interface Side {
  picture: ReactNode;
  result: string;
  /** Code lines. A note says what happened to a line. */
  code: { text: string; note?: string; mood?: 'bad' | 'good' }[];
}

/** The visual of a lesson: the same request, met by a bad design and by the one the topic asks for. */
export function Compare({ lead, rule, bad, good }: { lead: string; rule: string; bad: Side; good: Side }) {
  const t = useMessages().visual;
  return (
    <section className="visual" aria-label={t.title}>
      <p className="lead">{lead}</p>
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
      <p className="rule">{rule}</p>
    </section>
  );
}
