import type { Locale } from '../i18n';
import { englishExercises } from './exercise.en';
import * as antipatternsEnglish from './exercise.antipatterns.en';
import * as moreEnglish from './exercise.more.en';
import * as solidEnglish from './exercise.solid.en';
import {
  abstractFactoryExercise, adapterExercise, builderExercise, compositeExercise, decoratorExercise, facadeExercise, factoryMethodExercise, godObjectExercise, observerExercise, prototypeExercise,
  proxyExercise, singletonExercise, strategyExercise,
} from './exercises';
import * as antipatterns from './exercises.antipatterns';
import * as more from './exercises.more';
import * as sdlc from './sdlc';
import * as sdlcEnglish from './sdlc.en';
import * as solid from './exercises.solid';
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
      topic('bridge', 'Bridge', 'Bridge', 'Ayrı ayrı çeşitlenen iki şeyi ayırıp bağlamak.', lessons.bridge, more.bridgeExercise),
      topic('composite', 'Composite', 'Composite', 'Tek parçayı ve grubu aynı şekilde kullanmak.', lessons.composite, compositeExercise),
      topic('decorator', 'Decorator', 'Decorator', 'Nesneyi değiştirmeden, sararak davranış eklemek.', lessons.decorator, decoratorExercise),
      topic('facade', 'Facade', 'Facade', 'Çok adımlı bir işe tek ve basit bir giriş açmak.', lessons.facade, facadeExercise),
      topic('flyweight', 'Flyweight', 'Flyweight', 'Tekrar eden veriyi nesneler arasında paylaşmak.', lessons.flyweight, more.flyweightExercise),
      topic('proxy', 'Proxy', 'Proxy', 'Asıl nesneye erişimi bir vekille yönetmek.', lessons.proxy, proxyExercise),
    ],
    upcoming: [],
  },
  {
    id: 'behavioral',
    name: 'Behavioral',
    summary: 'Nesnelerin nasıl haberleştiği ve işi nasıl paylaştığıyla ilgilenir.',
    topics: [
      topic('chain-of-responsibility', 'Chain of Responsibility', 'Chain of Responsibility', 'İsteği, yanıtlayabilen birini bulana kadar dolaştırmak.', lessons.chainOfResponsibility, more.chainExercise),
      topic('command', 'Command', 'Command', 'Yapılan işi saklanabilen ve geri alınabilen bir nesneye çevirmek.', lessons.command, more.commandExercise),
      topic('interpreter', 'Interpreter', 'Interpreter', 'Küçük bir dilin her kuralını bir nesne yapmak.', lessons.interpreter, more.interpreterExercise),
      topic('iterator', 'Iterator', 'Iterator', 'Koleksiyonun içini bilmeden elemanlarını gezmek.', lessons.iterator, more.iteratorExercise),
      topic('mediator', 'Mediator', 'Mediator', 'Nesnelerin birbirini etkilemesini tek yerden yönetmek.', lessons.mediator, more.mediatorExercise),
      topic('memento', 'Memento', 'Memento', 'Nesnenin kendi kaydını çıkarması.', lessons.memento, more.mementoExercise),
      topic('observer', 'Observer', 'Observer', 'Bir olayı, dinleyenleri tanımadan duyurmak.', lessons.observer, observerExercise),
      topic('state', 'State', 'State', 'Nesnenin tek bir durumda olması ve ne yapılacağını onun bilmesi.', lessons.state, more.stateExercise),
      topic('strategy', 'Strategy', 'Strategy', 'Kuralları birbirinin yerine takılabilir yapmak.', lessons.strategy, strategyExercise),
      topic('template-method', 'Template Method', 'Template Method', 'Adımların sırasını sabitleyip boşlukları alt sınıfa bırakmak.', lessons.templateMethod, more.templateMethodExercise),
      topic('visitor', 'Visitor', 'Visitor', 'Yeni bir işi, her türü karşılayan ayrı bir sınıfa yazmak.', lessons.visitor, more.visitorExercise),
    ],
    upcoming: [],
  },
];

const phase = (id: keyof typeof sdlc, name: string, summary: string): Topic => ({ id, short: name, name, summary, ...sdlc[id] });

