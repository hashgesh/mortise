import { expect, it } from 'vitest';
import { topicById } from './index';
import { sample } from './samples';
import { visuals } from './visuals';

it('visuals belong to a lesson and tell the same story in both languages', () => {
  expect(Object.keys(visuals.en)).toEqual(Object.keys(visuals.tr));
  for (const [id, story] of Object.entries(visuals.tr)) {
    expect(topicById(id, 'tr')).toBeTruthy();
    expect(visuals.en[id].scenes.length).toBe(story.scenes.length);
    expect(JSON.stringify(visuals.en[id])).not.toMatch(/[çğıöşüÇĞİÖŞÜ]/);
    for (const { scenes } of [story, visuals.en[id]]) {
      for (const { text, people, says } of scenes) {
        expect(text).toBeTruthy();
        if (says) expect(people).toContain(says.who);
        if (says?.to) expect(people).toContain(says.to);
      }
    }
  }
});

it('the Decorator story ends with the class names of the code sample', () => {
  const { time: _, ...names } = visuals.tr.decorator.classes;
  for (const name of Object.values(names)) {
    expect(sample('decorator', 'good', 'java', 'tr')).toContain(`class ${name}`);
    expect(visuals.tr.decorator.scenes.at(-1)!.code).toContain(name);
  }
});
