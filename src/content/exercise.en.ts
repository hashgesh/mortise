import { observerExercise as observerBase, strategyExercise as strategyBase } from './exercises';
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

export const englishExercises: Record<string, Exercise> = { ocp: ocpExercise, strategy: strategyExercise, observer: observerExercise };
