import { useState } from 'react';
import type { Topic } from '../content/types';
import { markPracticed, saveSort, useMessages, useStore, type Sorting } from '../store';

/** An exercise without code: every card goes to one of the bins, and a second round brings harder ones. */
export function SortView({ topic }: { topic: Topic }) {
  const ex = topic.sort!;
  const t = useMessages();
  const work: Sorting = useStore().sorting[topic.id] ?? { phase: 1, placed: {}, done: false };
  const [checked, setChecked] = useState(work.done);
  const cards = work.phase === 1 ? ex.cards : ex.change.cards;
  // The cards of the second round are numbered after those of the first.
  const offset = work.phase === 1 ? 0 : ex.cards.length;
  const placed = cards.filter((_, i) => work.placed[i + offset] !== undefined).length;
  const right = cards.filter((card, i) => work.placed[i + offset] === card.bin).length;

  const save = (patch: Partial<Sorting>) => saveSort(topic.id, { ...work, ...patch });
  const place = (index: number, bin: string) => {
    save({ placed: { ...work.placed, [index]: bin }, done: false });
    setChecked(false);
  };
  const check = () => {
    setChecked(true);
    if (right === cards.length && work.phase === 2) {
      save({ done: true });
      markPracticed(topic.id);
    }
  };

  return (
    <>
      <section className="brief" tabIndex={0}>
        <h2 className="title">{ex.title}</h2>
        <ol className="phases">
          <li aria-current={work.phase === 1 ? 'step' : undefined}>{t.sort.phase1}</li>
          <li aria-current={work.phase === 2 ? 'step' : undefined}>{t.sort.phase2}</li>
        </ol>
        {work.phase === 1 ? <p>{ex.brief}</p> : <div className="request"><b>{ex.change.request}</b><p>{ex.change.detail}</p></div>}
        <h2>{t.sort.bins}</h2>
        <dl>{ex.bins.map((bin) => <div key={bin.id}><dt>{bin.name}</dt><dd>{bin.help}</dd></div>)}</dl>
      </section>

      <section className="bench" aria-label={t.sort.cards}>
        <ul className="cards">
          {cards.map((card, i) => {
            const chosen = work.placed[i + offset];
            const ok = chosen === card.bin;
            return (
              <li key={card.text} className={checked && chosen ? (ok ? 'right' : 'wrong') : ''}>
                <fieldset>
                  <legend>{card.text}</legend>
                  <div className="bins">
                    {ex.bins.map((bin) => (
                      <label key={bin.id}>
                        <input type="radio" name={`card${i}`} checked={chosen === bin.id} onChange={() => place(i + offset, bin.id)} />
                        {bin.name}
                      </label>
                    ))}
                  </div>
                  {checked && chosen && <p>{ok ? <><b>{t.right}</b> {card.why}</> : <><b>{t.sort.wrong}</b> {t.sort.means(ex.bins.find((b) => b.id === chosen)!)}</>}</p>}
                </fieldset>
              </li>
            );
          })}
        </ul>
        {checked && work.done && (
          <div className="results"><div className="debrief">
            <h2>{ex.debrief.title}</h2>
            {ex.debrief.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div></div>
        )}
        <div className="actionbar">
          {checked && right === cards.length && work.phase === 1
            ? <button className="primary" onClick={() => { save({ phase: 2 }); setChecked(false); }}>{t.takeRequest}</button>
            : <button id="evaluate" title="F5" className="primary" disabled={placed < cards.length} onClick={check}>{t.evaluate}</button>}
          <button onClick={() => { saveSort(topic.id, { phase: 1, placed: {}, done: false }); setChecked(false); }}>{t.reset}</button>
          <span role="status">{checked ? t.sort.score(right, cards.length) : placed < cards.length ? t.sort.left(cards.length - placed) : ''}</span>
        </div>
      </section>
    </>
  );
}
