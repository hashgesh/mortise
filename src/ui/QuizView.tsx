import { useState } from 'react';
import { tracks } from '../content';
import type { Topic } from '../content/types';
import { markLearned, useMessages, useStore } from '../store';

export function QuizView({ topic }: { topic: Topic }) {
  const questions = topic.lesson!.quiz;
  const { locale, learned } = useStore();
  const t = useMessages();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const all = tracks[locale].flatMap((x) => x.topics);
  const next = all[all.findIndex((x) => x.id === topic.id) + 1];

  const pick = (q: number, option: number) => {
    const answers = { ...picked, [q]: option };
    setPicked(answers);
    if (questions.every((x, i) => answers[i] === x.answer)) markLearned(topic.id);
  };
  return (
    <>
      <div className="questions">
        {questions.map((q, i) => (
          <fieldset key={i}>
            <legend>{q.question}</legend>
            {q.options.map((option, o) => {
              const chosen = picked[i] === o;
              return (
                <label key={o} className={chosen ? (o === q.answer ? 'right' : 'wrong') : ''}>
                  <input type="radio" id={`q${i}-${o}`} name={`q${i}`} checked={chosen} onChange={() => pick(i, o)} />
                  {option}
                </label>
              );
            })}
            <p role="status">
              {picked[i] !== undefined && (picked[i] === q.answer ? <><b>{t.right}</b> {q.why}</> : <><b>{t.wrong}</b> {t.tryAnother}</>)}
            </p>
          </fieldset>
        ))}
      </div>
      <div className="actionbar">
        <span>{learned[topic.id] ? t.lessonDone : t.lessonPending}</span>
        {(topic.exercise || topic.sort) && <a className="button primary" href={`#${topic.id}-uygula`}>{t.goPractice}</a>}
        {next && <a className="button" href={`#${next.id}-ders`}>{t.nextLesson(next.name)}</a>}
      </div>
    </>
  );
}
