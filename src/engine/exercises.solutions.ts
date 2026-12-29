import type { Files } from '../content/types';

/** Reference solutions for the tests: the files changed in each phase, on top of the previous ones. */
export const solutions: Record<string, { first: Files; second: Files }> = {
  'factory-method': {
    first: {
      'level.ts': `import type { Enemy, Output } from './types';
export abstract class Level {
  constructor(private output: Output) {}
  protected abstract createEnemy(): Enemy;
  start(count: number) {
    if (count < 1) throw new Error('count');
    let health = 0;
    for (let i = 1; i <= count; i++) {
      const enemy = this.createEnemy();
      this.output(\`spawn: \${enemy.name} \${i}\`);
      health += enemy.health;
    }
    return health;
  }
}
`,
      'levels.ts': `import { Bat, Wolf } from './enemies';
import { Level } from './level';
export class ForestLevel extends Level { protected createEnemy() { return new Wolf(); } }
export class CaveLevel extends Level { protected createEnemy() { return new Bat(); } }
`,
      'main.ts': `import { CaveLevel, ForestLevel } from './levels';
import type { Output } from './types';
export const createLevels = (output: Output) => ({ forest: new ForestLevel(output), cave: new CaveLevel(output) });
`,
    },
    second: {
      'desert.ts': `import { Level } from './level';
export class DesertLevel extends Level { protected createEnemy() { return { name: 'scorpion', health: 45 }; } }
`,
      'main.ts': `import { DesertLevel } from './desert';
import { CaveLevel, ForestLevel } from './levels';
import type { Output } from './types';
export const createLevels = (output: Output) => ({ forest: new ForestLevel(output), cave: new CaveLevel(output), desert: new DesertLevel(output) });
`,
    },
  },
  builder: {
    first: {
      'builder.ts': `import { Meeting } from './meeting';
export class MeetingBuilder {
  private length = 30;
  private place?: string;
  private isOnline = false;
  private isRecorded = false;
  private people: string[] = [];
  constructor(private title: string) {}
  minutes(n: number) { this.length = n; return this; }
  room(name: string) { this.place = name; return this; }
  online() { this.isOnline = true; return this; }
  recorded() { this.isRecorded = true; return this; }
  attendees(...names: string[]) { this.people.push(...names); return this; }
  build() {
    if (this.length < 1) throw new Error('minutes');
    if (!this.place && !this.isOnline) throw new Error('place');
    return new Meeting(this.title, this.length, this.place, this.isOnline, this.isRecorded, [...this.people]);
  }
}
`,
      'calendar.ts': `import { MeetingBuilder } from './builder';
export class Calendar {
  standup() { return new MeetingBuilder('Standup').minutes(15).online().attendees('Ada', 'Deniz').build(); }
  review() { return new MeetingBuilder('Review').minutes(60).room('A1').recorded().build(); }
}
`,
      'main.ts': `import { MeetingBuilder } from './builder';
import { Calendar } from './calendar';
export const createDesk = () => ({ calendar: new Calendar(), meeting: (title: string) => new MeetingBuilder(title) });
`,
    },
    second: {
      'meeting.ts': `export class Meeting {
  constructor(
    readonly title: string, readonly minutes: number, readonly room: string | undefined, readonly online: boolean,
    readonly recorded: boolean, readonly attendees: string[], readonly remind: number,
  ) {}
}
`,
      'builder.ts': `import { Meeting } from './meeting';
export class MeetingBuilder {
  private length = 30;
  private place?: string;
  private isOnline = false;
  private isRecorded = false;
  private people: string[] = [];
  private before = 10;
  constructor(private title: string) {}
  minutes(n: number) { this.length = n; return this; }
  room(name: string) { this.place = name; return this; }
  online() { this.isOnline = true; return this; }
  recorded() { this.isRecorded = true; return this; }
  attendees(...names: string[]) { this.people.push(...names); return this; }
  remind(n: number) { this.before = n; return this; }
  build() {
    if (this.length < 1) throw new Error('minutes');
    if (!this.place && !this.isOnline) throw new Error('place');
    return new Meeting(this.title, this.length, this.place, this.isOnline, this.isRecorded, [...this.people], this.before);
  }
}
`,
    },
  },
  singleton: {
    first: {
      'counter.ts': `export class Counter {
  private last = 0;
  next() { return ++this.last; }
}
`,
      'kiosk.ts': `import type { Counter } from './counter';
export class Kiosk {
  constructor(private name: string, private counter: Counter) {}
  take() { return \`\${this.name}-\${this.counter.next()}\`; }
}
`,
      'main.ts': `import { Counter } from './counter';
import { Kiosk } from './kiosk';
export function createBank() {
  const counter = new Counter();
  return { a: new Kiosk('A', counter), b: new Kiosk('B', counter) };
}
`,
    },
    second: {
      'main.ts': `import { Counter } from './counter';
import { Kiosk } from './kiosk';
export function createBank() {
  const counter = new Counter();
  return { a: new Kiosk('A', counter), b: new Kiosk('B', counter), vip: new Kiosk('V', new Counter()) };
}
`,
    },
  },
  adapter: {
    first: {
      'sender.ts': `export interface Sender { send(phone: string, text: string): boolean }
`,
      'reminders.ts': `import type { Sender } from './sender';
export class Reminders {
  constructor(private sender: Sender) {}
  appointment(phone: string, day: string) { return this.sender.send(phone, \`appointment \${day}\`); }
  overdue(phone: string, amount: number) { return this.sender.send(phone, \`overdue \${amount}\`); }
}
`,
      'smsAdapter.ts': `import type { Sender } from './sender';
import type { SmsGate } from './smsGate';
export class SmsAdapter implements Sender {
  constructor(private gate: SmsGate) {}
  send(phone: string, text: string) { return this.gate.dispatch({ to: phone.replace(/\\D/g, ''), body: text }).code === 0; }
}
`,
      'main.ts': `import { Reminders } from './reminders';
import { SmsAdapter } from './smsAdapter';
import { SmsGate } from './smsGate';
import type { Output } from './types';
export const createClinic = (output: Output) => ({ local: new Reminders(new SmsAdapter(new SmsGate(output))) });
`,
    },
    second: {
      'chatAdapter.ts': `import type { ChatHub } from './chatHub';
import type { Sender } from './sender';
export class ChatAdapter implements Sender {
  constructor(private hub: ChatHub) {}
  send(phone: string, text: string) { return this.hub.publish(phone.replace(/[^\\d+]/g, ''), [text]) === 'sent'; }
}
`,
      'main.ts': `import { ChatAdapter } from './chatAdapter';
import { ChatHub } from './chatHub';
import { Reminders } from './reminders';
import { SmsAdapter } from './smsAdapter';
import { SmsGate } from './smsGate';
import type { Output } from './types';
export const createClinic = (output: Output) => ({
  local: new Reminders(new SmsAdapter(new SmsGate(output))),
  abroad: new Reminders(new ChatAdapter(new ChatHub(output))),
});
`,
    },
  },
  decorator: {
    first: {
      'translator.ts': `import type { Output } from './types';
export interface Translates { translate(word: string): string }
const words: Record<string, string> = { cat: 'gato', house: 'casa', sun: 'sol' };
export class Translator implements Translates {
  constructor(private output: Output) {}
  translate(word: string) {
    this.output(\`lookup: \${word}\`);
    const found = words[word];
    if (found === undefined) throw new Error(word);
    return found;
  }
}
`,
      'wrappers.ts': `import type { Translates } from './translator';
export class Cached implements Translates {
  private known = new Map<string, string>();
  constructor(private inner: Translates) {}
  translate(word: string) {
    const found = this.known.get(word) ?? this.inner.translate(word);
    this.known.set(word, found);
    return found;
  }
}
export class Fallback implements Translates {
  constructor(private inner: Translates) {}
  translate(word: string) {
    try { return this.inner.translate(word); } catch { return word; }
  }
}
`,
      'main.ts': `import { Translator } from './translator';
import type { Output } from './types';
import { Cached, Fallback } from './wrappers';
export const createTranslators = (output: Output) => ({
  plain: new Translator(output),
  cached: new Cached(new Translator(output)),
  safe: new Fallback(new Cached(new Translator(output))),
});
`,
    },
    second: {
      'tidy.ts': `import type { Translates } from './translator';
export class Tidy implements Translates {
  constructor(private inner: Translates) {}
  translate(word: string) { return this.inner.translate(word.trim().toLowerCase()); }
}
`,
      'main.ts': `import { Tidy } from './tidy';
import { Translator } from './translator';
import type { Output } from './types';
import { Cached, Fallback } from './wrappers';
export const createTranslators = (output: Output) => ({
  plain: new Translator(output),
  cached: new Cached(new Translator(output)),
  safe: new Fallback(new Cached(new Translator(output))),
  tidy: new Tidy(new Fallback(new Cached(new Translator(output)))),
});
`,
    },
  },
};
