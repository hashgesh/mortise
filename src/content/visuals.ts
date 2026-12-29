import type { Locale } from '../i18n';

export type PersonId = 'customer' | 'time' | 'log' | 'cache' | 'core';
export type HelperId = Exclude<PersonId, 'customer'>;

/** One moment of the story: one thing happens, and one or two short sentences tell it. */
export interface Scene {
  text: string;
  /** From left to right. The customer always asks the first one. */
  people: PersonId[];
  /** Who speaks, and to whom. */
  says?: { who: PersonId; text: string; to?: PersonId };
  /** Lines on the paper in front of each person. */
  papers: Partial<Record<HelperId, string[]>>;
  /** All papers lie in front of one person, who has to do everything. */
  overloaded?: boolean;
  asleep?: HelperId;
  /** Shows the class name under each person and the code that lines them up. */
  code?: string;
}

/** A story about people who all answer the same question. */
export interface PeopleStory {
  sign: string;
  roles: Record<PersonId, string>;
  /** What each paper is for. */
  papers: Record<HelperId, string>;
  classes: Record<HelperId, string>;
  scenes: Scene[];
}

const classes = { time: 'TimedPrices', log: 'LoggedPrices', cache: 'CachedPrices', core: 'PriceList' };
const code = 'new LoggedPrices(new CachedPrices(new PriceList()))';

const story = (w: {
  sign: string; roles: Record<PersonId, string>; papers: Record<HelperId, string>; texts: string[];
  tea: string; list: string[]; worry: string; ask: string; answer: string; unknown: string; remember: string; took: string;
}): PeopleStory => {
  const three: PersonId[] = ['customer', 'log', 'cache', 'core'];
  const known = [`${w.tea} = 30`];
  const scenes: Omit<Scene, 'text'>[] = [
    { people: ['customer', 'core'], overloaded: true, says: { who: 'core', text: w.worry }, papers: { log: [], cache: [], core: w.list } },
    { people: three, papers: { log: [], cache: [], core: w.list } },
    { people: three, says: { who: 'customer', text: w.ask, to: 'log' }, papers: { log: [w.tea], cache: [], core: w.list } },
    { people: three, says: { who: 'log', text: w.ask, to: 'cache' }, papers: { log: [w.tea], cache: [], core: w.list } },
    { people: three, says: { who: 'cache', text: w.unknown, to: 'core' }, papers: { log: [w.tea], cache: [], core: w.list } },
    { people: three, says: { who: 'core', text: w.answer, to: 'cache' }, papers: { log: [w.tea], cache: known, core: w.list } },
    { people: three, says: { who: 'cache', text: w.remember, to: 'log' }, asleep: 'core', papers: { log: [w.tea, w.tea], cache: known, core: w.list } },
    { people: ['customer', 'time', 'log', 'cache', 'core'], papers: { time: [w.took], log: [w.tea, w.tea], cache: known, core: w.list } },
    { people: three, code, papers: { log: [w.tea, w.tea], cache: known, core: w.list } },
  ];
  return { sign: w.sign, roles: w.roles, papers: w.papers, classes, scenes: scenes.map((s, i) => ({ ...s, text: w.texts[i] })) };
};

const decorator: Record<Locale, PeopleStory> = {
  tr: story({
    sign: 'Fiyat sorulur', tea: 'çay', list: ['çay 30', 'kahve 60'],
    roles: { customer: 'Müşteri', time: 'Süre tutan', log: 'Not tutan', cache: 'Hatırlayan', core: 'Fiyat bulan' },
    papers: { time: 'süre', log: 'sorulanlar', cache: 'eski cevaplar', core: 'fiyat listesi' },
    worry: 'Hangi birine yetişeyim?', ask: 'Çay kaç lira?', unknown: 'Bilmiyorum. Çay kaç lira?', answer: '30 lira', remember: 'Hatırlıyorum: 30 lira', took: '2 saniye',
    texts: [
      'Bu kişinin işi fiyat bulmak. Ama soruları not etmek ve eski cevapları saklamak da ona kalmış.',
      'Çözüm: önüne iki yardımcı koy. Her biri tek iş yapsın, hepsine aynı soru sorulabilsin.',
      'Müşteri en öndekine sorar. O da soruyu defterine yazar.',
      'Fiyatı bulmak onun işi değil. Aynı soruyu arkasındakine sorar.',
      'Hatırlayan, bu soruyu ilk kez duyuyor. O da arkasındakine sorar.',
      'Fiyat bulan cevaplar. Hatırlayan cevabı saklar, cevap elden ele müşteriye döner.',
      'Aynı soru yeniden gelirse Hatırlayan hemen cevaplar. Fiyat bulan’a iş düşmez.',
      'Süre de mi ölçülecek? En öne bir yardımcı daha koy. Diğerleri işini aynen yapmaya devam eder.',
      'İşte Decorator bu. Kodda her yardımcı bir sınıftır ve arkasındakini içine alır.',
    ],
  }),
  en: story({
    sign: 'Ask a price', tea: 'tea', list: ['tea 30', 'coffee 60'],
    roles: { customer: 'Customer', time: 'Timekeeper', log: 'Note taker', cache: 'Rememberer', core: 'Price finder' },
    papers: { time: 'time', log: 'questions', cache: 'old answers', core: 'price list' },
    worry: 'I can’t keep up!', ask: 'How much is tea?', unknown: 'No idea. How much is tea?', answer: 'It is 30', remember: 'I remember: 30', took: '2 seconds',
    texts: [
      'This person’s job is finding prices. But writing down questions and keeping old answers also landed on them.',
      'The solution: put two helpers in front. Each does one job, and all of them can be asked the same question.',
      'The customer asks the one in front, who writes the question down.',
      'Finding the price is not their job, so they ask the next person the same question.',
      'The rememberer hears this question for the first time, and asks the next person too.',
      'The price finder answers. The rememberer keeps the answer, and it is handed back to the customer.',
      'When the same question comes again, the rememberer answers at once. The price finder has nothing to do.',
      'Need to measure time as well? Put one more helper in front. The others keep working as before.',
      'This is Decorator. In code, each helper is a class that holds the next one inside.',
    ],
  }),
};

export const visuals: Record<Locale, Record<string, PeopleStory>> = { tr: { decorator: decorator.tr }, en: { decorator: decorator.en } };
