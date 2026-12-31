import type { Files } from '../content/types';

/** Reference solutions, like the ones in exercises.solutions.ts. */
export const antipatternSolutions: Record<string, { first: Files; second: Files }> = {
  'spaghetti-code': {
    first: {
      'rules.ts': `import type { Rule } from './parking';
export const member: Rule = (visit, fee) => (visit.member ? fee - 8 : fee);
export const stamp: Rule = (visit, fee) => (visit.stamp ? Math.max(0, fee - 10) : fee);
export const electric: Rule = (visit, fee) => (visit.electric ? fee / 2 : fee);
`,
      'parking.ts': `import type { Visit } from './types';
export type Rule = (visit: Visit, fee: number) => number;
export class Parking {
  constructor(private rules: Rule[]) {}
  fee(visit: Visit) { return this.rules.reduce((fee, rule) => rule(visit, fee), visit.hours * 8); }
}
`,
      'main.ts': `import { Parking } from './parking';
import { electric, member, stamp } from './rules';
export const createParking = () => new Parking([member, stamp, electric]);
`,
    },
    second: {
      'night.ts': `import type { Rule } from './parking';
export const night: Rule = (visit, fee) => (visit.night ? Math.min(20, fee) : fee);
`,
      'main.ts': `import { night } from './night';
import { Parking } from './parking';
import { electric, member, stamp } from './rules';
export const createParking = () => new Parking([member, stamp, electric, night]);
`,
    },
  },
  'golden-hammer': {
    first: {
      'contacts.ts': `export class Contacts {
  private phones = new Map<string, string>();
  add(name: string, phone: string) { this.phones.set(name, phone); }
  phone(name: string) { return this.phones.get(name); }
  names() { return [...this.phones.keys()]; }
}
`,
    },
    second: {
      'csv.ts': `import type { Contacts } from './contacts';
export const toCsv = (contacts: Contacts) => contacts.names().map((name) => \`"\${name}",\${contacts.phone(name)}\`).join('\\n');
`,
      'main.ts': `import { Contacts } from './contacts';
import { toCsv } from './csv';
export function createPhoneBook() {
  const contacts = new Contacts();
  return { contacts, csv: () => toCsv(contacts) };
}
`,
    },
  },
  'lava-flow': {
    first: {
      'alarm.ts': `export class Alarm {
  ring(hour: number, _month: number) { return \`\${String(hour).padStart(2, '0')}:00 beep\`; }
}
`,
    },
    second: {
      'snooze.ts': `const two = (n: number) => String(n).padStart(2, '0');
export function snooze(time: string) {
  const [hour, minute] = time.split(':').map(Number);
  const total = (hour * 60 + minute + 10) % (24 * 60);
  return \`\${two(Math.floor(total / 60))}:\${two(total % 60)}\`;
}
`,
      'main.ts': `import { Alarm } from './alarm';
import { snooze } from './snooze';
export const createAlarm = () => ({ alarm: new Alarm(), snooze });
`,
    },
  },
  'copy-paste-programming': {
    first: {
      'userName.ts': `export function cleanName(name: string) {
  const clean = name.trim();
  return clean.length >= 3 && clean.length <= 15 ? clean : undefined;
}
`,
      'forms.ts': `import { cleanName } from './userName';
class Form {
  constructor(private message: string) {}
  submit(name: string) {
    const clean = cleanName(name);
    return clean ? \`\${this.message} \${clean}\` : 'Invalid name';
  }
}
export class SignUpForm extends Form { constructor() { super('Welcome'); } }
export class ProfileForm extends Form { constructor() { super('Saved'); } }
export class InviteForm extends Form { constructor() { super('Invited'); } }
`,
    },
    second: {
      'userName.ts': `export function cleanName(name: string) {
  const clean = name.trim();
  return clean.length >= 3 && clean.length <= 15 && !clean.includes(' ') ? clean : undefined;
}
`,
    },
  },
  'singleton-addiction': {
    first: {
      'game.ts': `export interface Player { play(name: string): void }
export class Game {
  total = 0;
  constructor(private sounds: Player) {}
  hit(points: number) {
    this.total += points;
    this.sounds.play('thud');
    if (points >= 50) this.sounds.play('cheer');
  }
}
`,
      'sounds.ts': `import type { Output } from './types';
export class Sounds {
  constructor(private output: Output) {}
  play(name: string) { this.output(name); }
}
`,
      'main.ts': `import { Game } from './game';
import { Sounds } from './sounds';
import type { Output } from './types';
export function createBoards(output: Output) {
  const sounds = new Sounds(output);
  return { left: new Game(sounds), right: new Game(sounds) };
}
`,
    },
    second: {
      'main.ts': `import { Game } from './game';
import { Sounds } from './sounds';
import type { Output } from './types';
export function createBoards(output: Output) {
  const sounds = new Sounds(output);
  return { left: new Game(sounds), right: new Game(sounds), library: new Game({ play() {} }) };
}
`,
    },
  },
  'premature-optimization': {
    first: {
      'playlist.ts': `interface Song { title: string; seconds: number }
export class Playlist {
  private songs: Song[] = [];
  add(title: string, seconds: number) { this.songs.push({ title, seconds }); }
  remove(title: string) {
    const index = this.songs.findIndex((song) => song.title === title);
    if (index >= 0) this.songs.splice(index, 1);
  }
  length() { return this.songs.reduce((sum, song) => sum + song.seconds, 0); }
  longest() { return [...this.songs].sort((a, b) => b.seconds - a.seconds)[0]?.title; }
}
`,
    },
    second: {
      'savedCovers.ts': `import type { Covers } from './covers';
export class SavedCovers {
  private saved = new Map<string, string>();
  constructor(private covers: Covers) {}
  get(title: string) {
    let cover = this.saved.get(title);
    if (!cover) this.saved.set(title, (cover = this.covers.load(title)));
    return cover;
  }
}
`,
      'main.ts': `import { Covers } from './covers';
import { Playlist } from './playlist';
import { SavedCovers } from './savedCovers';
import type { Output } from './types';
export function createPlayer(output: Output) {
  const covers = new SavedCovers(new Covers(output));
  return { playlist: new Playlist(), cover: (title: string) => covers.get(title) };
}
`,
    },
  },
  'anemic-domain-model': {
    first: {
      'giftCard.ts': `export class GiftCard {
  private left = 100;
  get balance() { return this.left; }
  spend(amount: number) {
    if (amount > this.left) throw new Error('not enough');
    this.left -= amount;
  }
}
`,
      'checkouts.ts': `import type { GiftCard } from './giftCard';
export class Till {
  constructor(private card: GiftCard) {}
  pay(amount: number) { this.card.spend(amount); return \`till: \${amount}\`; }
}
export class WebShop {
  constructor(private card: GiftCard) {}
  pay(amount: number) { this.card.spend(amount); return \`web: \${amount}\`; }
}
`,
    },
    second: {
      'giftCard.ts': `export class GiftCard {
  private left = 100;
  private frozen = false;
  get balance() { return this.left; }
  freeze() { this.frozen = true; }
  spend(amount: number) {
    if (this.frozen) throw new Error('frozen');
    if (amount > this.left) throw new Error('not enough');
    this.left -= amount;
  }
}
`,
    },
  },
  'magic-numbers': {
    first: {
      'machine.ts': `export interface Settings { gramsPerCup: number; mlPerCup: number; celsius: number; cupsBeforeCleaning: number }
export class CoffeeMachine {
  private made = 0;
  constructor(private settings: Settings) {}
  brew(cups: number) {
    this.made += cups;
    const { gramsPerCup, mlPerCup, celsius } = this.settings;
    return \`\${cups * gramsPerCup} g, \${cups * mlPerCup} ml, \${celsius}°C\`;
  }
  needsCleaning() { return this.made >= this.settings.cupsBeforeCleaning; }
}
`,
      'main.ts': `import { CoffeeMachine } from './machine';
export const createMachines = () => ({
  home: new CoffeeMachine({ gramsPerCup: 7, mlPerCup: 40, celsius: 95, cupsBeforeCleaning: 90 }),
});
`,
    },
    second: {
      'main.ts': `import { CoffeeMachine } from './machine';
export const createMachines = () => ({
  home: new CoffeeMachine({ gramsPerCup: 7, mlPerCup: 40, celsius: 95, cupsBeforeCleaning: 90 }),
  office: new CoffeeMachine({ gramsPerCup: 9, mlPerCup: 60, celsius: 92, cupsBeforeCleaning: 200 }),
});
`,
    },
  },
};
