import type { Locale } from '../i18n';
import { englishExercises } from './exercise.en';
import { observerExercise, strategyExercise } from './exercises';
import * as lessons from './lessons';
import * as english from './lessons.en';
import { ocp } from './ocp';
import type { Topic, Track } from './types';

const topic = (id: string, short: string, name: string, summary: string, lesson?: Topic['lesson'], exercise?: Topic['exercise']): Topic =>
  ({ id, short, name, summary, lesson, exercise });

const turkish: Track[] = [
  {
    id: 'solid',
    name: 'SOLID',
    summary: 'Değişikliğin etkisini küçük tutan beş prensip.',
    topics: [
      topic('srp', 'SRP', 'Single Responsibility', 'Bir modülün değişmek için tek bir nedeni olması.', lessons.srp),
      ocp,
      topic('lsp', 'LSP', 'Liskov Substitution', 'Alt türün, üst türün verdiği sözü tutması.', lessons.lsp),
      topic('isp', 'ISP', 'Interface Segregation', 'Kullanılmayan metotlara bağımlı kalmamak.', lessons.isp),
      topic('dip', 'DIP', 'Dependency Inversion', 'İş kurallarını teknik detaylardan ayırmak.', lessons.dip),
    ],
    upcoming: [],
  },
  {
    id: 'patterns',
    name: 'Design patternler',
    summary: 'Tekrar eden tasarım sorunlarının bilinen çözümleri.',
    topics: [
      topic('strategy', 'Strategy', 'Strategy', 'Kuralları birbirinin yerine takılabilir yapmak.', lessons.strategy, strategyExercise),
      topic('observer', 'Observer', 'Observer', 'Bir olayı, dinleyenleri tanımadan duyurmak.', lessons.observer, observerExercise),
    ],
    upcoming: [
      'Factory Method', 'Abstract Factory', 'Builder', 'Prototype', 'Singleton', 'Adapter', 'Bridge', 'Composite', 'Decorator',
      'Facade', 'Flyweight', 'Proxy', 'Chain of Responsibility', 'Command', 'Interpreter', 'Iterator', 'Mediator', 'Memento',
      'State', 'Template Method', 'Visitor',
    ],
  },
  {
    id: 'antipatterns',
    name: 'Antipatternler',
    summary: 'İyi niyetle başlayıp kodu kilitleyen alışkanlıklar.',
    topics: [
      topic('god-object', 'God Object', 'God Object', 'Her şeyi bilen ve yapan tek sınıf.', lessons.godObject),
    ],
    upcoming: ['Spaghetti Code', 'Golden Hammer', 'Lava Flow', 'Copy-Paste Programming', 'Singleton bağımlılığı', 'Premature Optimization', 'Anemic Domain Model', 'Magic Numbers'],
  },
];

const englishTracks: Record<string, Partial<Track>> = {
  solid: { summary: 'Five principles that keep the impact of change small.' },
  patterns: { name: 'Design patterns', summary: 'Known solutions to recurring design problems.' },
  antipatterns: {
    name: 'Antipatterns',
    summary: 'Habits that start with good intentions and lock up the code.',
    upcoming: ['Spaghetti Code', 'Golden Hammer', 'Lava Flow', 'Copy-Paste Programming', 'Singleton addiction', 'Premature Optimization', 'Anemic Domain Model', 'Magic Numbers'],
  },
};
const englishLessons: Record<string, Topic['lesson']> = {
  srp: english.srp, ocp: english.ocp, lsp: english.lsp, isp: english.isp, dip: english.dip,
  strategy: english.strategy, observer: english.observer, 'god-object': english.godObject,
};

export const tracks: Record<Locale, Track[]> = {
  tr: turkish,
  en: turkish.map((track) => ({
    ...track,
    ...englishTracks[track.id],
    topics: track.topics.map((t) => ({
      ...t,
      summary: english.summaries[t.id],
      lesson: englishLessons[t.id],
      exercise: englishExercises[t.id],
    })),
  })),
};

export const topicById = (id: string, locale: Locale) => tracks[locale].flatMap((t) => t.topics).find((t) => t.id === id);
