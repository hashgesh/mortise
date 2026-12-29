import {
  adapterExercise as adapterBase, builderExercise as builderBase, decoratorExercise as decoratorBase, factoryMethodExercise as factoryMethodBase,
  observerExercise as observerBase, singletonExercise as singletonBase, strategyExercise as strategyBase,
} from './exercises';
import { ocp } from './ocp';
import { toEnglish } from './samples.en';
import type { Exercise, Files, TestCase } from './types';

const base = ocp.exercise!;
const rename = (cases: TestCase[], names: string[]) => cases.map((c, i) => ({ ...c, name: names[i] ?? c.name }));

const translate = (files: Files): Files => Object.fromEntries(Object.entries(files).map(([file, code]) => [file, toEnglish(code)]));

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

const mainRule = 'main.ts is where the parts are wired together, so you may change it in either step.';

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

export const englishExercises: Record<string, Exercise> = {
  ocp: ocpExercise, 'factory-method': factoryMethodExercise, builder: builderExercise, singleton: singletonExercise,
  adapter: adapterExercise, decorator: decoratorExercise, strategy: strategyExercise, observer: observerExercise,
};
