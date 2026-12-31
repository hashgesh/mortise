import { mainRule, rename, translate } from './exercise.en';
import * as base from './exercises.solid';
import type { Exercise } from './types';

export const srp: Exercise = {
  ...base.srpExercise,
  title: 'Running log',
  brief: 'RunLog keeps the runs, prepares them for the screen and produces the text for a file. When rounding was added for the screen, the stored distances got rounded too, so the weekly total is wrong. Separate the three jobs: RunLog should only keep the runs and add them up.',
  rules: ['createRunLog() returns log, screen() and csv(). Keep log.add(day, km) and log.total() as they are.', 'On the screen, distances are rounded to whole numbers. The file and the total use the real value.', mainRule],
  files: translate(base.srpExercise.files),
  coreAdvice: 'A request for the screen made you open RunLog. Go back to step 1 and try moving the texts for the screen and the file out of RunLog.',
  checks: [{ ...base.srpExercise.checks[0], name: 'RunLog does not deal with the screen or the file', detail: 'used inside runLog.ts' }],
  hints: [
    'Ask who would make you change this file. There are three different people: one designs the screen, one reads the file, one wants the total.',
    'Write the texts for the screen and the file as functions in two separate files. Both take the list of runs and return text.',
    'Give RunLog a way to read the runs. Make the list readonly, so that nobody outside can change what is stored.',
  ],
  tests: rename(base.srpExercise.tests, ['The total adds up the real distances', 'The screen rounds the distance', 'The file has the real distance', 'Looking at the screen does not change the total', 'Looking at the screen does not change the file']),
  change: {
    request: 'Put a star next to the longest run on the screen.',
    detail: 'The line of the longest run must end with “ ★”: “Tue: 8 km ★”. In a tie, the first run gets the star. Real distances are compared, and the file does not change.',
    tests: rename(base.srpExercise.change.tests, ['The longest run gets a star', 'Real distances are compared', 'The star is not written to the file']),
  },
  debrief: {
    title: 'The screen changed, the records stayed put',
    paragraphs: [
      'While adding the star, you had no way to break the total or the file, because that code lives elsewhere.',
      'A single responsibility does not mean a single method. add() and total() stay together because both change for the same reason: how runs are kept.',
    ],
  },
};

export const lsp: Exercise = {
  ...base.lspExercise,
  title: 'Backup',
  brief: 'Backup copies a file to all folders. Some folders are read-only, yet they extend Folder and throw an error when write() is called. An if was added for the CD, but the archive was forgotten, so the backup stops halfway. A folder that cannot be written to should not promise that it can.',
  rules: ['createBackup() returns a Backup with save(file) and find(file). Both list the names of folders.', 'save() copies only to folders that can be written to. find() looks in all folders. Keep the order of the folders.', mainRule],
  files: translate(base.lspExercise.files),
  coreAdvice: 'You had to open Backup for a new folder. Go back to step 1 and try making writable folders a type of their own.',
  checks: [{ ...base.lspExercise.checks[0], name: 'Backup does not know the special folders', detail: 'used inside backup.ts' }],
  hints: [
    'Which promise can all folders really keep? Reading. Writing is a promise that only some of them can make.',
    'Leave only name and has() in Folder. Move write() to a WritableFolder that extends it. The write() methods that throw are no longer needed.',
    'Let Backup receive two lists: all folders to search, and those it can write to. main.ts knows which folder goes into which list.',
  ],
  tests: rename(base.lspExercise.tests, ['A file is searched for in all folders', 'The backup goes to every writable folder', 'A file that was backed up can be found', 'A file on the CD is found too']),
  change: {
    request: 'Search the folder my friend shared with me too.',
    detail: 'shared.ts was added to your project. Add this folder at the end. It can be searched but not written to, so it must not be part of the backup.',
    files: translate(base.lspExercise.change.files!),
    tests: rename(base.lspExercise.change.tests, ['The shared folder is searched too', 'The shared folder does not break the backup']),
  },
  debrief: {
    title: 'Every folder only promises what it can keep',
    paragraphs: [
      'Backup no longer looks at types. Had you tried to put the shared folder in the writable list, the editor would have warned you before the program ran.',
      'Stop when you leave a method empty in a subclass or make it throw. Most of the time the problem is not the subclass, but a parent class that promises too much.',
    ],
  },
};

