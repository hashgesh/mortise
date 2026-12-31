import { mainRule, rename, translate } from './exercise.en';
import * as base from './exercises.antipatterns';
import type { Exercise } from './types';

export const spaghettiCode: Exercise = {
  ...base.spaghettiCodeExercise,
  title: 'Parking fee',
  brief: 'The fee is computed with ifs inside ifs. Electric cars should pay half, but for members that line is never reached. It is hard to tell which rule runs when. Make every rule a separate step, and let Parking apply the steps in order.',
  rules: ['Keep createParking() and fee({ hours, member, stamp, electric }) as they are.', 'The order: 8 per hour, the first hour is free for members, a stamp from the market takes 10 off but never below zero, an electric car pays half of what is left.', mainRule],
  files: translate(base.spaghettiCodeExercise.files),
  coreAdvice: 'You had to open Parking for a new rule. Go back to step 1 and try making the rules a list that is passed in from outside.',
  checks: [
    { ...base.spaghettiCodeExercise.checks[0], name: 'No if inside another if', detail: 'an if sits inside another if' },
    { ...base.spaghettiCodeExercise.checks[1], name: 'Parking does not know the rules one by one', detail: 'used inside parking.ts' },
  ],
  hints: [
    'Write the rules on paper, one below the other. Each is one sentence: “For members, take 8 off.” None of them is inside another.',
    'Make every rule a function of the same shape: it takes the visit and the fee so far, and returns the new fee. If the rule does not apply, it returns the fee as it is.',
    'Let Parking receive the list of rules in its constructor and apply them in order. main.ts decides on the list and its order.',
  ],
  tests: rename(base.spaghettiCodeExercise.tests, ['Three hours cost 24', 'The first hour is free for members', 'A stamp takes 10 off, never below zero', 'An electric car pays half', 'A member with an electric car gets both discounts', 'All discounts work together']),
  change: {
    request: 'Those who park at night should pay 20 at most.',
    detail: 'For visits with night: true, the fee must not go above 20 after all discounts. If it is less, it stays as it is.',
    tests: rename(base.spaghettiCodeExercise.change.tests, ['The fee stops at 20 at night', 'The limit comes after the discounts', 'There is no limit during the day']),
  },
  debrief: {
    title: 'The rules now read from top to bottom',
    paragraphs: [
      'The night rule became a single line at the end of the list. You did not have to think about which branch to put it in.',
      'Three short, flat ifs do not need a list; writing them one below the other is enough. A list pays off when rules grow in number or differ from place to place.',
    ],
  },
};

export const goldenHammer: Exercise = {
  ...base.goldenHammerExercise,
  title: 'Phone book',
  brief: 'The team is used to storing everything as text with commas, and did the same with the phone book. Looking up “Ann” gives the number of “Anna”, and people with a comma in their name get broken. Choose a structure that fits the job: Contacts should not search inside text.',
  rules: ['createPhoneBook() returns contacts. Keep add(name, number), phone(name) and names() as they are.', 'names() gives the names in the order they were added. For a name that is not in the book, phone() returns undefined.', mainRule],
  files: translate(base.goldenHammerExercise.files),
  coreAdvice: 'You had to open Contacts for a file format. Try producing the text of the file outside the phone book, with names() and phone().',
  checks: [{ ...base.goldenHammerExercise.checks[0], name: 'Contacts does not take text apart', detail: 'used inside contacts.ts' }],
  hints: [
    'What do you ask the phone book? “What is the number of this name?” You give a key and want its value.',
    'There is a ready-made structure for that: Map<string, string>. It also keeps the order in which things were added.',
    'set for add(), get for phone() and [...map.keys()] for names() are enough.',
  ],
  tests: rename(base.goldenHammerExercise.tests, ['Finds a number that was added', 'Names come in order', 'Returns undefined for a missing name', 'Ann and Anna are not mixed up', 'A name with a comma stays whole']),
  change: {
    request: 'We want to open the phone book in a spreadsheet.',
    detail: 'createPhoneBook must also return csv(). Every person is one line with the name in double quotes: "Smith, Ada",111. The lines are joined with “\\n”.',
    tests: rename(base.goldenHammerExercise.change.tests, ['csv() writes every person on a line', 'A name with a comma stays in one column']),
  },
  debrief: {
    title: 'Text with commas is now in the right place',
    paragraphs: [
      'Text with commas was not a bad tool, it was on the wrong job. For handing a file to another program, it is the best choice.',
      'Using the tool you know is fast. The warning sign is this: once you start writing code to cover the gaps of the tool, you most likely need a different one.',
    ],
  },
};

