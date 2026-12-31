import {
  abstractFactoryExercise as abstractFactoryBase, adapterExercise as adapterBase, builderExercise as builderBase, decoratorExercise as decoratorBase, factoryMethodExercise as factoryMethodBase,
  godObjectExercise as godObjectBase, observerExercise as observerBase, prototypeExercise as prototypeBase,
  compositeExercise as compositeBase, facadeExercise as facadeBase, proxyExercise as proxyBase, singletonExercise as singletonBase, strategyExercise as strategyBase,
} from './exercises';
import { ocp } from './ocp';
import { toEnglish } from './samples.en';
import type { Exercise, Files, TestCase } from './types';

const base = ocp.exercise!;
export const rename = (cases: TestCase[], names: string[]) => cases.map((c, i) => ({ ...c, name: names[i] ?? c.name }));

export const translate = (files: Files): Files => Object.fromEntries(Object.entries(files).map(([file, code]) => [file, toEnglish(code)]));

export const ocpExercise: Exercise = {
  ...base,
  title: 'Payment fees',
  brief: 'You inherited your team’s payment module. FeeCalculator computes the fees of three payment methods correctly, but every new method reopens this class. Prepare the code for new methods without breaking its behavior. When you are done, the product team will send a new request.',
  rules: [
    'Keep createFeeCalculator() and calculate(payment) as they are; the tests call them.',
    'You can add as many new files as you like.',
    'main.ts is where the parts are wired together, so you may change it in either step.',
  ],
  files: translate(base.files),
  coreAdvice: 'You had to open the working class to add a method. Go back to step 1 and try passing the list of methods in from outside.',
  checks: [{ ...base.checks[0], name: 'No branching on method names', detail: 'a single function tells several methods apart' }],
  hints: [
    'When a new payment method arrives, which lines change and which stay the same? Separate the ones that change.',
    'Every method answers the same question: “What is the fee for this amount?” Write that question as an interface.',
    'FeeCalculator should not know which methods exist. Let it receive the list in its constructor, and let main.ts build the list.',
  ],
  tests: rename(base.tests, ['Card: 3.20 for 100', 'Transfer: 1.50 regardless of amount', 'Wallet: 1.50 for 100', 'Wallet: fee is capped at 5', 'An unknown method throws an error']),
  change: {
    request: 'Let’s add crypto payments, it needs to ship this week.',
    detail: 'The method name is crypto. The fee is 1% of the amount, at least 2. The other methods must stay the same.',
    tests: rename(base.change.tests, ['Crypto: 10 for 1000', 'Crypto: fee is at least 2']),
  },
  debrief: {
    title: 'The structure you used is called Strategy',
    paragraphs: [
      'You put rules that do the same job in different ways behind a shared contract and chose from outside which one runs. This structure is known as Strategy, and it is one of the most common ways to achieve OCP.',
      'It has a price: more files and less direct reading. That price pays off if new methods really do arrive often. If there have been two methods for years, a switch is enough.',
    ],
  },
};

const strategyExercise: Exercise = {
  ...strategyBase,
  title: 'Music player',
  brief: 'Player supports three play modes, and the mode can change while music is playing. The rule of each mode lives in both next() and previous(), so a new mode opens two places at once. Gather all the rules of a mode in one place and leave Player unaware of the modes.',
  rules: [
    'Keep createPlayer(), current, setMode(mode), next() and previous() as they are; the tests call them.',
    'Changing the mode must not change the current track.',
    'main.ts is where the parts are wired together, so you may change it in either step.',
  ],
  files: translate(strategyBase.files),
  coreAdvice: 'You had to open Player to add a mode. Go back to step 1 and try passing the list of modes in from outside.',
  checks: [{ ...strategyBase.checks[0], name: 'No branching on mode names', detail: 'a single function tells several modes apart' }],
  hints: [
    'The two switches in next() and previous() always change together. Things that change together belong in one place.',
    'Every mode answers two questions: “Which track is next?” and “Which track is previous?” Write an interface with two methods that take the current position and the number of tracks and return the new position.',
    'Keep the current position in Player and let the modes hold no state. Player should receive the modes in its constructor, and main.ts should build the list.',
  ],
  tests: rename(strategyBase.tests, [
    'In order: moves forward and stops at the last track', 'In order: moves back and stops at the first track',
    'Repeat all: wraps around at both ends', 'Repeat one: stays on the same track',
    'The current track survives a mode change', 'An unknown mode throws an error',
  ]),
  change: {
    request: 'Listeners also want to play the list from the end to the start.',
    detail: 'The mode name is reverse. next() goes to the track before, previous() to the track after, and both wrap around at the ends. The other modes must stay the same.',
    tests: rename(strategyBase.change.tests, ['Reverse: next() goes backwards and wraps around', 'Reverse: previous() goes forwards and wraps around']),
  },
  debrief: {
    title: 'You gathered rules that change together in one object',
    paragraphs: [
      'Each mode is now a strategy: its next and previous rules sit side by side, so neither can be forgotten. Player only knows the current track. Because that state stayed in Player, switching the mode during playback is safe.',
      'If the modes themselves decided which mode comes next, this would be the State pattern. For a few rules with a single method, plain functions are enough instead of separate classes.',
    ],
  },
};

