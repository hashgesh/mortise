import { ocp } from './ocp';
import { toEnglish } from './samples.en';
import type { Exercise, TestCase } from './types';

const base = ocp.exercise!;
const rename = (cases: TestCase[], names: string[]) => cases.map((c, i) => ({ ...c, name: names[i] ?? c.name }));

export const ocpExercise: Exercise = {
  ...base,
  title: 'Payment fees',
  brief: 'You inherited your team’s payment module. FeeCalculator computes the fees of three payment methods correctly, but every new method reopens this class. Prepare the code for new methods without breaking its behavior. When you are done, the product team will send a new request.',
  rules: [
    'Keep createFeeCalculator() and calculate(payment) as they are; the tests call them.',
    'You can add as many new files as you like.',
    'main.ts is where the parts are wired together, so you may change it in either step.',
  ],
  files: Object.fromEntries(Object.entries(base.files).map(([file, code]) => [file, toEnglish(code)])),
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