export const isp: Exercise = {
  ...base.ispExercise,
  title: 'Night mode',
  brief: 'In this smart home, every device fulfills one big Device interface. The lamp is plugged in and has no battery, but it had to write battery() anyway and returned 0. So the phone warns that “the battery of the lamp is running out”. Split the interface into small parts, so that every device offers only what it can do.',
  rules: ['createNightMode(output) returns a NightMode with start() and lowBattery(). Keep both as they are.', 'start() first turns off what can be turned off, then locks what can be locked. lowBattery() lists the names of devices with a battery below 20.', mainRule],
  files: translate(base.ispExercise.files),
  coreAdvice: 'You had to open NightMode for a new device. Go back to step 1 and try giving it, for each job, only the devices that can do that job.',
  checks: [{ ...base.ispExercise.checks[0], name: 'NightMode does not ask for the big Device interface', detail: 'used inside nightMode.ts' }],
  hints: [
    'Every line of NightMode wants just one thing from a device: turn off, lock, or tell your battery.',
    'Write three small interfaces: Switchable, Lockable and BatteryPowered. A class can fulfill several: class Speaker implements Switchable, BatteryPowered.',
    'Let NightMode receive three separate lists. The same speaker can be in two of them, so put the devices in variables in main.ts first. Then delete the empty methods.',
  ],
  tests: rename(base.ispExercise.tests, ['The lamp and the speaker turn off, the door locks', 'The door has a low battery, the lamp has none', 'Asking for batteries turns nothing off']),
  change: {
    request: 'Keep an eye on the battery of the smoke detector too.',
    detail: 'smoke.ts was added to your project. The detector has nothing but a battery. It must appear at the end of the battery list, and night mode must leave it alone.',
    files: base.ispExercise.change.files,
    tests: rename(base.ispExercise.change.tests, ['The battery of the detector is listed too', 'Night mode leaves the detector alone']),
  },
  debrief: {
    title: 'The detector fitted in as it was',
    paragraphs: [
      'You did not even change the detector. In the old layout, you would have had to write empty turnOff() and lock() methods for it.',
      'Split interfaces by the code that uses them, not by the class that offers them. Methods that are always wanted together can stay in one interface; not every method needs its own.',
    ],
  },
};

export const dip: Exercise = {
  ...base.dipExercise,
  title: 'Notebook',
  brief: 'Notes decides by itself where notes are written: it creates a DiskStore inside. So it cannot save anywhere else and cannot be tried without touching the disk. Let it state its need as an interface, and pass the part that saves from outside.',
  rules: ['createNotes(output) returns notes. Keep notes.add(text) and notes.all() as they are.', 'Spaces at both ends are removed, and an empty note is not added.', mainRule],
  files: translate(base.dipExercise.files),
  coreAdvice: 'You had to open Notes for a new place to save. Go back to step 1 and try receiving the part that saves in the constructor.',
  checks: [{ ...base.dipExercise.checks[0], name: 'Notes does not know the disk', detail: 'notes.ts depends on this file, directly or through another one' }],
  hints: [
    'What Notes needs is not a disk but two promises: load() gives the lines, save(lines) keeps them.',
    'Write a Store interface with these two methods and put it next to Notes. Notes is the one stating the need, so the interface belongs to it.',
    'Let Notes receive a Store in its constructor. The line new DiskStore(output) moves to main.ts.',
  ],
  tests: rename(base.dipExercise.tests, ['Added notes come back in order', 'Spaces are removed and empty notes are not added', 'Every note is written to the disk']),
  change: {
    request: 'On the phone, notes should be saved to the cloud.',
    detail: 'cloud.ts was added to your project. createNotes must also return phone: a second notebook with the same rules that saves to the cloud. The cloud keeps a single text, so join the lines with “\\n”. While there is nothing yet, get() returns undefined.',
    files: base.dipExercise.change.files,
    tests: rename(base.dipExercise.change.tests, ['The phone writes notes to the cloud', 'An empty cloud has no notes', 'The two notebooks do not mix']),
  },
  debrief: {
    title: 'Notes states its need, the rest fits in',
    paragraphs: [
      'Notes used to depend on the disk. Now both the disk and the cloud fit the interface that Notes asks for. That is the dependency being “inverted”.',
      'Through the same door, a test could pass a store that lives in memory. But not every class needs an interface: you wrote no abstraction for trim(), because nobody wants to replace it.',
    ],
  },
};
