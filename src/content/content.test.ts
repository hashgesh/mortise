import { describe, expect, it } from 'vitest';
import { locales } from '../i18n';
import { tracks } from './index';
import { languages, sample } from './samples';

const turkish = /[çğıöşüÇĞİÖŞÜ]/;

describe.each(locales)('$name içerik', ({ id: locale }) => {
  const topics = tracks[locale].flatMap((t) => t.topics);
  it('konu kimlikleri benzersiz', () => expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length));
  it.each(topics)('$id dersinin örnekleri ve quizi tam', ({ id, lesson }) => {
    for (const l of languages) for (const k of ['bad', 'good'] as const) {
      const code = sample(id, k, l.id, locale);
      expect(code, `${id}/${k}.${l.id}`).toBeTruthy();
      if (locale === 'en') expect(code).not.toMatch(turkish);
    }
    for (const q of lesson!.quiz) expect(q.options[q.answer]).toBeTruthy();
  });
});

it('İngilizce içerikte Türkçe metin kalmadı ve quiz cevapları aynı', () => {
  expect(JSON.stringify(tracks.en)).not.toMatch(turkish);
  const answers = (l: 'tr' | 'en') => tracks[l].flatMap((t) => t.topics.map((x) => x.lesson!.quiz.map((q) => q.answer)));
  expect(answers('en')).toEqual(answers('tr'));
});