const observerExercise: Exercise = {
  ...observerBase,
  title: 'Auction',
  brief: 'Auction takes bids, then updates the screen in the hall and has an email sent to whoever was outbid. Every new team interested in bids adds another line to this class. Auction should only say “there is a new bid” without knowing who is listening.',
  rules: [
    'Keep createAuction(output), highest and bid(name, amount) as they are; the tests call them.',
    'Add auction.subscribe(listener). After every valid bid, the listener must receive a BidPlaced.',
    'subscribe must return a function that ends the subscription.',
    'main.ts is where the parts are wired together, so you may change it in either step.',
  ],
  files: translate(observerBase.files),
  coreAdvice: 'You had to open Auction to add a listener. Go back to step 1 and try subscribing the listeners in main.ts.',
  checks: [{ ...observerBase.checks[0], name: 'Auction does not know its listeners', detail: 'auction.ts depends on these files, directly or indirectly' }],
  hints: [
    'Split the lines in bid() in two: accepting the bid is Auction’s job, what happens afterwards is someone else’s.',
    'Let Auction keep a list of listeners. subscribe() adds to the list, and bid() ends by calling everyone on it with the same BidPlaced.',
    'Create Screen and Mailer in main.ts and subscribe them there. A listener may unsubscribe while it is being called, so loop over a copy of the list.',
  ],
  tests: rename(observerBase.tests, [
    'A bid appears on the screen', 'The person who was outbid gets an email', 'A low bid is rejected and nobody is notified',
    'A listener subscribed from outside receives the bid', 'A listener that unsubscribed is no longer notified',
    'A listener that leaves while being notified does not make the next one get skipped',
  ]),
  change: {
    request: 'The security team wants to see large bids immediately.',
    detail: 'For every bid of 1000 or more, write “guard: name amount” to output, for example guard: Ada 1000. The screen and email must stay the same.',
    tests: rename(observerBase.change.tests, ['Security: bids of 1000 or more are reported', 'Security: bids below 1000 are not reported']),
  },
  debrief: {
    title: 'Auction now only announces',
    paragraphs: [
      'The security team joined the flow without touching Auction. The announcing side knows neither how many listeners there are nor what kind; the connection is made only in main.ts.',
      'The price is that the flow can no longer be read in one file: to see what a bid causes, you have to look at the subscribers. A subscription that is never ended stays in memory, and relying on call order invites bugs. If there is a single receiver that never changes, a direct call is clearer.',
    ],
  },
};

export const mainRule = 'main.ts is where the parts are wired together, so you may change it in either step.';