const sdlcGroups: Group[] = [
  {
    id: 'phases',
    name: 'Aşamalar',
    summary: 'Bir fikrin çalışan yazılıma dönüşürken geçtiği yollar.',
    topics: [
      phase('requirements', 'Gereksinimler', 'Kimin neye ihtiyacı olduğunu yazmadan önce öğrenmek.'),
      phase('planning', 'Tasarım', 'Parçalara ve bağlarına kod yazmadan karar vermek.'),
      phase('development', 'Geliştirme', 'Küçük parçalarla çalışıp sık sık birleştirmek.'),
      phase('testing', 'Test', 'Hatayı kullanıcıdan önce görmek.'),
      phase('release', 'Yayına alma', 'Yeni sürümü az kişiden başlayarak vermek.'),
      phase('maintenance', 'Bakım', 'Yayındaki yazılımı çalışır tutmak.'),
    ],
    upcoming: [],
  },
  {
    id: 'models',
    name: 'Çalışma modelleri',
    summary: 'Ekibin aşamaları hangi sırayla ve ne sıklıkla yaptığı.',
    topics: [
      phase('waterfall', 'Waterfall', 'Aşamaları sırayla, birer kez yapmak.'),
      phase('scrum', 'Scrum', 'Kısa turlarla çalışıp her turda göstermek.'),
      phase('kanban', 'Kanban', 'İşi görünür yapıp aynı anda yapılanı sınırlamak.'),
    ],
    upcoming: [],
  },
  {
    id: 'automation',
    name: 'Otomasyon',
    summary: 'Tekrar eden işleri makineye bırakmak.',
    topics: [phase('cicd', 'CI/CD', 'Her değişikliği kendiliğinden test edip yayına hazırlamak.')],
    upcoming: [],
  },
];

const turkish: Track[] = [
  {
    id: 'solid',
    name: 'SOLID',
    summary: 'Değişikliğin etkisini küçük tutan beş prensip.',
    topics: [
      topic('srp', 'SRP', 'Single Responsibility', 'Bir modülün değişmek için tek bir nedeni olması.', lessons.srp, solid.srpExercise),
      ocp,
      topic('lsp', 'LSP', 'Liskov Substitution', 'Alt türün, üst türün verdiği sözü tutması.', lessons.lsp, solid.lspExercise),
      topic('isp', 'ISP', 'Interface Segregation', 'Kullanılmayan metotlara bağımlı kalmamak.', lessons.isp, solid.ispExercise),
      topic('dip', 'DIP', 'Dependency Inversion', 'İş kurallarını teknik detaylardan ayırmak.', lessons.dip, solid.dipExercise),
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
      topic('spaghetti-code', 'Spaghetti Code', 'Spaghetti Code', 'Birbirine dolanmış, takip edilemeyen kurallar.', lessons.spaghettiCode, antipatterns.spaghettiCodeExercise),
      topic('golden-hammer', 'Golden Hammer', 'Golden Hammer', 'Bildiğin tek aracı her soruna uygulamak.', lessons.goldenHammer, antipatterns.goldenHammerExercise),
      topic('lava-flow', 'Lava Flow', 'Lava Flow', 'Silmeye korkulduğu için duran eski kod.', lessons.lavaFlow, antipatterns.lavaFlowExercise),
      topic('copy-paste-programming', 'Copy-Paste Programming', 'Copy-Paste Programming', 'Aynı kuralı kopyalayıp her yere yapıştırmak.', lessons.copyPasteProgramming, antipatterns.copyPasteProgrammingExercise),
      topic('singleton-addiction', 'Singleton Addiction', 'Singleton Addiction', 'Her şeyi, her yerden erişilen nesnelere koymak.', lessons.singletonAddiction, antipatterns.singletonAddictionExercise),
      topic('premature-optimization', 'Premature Optimization', 'Premature Optimization', 'Ölçmeden hızlandırmaya çalışmak.', lessons.prematureOptimization, antipatterns.prematureOptimizationExercise),
      topic('anemic-domain-model', 'Anemic Domain Model', 'Anemic Domain Model', 'Verisi olan ama kuralını bilmeyen sınıflar.', lessons.anemicDomainModel, antipatterns.anemicDomainModelExercise),
      topic('magic-numbers', 'Magic Numbers', 'Magic Numbers', 'Ne anlama geldiği yazmayan sayılar.', lessons.magicNumbers, antipatterns.magicNumbersExercise),
    ],
    upcoming: [],
  },
  {
    id: 'sdlc',
    name: 'Yazılım süreci (SDLC)',
    summary: 'Fikirden yayına ve sonrasına, yazılımın bütün yolu.',
    topics: sdlcGroups.flatMap((g) => g.topics),
    upcoming: [],
    groups: sdlcGroups,
  },
];

