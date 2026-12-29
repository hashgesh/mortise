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
  /** Kodlar samples/<konu>/{bad,good}.<dil>.txt dosyalarındadır. */
  bad: string;
  good: string;
  avoidWhen: string[];
  quiz: QuizQuestion[];
  further: { label: string; url: string }[];
}

export interface TestCase {
  name: string;
  /** Giriş noktasının döndürdüğü nesneyi alır, hata fırlatırsa test kalır. */
  run: (subject: any) => void;
}

export interface Exercise {
  title: string;
  brief: string;
  rules: string[];
  files: Files;
  /** Silinemeyen dosyalar. */
  locked: string[];
  /** Bağlantıların kurulduğu dosya, 2. aşamada değişmesi normaldir. */
  entry: string;
  factory: string;
  /** Yeni gereksinimde değişmemesi gereken dosya ve sınıfı. */
  core: { file: string; className: string };
  /** Üzerinde dallanılmaması gereken değerler. */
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