const factoryMethodExercise: Exercise = {
  ...factoryMethodBase,
  title: 'Game levels',
  brief: 'Level starts a level: it creates the enemies one by one, announces them and adds up their health. This flow is the same in every level; only the enemy differs. But the choice of enemy is made in the middle of the flow. Keep the flow in Level and move the choice of enemy to subclasses.',
  rules: [
    'Keep createLevels(output), forest, cave and start(count) as they are; the tests call them.',
    'Every level must be a subclass of Level and create its own enemy.',
    mainRule,
  ],
  files: translate(factoryMethodBase.files),
  coreAdvice: 'You had to open Level to add a level. Go back to step 1 and try leaving the creation of enemies to a method that subclasses write.',
  checks: [
    { ...factoryMethodBase.checks[0], name: 'Level does not know the enemy types', detail: 'level.ts depends on this file, directly or indirectly' },
    { ...factoryMethodBase.checks[1], name: 'Levels are subclasses of Level', detail: 'at least two classes must extend Level' },
  ],
  hints: [
    'The only thing in start() that depends on the level is which enemy gets created. The rest never changes.',
    'Make Level abstract and give it a method without a body: protected abstract createEnemy(): Enemy. Let start() call it.',
    'Derive ForestLevel and CaveLevel from Level and write only createEnemy() in them. main.ts now creates these two classes.',
  ],
  tests: rename(factoryMethodBase.tests, [
    'Forest: wolves appear one by one', 'Forest: total health is 60 for 2 wolves', 'Cave: bats appear, total health is 30', 'A level does not start with zero enemies',
  ]),
  change: {
    request: 'We are adding a desert level with scorpions in it.',
    detail: 'createLevels must also return desert. The enemy is called scorpion and has 45 health. The other levels must stay the same.',
    tests: rename(factoryMethodBase.change.tests, ['Desert: scorpions appear', 'Desert: 2 scorpions have 90 health', 'Desert does not start with zero enemies either']),
  },
  debrief: {
    title: 'createEnemy() is a factory method',
    paragraphs: [
      'The flow is written once, in Level. The desert level inherited it, and the check for zero enemies came along for free. Subclasses answer a single question: “Who is the enemy?”',
      'Inheritance earns its place here because there is a shared flow that creates the object again and again. Without that flow, passing in a function that creates the enemy would be simpler.',
    ],
  },
};

const builderExercise: Exercise = {
  ...builderBase,
  title: 'Meeting planner',
  brief: 'Calendar opens ready-made meetings. Meeting takes six parameters, so you cannot tell which true means what in the calls. Meetings with no place or a duration of zero can also be created. Write a builder that creates a meeting in named steps, and move Calendar over to it.',
  rules: [
    'createDesk(), calendar.standup() and calendar.review() must give the same results.',
    'desk.meeting(title) must return a builder. Its steps are minutes(n), room(name), online(), recorded(), attendees(...names) and build().',
    'The duration is 30 minutes if not given. build() must throw if the duration is below 1, or if neither a room nor online was chosen.',
    mainRule,
  ],
  files: translate(builderBase.files),
  coreAdvice: 'You had to change the ready-made meetings to add an option. Go back to step 1 and try keeping the default values inside the builder.',
  checks: [{ ...builderBase.checks[0], name: 'Calendar does not create Meeting directly', detail: 'created with new in calendar.ts' }],
  hints: [
    'A builder is a small class that collects values. Each step sets one field and returns itself with return this; that is what makes the chain.',
    'Make the defaults the initial values of the fields: minutes 30, online false, recorded false. Put the checks in build().',
    'build() should create a new Meeting on every call and copy the list of attendees. Otherwise, using the builder further would change a meeting you already handed out.',
  ],
  tests: rename(builderBase.tests, [
    'Standup: 15 minutes, online, two people', 'Review: 60 minutes in room A1, recorded', 'Steps that are left out get default values',
    'Steps can be chained in any order', 'A meeting without a place cannot be created', 'The duration is at least 1 minute', 'A finished meeting does not change afterwards',
  ]),
  change: {
    request: 'Let’s add a reminder time to meetings.',
    detail: 'Add a remind(minutes) step to the builder and a remind field to the meeting. It is 10 minutes if not given, and the ready-made meetings get 10 too.',
    tests: rename(builderBase.change.tests, ['The reminder can be set', 'The reminder is 10 minutes if not given', 'Ready-made meetings also remind 10 minutes before']),
  },
  debrief: {
    title: 'The new option left existing calls alone',
    paragraphs: [
      'The calls now explain themselves, and an invalid meeting never exists. The reminder became one step and one default in the builder; Calendar never heard of it.',
      'In TypeScript, a single object parameter with defaults gives you most of the same benefit. A builder stands out when there are rules between the steps or the object is collected piece by piece.',
    ],
  },
};

