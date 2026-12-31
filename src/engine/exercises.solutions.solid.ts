import type { Files } from '../content/types';

/** Reference solutions, like the ones in exercises.solutions.ts. */
export const solidSolutions: Record<string, { first: Files; second: Files }> = {
  srp: {
    first: {
      'runLog.ts': `export interface Run { day: string; km: number }
export class RunLog {
  private runs: Run[] = [];
  get all(): readonly Readonly<Run>[] { return this.runs; }
  add(day: string, km: number) { this.runs.push({ day, km }); }
  total() { return this.runs.reduce((sum, run) => sum + run.km, 0); }
}
`,
      'screen.ts': `import type { Run } from './runLog';
export const toScreen = (runs: readonly Readonly<Run>[]) => runs.map((run) => \`\${run.day}: \${Math.round(run.km)} km\`);
`,
      'csv.ts': `import type { Run } from './runLog';
export const toCsv = (runs: readonly Readonly<Run>[]) => runs.map((run) => \`\${run.day},\${run.km}\`);
`,
      'main.ts': `import { toCsv } from './csv';
import { RunLog } from './runLog';
import { toScreen } from './screen';
export function createRunLog() {
  const log = new RunLog();
  return { log, screen: () => toScreen(log.all), csv: () => toCsv(log.all) };
}
`,
    },
    second: {
      'screen.ts': `import type { Run } from './runLog';
export function toScreen(runs: readonly Readonly<Run>[]) {
  const longest = Math.max(...runs.map((run) => run.km));
  const star = runs.findIndex((run) => run.km === longest);
  return runs.map((run, i) => \`\${run.day}: \${Math.round(run.km)} km\${i === star ? ' ★' : ''}\`);
}
`,
    },
  },
  lsp: {
    first: {
      'folders.ts': `export class Folder {
  constructor(readonly name: string, protected files: string[] = []) {}
  has(file: string) { return this.files.includes(file); }
}
export class WritableFolder extends Folder { write(file: string) { this.files.push(file); } }
`,
      'backup.ts': `interface Readable { readonly name: string; has(file: string): boolean }
interface Writable extends Readable { write(file: string): void }
export class Backup {
  constructor(private all: Readable[], private writable: Writable[]) {}
  save(file: string) {
    return this.writable.map((folder) => { folder.write(file); return folder.name; });
  }
  find(file: string) { return this.all.filter((folder) => folder.has(file)).map((folder) => folder.name); }
}
`,
      'main.ts': `import { Backup } from './backup';
import { Folder, WritableFolder } from './folders';
export function createBackup() {
  const disk = new WritableFolder('disk', ['cv.pdf']);
  const usb = new WritableFolder('usb');
  return new Backup([disk, new Folder('cd', ['song.mp3']), new Folder('archive', ['cv.pdf']), usb], [disk, usb]);
}
`,
    },
    second: {
      'main.ts': `import { Backup } from './backup';
import { Folder, WritableFolder } from './folders';
import { SharedFolder } from './shared';
export function createBackup() {
  const disk = new WritableFolder('disk', ['cv.pdf']);
  const usb = new WritableFolder('usb');
  return new Backup([disk, new Folder('cd', ['song.mp3']), new Folder('archive', ['cv.pdf']), usb, new SharedFolder()], [disk, usb]);
}
`,
    },
  },
  isp: {
    first: {
      'device.ts': `export interface Switchable { turnOff(): void }
export interface Lockable { lock(): void }
export interface BatteryPowered { readonly name: string; battery(): number }
`,
      'devices.ts': `import type { BatteryPowered, Lockable, Switchable } from './device';
import type { Output } from './types';
export class Lamp implements Switchable {
  constructor(private output: Output) {}
  turnOff() { this.output('lamp off'); }
}
export class Door implements Lockable, BatteryPowered {
  readonly name = 'door';
  constructor(private output: Output) {}
  lock() { this.output('door locked'); }
  battery() { return 15; }
}
export class Speaker implements Switchable, BatteryPowered {
  readonly name = 'speaker';
  constructor(private output: Output) {}
  turnOff() { this.output('speaker off'); }
  battery() { return 80; }
}
`,
      'nightMode.ts': `import type { BatteryPowered, Lockable, Switchable } from './device';
export class NightMode {
  constructor(private switchable: Switchable[], private lockable: Lockable[], private powered: BatteryPowered[]) {}
  start() {
    for (const device of this.switchable) device.turnOff();
    for (const device of this.lockable) device.lock();
  }
  lowBattery() { return this.powered.filter((device) => device.battery() < 20).map((device) => device.name); }
}
`,
      'main.ts': `import { Door, Lamp, Speaker } from './devices';
import { NightMode } from './nightMode';
import type { Output } from './types';
export function createNightMode(output: Output) {
  const door = new Door(output);
  const speaker = new Speaker(output);
  return new NightMode([new Lamp(output), speaker], [door], [door, speaker]);
}
`,
    },
    second: {
      'main.ts': `import { Door, Lamp, Speaker } from './devices';
import { NightMode } from './nightMode';
import { SmokeDetector } from './smoke';
import type { Output } from './types';
export function createNightMode(output: Output) {
  const door = new Door(output);
  const speaker = new Speaker(output);
  return new NightMode([new Lamp(output), speaker], [door], [door, speaker, new SmokeDetector()]);
}
`,
    },
  },
  dip: {
    first: {
      'notes.ts': `export interface Store { load(): string[]; save(lines: string[]): void }
export class Notes {
  constructor(private store: Store) {}
  add(text: string) {
    const clean = text.trim();
    if (clean) this.store.save([...this.store.load(), clean]);
  }
  all() { return this.store.load(); }
}
`,
      'main.ts': `import { DiskStore } from './diskStore';
import { Notes } from './notes';
import type { Output } from './types';
export const createNotes = (output: Output) => ({ notes: new Notes(new DiskStore(output)) });
`,
    },
    second: {
      'cloudStore.ts': `import type { Cloud } from './cloud';
import type { Store } from './notes';
export class CloudStore implements Store {
  constructor(private cloud: Cloud) {}
  load() { return this.cloud.get()?.split('\\n') ?? []; }
  save(lines: string[]) { this.cloud.put(lines.join('\\n')); }
}
`,
      'main.ts': `import { Cloud } from './cloud';
import { CloudStore } from './cloudStore';
import { DiskStore } from './diskStore';
import { Notes } from './notes';
import type { Output } from './types';
export const createNotes = (output: Output) => ({
  notes: new Notes(new DiskStore(output)),
  phone: new Notes(new CloudStore(new Cloud(output))),
});
`,
    },
  },
};