const englishTracks: Record<string, Partial<Track>> = {
  solid: { summary: 'Five principles that keep the impact of change small.' },
  patterns: { name: 'Design patterns', summary: 'Known solutions to recurring design problems.' },
  antipatterns: {
    name: 'Antipatterns',
    summary: 'Habits that start with good intentions and lock up the code.',
  },
  sdlc: { name: 'Development process (SDLC)', summary: 'The whole way of software, from the idea to release and beyond.' },
};
const englishGroups: Record<string, { name?: string; summary: string }> = {
  creational: { summary: 'Deals with how objects are created.' },
  structural: { summary: 'Deals with how classes and objects are put together.' },
  behavioral: { summary: 'Deals with how objects communicate and share work.' },
  phases: { name: 'Phases', summary: 'What an idea goes through on its way to working software.' },
  models: { name: 'Ways of working', summary: 'In which order, and how often, a team goes through the phases.' },
  automation: { name: 'Automation', summary: 'Leaving repeated work to machines.' },
};
const englishPhases: Record<string, { name: string; summary: string }> = {
  requirements: { name: 'Requirements', summary: 'Learn who needs what before writing anything.' },
  planning: { name: 'Design', summary: 'Decide on parts and connections before writing code.' },
  development: { name: 'Development', summary: 'Work in small pieces and merge often.' },
  testing: { name: 'Testing', summary: 'See the bug before the user does.' },
  release: { name: 'Release', summary: 'Give a new version to a few people first.' },
  maintenance: { name: 'Maintenance', summary: 'Keep released software working.' },
  waterfall: { name: 'Waterfall', summary: 'Go through the phases in order, once each.' },
  scrum: { name: 'Scrum', summary: 'Work in short rounds and show something in each.' },
  kanban: { name: 'Kanban', summary: 'Make work visible and limit what is in progress.' },
  cicd: { name: 'CI/CD', summary: 'Test every change and get it ready for release automatically.' },
};
const englishLessons: Record<string, Topic['lesson']> = {
  srp: english.srp, ocp: english.ocp, lsp: english.lsp, isp: english.isp, dip: english.dip,
  'factory-method': english.factoryMethod, 'abstract-factory': english.abstractFactory, prototype: english.prototype, builder: english.builder, singleton: english.singleton,
  adapter: english.adapter, decorator: english.decorator, composite: english.composite, facade: english.facade, proxy: english.proxy,
  bridge: english.bridge, flyweight: english.flyweight, 'chain-of-responsibility': english.chainOfResponsibility, command: english.command,
  interpreter: english.interpreter, iterator: english.iterator, mediator: english.mediator, memento: english.memento, state: english.state,
  'template-method': english.templateMethod, visitor: english.visitor,
  strategy: english.strategy, observer: english.observer, 'god-object': english.godObject,
  'spaghetti-code': english.spaghettiCode, 'golden-hammer': english.goldenHammer, 'lava-flow': english.lavaFlow, 'copy-paste-programming': english.copyPasteProgramming,
  'singleton-addiction': english.singletonAddiction, 'premature-optimization': english.prematureOptimization, 'anemic-domain-model': english.anemicDomainModel, 'magic-numbers': english.magicNumbers,
};

const moreEnglishExercises: typeof englishExercises = {
  'spaghetti-code': antipatternsEnglish.spaghettiCode,
  'golden-hammer': antipatternsEnglish.goldenHammer,
  'lava-flow': antipatternsEnglish.lavaFlow,
  'copy-paste-programming': antipatternsEnglish.copyPasteProgramming,
  'singleton-addiction': antipatternsEnglish.singletonAddiction,
  'premature-optimization': antipatternsEnglish.prematureOptimization,
  'anemic-domain-model': antipatternsEnglish.anemicDomainModel,
  'magic-numbers': antipatternsEnglish.magicNumbers,
  srp: solidEnglish.srp, lsp: solidEnglish.lsp, isp: solidEnglish.isp, dip: solidEnglish.dip,
  bridge: moreEnglish.bridge, flyweight: moreEnglish.flyweight, 'chain-of-responsibility': moreEnglish.chain, command: moreEnglish.command,
  interpreter: moreEnglish.interpreter, iterator: moreEnglish.iterator, mediator: moreEnglish.mediator, memento: moreEnglish.memento,
  state: moreEnglish.state, 'template-method': moreEnglish.templateMethod, visitor: moreEnglish.visitor,
};

const toEnglishTopic = (t: Topic): Topic => (t.id in englishPhases ? { ...t, ...englishPhases[t.id], short: englishPhases[t.id].name, ...sdlcEnglish[t.id as keyof typeof sdlcEnglish] } : {
  ...t, summary: english.summaries[t.id], lesson: englishLessons[t.id], exercise: englishExercises[t.id] ?? moreEnglishExercises[t.id],
});

export const tracks: Record<Locale, Track[]> = {
  tr: turkish,
  en: turkish.map((track) => {
    const groups = track.groups?.map((g) => ({ ...g, ...englishGroups[g.id], topics: g.topics.map(toEnglishTopic) }));
    return { ...track, ...englishTracks[track.id], groups, topics: groups?.flatMap((g) => g.topics) ?? track.topics.map(toEnglishTopic) };
  }),
};

export const topicById = (id: string, locale: Locale) => tracks[locale].flatMap((t) => t.topics).find((t) => t.id === id);