const singletonExercise: Exercise = {
  ...singletonBase,
  title: 'Queue numbers',
  brief: 'Kiosks A and B in a bank must hand out numbers from the same queue. To achieve that, Counter was made a singleton and Kiosk reaches for it in secret. As a result the counter never resets, and a number taken by one test carries over to the next. Keep a single counter, but let main.ts ensure that instead of the class.',
  rules: [
    'Keep createBank(), a, b and take() as they are; the tests call them.',
    'A and B must share the same counter.',
    'The queue must start from 1 every time createBank() is called.',
    mainRule,
  ],
  files: translate(singletonBase.files),
  coreAdvice: 'You had to open Kiosk to add the VIP kiosk. Go back to step 1 and try passing the counter to Kiosk through its constructor.',
  checks: [{ ...singletonBase.checks[0], name: 'Kiosk does not reach for the counter in secret', detail: 'kiosk.ts reaches for a global object' }],
  hints: [
    'Kiosk needs the counter, but it does not have to find it. Let it ask for what it needs in its constructor.',
    'Remove the static instance, getInstance() and the private constructor from Counter, leaving an ordinary class.',
    'Create one Counter in createBank() and give the same one to both kiosks. That line is now what makes it single.',
  ],
  tests: rename(singletonBase.tests, ['A and B hand out numbers from the same queue', 'A new bank starts from 1', 'Numbers from an earlier bank do not carry over']),
  change: {
    request: 'VIP customers should wait in their own queue.',
    detail: 'createBank must also return vip. Its name is V, and its queue is separate from A and B and starts from 1: V-1, V-2.',
    tests: rename(singletonBase.change.tests, ['VIP uses its own queue', 'VIP does not advance the queue of A and B']),
  },
  debrief: {
    title: 'Being single became a decision of the setup, not the class',
    paragraphs: [
      'A and B still share one counter. When VIP needed a second one, a line in main.ts was enough. Had Counter stayed a singleton, this request would have meant rewriting the class.',
      '“There will only ever be one of these” is usually true for today. If you do not write that decision into the class, changing it tomorrow stays cheap, and tests do not affect each other.',
    ],
  },
};

const adapterExercise: Exercise = {
  ...adapterBase,
  title: 'Appointment reminders',
  brief: 'Reminders sends messages to patients through the SmsGate library. The library wants the number as digits only and returns the result as a code. These details are repeated in every method. Write a simple contract for Reminders and let an adapter translate it for the library.',
  rules: [
    'Keep createClinic(output), local, appointment(phone, day) and overdue(phone, amount) as they are.',
    'smsGate.ts is an external library and cannot be changed.',
    mainRule,
  ],
  files: translate(adapterBase.files),
  coreAdvice: 'You had to open Reminders to add a provider. Go back to step 1 and try passing in whatever sends the messages from outside.',
  checks: [
    { ...adapterBase.checks[0], name: 'Reminders does not know the library', detail: 'reminders.ts depends on this file, directly or indirectly' },
    { ...adapterBase.checks[1], name: 'The external library was not changed', detail: 'this file is not ours, restore it' },
  ],
  hints: [
    'All that Reminders really needs is: “send this text to this number and tell me if it went out.”',
    'Write that as an interface: send(phone: string, text: string): boolean. Let Reminders receive it in its constructor.',
    'Write an adapter that wraps SmsGate. Stripping the number down to digits and checking code === 0 should happen only there. main.ts connects the two.',
  ],
  tests: rename(adapterBase.tests, ['The appointment message is sent', 'The overdue payment message is sent', 'A bad number returns false and sends nothing']),
  change: {
    request: 'Let’s write to patients abroad through ChatHub.',
    detail: 'The file chatHub.ts was added to your project; it is an external library too. createClinic must also return abroad, which sends through ChatHub. local must stay the same.',
    files: translate(adapterBase.change.files!),
    tests: rename(adapterBase.change.tests, ['Abroad: the message goes through ChatHub', 'Abroad: overdue payments are sent too', 'Abroad: a bad number returns false']),
  },
  debrief: {
    title: 'Each library’s quirks stayed in its own adapter',
    paragraphs: [
      'One wants digits and returns codes, the other wants a + and returns text. Reminders knows none of this; it only says “send”. A second library simply meant a second adapter.',
      'This worked because you wrote the contract for your own needs, not for the library. Had you made dispatch({ to, body }) the contract, you would have forced ChatHub to behave like SmsGate.',
    ],
  },
};

