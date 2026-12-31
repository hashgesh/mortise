import { describe, expect, it } from 'vitest';
import { locales } from '../i18n';
import { tracks } from './index';
import { languages, sample } from './samples';

const turkish = /[çğıöşüÇĞİÖŞÜ]/;

describe.each(locales)('$name content', ({ id: locale }) => {
  const topics = tracks[locale].flatMap((t) => t.topics);
  it('topic ids are unique', () => expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length));
  it.each(topics)('$id has complete samples and quiz', ({ id, lesson }) => {
    if (lesson!.bad) for (const l of languages) for (const k of ['bad', 'good'] as const) {
      const code = sample(id, k, l.id, locale);
      expect(code, `${id}/${k}.${l.id}`).toBeTruthy();
      if (locale === 'en') expect(code).not.toMatch(turkish);
    }
    for (const q of lesson!.quiz) expect(q.options[q.answer]).toBeTruthy();
  });
});

it.each(tracks.tr.flatMap((t) => t.topics.filter((x) => x.sort)))('the cards of $id fit its bins', ({ id, sort }) => {
  const english = tracks.en.flatMap((t) => t.topics).find((x) => x.id === id)!.sort!;
  for (const [part, other] of [[sort!.cards, english.cards], [sort!.change.cards, english.change.cards]]) {
    expect(part.map((c) => c.bin)).toEqual(other.map((c) => c.bin));
    // Every card has an answer, and no single bin fits all of them.
    for (const card of part) expect(sort!.bins.map((b) => b.id)).toContain(card.bin);
    expect(new Set(part.map((c) => c.bin)).size).toBeGreaterThan(1);
  }
  expect(new Set(sort!.cards.map((c) => c.bin)).size).toBe(sort!.bins.length);
});

it('English content has no Turkish text left and quiz answers match', () => {
  expect(JSON.stringify(tracks.en)).not.toMatch(turkish);
  const answers = (l: 'tr' | 'en') => tracks[l].flatMap((t) => t.topics.map((x) => x.lesson!.quiz.map((q) => q.answer)));
  expect(answers('en')).toEqual(answers('tr'));
  const exercises = (l: 'tr' | 'en') => tracks[l].flatMap((t) => t.topics.map((x) => x.exercise));
  const names = (l: 'tr' | 'en') => exercises(l).map((e) => e && [...e.tests, ...e.change.tests, ...e.checks].map((c) => c.name));
  names('en').forEach((list, i) => list?.forEach((name, j) => expect(name).not.toBe(names('tr')[i]![j])));
  exercises('en').forEach((e, i) => {
    const other = exercises('tr')[i];
    expect([e?.rules.length, e?.hints.length]).toEqual([other?.rules.length, other?.hints.length]);
  });
});
