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
  /** The code is in samples/<topic>/{bad,good}.<language>.txt. Lessons without code leave these out. */
  bad?: string;
  good?: string;
  avoidWhen: string[];
  quiz: QuizQuestion[];
  further: { label: string; url: string }[];
}

export interface TestCase {
  name: string;
  /**
   * Receives the object returned by the factory and the lines written through the `output`
   * function passed to it. The test fails if this throws.
   */
  run: (subject: any, output: string[]) => void;
}

/** `name` is the rule shown to the user, `detail` follows the names of the offending files. */
export type StructureCheck = { name: string; detail: string } & (
  /** No single function may tell several of these values apart. */
  | { kind: 'branching'; variants: string[] }
  /** The core file must not import these files, directly or through others. */
  | { kind: 'independent'; files: string[] }
  /** At least this many classes must extend the core class directly. */
  | { kind: 'extended'; count: number }
  /** The core file must not create these classes with `new`. */
  | { kind: 'constructs'; classes: string[] }
  /** The core file must not use these identifiers. */
  | { kind: 'mentions'; names: string[] }
  /** No `if` may sit deeper than this many levels, 1 being an `if` in no other `if`. */
  | { kind: 'nested'; depth: number }
  /** Each of these numbers may be written at most once in the whole project. */
  | { kind: 'repeated'; values: string[] }
  /** The core file must give every number a name. 0 and 1 speak for themselves. */
  | { kind: 'unnamed' }
  /** These files must stay as they were given. */
  | { kind: 'untouched'; files: string[] }
);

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
  /** Shown when the core had to change for the new requirement. */
  coreAdvice: string;
  checks: StructureCheck[];
  hints: string[];
  tests: TestCase[];
  /** `files` are added to the project when the request arrives. */
  change: { request: string; detail: string; files?: Files; tests: TestCase[] };
  debrief: { title: string; paragraphs: string[] };
}

export interface SortCard {
  text: string;
  /** Id of the right bin. */
  bin: string;
  why: string;
}

/** An exercise without code: cards are sorted into bins. */
export interface SortExercise {
  title: string;
  brief: string;
  /** `help` says what belongs in the bin. It is also the answer to a card that does not. */
  bins: { id: string; name: string; help: string }[];
  cards: SortCard[];
  change: { request: string; detail: string; cards: SortCard[] };
  debrief: { title: string; paragraphs: string[] };
}

export interface Topic {
  id: string;
  name: string;
  short: string;
  summary: string;
  lesson?: Lesson;
  exercise?: Exercise;
  sort?: SortExercise;
}

/** A family within a track, such as creational patterns. */
export interface Group {
  id: string;
  name: string;
  summary: string;
  topics: Topic[];
  upcoming: string[];
}

export interface Track {
  id: string;
  name: string;
  summary: string;
  /** All topics in order, including those in groups. */
  topics: Topic[];
  /** Planned topics that belong to no group. */
  upcoming: string[];
  groups?: Group[];
}
