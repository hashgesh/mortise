export type Files = Record<string, string>;

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Lesson {
  problem: string;
  idea: string[];
  /** The code is in samples/<topic>/{bad,good}.<language>.txt. */
  bad: string;
  good: string;
  avoidWhen: string[];
  quiz: QuizQuestion[];
  further: { label: string; url: string }[];
}

export interface TestCase {
  name: string;
  /** Receives the object returned by the entry point; the test fails if it throws. */
  run: (subject: any) => void;
}

export interface Exercise {
  title: string;
  brief: string;
  rules: string[];
  files: Files;
  /** Files that cannot be deleted. */
  locked: string[];
  /** The file where the parts are wired together; it is expected to change in phase 2. */
  entry: string;
  factory: string;
  /** The file and class that must not change for the new requirement. */
  core: { file: string; className: string };
  /** Values the code must not branch on. */
  variants: string[];
  hints: string[];
  tests: TestCase[];
  change: { request: string; detail: string; tests: TestCase[] };
  debrief: { title: string; paragraphs: string[] };
}

export interface Topic {
  id: string;
  name: string;
  short: string;
  summary: string;
  lesson?: Lesson;
  exercise?: Exercise;
}

export interface Track {
  id: string;
  name: string;
  summary: string;
  topics: Topic[];
  upcoming: string[];
}
