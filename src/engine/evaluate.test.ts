import { describe, expect, it } from 'vitest';
import { ocp } from '../content/ocp';
import type { Files } from '../content/types';
import { evaluate } from './evaluate';

const ex = ocp.exercise!;
const failed = (r: ReturnType<typeof evaluate>) => [...r.tests, ...r.structure].filter((c) => !c.ok).map((c) => c.name);

const strategy = {
  ...ex.files,
  'feeCalculator.ts': `import type { Payment } from './types';
export interface FeeRule { method: string; fee(amount: number): number }
export class FeeCalculator {
  constructor(private rules: FeeRule[]) {}
  calculate(p: Payment) {
    const rule = this.rules.find(r => r.method === p.method);
    if (!rule) throw new Error('yok');
    return rule.fee(p.amount);
  }
}`,
  'rules.ts': `import type { FeeRule } from './feeCalculator';
export const card: FeeRule = { method: 'card', fee: a => a * 0.029 + 0.3 };
export const transfer: FeeRule = { method: 'transfer', fee: () => 1.5 };
export const wallet: FeeRule = { method: 'wallet', fee: a => Math.min(a * 0.015, 5) };`,
  'main.ts': `import { FeeCalculator } from './feeCalculator';
import { card, transfer, wallet } from './rules';
export const createFeeCalculator = () => new FeeCalculator([card, transfer, wallet]);`,
};
const table = (extra = '') => ({
  ...ex.files,
  'feeCalculator.ts': `import type { Payment } from './types';
const rules: Record<string, (a: number) => number> = {
  card: a => a * 0.029 + 0.3, transfer: () => 1.5, wallet: a => Math.min(a * 0.015, 5), ${extra}
};
export class FeeCalculator {
  calculate(p: Payment) { return rules[p.method](p.amount); }
}`,
});
const withCrypto = {
  ...strategy,
  'crypto.ts': `export const crypto = { method: 'crypto', fee: (a: number) => Math.max(a * 0.01, 2) };`,
  'main.ts': strategy['main.ts'].replace('wallet]', 'wallet, crypto]') + `\nimport { crypto } from './crypto';`,
};

describe('OCP evaluation', () => {
  it('rejects only the branching in the starter code', () => {
    expect(failed(evaluate(ex, ex.files, 1))).toEqual(['Yöntem adına göre dallanma yok']);
  });
  it('accepts the strategy solution in both phases', () => {
    expect(failed(evaluate(ex, strategy, 1))).toEqual([]);
    const r = evaluate(ex, withCrypto, 2, strategy);
    expect(failed(r)).toEqual([]);
    expect(Object.fromEntries(r.changes.map((c) => [c.file, c.status]))).toEqual({
      'crypto.ts': 'new', 'feeCalculator.ts': 'same', 'main.ts': 'changed', 'rules.ts': 'same', 'types.ts': 'same',
    });
  });
  it('catches a lookup table inside the class on the new request', () => {
    expect(evaluate(ex, table(), 1).passed).toBe(true);
    const r = evaluate(ex, table('crypto: a => Math.max(a * 0.01, 2)'), 2, table());
    expect(failed(r)).toEqual(['feeCalculator.ts yeni istekte değişmedi']);
  });
  it('catches an if chain moved to another file', () => {
    const files: Files = { ...ex.files, 'helper.ts': `export const f = (m: string) => m === 'card' ? 1 : m === 'wallet' ? 2 : 3;` };
    files['feeCalculator.ts'] = strategy['feeCalculator.ts'];
    expect(evaluate(ex, files, 1).structure[0].ok).toBe(false);
  });
  it('allows a single comparison per rule (supports)', () => {
    const files = { ...strategy, 'a.ts': `export class A { supports(m: string) { return m === 'card' } }
export class B { supports(m: string) { return m === 'wallet' } }` };
    expect(evaluate(ex, files, 1).passed).toBe(true);
  });
  it('rejects a solution that bypasses the core', () => {
    const files = { ...ex.files, 'main.ts': `export const createFeeCalculator = () => ({ calculate: () => 1 });` };
    expect(evaluate(ex, files, 1).structure[1].ok).toBe(false);
  });
  it('does not count comment and whitespace differences as changes', () => {
    const files = { ...withCrypto, 'feeCalculator.ts': '// not\n' + strategy['feeCalculator.ts'] + '\n\n' };
    expect(evaluate(ex, files, 2, strategy).passed).toBe(true);
  });
  it('reports syntax errors with file and line', () => {
    const r = evaluate(ex, { ...ex.files, 'main.ts': 'export const = 3;' }, 1);
    expect(r.tests[0].detail).toMatch(/^main\.ts:1 /);
  });
  it('also works with the English exercise and messages', async () => {
    const { ocpExercise } = await import('../content/exercise.en');
    expect(failed(evaluate(ocpExercise, ocpExercise.files, 1, undefined, 'en'))).toEqual(['No branching on method names']);
    expect(failed(evaluate(ocpExercise, withCrypto, 2, strategy, 'en'))).toEqual([]);
  });
});