export const lavaFlow: Exercise = {
  ...base.lavaFlowExercise,
  title: 'The old alarm',
  brief: 'The Alarm class is full of old code that nobody dares to delete. One piece is a correction for summer time, which has since been abolished: it still runs and makes the alarm ring an hour late in summer. The tests guard the behavior, so relax and delete everything that is of no use.',
  rules: ['createAlarm() returns alarm. Keep ring(hour, month) as it is.', 'In every month, the alarm rings at the hour it was set to, with the sound “beep”.', mainRule],
  files: translate(base.lavaFlowExercise.files),
  coreAdvice: 'You had to open Alarm for the snooze. Snoozing is a calculation with time; try writing it as a small function in a separate file.',
  checks: [
    { ...base.lavaFlowExercise.checks[0], name: 'No old code is left in Alarm', detail: 'still inside alarm.ts' },
    { ...base.lavaFlowExercise.checks[1], name: 'Alarm does not depend on the old sounds', detail: 'alarm.ts depends on this file, directly or through another one' },
  ],
  hints: [
    'Ask one question about every piece: who calls this now? If nobody does, it can go.',
    'USE_OLD_SOUND is always false, so bell is never used. Delete the flag, the sound and the file oldSounds.ts together.',
    'legacyShift is called, but what it does is wrong now. The summer test shows it. Delete it too and use the hour as it is.',
  ],
  tests: rename(base.lavaFlowExercise.tests, ['Rings on time in winter', 'Rings on time in summer too', 'An alarm at 23 on a summer night rings at 23']),
  change: {
    request: 'We want a snooze button.',
    detail: 'createAlarm must also return snooze(time). It takes a time such as “07:00” and gives the time 10 minutes later: “07:10”. It must pass the full hour and midnight correctly.',
    tests: rename(base.lavaFlowExercise.change.tests, ['Snoozing adds 10 minutes', 'It passes the full hour', 'It passes midnight']),
  },
  debrief: {
    title: 'The “maybe we need it” code was not needed',
    paragraphs: [
      'A snooze was wanted in the end, but the old snoozeV1 was of no use: it added 5 minutes, and after 07:55 it said “07:60”.',
      'Nothing you delete is lost; it stays in the git history. Do two things before deleting: check that nobody calls it, and make sure there are tests that guard the behavior.',
    ],
  },
};

export const copyPasteProgramming: Exercise = {
  ...base.copyPasteProgrammingExercise,
  title: 'User name',
  brief: 'Three forms ask for a user name, and the rule was copied into all of them. Over time the copies drifted apart: the profile form allows 20 characters, the invite form does not remove spaces. Write the rule in one place and let the forms use it.',
  rules: ['createForms() returns signUp, profile and invite. Keep submit(name) as it is in all of them.', 'Spaces at both ends of the name are removed. If the rest is not between 3 and 15 characters long, the result is “Invalid name”.', mainRule],
  files: translate(base.copyPasteProgrammingExercise.files),
  coreAdvice: 'You had to open the forms when the rule changed. Go back to step 1 and try moving both the cleaning and the checking to a single function.',
  checks: [
    { ...base.copyPasteProgrammingExercise.checks[0], name: 'The forms do not write the rule themselves', detail: 'used inside forms.ts' },
    { ...base.copyPasteProgrammingExercise.checks[1], name: 'The limit is written in one place only', detail: 'the same limit is in more than one place' },
  ],
  hints: [
    'Put the three copies side by side. What should be the same, and what is really different? Only the last line differs.',
    'Write a single function in its own file: it takes the name and returns the clean version if it is valid, otherwise undefined.',
    'Two lines remain in a form: const clean = cleanName(name), then the message if there is a clean name, otherwise “Invalid name”.',
  ],
  tests: rename(base.copyPasteProgrammingExercise.tests, ['All three forms accept a valid name', 'All three forms reject a short name', 'All three forms reject 16 characters', '15 characters are still valid', 'All three forms remove spaces']),
  change: {
    request: 'User names should no longer contain spaces.',
    detail: 'Names with a space in the middle, such as “Ada Can”, must be “Invalid name” in all forms. Spaces at both ends are removed as before.',
    tests: rename(base.copyPasteProgrammingExercise.change.tests, ['A space in the middle is rejected in all forms', 'Spaces at both ends are still removed']),
  },
  debrief: {
    title: 'The rule changed, and so did a single file',
    paragraphs: [
      'You did not go through three forms, and there was no way to forget one.',
      'Not all code that looks alike is a copy. Ask this: when one changes, must the other change too? For the rule about user names, yes. For messages of two forms that happen to be the same, no.',
    ],
  },
};

