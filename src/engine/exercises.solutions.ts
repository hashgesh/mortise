import type { Files } from '../content/types';
import { solidSolutions } from './exercises.solutions.solid';
import { antipatternSolutions } from './exercises.solutions.antipatterns';
import { moreSolutions } from './exercises.solutions.more';

/** Reference solutions for the tests: the files changed in each phase, on top of the previous ones. */
export const solutions: Record<string, { first: Files; second: Files }> = {
  'abstract-factory': {
    first: {
      'styles.ts': `export interface Style { greeting(name: string): string; closing(): string }
export class Formal implements Style { greeting(name: string) { return \`Dear \${name},\`; } closing() { return 'Kind regards'; } }
export class Friendly implements Style { greeting(name: string) { return \`Hi \${name}!\`; } closing() { return 'See you there'; } }
`,
      'invitation.ts': `import type { Style } from './styles';
export class Invitation {
  constructor(private style: Style) {}
  invite(name: string) { return this.write(name, 'You are invited on Friday.'); }
  remind(name: string) { return this.write(name, 'Do not forget Friday.'); }
  private write(name: string, text: string) { return [this.style.greeting(name), text, this.style.closing()].join('\\n'); }
}
`,
      'main.ts': `import { Invitation } from './invitation';
import { Formal, Friendly } from './styles';
export const createInvitations = () => ({ formal: new Invitation(new Formal()), friendly: new Invitation(new Friendly()) });
`,
    },
    second: {
      'kids.ts': `import type { Style } from './styles';
export class Kids implements Style { greeting(name: string) { return \`Hey \${name}!!\`; } closing() { return 'Bring your toys'; } }
`,
      'main.ts': `import { Invitation } from './invitation';
import { Kids } from './kids';
import { Formal, Friendly } from './styles';
export const createInvitations = () => ({ formal: new Invitation(new Formal()), friendly: new Invitation(new Friendly()), kids: new Invitation(new Kids()) });
`,
    },
  },
  prototype: {
    first: {
      'card.ts': `export interface Card { title: string; copy(): Card }
`,
      'board.ts': `import type { Card } from './card';
export class Board {
  constructor(readonly cards: Card[]) {}
  duplicate(index: number) {
    const card = this.cards[index];
    if (!card) throw new Error('card');
    this.cards.splice(index + 1, 0, card.copy());
  }
}
`,
      'cards.ts': `import type { Card } from './card';
export class NoteCard implements Card {
  constructor(public title: string, public text: string) {}
  copy() { return new NoteCard(this.title, this.text); }
}
export interface Item { text: string; done: boolean }
export class ChecklistCard implements Card {
  constructor(public title: string, public items: Item[]) {}
  add(text: string) { this.items.push({ text, done: false }); }
  check(index: number) { this.items[index].done = true; }
  copy() { return new ChecklistCard(this.title, this.items.map((item) => ({ ...item }))); }
}
`,
    },
    second: {
      'poll.ts': `import type { Card } from './card';
export class PollCard implements Card {
  private counts = new Map<string, number>();
  constructor(public title: string, private options: string[]) {}
  vote(option: string) { if (this.options.includes(option)) this.counts.set(option, this.votes(option) + 1); }
  votes(option: string) { return this.counts.get(option) ?? 0; }
  copy() { return new PollCard(this.title, [...this.options]); }
}
`,
      'main.ts': `import { Board } from './board';
import { ChecklistCard, NoteCard } from './cards';
import { PollCard } from './poll';
export const createBoard = () => new Board([
  new NoteCard('Idea', 'Paint the door'),
  new ChecklistCard('Shopping', [{ text: 'Milk', done: false }, { text: 'Bread', done: false }]),
  new PollCard('Lunch', ['Soup', 'Pizza']),
]);
`,
    },
  },
  'god-object': {
    first: {
      'members.ts': `export class Members {
  private emails = new Map<string, string>();
  join(name: string, email: string) { if (this.emails.has(name)) throw new Error('exists'); this.emails.set(name, email); }
  email(name: string) { const email = this.emails.get(name); if (!email) throw new Error('member'); return email; }
}
`,
      'loans.ts': `export class Loans {
  private borrowers = new Map<string, string>();
  add(name: string, book: string) { if (this.borrowers.has(book)) throw new Error('taken'); this.borrowers.set(book, name); }
  end(book: string) {
    const name = this.borrowers.get(book);
    if (name === undefined) throw new Error('loan');
    this.borrowers.delete(book);
    return name;
  }
}
`,
      'fees.ts': `export class Fees {
  private debts = new Map<string, number>();
  debt(name: string) { return this.debts.get(name) ?? 0; }
  pay(name: string) { this.debts.delete(name); }
  charge(name: string, days: number) {
    const fee = Math.max(0, days - 14) * 2;
    if (fee > 0) this.debts.set(name, this.debt(name) + fee);
    return fee;
  }
}
`,
      'library.ts': `import type { Fees } from './fees';
import type { Loans } from './loans';
import type { Members } from './members';
import type { Output } from './types';
export class Library {
  constructor(private members: Members, private loans: Loans, private fees: Fees, private output: Output) {}
  join(name: string, email: string) { this.members.join(name, email); }
  borrow(name: string, book: string) {
    const email = this.members.email(name);
    if (this.fees.debt(name) > 0) throw new Error('debt');
    this.loans.add(name, book);
    this.output(\`mail to \${email}: enjoy \${book}\`);
  }
  giveBack(book: string, days: number) {
    const name = this.loans.end(book);
    const fee = this.fees.charge(name, days);
    if (fee > 0) this.output(\`mail to \${this.members.email(name)}: late fee \${fee}\`);
  }
  debt(name: string) { return this.fees.debt(name); }
  pay(name: string) { this.fees.pay(name); }
}
`,
      'main.ts': `import { Fees } from './fees';
import { Library } from './library';
import { Loans } from './loans';
import { Members } from './members';
import type { Output } from './types';
export const createLibrary = (output: Output) => new Library(new Members(), new Loans(), new Fees(), output);
`,
    },
    second: {
      'fees.ts': `export class Fees {
  private debts = new Map<string, number>();
  debt(name: string) { return this.debts.get(name) ?? 0; }
  pay(name: string) { this.debts.delete(name); }
  charge(name: string, days: number) {
    const fee = Math.min(20, Math.max(0, days - 14) * 2);
    if (fee > 0) this.debts.set(name, this.debt(name) + fee);
    return fee;
  }
}
`,
    },
  },
  composite: {
    first: {
      'item.ts': `export interface Item { hours(): number; outline(): string[] }
`,
      'items.ts': `import type { Item } from './item';
export class Task implements Item {
  constructor(private name: string, private time: number) {}
  hours() { return this.time; }
  outline() { return [\`\${this.name} \${this.time}h\`]; }
}
export class Group implements Item {
  constructor(private name: string, private items: Item[]) {}
  hours() { return this.items.reduce((total, item) => total + item.hours(), 0); }
  outline() { return [\`\${this.name} \${this.hours()}h\`, ...this.items.flatMap((item) => item.outline()).map((line) => '  ' + line)]; }
}
`,
      'plan.ts': `import type { Item } from './item';
export class Plan {
  constructor(private items: Item[]) {}
  hours() { return this.items.reduce((total, item) => total + item.hours(), 0); }
  outline() { return this.items.flatMap((item) => item.outline()); }
}
`,
    },
    second: {
      'milestone.ts': `import type { Item } from './item';
export class Milestone implements Item {
  constructor(private name: string) {}
  hours() { return 0; }
  outline() { return ['* ' + this.name]; }
}
`,
      'main.ts': `import { Group, Task } from './items';
import { Milestone } from './milestone';
import { Plan } from './plan';
export const createPlan = () => new Plan([
  new Task('Paint', 3),
  new Group('Kitchen', [new Task('Tiles', 5), new Group('Electric', [new Task('Cables', 4)])]),
  new Milestone('Handover'),
]);
`,
    },
  },
  facade: {
    first: {
      'boxOffice.ts': `import type { Mailer, Payments, Seats } from './services';
export class BoxOffice {
  constructor(private seats: Seats, private payments: Payments, private mailer: Mailer) {}
  sell(seat: string, card: string, email: string) {
    this.seats.hold(seat);
    if (!this.payments.charge(card, 200)) { this.seats.release(seat); return false; }
    this.mailer.send(email, seat);
    return true;
  }
}
`,
      'screens.ts': `import type { BoxOffice } from './boxOffice';
export class Web {
  constructor(private office: BoxOffice) {}
  buy(seat: string, card: string, email: string) { return this.office.sell(seat, card, email); }
}
export class Kiosk {
  constructor(private office: BoxOffice) {}
  buy(seat: string, card: string, email: string) { return this.office.sell(seat, card, email); }
}
`,
      'main.ts': `import { BoxOffice } from './boxOffice';
import { Kiosk, Web } from './screens';
import { Mailer, Payments, Seats } from './services';
import type { Output } from './types';
export function createTicketing(output: Output) {
  const office = new BoxOffice(new Seats(), new Payments(output), new Mailer(output));
  return { web: new Web(office), kiosk: new Kiosk(office) };
}
`,
    },
    second: {
      'boxOffice.ts': `import type { Points } from './points';
import type { Mailer, Payments, Seats } from './services';
export class BoxOffice {
  constructor(private seats: Seats, private payments: Payments, private mailer: Mailer, private points: Points) {}
  sell(seat: string, card: string, email: string) {
    this.seats.hold(seat);
    if (!this.payments.charge(card, 200)) { this.seats.release(seat); return false; }
    this.mailer.send(email, seat);
    this.points.add(email, 10);
    return true;
  }
}
`,
      'main.ts': `import { BoxOffice } from './boxOffice';
import { Points } from './points';
import { Kiosk, Web } from './screens';
import { Mailer, Payments, Seats } from './services';
import type { Output } from './types';
export function createTicketing(output: Output) {
  const office = new BoxOffice(new Seats(), new Payments(output), new Mailer(output), new Points(output));
  return { web: new Web(office), kiosk: new Kiosk(office) };
}
`,
    },
  },
  proxy: {
    first: {
      'archive.ts': `import type { Output } from './types';
const documents: Record<string, string> = { menu: 'Soup, Pizza', 'opening-hours': '9-18', 'private/salaries': 'Ada 100' };
export interface Documents { list(): string[]; read(name: string): string }
export class Archive implements Documents {
  constructor(private output: Output) {}
  list() { return Object.keys(documents); }
  read(name: string) {
    this.output(\`disk: \${name}\`);
    const text = documents[name];
    if (text === undefined) throw new Error('missing');
    return text;
  }
}
`,
      'guest.ts': `import type { Documents } from './archive';
const secret = (name: string) => name.startsWith('private/');
export class GuestArchive implements Documents {
  constructor(private inner: Documents) {}
  list() { return this.inner.list().filter((name) => !secret(name)); }
  read(name: string) {
    if (secret(name)) throw new Error('denied');
    return this.inner.read(name);
  }
}
`,
      'main.ts': `import { Archive } from './archive';
import { GuestArchive } from './guest';
import type { Output } from './types';
export function createArchives(output: Output) {
  const admin = new Archive(output);
  return { admin, guest: new GuestArchive(admin) };
}
`,
    },
    second: {
      'audit.ts': `import type { Documents } from './archive';
import type { Output } from './types';
export class AuditedArchive implements Documents {
  constructor(private inner: Documents, private output: Output) {}
  list() { return this.inner.list(); }
  read(name: string) { this.output(\`audit: \${name}\`); return this.inner.read(name); }
}
`,
      'main.ts': `import { Archive } from './archive';
import { AuditedArchive } from './audit';
import { GuestArchive } from './guest';
import type { Output } from './types';
export function createArchives(output: Output) {
  const admin = new Archive(output);
  return { admin, guest: new GuestArchive(admin), auditor: new AuditedArchive(admin, output) };
}
`,
    },
  },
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
  ...antipatternSolutions,
  ...moreSolutions,
  ...solidSolutions,
};