const decoratorExercise: Exercise = {
  ...decoratorBase,
  title: 'Dictionary',
  brief: 'Translator first gained a cache, then a fallback: for an unknown word it returns the word itself instead of an error. Each feature added a flag and a few branches. Let Translator only translate, and move every feature to a separate wrapper that fulfills the same contract.',
  rules: [
    'Keep createTranslators(output), plain, cached, safe and translate(word) as they are.',
    'safe uses both the cache and the fallback.',
    mainRule,
  ],
  files: translate(decoratorBase.files),
  coreAdvice: 'You had to open Translator to add a feature. Go back to step 1 and try moving the features to separate classes that wrap it.',
  checks: [{ ...decoratorBase.checks[0], name: 'Translator only translates', detail: 'translator.ts still carries extra features' }],
  hints: [
    'Write the contract first: translate(word: string): string. Both Translator and the wrappers should fulfill it.',
    'A wrapper receives the one inside through its constructor and leaves the work to it. The cache looks at its own records first and asks the one inside only if needed.',
    'The fallback calls the one inside with try/catch. Stack them in main.ts: safe = fallback(cache(translator)).',
  ],
  tests: rename(decoratorBase.tests, [
    'plain: translates a word', 'plain: looks in the dictionary every time', 'plain and cached: an unknown word throws an error',
    'cached: looks up the same word once', 'safe: returns an unknown word as it is', 'safe: uses the cache for a known word',
  ]),
  change: {
    request: 'It should also work when users type “ Cat ”.',
    detail: 'createTranslators must also return tidy. It does everything safe does, but first trims the word and makes it lowercase. “ Cat ” and “cat” together must cause only one lookup.',
    tests: rename(decoratorBase.change.tests, [
      'tidy: fixes spaces and capital letters', 'tidy: looks up “ Cat ” and “cat” once', 'tidy: returns an unknown word in its tidied form', 'safe still does not fix capital letters',
    ]),
  },
  debrief: {
    title: 'You stacked the features',
    paragraphs: [
      'Each wrapper does one job and all of them fulfill the same contract. For tidy you did not touch Translator; you added one more layer.',
      'The order mattered: if tidying were not outside the cache, “ Cat ” and “cat” would be stored separately. As layers pile up, keep it visible in main.ts which order was chosen and why.',
    ],
  },
};

const abstractFactoryExercise: Exercise = {
  ...abstractFactoryBase,
  title: 'Invitations',
  brief: 'Invitation writes invitations and reminders in two styles: formal and friendly. The greeting and the closing must come from the same style, but every part asks for the style again. The reminder forgot to ask: a friendly greeting ends with a formal closing. Get the parts that belong together from one place, so that Invitation does not know the name of the style.',
  rules: [
    'Keep createInvitations(), formal, friendly, invite(name) and remind(name) as they are; the tests call them.',
    'The greeting and the closing of a style must come together, from a single object.',
    mainRule,
  ],
  files: translate(abstractFactoryBase.files),
  coreAdvice: 'You had to open Invitation to add a style. Go back to step 1 and try receiving the object that provides both the greeting and the closing from outside.',
  checks: [{ ...abstractFactoryBase.checks[0], name: 'No branching on style names', detail: 'a single function tells several styles apart' }],
  hints: [
    'A style answers two questions together: “How do I greet?” and “How do I finish?” The two answers must never be separated.',
    'Write an interface with two methods: greeting(name) and closing(). Add a class that fulfills it for each style.',
    'Let Invitation receive this object in its constructor, and let both invite() and remind() ask it for the parts. main.ts decides which style to pass in.',
  ],
  tests: rename(abstractFactoryBase.tests, [
    'Formal invitation: formal greeting and closing', 'Friendly invitation: friendly greeting and closing',
    'A formal reminder ends formally', 'A friendly reminder ends in a friendly way',
  ]),
  change: {
    request: 'We also want invitations for children’s parties.',
    detail: 'createInvitations must also return kids. The greeting is “Hey Ada!!” and the closing is “Bring your toys”. The other styles must stay the same.',
    tests: rename(abstractFactoryBase.change.tests, ['Kids’ invitation: greeting and closing match', 'Kids’ reminder: greeting and closing match']),
  },
  debrief: {
    title: 'Your style object is an abstract factory',
    paragraphs: [
      'The style is chosen once, in main.ts. Because the greeting and the closing come from the same object, they can no longer be mixed up. That is also why the bug in the reminder went away.',
      'The parts here are short texts, so returning text was enough. If the parts had behavior of their own, the methods would return objects instead. The price is the same: adding a third part to the invitation means opening every style.',
    ],
  },
};