export const singletonAddiction: Exercise = {
  ...base.singletonAddictionExercise,
  title: 'Darts club',
  brief: 'The club has two dartboards, but the score and the sounds live in single objects that can be reached from everywhere. When the player on the right throws, the score on the left goes up too. Even a new game starts with the old score. Let every game keep its own score and receive its sounds from outside.',
  rules: ['createBoards(output) returns left and right. Keep hit(points) and total as they are.', 'Every throw makes the sound “thud”, and a throw of 50 or more is followed by “cheer”.', mainRule],
  files: translate(base.singletonAddictionExercise.files),
  coreAdvice: 'You had to open Game for the silent board. Go back to step 1 and try receiving the sounds in the constructor.',
  checks: [{ ...base.singletonAddictionExercise.checks[0], name: 'Game does not reach for shared objects', detail: 'used inside game.ts' }],
  hints: [
    'Look at the two objects separately. Whose is the score? It belongs to the game. Whose are the sounds? They belong to the club; the game only uses them.',
    'Make the score a field of Game itself. You may not need the Score class anymore.',
    'Let Game receive the sounds in its constructor: new Game(sounds). Two games can share the same Sounds object, but main.ts creates it, so no static field is needed.',
  ],
  tests: rename(base.singletonAddictionExercise.tests, ['Throws are added up', 'A new game starts at zero', 'One board does not affect the other', 'Every throw makes a sound']),
  change: {
    request: 'The board in the library should be silent.',
    detail: 'createBoards must also return library. It counts the score as usual but makes no sound at all. The other two boards make sounds as before.',
    tests: rename(base.singletonAddictionExercise.change.tests, ['The library board counts in silence', 'The other boards keep making sounds']),
  },
  debrief: {
    title: 'Every game gets what it needs at the door',
    paragraphs: [
      'You did not change the sounds for the silent board, you gave that game silent ones. With a single shared object this was impossible: either all boards were silent or none.',
      'The first tests were also disturbing each other, because the score stayed between them. Tests that pass one by one but fail together are the most common sign of hidden shared objects.',
    ],
  },
};

export const prematureOptimization: Exercise = {
  ...base.prematureOptimizationExercise,
  title: 'Playlist',
  brief: 'Playlist stores the total length and the longest song separately “to be fast”. Nobody measured any slowness, and the list has a few hundred songs at most. But when a song is removed, the stored longest song stays out of date. Remove the stored copies and compute them when asked.',
  rules: ['createPlayer(output) returns playlist. Keep add(title, seconds), remove(title), length() and longest() as they are.', 'longest() gives the title of the longest song. With an empty list, it returns undefined.', mainRule],
  files: translate(base.prematureOptimizationExercise.files),
  coreAdvice: 'You had to open Playlist for the covers. Try writing the storing next to the thing that is slow.',
  checks: [{ ...base.prematureOptimizationExercise.checks[0], name: 'Playlist does not store what it can compute', detail: 'still inside playlist.ts' }],
  hints: [
    'The list of songs already knows everything. Both the total and the longest can be worked out from it.',
    'Add up with reduce for length(). For longest(), go through the list and find the longest one.',
    'Delete the two stored fields and the lines that update them. add() and remove() should only deal with the list.',
  ],
  tests: rename(base.prematureOptimizationExercise.tests, ['Lengths are added up', 'Finds the longest song', 'The length of a removed song is taken off', 'Finds the new longest song after a removal', 'An empty list has no longest song']),
  change: {
    request: 'Covers take 2 seconds to open. We measured it.',
    detail: 'covers.ts was added to your project. createPlayer must also return cover(title). When the cover of the same song is asked for again, it must not be loaded again.',
    files: translate(base.prematureOptimizationExercise.change.files!),
    tests: rename(base.prematureOptimizationExercise.change.tests, ['Returns the cover', 'The same cover is loaded once', 'Different covers are not mixed up']),
  },
  debrief: {
    title: 'Storing is not bad, storing without measuring is',
    paragraphs: [
      'This time you used the same technique in the right place: covers were measured to be slow, and because a cover does not change, the stored copy never goes out of date.',
      'Adding up a few hundred numbers takes far less than a millisecond. Storing had brought a real bug there, for a gain that nobody noticed.',
    ],
  },
};

