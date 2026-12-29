import { expect, it } from 'vitest';
import { topicById } from './index';
import { sample } from './samples';
import { visuals } from './visuals';

it('visuals belong to a lesson and tell the same story in both languages', () => {
  expect(Object.keys(visuals.en)).toEqual(Object.keys(visuals.tr));
  for (const [id, story] of Object.entries(visuals.tr)) {
    expect(topicById(id, 'tr')).toBeTruthy();
    const other = visuals.en[id];
    const shape = (s: typeof story) => s.scenes.map(({ order, jobs, answeredBy, records }) => [order, jobs, answeredBy, records?.map((r) => [r.layer, r.when])]);
    expect(shape(other)).toEqual(shape(story));
    expect(JSON.stringify(other)).not.toMatch(/[çğıöşüÇĞİÖŞÜ]/);
    for (const s of story.scenes) for (const r of s.records ?? []) expect(s.order).toContain(r.layer);
  }
});

it('the Decorator picture uses the class names of the code sample', () => {
  const { time: _, ...names } = visuals.tr.decorator.names;
  for (const name of Object.values(names)) expect(sample('decorator', 'good', 'java', 'tr')).toContain(`class ${name}`);
});