const prototypeExercise: Exercise = {
  ...prototypeBase,
  title: 'Task board',
  brief: 'Cards on the board can be duplicated. To do that, Board checks the type of the card and copies its fields one by one. The checklist also has a bug: checking an item in the copy checks it in the original too. Give the job of copying to the cards themselves, so that Board does not know the card types.',
  rules: [
    'Keep createBoard(), cards and duplicate(index) as they are; the tests use them.',
    'The copy goes right after the original and is independent of it.',
    mainRule,
  ],
  files: translate(prototypeBase.files),
  coreAdvice: 'You had to open Board to add a card. Go back to step 1 and try asking the cards for their own copies.',
  checks: [{ ...prototypeBase.checks[0], name: 'Board does not know the card types', detail: 'board.ts depends on this file, directly or through another one' }],
  hints: [
    'Who knows best how to copy a card? The class that already knows its fields.',
    'Write a small interface in a separate file: title and copy(). Each card returns a new one of itself from copy(), and Board knows only this interface.',
    '[...items] makes a new list, but the items in it are still shared. Copy the items too: items.map((item) => ({ ...item })).',
  ],
  tests: rename(prototypeBase.tests, [
    'The copy goes right after the original', 'A note is copied with all its fields', 'Changing the copied note leaves the original alone',
    'An item added to the copy is not in the original', 'An item checked in the copy is not checked in the original',
    'A checked item is still checked in the copy', 'A card that does not exist cannot be duplicated',
  ]),
  change: {
    request: 'Let’s add a poll card to the board.',
    detail: 'createBoard must put a poll titled “Lunch” in third place, with the options Soup and Pizza. vote(option) adds a vote, votes(option) returns the number of votes. A duplicated poll has the same options, but its votes start from zero.',
    tests: rename(prototypeBase.change.tests, ['Poll: votes are counted', 'The copy of a poll starts with no votes', 'A vote for the copy does not reach the original']),
  },
  debrief: {
    title: 'Every card became its own prototype',
    paragraphs: [
      'Board now only calls copy(). You did not touch it for the poll; even a special rule such as resetting the votes stayed inside the poll.',
      'The bug with the checkmarks came from the depth of the copy. The list was copied, but the items in it were shared. When you write a copy, ask of every field: “Can this change later?” If it can, copy it too.',
    ],
  },
};