export const anemicDomainModel: Exercise = {
  ...base.anemicDomainModelExercise,
  title: 'Gift card',
  brief: 'GiftCard only holds the balance and does not know how it may be spent. Every checkout writes the rule itself. The web shop forgot to check the balance, so the card goes below zero. Move the rule into the card: the card itself should refuse a payment that breaks it.',
  rules: ['createShop() returns card, till and web. Keep pay(amount) and card.balance as they are. The card starts with 100.', 'A payment above the balance throws an error and does not change the balance.', mainRule],
  files: translate(base.anemicDomainModelExercise.files),
  coreAdvice: 'You had to open the checkouts for a new rule of the card. Go back to step 1 and try moving the rule about spending to GiftCard.',
  checks: [{ ...base.anemicDomainModelExercise.checks[0], name: 'The checkouts do not touch the balance', detail: 'used inside checkouts.ts' }],
  hints: [
    'A checkout should not ask the card “what is your balance?” but say “spend 30”.',
    'Write a spend(amount) method in GiftCard. Checking and subtracting belong there.',
    'Make the balance impossible to change from outside: a private field and get balance(). Then there is no way around the rule.',
  ],
  tests: rename(base.anemicDomainModelExercise.tests, ['A payment at the till lowers the balance', 'A payment on the web lowers the balance', 'The till refuses too much', 'The web shop refuses too much', 'The whole balance can be spent']),
  change: {
    request: 'It should be possible to freeze a lost card.',
    detail: 'After card.freeze() is called, nobody can pay with it anywhere; payments throw an error. The balance stays on the card.',
    tests: rename(base.anemicDomainModelExercise.change.tests, ['A frozen card is refused everywhere', 'A frozen card keeps its balance']),
  },
  debrief: {
    title: 'The card guards its own rule',
    paragraphs: [
      'You wrote the rule about freezing only in the card, and both checkouts followed by themselves. If sales by phone are added tomorrow, they will too.',
      'Not every class needs behavior. Data that is only passed along, such as a response from a server, can stay a plain object. Data that has a rule should have it close by.',
    ],
  },
};

export const magicNumbers: Exercise = {
  ...base.magicNumbersExercise,
  title: 'Coffee machine',
  brief: 'When the water temperature was raised from 90 degrees to 95, every 90 in the code became 95. But one of them had nothing to do with the temperature: the machine asked for cleaning after every 90 cups. Give the numbers names, so that they never get mixed up again.',
  rules: ['createMachines() returns home. Keep brew(cups) and needsCleaning() as they are.', 'Per cup, 7 grams of coffee and 40 ml of water at 95 degrees. After 90 cups in total, cleaning is needed.', mainRule],
  files: translate(base.magicNumbersExercise.files),
  coreAdvice: 'You had to open CoffeeMachine for the numbers of a new machine. Go back to step 1 and try receiving the numbers by name in the constructor.',
  checks: [{ ...base.magicNumbersExercise.checks[0], name: 'Every number has a name', detail: 'number without a name' }],
  hints: [
    'Write what it is next to every number: grams, milliliters, degrees, cups. Those are your names.',
    'Put the unit in the name too: gramsPerCup, mlPerCup, celsius, cupsBeforeCleaning.',
    'These four are the settings of the machine. Gather them in a Settings interface and receive them in the constructor. main.ts gives the values for the home machine.',
  ],
  tests: rename(base.magicNumbersExercise.tests, ['The amounts for one cup are right', 'The temperature stays the same for three cups', 'No cleaning is needed at 89 cups', 'Cleaning is needed at 90 cups']),
  change: {
    request: 'We bought a big machine for the office.',
    detail: 'createMachines must also return office. Per cup, 9 grams of coffee and 60 ml of water at 92 degrees. It needs cleaning after 200 cups.',
    tests: rename(base.magicNumbersExercise.change.tests, ['The amounts of the office machine are right', 'The office machine needs cleaning at 200 cups', 'The home machine stays the same']),
  },
  debrief: {
    title: 'The numbers now say what they are',
    paragraphs: [
      'For the second machine, you only wrote four values with names. With celsius and cupsBeforeCleaning side by side, it is hard to mistake one for the other.',
      'Not every number needs a name. Starting at 0, adding 1 or dividing by two explains itself. And a name such as TWO = 2 explains nothing.',
    ],
  },
};
