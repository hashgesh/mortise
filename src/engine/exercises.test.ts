import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { topicById } from '../content';
import type { Files } from '../content/types';
import { evaluate } from './evaluate';

const failed = (r: ReturnType<typeof evaluate>) => [...r.tests, ...r.structure].filter((c) => !c.ok).map((c) => c.name);
const exercise = (id: string, locale: 'tr' | 'en' = 'tr') => topicById(id, locale)!.exercise!;

/** Type errors, as the editor would show them. */
function typeErrors(files: Files) {
  const options: ts.CompilerOptions = { strict: true, noEmit: true, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, types: [], lib: ['lib.es2022.d.ts'] };
  const host = ts.createCompilerHost(options);
  const own = (path: string) => files[path.replace(/^\/x\//, '')];
  const { readFile, fileExists, getSourceFile } = host;
  host.readFile = (p) => own(p) ?? readFile(p);
  host.fileExists = (p) => own(p) !== undefined || fileExists(p);
  host.directoryExists = () => true;
  host.getSourceFile = (p, v) => (own(p) !== undefined ? ts.createSourceFile(p, own(p), v, true) : getSourceFile(p, v));
  const program = ts.createProgram(Object.keys(files).map((f) => `/x/${f}`), options, host);
  return ts.getPreEmitDiagnostics(program).map((d) => ts.flattenDiagnosticMessageText(d.messageText, ' '));
}

const player: Files = {
  'player.ts': `export interface Mode { next(index: number, count: number): number; previous(index: number, count: number): number }
export class Player {
  private index = 0;
  private mode: Mode;
  constructor(private tracks: string[], private modes: Record<string, Mode>, first: string) { this.mode = modes[first]; }
  get current() { return this.tracks[this.index]; }
  setMode(name: string) {
    const mode = this.modes[name];
    if (!mode) throw new Error(name);
    this.mode = mode;
  }
  next() { this.index = this.mode.next(this.index, this.tracks.length); return this.current; }
  previous() { this.index = this.mode.previous(this.index, this.tracks.length); return this.current; }
}`,
  'modes.ts': `import type { Mode } from './player';
export const order: Mode = { next: (i, n) => Math.min(i + 1, n - 1), previous: (i) => Math.max(i - 1, 0) };
export const repeatAll: Mode = { next: (i, n) => (i + 1) % n, previous: (i, n) => (i - 1 + n) % n };
export const repeatOne: Mode = { next: (i) => i, previous: (i) => i };`,
  'main.ts': `import { order, repeatAll, repeatOne } from './modes';
import { Player } from './player';
export const createPlayer = () => new Player(['Intro', 'Verse', 'Bridge', 'Outro'], { order, 'repeat-all': repeatAll, 'repeat-one': repeatOne }, 'order');`,
};
const playerReverse: Files = {
  ...player,
  'reverse.ts': `import { repeatAll } from './modes';
export const reverse = { next: repeatAll.previous, previous: repeatAll.next };`,
  'main.ts': `import { reverse } from './reverse';\n` + player['main.ts'].replace(' }, ', ', reverse }, '),
};

const starter = exercise('observer').files;
const auction: Files = {
  ...starter,
  'auction.ts': `import type { BidPlaced } from './types';
type Listener = (event: BidPlaced) => void;
export class Auction {
  private listeners = new Set<Listener>();
  private leader?: { bidder: string; amount: number };
  get highest() { return this.leader?.amount ?? 0; }
  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  }
  bid(bidder: string, amount: number) {
    if (amount <= this.highest) throw new Error('low');
    const previousBidder = this.leader?.bidder;
    this.leader = { bidder, amount };
    for (const listener of [...this.listeners]) listener({ bidder, amount, previousBidder });
  }
}`,
  'main.ts': `import { Auction } from './auction';
import { Mailer } from './mailer';
import { Screen } from './screen';
import type { Output } from './types';
export function createAuction(output: Output) {
  const auction = new Auction();
  const screen = new Screen(output);
  const mailer = new Mailer(output);
  auction.subscribe((e) => screen.show(e.bidder, e.amount));
  auction.subscribe((e) => { if (e.previousBidder) mailer.outbid(e.previousBidder, e.amount); });
  return auction;
}`,
};
const auctionGuard: Files = {
  ...auction,
  'main.ts': auction['main.ts'].replace('  return', "  auction.subscribe((e) => { if (e.amount >= 1000) output(`guard: ${e.bidder} ${e.amount}`); });\n  return"),
};

describe('every exercise', () => {
  it.each(['ocp', 'strategy', 'observer'])('%s starter files have no type errors', (id) => {
    expect(typeErrors(exercise(id).files)).toEqual([]);
    expect(typeErrors(exercise(id, 'en').files)).toEqual([]);
  }, 30_000);
  it.each([['strategy', player, playerReverse], ['observer', auction, auctionGuard]] as const)('%s accepts a good solution in both phases', (id, first, second) => {
    expect(typeErrors(second)).toEqual([]);
    for (const locale of ['tr', 'en'] as const) {
      expect(failed(evaluate(exercise(id, locale), first, 1, undefined, locale))).toEqual([]);
      expect(failed(evaluate(exercise(id, locale), second, 2, first, locale))).toEqual([]);
      expect(evaluate(exercise(id, locale), first, 2, first, locale).passed).toBe(false);
    }
  }, 30_000);
});

describe('Strategy exercise', () => {
  const ex = exercise('strategy');
  it('rejects only the branching in the starter code', () => {
    expect(failed(evaluate(ex, ex.files, 1))).toEqual(['Mod adına göre dallanma yok']);
  });
  it('catches modes kept inside Player on the new request', () => {
    const inside = (extra = '') => ({ 'player.ts': player['modes.ts'].replace(/import.*\n/, '') + player['player.ts'].replace('private modes: Record<string, Mode>, first: string', '')
      .replace('this.mode = modes[first];', 'this.mode = order;').replace('this.modes[name]', `(({ order, 'repeat-all': repeatAll, 'repeat-one': repeatOne${extra} }) as Record<string, Mode>)[name]`),
      'main.ts': ex.files['main.ts'] });
    expect(failed(evaluate(ex, inside(), 1))).toEqual([]);
    const r = evaluate(ex, inside(', reverse: { next: repeatAll.previous, previous: repeatAll.next }'), 2, inside());
    expect(failed(r)).toEqual(['player.ts yeni istekte değişmedi']);
  });
});

describe('Observer exercise', () => {
  const ex = exercise('observer');
  const independent = ex.checks[0].name;
  it('keeps the starter behavior but asks for subscriptions and independence', () => {
    expect(failed(evaluate(ex, ex.files, 1))).toEqual([...ex.tests.slice(3).map((c) => c.name), independent]);
  });
  it('catches a dependency hidden behind another file', () => {
    const files = { ...auction, 'notify.ts': `export { Screen } from './screen';`, 'auction.ts': `import './notify';\n` + auction['auction.ts'] };
    const r = evaluate(ex, files, 1);
    expect(failed(r)).toEqual([independent]);
    expect(r.structure[0].detail).toMatch(/^screen\.ts: /);
  });
  it('catches listeners skipped by removing from the list while looping', () => {
    const files = { ...auction, 'auction.ts': auction['auction.ts'].replace('new Set<Listener>()', '[] as Listener[]').replace('.add(', '.push(')
      .replace('this.listeners.delete(listener)', 'this.listeners.splice(this.listeners.indexOf(listener), 1)').replace('[...this.listeners]', 'this.listeners') };
    expect(failed(evaluate(ex, files, 1))).toEqual([ex.tests[5].name]);
  });
});
