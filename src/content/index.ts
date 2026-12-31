import type { Locale } from '../i18n';
import { englishExercises } from './exercise.en';
import {
  abstractFactoryExercise, adapterExercise, builderExercise, compositeExercise, decoratorExercise, facadeExercise, factoryMethodExercise, godObjectExercise, observerExercise, prototypeExercise,
  proxyExercise, singletonExercise, strategyExercise,
} from './exercises';
import * as lessons from './lessons';
import * as english from './lessons.en';
import { ocp } from './ocp';
import type { Group, Topic, Track } from './types';

const topic = (id: string, short: string, name: string, summary: string, lesson?: Topic['lesson'], exercise?: Topic['exercise']): Topic =>
  ({ id, short, name, summary, lesson, exercise });

const patternGroups: Group[] = [
  {
    id: 'creational',
    name: 'Creational',
    summary: 'Nesnelerin nasıl oluşturulduğuyla ilgilenir.',
    topics: [
      topic('factory-method', 'Factory Method', 'Factory Method', 'Nesne kurmayı ortak akışın alt sınıflarına bırakmak.', lessons.factoryMethod, factoryMethodExercise),
      topic('abstract-factory', 'Abstract Factory', 'Abstract Factory', 'Birbirine uyması gereken nesneleri tek yerden almak.', lessons.abstractFactory, abstractFactoryExercise),
      topic('builder', 'Builder', 'Builder', 'Çok seçenekli nesneleri adlandırılmış adımlarla kurmak.', lessons.builder, builderExercise),
      topic('prototype', 'Prototype', 'Prototype', 'Nesnenin kendi kopyasını çıkarması.', lessons.prototype, prototypeExercise),
      topic('singleton', 'Singleton', 'Singleton', 'Tek nesne tutmak ve bunun bedeli.', lessons.singleton, singletonExercise),
    ],
    upcoming: [],
  },
  {
    id: 'structural',
    name: 'Structural',
    summary: 'Sınıf ve nesnelerin nasıl bir araya getirildiğiyle ilgilenir.',
    topics: [
      topic('adapter', 'Adapter', 'Adapter', 'Bir arayüzü ihtiyacın olana çevirmek.', lessons.adapter, adapterExercise),
      topic('bridge', 'Bridge', 'Bridge', 'Ayrı ayrı çeşitlenen iki şeyi ayırıp bağlamak.', lessons.bridge),
      topic('composite', 'Composite', 'Composite', 'Tek parçayı ve grubu aynı şekilde kullanmak.', lessons.composite, compositeExercise),
      topic('decorator', 'Decorator', 'Decorator', 'Nesneyi değiştirmeden, sararak davranış eklemek.', lessons.decorator, decoratorExercise),
      topic('facade', 'Facade', 'Facade', 'Çok adımlı bir işe tek ve basit bir giriş açmak.', lessons.facade, facadeExercise),
      topic('flyweight', 'Flyweight', 'Flyweight', 'Tekrar eden veriyi nesneler arasında paylaşmak.', lessons.flyweight),
      topic('proxy', 'Proxy', 'Proxy', 'Asıl nesneye erişimi bir vekille yönetmek.', lessons.proxy, proxyExercise),
    ],
    upcoming: [],
  },
  {
    id: 'behavioral',
    name: 'Behavioral',
    summary: 'Nesnelerin nasıl haberleştiği ve işi nasıl paylaştığıyla ilgilenir.',
    topics: [
      topic('chain-of-responsibility', 'Chain of Responsibility', 'Chain of Responsibility', 'İsteği, yanıtlayabilen birini bulana kadar dolaştırmak.', lessons.chainOfResponsibility),
      topic('command', 'Command', 'Command', 'Yapılan işi saklanabilen ve geri alınabilen bir nesneye çevirmek.', lessons.command),
      topic('interpreter', 'Interpreter', 'Interpreter', 'Küçük bir dilin her kuralını bir nesne yapmak.', lessons.interpreter),
      topic('iterator', 'Iterator', 'Iterator', 'Koleksiyonun içini bilmeden elemanlarını gezmek.', lessons.iterator),
      topic('mediator', 'Mediator', 'Mediator', 'Nesnelerin birbirini etkilemesini tek yerden yönetmek.', lessons.mediator),
      topic('memento', 'Memento', 'Memento', 'Nesnenin kendi kaydını çıkarması.', lessons.memento),
      topic('observer', 'Observer', 'Observer', 'Bir olayı, dinleyenleri tanımadan duyurmak.', lessons.observer, observerExercise),
      topic('state', 'State', 'State', 'Nesnenin tek bir durumda olması ve ne yapılacağını onun bilmesi.', lessons.state),
      topic('strategy', 'Strategy', 'Strategy', 'Kuralları birbirinin yerine takılabilir yapmak.', lessons.strategy, strategyExercise),
      topic('template-method', 'Template Method', 'Template Method', 'Adımların sırasını sabitleyip boşlukları alt sınıfa bırakmak.', lessons.templateMethod),
      topic('visitor', 'Visitor', 'Visitor', 'Yeni bir işi, her türü karşılayan ayrı bir sınıfa yazmak.', lessons.visitor),
    ],
    upcoming: [],
  },
];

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
    topics: patternGroups.flatMap((g) => g.topics),
    upcoming: [],
    groups: patternGroups,
  },
  {
    id: 'antipatterns',
    name: 'Antipatternler',
    summary: 'İyi niyetle başlayıp kodu kilitleyen alışkanlıklar.',
    topics: [
      topic('god-object', 'God Object', 'God Object', 'Her şeyi bilen ve yapan tek sınıf.', lessons.godObject, godObjectExercise),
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
const englishGroups: Record<string, string> = {
  creational: 'Deals with how objects are created.',
  structural: 'Deals with how classes and objects are put together.',
  behavioral: 'Deals with how objects communicate and share work.',
};
const englishLessons: Record<string, Topic['lesson']> = {
  srp: english.srp, ocp: english.ocp, lsp: english.lsp, isp: english.isp, dip: english.dip,
  'factory-method': english.factoryMethod, 'abstract-factory': english.abstractFactory, prototype: english.prototype, builder: english.builder, singleton: english.singleton,
  adapter: english.adapter, decorator: english.decorator, composite: english.composite, facade: english.facade, proxy: english.proxy,
  bridge: english.bridge, flyweight: english.flyweight, 'chain-of-responsibility': english.chainOfResponsibility, command: english.command,
  interpreter: english.interpreter, iterator: english.iterator, mediator: english.mediator, memento: english.memento, state: english.state,
  'template-method': english.templateMethod, visitor: english.visitor,
  strategy: english.strategy, observer: english.observer, 'god-object': english.godObject,
};

const toEnglishTopic = (t: Topic): Topic => ({
  ...t, summary: english.summaries[t.id], lesson: englishLessons[t.id], exercise: englishExercises[t.id],
});

export const tracks: Record<Locale, Track[]> = {
  tr: turkish,
  en: turkish.map((track) => {
    const groups = track.groups?.map((g) => ({ ...g, summary: englishGroups[g.id], topics: g.topics.map(toEnglishTopic) }));
    return { ...track, ...englishTracks[track.id], groups, topics: groups?.flatMap((g) => g.topics) ?? track.topics.map(toEnglishTopic) };
  }),
};

export const topicById = (id: string, locale: Locale) => tracks[locale].flatMap((t) => t.topics).find((t) => t.id === id);
