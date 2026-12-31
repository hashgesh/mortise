import type { Files } from '../content/types';

/** Reference solutions, like the ones in exercises.solutions.ts. */
export const moreSolutions: Record<string, { first: Files; second: Files }> = {
  bridge: {
    first: {
      'device.ts': `export interface Device { level(): number; change(by: number): void }
`,
      'devices.ts': `import type { Device } from './device';
export class Tv implements Device {
  private volume = 20;
  level() { return this.volume; }
  change(by: number) { this.volume += by; }
}
export class Radio implements Device {
  private knob = 2;
  level() { return this.knob * 10; }
  change(by: number) { this.knob += by / 10; }
}
`,
      'remotes.ts': `import type { Device } from './device';
export class Remote {
  constructor(protected device: Device) {}
  level() { return this.device.level(); }
  louder() { this.device.change(10); }
}
export class KidsRemote extends Remote {
  louder() { if (this.level() < 40) super.louder(); }
}
`,
      'main.ts': `import { Radio, Tv } from './devices';
import { KidsRemote, Remote } from './remotes';
export const createRemotes = () => ({ tv: new Remote(new Tv()), radio: new Remote(new Radio()), kidsTv: new KidsRemote(new Tv()), kidsRadio: new KidsRemote(new Radio()) });
`,
    },
    second: {
      'speakerDevice.ts': `import type { Device } from './device';
import { Speaker } from './speaker';
export class SpeakerDevice implements Device {
  private speaker = new Speaker();
  level() { return this.speaker.step * 5; }
  change(by: number) { for (let i = 0; i < by / 5; i++) this.speaker.up(); }
}
`,
      'main.ts': `import { Radio, Tv } from './devices';
import { KidsRemote, Remote } from './remotes';
import { SpeakerDevice } from './speakerDevice';
export const createRemotes = () => ({
  tv: new Remote(new Tv()), radio: new Remote(new Radio()), kidsTv: new KidsRemote(new Tv()), kidsRadio: new KidsRemote(new Radio()),
  speaker: new Remote(new SpeakerDevice()), kidsSpeaker: new KidsRemote(new SpeakerDevice()),
});
`,
    },
  },
  flyweight: {
    first: {
      'icons.ts': `import { Icon } from './icon';
import type { Output } from './types';
export class Icons {
  private loaded = new Map<string, Icon>();
  constructor(private output: Output) {}
  get(kind: string) {
    let icon = this.loaded.get(kind);
    if (!icon) this.loaded.set(kind, (icon = new Icon(kind, this.output)));
    return icon;
  }
}
`,
      'map.ts': `import type { Icon } from './icon';
interface Source { get(kind: string): Icon }
export class CityMap {
  private places: { icon: Icon; x: number; y: number }[] = [];
  constructor(private icons: Source) {}
  add(kind: string, x: number, y: number) { this.places.push({ icon: this.icons.get(kind), x, y }); }
  draw() { return this.places.map(({ icon, x, y }) => \`\${icon.name} \${x},\${y}\`); }
}
`,
      'main.ts': `import { Icons } from './icons';
import { CityMap } from './map';
import type { Output } from './types';
export const createMap = (output: Output) => new CityMap(new Icons(output));
`,
    },
    second: {
      'icons.ts': `import { Icon } from './icon';
import type { Output } from './types';
const known = ['tree', 'school', 'bus'];
export class Icons {
  private loaded = new Map<string, Icon>();
  constructor(private output: Output) {}
  get(kind: string) {
    const name = known.includes(kind) ? kind : 'pin';
    let icon = this.loaded.get(name);
    if (!icon) this.loaded.set(name, (icon = new Icon(name, this.output)));
    return icon;
  }
}
`,
    },
  },
  'chain-of-responsibility': {
    first: {
      'links.ts': `import type { Question } from './types';
export interface Link { ask(question: Question): string }
export class Agent implements Link {
  constructor(private name: string, private topics: string[], private next: Link) {}
  ask(question: Question) { return this.topics.includes(question.topic) ? this.name : this.next.ask(question); }
}
export class Manager implements Link { ask() { return 'manager'; } }
`,
      'support.ts': `import type { Link } from './links';
import type { Question } from './types';
export class Support {
  constructor(private first: Link) {}
  ask(question: Question) { return this.first.ask(question); }
}
`,
      'main.ts': `import { Agent, Manager } from './links';
import { Support } from './support';
export function createSupport() {
  const engineer = new Agent('engineer', ['bug', 'crash'], new Manager());
  const billing = new Agent('billing', ['invoice'], engineer);
  return new Support(new Agent('bot', ['password'], billing));
}
`,
    },
    second: {
      'onCall.ts': `import type { Link } from './links';
import type { Question } from './types';
export class OnCall implements Link {
  constructor(private next: Link) {}
  ask(question: Question) { return question.urgent ? 'on-call' : this.next.ask(question); }
}
`,
      'main.ts': `import { Agent, Manager } from './links';
import { OnCall } from './onCall';
import { Support } from './support';
export function createSupport() {
  const engineer = new Agent('engineer', ['bug', 'crash'], new Manager());
  const billing = new Agent('billing', ['invoice'], engineer);
  return new Support(new OnCall(new Agent('bot', ['password'], billing)));
}
`,
    },
  },
  command: {
    first: {
      'history.ts': `export interface Command { run(): void; undo(): void }
export class History {
  private done: Command[] = [];
  run(command: Command) { command.run(); this.done.push(command); }
  undo() { this.done.pop()?.undo(); }
}
`,
      'commands.ts': `import type { Command } from './history';
export interface Doc { text: string }
export class TypeText implements Command {
  constructor(private doc: Doc, private added: string) {}
  run() { this.doc.text += this.added; }
  undo() { this.doc.text = this.doc.text.slice(0, this.doc.text.length - this.added.length); }
}
export class EraseText implements Command {
  private erased = '';
  constructor(private doc: Doc, private count: number) {}
  run() {
    this.erased = this.doc.text.slice(-this.count);
    this.doc.text = this.doc.text.slice(0, -this.count);
  }
  undo() { this.doc.text += this.erased; }
}
`,
      'main.ts': `import { EraseText, TypeText, type Doc } from './commands';
import { History } from './history';
export function createEditor() {
  const doc: Doc = { text: '' };
  const history = new History();
  return {
    history,
    get text() { return doc.text; },
    type: (text: string) => history.run(new TypeText(doc, text)),
    erase: (count: number) => history.run(new EraseText(doc, count)),
    undo: () => history.undo(),
  };
}
`,
    },
    second: {
      'upper.ts': `import type { Doc } from './commands';
import type { Command } from './history';
export class UpperCase implements Command {
  private before = '';
  constructor(private doc: Doc) {}
  run() { this.before = this.doc.text; this.doc.text = this.before.toUpperCase(); }
  undo() { this.doc.text = this.before; }
}
`,
      'main.ts': `import { EraseText, TypeText, type Doc } from './commands';
import { History } from './history';
import { UpperCase } from './upper';
export function createEditor() {
  const doc: Doc = { text: '' };
  const history = new History();
  return {
    history,
    get text() { return doc.text; },
    type: (text: string) => history.run(new TypeText(doc, text)),
    erase: (count: number) => history.run(new EraseText(doc, count)),
    upper: () => history.run(new UpperCase(doc)),
    undo: () => history.undo(),
  };
}
`,
    },
  },
  interpreter: {
    first: {
      'rules.ts': `import type { Message } from './types';
export interface Rule { matches(message: Message): boolean }
export class From implements Rule {
  constructor(private name: string) {}
  matches(message: Message) { return message.from === this.name; }
}
export class Unread implements Rule { matches(message: Message) { return message.unread; } }
export class Not implements Rule {
  constructor(private rule: Rule) {}
  matches(message: Message) { return !this.rule.matches(message); }
}
export class And implements Rule {
  constructor(private rules: Rule[]) {}
  matches(message: Message) { return this.rules.every((rule) => rule.matches(message)); }
}
`,
      'parse.ts': `import { And, From, Not, Unread, type Rule } from './rules';
export function parse(query: string): Rule {
  const parts = query.split(' and ');
  if (parts.length > 1) return new And(parts.map(parse));
  if (query.startsWith('not ')) return new Not(parse(query.slice(4)));
  if (query.startsWith('from:')) return new From(query.slice(5));
  if (query === 'unread') return new Unread();
  throw new Error(query);
}
`,
      'inbox.ts': `import type { Rule } from './rules';
import type { Message } from './types';
export class Inbox {
  constructor(private messages: Message[], private parse: (query: string) => Rule) {}
  search(query: string) {
    const rule = this.parse(query);
    return this.messages.filter((message) => rule.matches(message)).map((message) => message.id);
  }
}
`,
      'main.ts': `import { Inbox } from './inbox';
import { parse } from './parse';
export function createInbox() {
  return new Inbox([
    { id: 1, from: 'ada', unread: true }, { id: 2, from: 'ada', unread: false },
    { id: 3, from: 'can', unread: true }, { id: 4, from: 'elif', unread: false },
  ], parse);
}
`,
    },
    second: {
      'or.ts': `import type { Rule } from './rules';
import type { Message } from './types';
export class Or implements Rule {
  constructor(private rules: Rule[]) {}
  matches(message: Message) { return this.rules.some((rule) => rule.matches(message)); }
}
`,
      'parse.ts': `import { Or } from './or';
import { And, From, Not, Unread, type Rule } from './rules';
export function parse(query: string): Rule {
  const options = query.split(' or ');
  if (options.length > 1) return new Or(options.map(parse));
  const parts = query.split(' and ');
  if (parts.length > 1) return new And(parts.map(parse));
  if (query.startsWith('not ')) return new Not(parse(query.slice(4)));
  if (query.startsWith('from:')) return new From(query.slice(5));
  if (query === 'unread') return new Unread();
  throw new Error(query);
}
`,
    },
  },
  iterator: {
    first: {
      'headlines.ts': `import type { Server } from './server';
export class Headlines implements Iterable<string> {
  constructor(private server: Server) {}
  *[Symbol.iterator]() {
    for (let number = 1; ; number++) {
      const page = this.server.page(number);
      if (page.length === 0) return;
      yield* page;
    }
  }
}
`,
      'digest.ts': `export class Digest {
  constructor(private headlines: Iterable<string>) {}
  first(count: number) {
    const found: string[] = [];
    for (const title of this.headlines) {
      found.push(title);
      if (found.length >= count) break;
    }
    return found;
  }
  find(word: string) {
    for (const title of this.headlines) if (title.includes(word)) return title;
    return undefined;
  }
}
`,
      'main.ts': `import { Digest } from './digest';
import { Headlines } from './headlines';
import { Server } from './server';
import type { Output } from './types';
export const createDigest = (output: Output) => new Digest(new Headlines(new Server(output)));
`,
    },
    second: {
      'chain.ts': `export class Chain implements Iterable<string> {
  constructor(private sources: Iterable<string>[]) {}
  *[Symbol.iterator]() { for (const source of this.sources) yield* source; }
}
`,
      'main.ts': `import { archive } from './archive';
import { Chain } from './chain';
import { Digest } from './digest';
import { Headlines } from './headlines';
import { Server } from './server';
import type { Output } from './types';
export const createDigest = (output: Output) => new Digest(new Chain([new Headlines(new Server(output)), archive]));
`,
    },
  },
  mediator: {
    first: {
      'projector.ts': `export class Projector {
  running = false;
  constructor(private changed: () => void) {}
  start() { this.running = true; this.changed(); }
  stop() { this.running = false; this.changed(); }
}
`,
      'curtain.ts': `export class Curtain {
  isOpen = true;
  constructor(private opened: () => void) {}
  open() { this.isOpen = true; this.opened(); }
  close() { this.isOpen = false; }
}
`,
      'room.ts': `import { Curtain } from './curtain';
import { Lamp } from './lamp';
import { Projector } from './projector';
export class Room {
  lamp = new Lamp();
  projector = new Projector(() => {
    this.lamp.lit = !this.projector.running;
    if (this.projector.running) this.curtain.close();
  });
  curtain = new Curtain(() => { if (this.projector.running) this.projector.stop(); });
}
`,
      'main.ts': `import { Room } from './room';
export const createRoom = () => new Room();
`,
    },
    second: {
      'room.ts': `import { AirCon } from './airCon';
import { Curtain } from './curtain';
import { Lamp } from './lamp';
import { Projector } from './projector';
export class Room {
  lamp = new Lamp();
  airCon = new AirCon();
  projector = new Projector(() => {
    this.lamp.lit = !this.projector.running;
    this.airCon.mode = this.projector.running ? 'quiet' : 'normal';
    if (this.projector.running) this.curtain.close();
  });
  curtain = new Curtain(() => { if (this.projector.running) this.projector.stop(); });
}
`,
    },
  },
  memento: {
    first: {
      'canvas.ts': `export class Canvas {
  color = 'black';
  width = 1;
  lines: string[] = [];
  draw(shape: string) { this.lines.push(\`\${this.color} \${shape} \${this.width}px\`); }
  save() { return { color: this.color, width: this.width, lines: [...this.lines] }; }
  restore(save: ReturnType<Canvas['save']>) { Object.assign(this, save); }
}
`,
      'history.ts': `import type { Canvas } from './canvas';
export class History {
  private saves: ReturnType<Canvas['save']>[] = [];
  constructor(private canvas: Canvas) {}
  save() { this.saves.push(this.canvas.save()); }
  undo() {
    const save = this.saves.pop();
    if (save) this.canvas.restore(save);
  }
}
`,
    },
    second: {
      'canvas.ts': `export class Canvas {
  color = 'black';
  width = 1;
  background = 'white';
  lines: string[] = [];
  draw(shape: string) { this.lines.push(\`\${this.color} \${shape} \${this.width}px\`); }
  save() { return { color: this.color, width: this.width, background: this.background, lines: [...this.lines] }; }
  restore(save: ReturnType<Canvas['save']>) { Object.assign(this, save); }
}
`,
    },
  },
  state: {
    first: {
      'state.ts': `export abstract class State {
  abstract readonly label: string;
  edit() { this.refuse(); }
  submit(): State { return this.refuse(); }
  approve(): State { return this.refuse(); }
  reject(): State { return this.refuse(); }
  private refuse(): never { throw new Error('not allowed: ' + this.label); }
}
`,
      'states.ts': `import { State } from './state';
export class Draft extends State {
  readonly label = 'Draft';
  edit() {}
  submit(): State { return new Review(); }
}
export class Review extends State {
  readonly label = 'In review';
  approve(): State { return new Published(); }
  reject(): State { return new Draft(); }
}
export class Published extends State { readonly label = 'Published'; }
`,
      'article.ts': `import type { State } from './state';
export class Article {
  text = '';
  constructor(private state: State) {}
  get label() { return this.state.label; }
  edit(text: string) { this.state.edit(); this.text = text; }
  submit() { this.state = this.state.submit(); }
  approve() { this.state = this.state.approve(); }
  reject() { this.state = this.state.reject(); }
}
`,
      'main.ts': `import { Article } from './article';
import { Draft } from './states';
export const createArticle = () => new Article(new Draft());
`,
    },
    second: {
      'states.ts': `import { State } from './state';
export class Draft extends State {
  readonly label = 'Draft';
  edit() {}
  submit(): State { return new Review(); }
}
export class Review extends State {
  readonly label = 'In review';
  approve(): State { return new SecondReview(); }
  reject(): State { return new Draft(); }
}
export class SecondReview extends State {
  readonly label = 'Second review';
  approve(): State { return new Published(); }
  reject(): State { return new Draft(); }
}
export class Published extends State { readonly label = 'Published'; }
`,
    },
  },
  'template-method': {
    first: {
      'program.ts': `import type { Output } from './types';
export abstract class Program {
  constructor(protected output: Output) {}
  run(rooms: string[]) {
    if (rooms.length === 0) return;
    this.output('leave dock');
    for (const room of rooms) this.clean(room);
    this.output('return to dock');
  }
  protected abstract clean(room: string): void;
}
`,
      'programs.ts': `import { Program } from './program';
export class Vacuum extends Program { protected clean(room: string) { this.output(\`vacuum \${room}\`); } }
export class Mop extends Program { protected clean(room: string) { this.output(\`mop \${room}\`); } }
`,
      'main.ts': `import { Mop, Vacuum } from './programs';
import type { Output } from './types';
export const createRobot = (output: Output) => ({ vacuum: new Vacuum(output), mop: new Mop(output) });
`,
    },
    second: {
      'air.ts': `import { Program } from './program';
export class Air extends Program {
  protected clean(room: string) {
    this.output(\`open filter \${room}\`);
    this.output(\`clean air \${room}\`);
  }
}
`,
      'main.ts': `import { Air } from './air';
import { Mop, Vacuum } from './programs';
import type { Output } from './types';
export const createRobot = (output: Output) => ({ vacuum: new Vacuum(output), mop: new Mop(output), air: new Air(output) });
`,
    },
  },
  visitor: {
    first: {
      'page.ts': `export interface Visitor<Result> {
  heading(title: string): Result;
  paragraph(body: string): Result;
  picture(file: string, caption: string): Result;
}
export interface Part { accept<Result>(visitor: Visitor<Result>): Result }
export class Heading implements Part {
  constructor(readonly title: string) {}
  accept<Result>(visitor: Visitor<Result>) { return visitor.heading(this.title); }
}
export class Paragraph implements Part {
  constructor(readonly body: string) {}
  accept<Result>(visitor: Visitor<Result>) { return visitor.paragraph(this.body); }
}
export class Picture implements Part {
  constructor(readonly file: string, readonly caption: string) {}
  accept<Result>(visitor: Visitor<Result>) { return visitor.picture(this.file, this.caption); }
}
export class Page {
  constructor(private parts: Part[]) {}
  accept<Result>(visitor: Visitor<Result>) { return this.parts.map((part) => part.accept(visitor)); }
}
`,
      'outputs.ts': `import type { Visitor } from './page';
export class Html implements Visitor<string> {
  heading(title: string) { return \`<h1>\${title}</h1>\`; }
  paragraph(body: string) { return \`<p>\${body}</p>\`; }
  picture(file: string, caption: string) { return \`<img src="\${file}" alt="\${caption}">\`; }
}
export class Plain implements Visitor<string> {
  heading(title: string) { return title.toUpperCase(); }
  paragraph(body: string) { return body; }
  picture(_file: string, caption: string) { return \`[\${caption}]\`; }
}
`,
      'main.ts': `import { Html, Plain } from './outputs';
import { Heading, Page, Paragraph, Picture } from './page';
export function createPage() {
  const page = new Page([new Heading('My cat'), new Paragraph('She sleeps all day'), new Picture('cat.png', 'A cat')]);
  return { page, html: () => page.accept(new Html()), plain: () => page.accept(new Plain()) };
}
`,
    },
    second: {
      'words.ts': `import type { Visitor } from './page';
const count = (text: string) => text.split(' ').length;
export class Words implements Visitor<number> {
  heading(title: string) { return count(title); }
  paragraph(body: string) { return count(body); }
  picture(_file: string, caption: string) { return count(caption); }
}
`,
      'main.ts': `import { Html, Plain } from './outputs';
import { Heading, Page, Paragraph, Picture } from './page';
import { Words } from './words';
export function createPage() {
  const page = new Page([new Heading('My cat'), new Paragraph('She sleeps all day'), new Picture('cat.png', 'A cat')]);
  return { page, html: () => page.accept(new Html()), plain: () => page.accept(new Plain()), words: () => page.accept(new Words()) };
}
`,
    },
  },
};