const godObjectExercise: Exercise = {
  ...godObjectBase,
  title: 'Library',
  brief: 'Library does everything: it keeps the members, lends the books, calculates late fees and writes emails. The code works, but even a small change to the fees means reading the whole class. Give every piece of data and every rule an owner. Library should only run the flow.',
  rules: [
    'Keep createLibrary(output), join, borrow, giveBack, debt and pay as they are; the tests call them.',
    'Library must not hold its own data: members, loans and debts belong in other classes.',
    mainRule,
  ],
  files: translate(godObjectBase.files),
  coreAdvice: 'You had to open Library to change the fee. Go back to step 1 and try moving the fee calculation to a class of its own.',
  checks: [{ ...godObjectBase.checks[0], name: 'Library does not hold its own data', detail: 'created with new inside library.ts' }],
  hints: [
    'Look at the fields: which methods use which field together? A field moves along with the code that uses it.',
    'Three small classes appear: Members (the emails), Loans (who has which book) and Fees (the late rule and the debts). You can separate writing emails too.',
    'Do not move everything at once. Take Fees out first, run the tests, then go on to the next one. Library receives these objects in its constructor, and main.ts creates them.',
  ],
  tests: rename(godObjectBase.tests, [
    'A member who borrows a book gets an email', 'Someone who is not a member cannot borrow', 'The same member cannot join twice',
    'A book that someone else has cannot be borrowed', 'A book returned on time is free', '3 days late adds a debt of 6',
    'A member in debt cannot borrow until they pay', 'A book that is not on loan cannot be returned',
  ]),
  change: {
    request: 'Members complain about high fees, let’s set a limit.',
    detail: 'The late fee must be at most 20 per book. The email must show the limited fee too. With several late books, the debts still add up.',
    tests: rename(godObjectBase.change.tests, ['A book returned after 60 days adds a debt of 20', 'The limit is per book: two books make 40']),
  },
  debrief: {
    title: 'Library now only runs the flow',
    paragraphs: [
      'The limit changed one small class. Because you did not touch the members or the loans, you could not break them.',
      'In a real project, do not do this in a day. Move one part at a time, let the old class delegate to it, and go on while the tests are green. Library still knows everyone, but it holds no data and does no calculations. That is normal for a class that runs a flow.',
    ],
  },
};

const compositeExercise: Exercise = {
  ...compositeBase,
  title: 'Work plan',
  brief: 'Plan holds the work for renovating a house: single tasks and groups of tasks. To add up the hours and print the outline, it checks the type of every item and can only go two levels down. The electric group inside the kitchen group is not counted. Use a task and a group the same way, so that Plan does not know the difference.',
  rules: [
    'Keep createPlan(), hours() and outline() as they are; the tests call them.',
    'In the outline, every level is indented by two spaces, and a group shows its total hours.',
    mainRule,
  ],
  files: translate(compositeBase.files),
  coreAdvice: 'You had to open Plan to add an item. Go back to step 1 and try asking the items themselves for their hours and outline.',
  checks: [{ ...compositeBase.checks[0], name: 'Plan does not know the item types', detail: 'plan.ts depends on this file, directly or through another one' }],
  hints: [
    'Plan asks two questions: “How many hours?” and “What do you look like?” Both a task and a group can answer them.',
    'Write an interface in a separate file: hours(): number and outline(): string[]. A Task gives its own answer, a Group asks its contents.',
    'The outline of a Group is its own line, then the lines of its contents, each with two spaces in front. In nested groups the spaces add up by themselves.',
  ],
  tests: rename(compositeBase.tests, ['The total counts every level', 'A single task shows its hours in the outline', 'A group shows its total hours', 'Every inner level is indented by two spaces']),
  change: {
    request: 'Let’s add milestones to the plan.',
    detail: 'Put a milestone named “Handover” at the very end of the plan. It takes 0 hours and appears as “* Handover” in the outline. The other lines must stay the same.',
    tests: rename(compositeBase.change.tests, ['The milestone is at the end of the outline', 'The milestone does not change the total hours']),
  },
  debrief: {
    title: 'A task and a group answer the same questions',
    paragraphs: [
      'Plan no longer knows how many levels there are. That is why the electric work deep inside was counted without extra code.',
      'A milestone is neither a task nor a group, but it could join the plan because it answers both questions. Notice how small you kept the interface: a method such as add() would have meant nothing for a single task.',
    ],
  },
};

