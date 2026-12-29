import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { colorFields, parseThemeFile, syntaxFields } from './themeFile';

const parse = (value: unknown) => parseThemeFile('a.json', typeof value === 'string' ? value : JSON.stringify(value));

it('example theme and schema are valid and cover every field', () => {
  const example = readFileSync('desktop/example-theme.json', 'utf8');
  expect(parse(example)).toMatchObject({ name: 'Forest', base: 'dark' });
  const schema = JSON.parse(readFileSync('desktop/theme.schema.json', 'utf8'));
  expect(Object.keys(schema.properties.colors.properties)).toEqual(Object.keys(colorFields));
  expect(Object.keys(schema.properties.syntax.properties)).toEqual(Object.keys(syntaxFields));
  expect(Object.keys(JSON.parse(example).colors)).toEqual(Object.keys(colorFields));
});
it('fills in missing fields', () => {
  expect(parse({ colors: { background: '#012', accent: '#FFEE00' } })).toEqual({
    id: 'file:a.json', name: 'a', base: 'dark', variables: { '--bg': '#001122', '--blue': '#ffee00', '--on-blue': '#000000' },
  });
  expect(parse({})).toMatchObject({ base: 'light', variables: {} });
});
it('reports errors with their location', () => {
  expect(parse('{ "name": ')).toMatchObject({ kind: 'json' });
  expect(parse([])).toMatchObject({ kind: 'shape' });
  expect(parse({ base: 'mavi' })).toMatchObject({ kind: 'base', detail: 'mavi' });
  expect(parse({ colors: { arka: '#fff' } })).toMatchObject({ kind: 'unknown', detail: 'colors.arka' });
  expect(parse({ colors: { text: 'red; } body {' } })).toMatchObject({ kind: 'color' });
});