const facadeExercise: Exercise = {
  ...facadeBase,
  title: 'Ticket sales',
  brief: 'Tickets are sold on the website and at a kiosk. Both screens wrote the same steps for themselves: hold the seat, charge the card, send the ticket. The website forgot something: when the card is declined, it does not release the seat, and that seat can never be sold again. Gather the steps in one place, so that the screens only ask for a ticket.',
  rules: [
    'Keep createTicketing(output), web, kiosk and buy(seat, card, email) as they are; the tests call them.',
    'buy() returns true if the ticket was sold and false if the card was declined.',
    mainRule,
  ],
  files: translate(facadeBase.files),
  coreAdvice: 'You had to open the screens to add a step. Go back to step 1 and try moving the steps to a single class behind the screens.',
  checks: [{ ...facadeBase.checks[0], name: 'The screens do not know the steps of a sale', detail: 'used inside screens.ts' }],
  hints: [
    'Put the two buy() methods side by side. The only difference is the step that one of them forgot. The same job is written twice.',
    'Add a new class, for example BoxOffice. Let it receive the three services and hold all the steps in a single method.',
    'Web and Kiosk should know only BoxOffice and leave the job to it. main.ts passes the same BoxOffice to both screens.',
  ],
  tests: rename(facadeBase.tests, [
    'Website: the card is charged and the ticket is sent', 'Kiosk: the card is charged and the ticket is sent', 'A sold seat is taken on the other screen too',
    'Kiosk: a declined card frees the seat', 'Website: a declined card frees the seat',
  ]),
  change: {
    request: 'Let’s give points to everyone who buys a ticket.',
    detail: 'points.ts was added to your project. After the ticket is sent, both screens must call add(email, 10). A declined card earns no points.',
    files: translate(facadeBase.change.files!),
    tests: rename(facadeBase.change.tests, ['Website: points come after the ticket', 'Kiosk: points come after the ticket', 'No points for a declined card']),
  },
  debrief: {
    title: 'The screens now have a single front door',
    paragraphs: [
      'You wrote the step for points once and both screens got it. The bug with the forgotten seat also went away once the steps were in one place.',
      'The classes behind the door are still there. A screen with a seat map can use Seats directly. Do not add every new job to the same door: subjects such as refunds and invoices may want a facade of their own.',
    ],
  },
};

const proxyExercise: Exercise = {
  ...proxyBase,
  title: 'Document archive',
  brief: 'Archive reads documents from disk. Guest users were added later, and the permission check went inside Archive. It is also incomplete: a guest cannot read a private document but still sees its name in the list. Let Archive only read and list. Move the permissions to a stand-in that fulfills the same interface.',
  rules: [
    'Keep createArchives(output), admin, guest, list() and read(name) as they are; the tests call them.',
    'Documents whose names start with private/ are private. A guest cannot read them and does not see them in the list.',
    mainRule,
  ],
  files: translate(proxyBase.files),
  coreAdvice: 'You had to open Archive to add the auditor. Go back to step 1 and try moving the access rules to a class that stands in front of Archive.',
  checks: [{ ...proxyBase.checks[0], name: 'Archive has nothing to do with permissions', detail: 'used inside archive.ts' }],
  hints: [
    'Archive answers two questions: list() and read(). Write them as an interface.',
    'Let GuestArchive fulfill the same interface and receive the real archive in its constructor. read() checks the permission first, then asks the one inside.',
    'list() filters the names that come from the one inside. In main.ts, admin is the Archive itself and guest is a GuestArchive in front of it.',
  ],
  tests: rename(proxyBase.tests, [
    'The admin reads a private document', 'A guest reads a public document', 'A forbidden request from a guest never reaches the disk',
    'The admin lists all documents', 'A guest does not see private documents in the list', 'A missing document throws an error',
  ]),
  change: {
    request: 'An auditor should be able to read everything, but their reads must be recorded.',
    detail: 'createArchives must also return auditor. It reads and lists all documents. “audit: document name” is written before every read; listing is not recorded.',
    tests: rename(proxyBase.change.tests, ['A read by the auditor is recorded first', 'The auditor sees all documents, listing is not recorded', 'A read by the admin is not recorded']),
  },
  debrief: {
    title: 'Archive now has stand-ins in front of it',
    paragraphs: [
      'Archive does not know who is reading. The permission of the guest and the record of the auditor are classes in front of it, and all of them fulfill the same interface.',
      'In the lesson the proxy delayed a download; here it checks permissions and keeps records. The shape is the same, the purpose is different. Be careful: a proxy only protects requests that pass through it. If main.ts hands out the real archive, the check is skipped.',
    ],
  },
};

export const englishExercises: Record<string, Exercise> = {
  ocp: ocpExercise, 'factory-method': factoryMethodExercise, 'abstract-factory': abstractFactoryExercise, prototype: prototypeExercise, composite: compositeExercise, facade: facadeExercise, proxy: proxyExercise,
  'god-object': godObjectExercise, builder: builderExercise, singleton: singletonExercise,
  adapter: adapterExercise, decorator: decoratorExercise, strategy: strategyExercise, observer: observerExercise,
};
