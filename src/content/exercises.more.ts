import { mainRule, repeat, same, throws } from './exercises';
import type { Exercise } from './types';

const outputType = `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`;

export const bridgeExercise: Exercise = {
  title: 'Kumandalar',
  brief:
    'Televizyon ve radyo için kumandalar var. Çocuk kumandası sesi en fazla 40’a çıkarmalı. Her cihaz için ayrı bir çocuk kumandası yazılmış, radyonunkinde sınır unutulmuş. Kumanda türü ile cihazı ayır: her kumanda her cihazla çalışsın ve cihazın ne olduğunu bilmesin.',
  rules: [
    'createRemotes() tv, radio, kidsTv ve kidsRadio döndürür. louder() ve level() aynı kalmalı.',
    'louder() sesi 10 artırır. Çocuk kumandasında ses 40’ı geçmez.',
    mainRule,
  ],
  files: {
    'remotes.ts': `import { Radio, Tv } from './devices';

export class Remote {
  constructor(protected device: Tv | Radio) {}

  level() {
    return this.device instanceof Tv ? this.device.volume : this.device.knob * 10;
  }

  louder() {
    if (this.device instanceof Tv) this.device.setVolume(this.device.volume + 10);
    else this.device.turn(1);
  }
}

export class KidsTvRemote extends Remote {
  constructor(private tv: Tv) { super(tv); }

  louder() {
    if (this.tv.volume < 40) super.louder();
  }
}

// Ses sınırı burada unutulmuş
export class KidsRadioRemote extends Remote {}
`,
    'devices.ts': `export class Tv {
  volume = 20;
  setVolume(value: number) { this.volume = value; }
}

export class Radio {
  knob = 2;
  turn(steps: number) { this.knob += steps; }
}
`,
    'main.ts': `import { Radio, Tv } from './devices';
import { KidsRadioRemote, KidsTvRemote, Remote } from './remotes';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createRemotes() {
  return {
    tv: new Remote(new Tv()),
    radio: new Remote(new Radio()),
    kidsTv: new KidsTvRemote(new Tv()),
    kidsRadio: new KidsRadioRemote(new Radio()),
  };
}
`,
  },
  locked: ['remotes.ts', 'devices.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createRemotes',
  core: { file: 'remotes.ts', className: 'Remote' },
  coreAdvice: 'Yeni cihaz için kumandaları açman gerekti. 1. aşamaya dönüp kumandaya cihazın türünü değil, ortak bir arayüz vermeyi dene.',
  checks: [{ kind: 'independent', files: ['devices.ts'], name: 'Kumandalar cihaz türlerini tanımıyor', detail: 'remotes.ts bu dosyaya doğrudan veya dolaylı bağlı' }],
  hints: [
    'Kumandanın cihazdan istediği iki şey var: ses kaç ve sesi değiştir. Bunları bir arayüz olarak ayrı bir dosyaya yaz.',
    'Tv ve Radio bu arayüzü sağlasın. Radyonun düğmesini sese çevirmek radyonun kendi işi olsun.',
    'Tek bir KidsRemote yeter. Sınıra kendisi bakar, hangi cihaz olduğunu bilmez. main.ts kumanda ile cihazı eşleştirir.',
  ],
  tests: [
    { name: 'Televizyonun sesi 10 artar', run: (r) => { same(r.tv.level(), 20); r.tv.louder(); same(r.tv.level(), 30); } },
    { name: 'Radyonun sesi 10 artar', run: (r) => { same(r.radio.level(), 20); r.radio.louder(); same(r.radio.level(), 30); } },
    { name: 'Normal kumanda 40’ı geçebilir', run: (r) => { repeat(4, () => r.tv.louder()); same(r.tv.level(), 60); } },
    { name: 'Çocuk kumandası televizyonda 40’ta durur', run: (r) => { repeat(5, () => r.kidsTv.louder()); same(r.kidsTv.level(), 40); } },
    { name: 'Çocuk kumandası radyoda 40’ta durur', run: (r) => { repeat(5, () => r.kidsRadio.louder()); same(r.kidsRadio.level(), 40); } },
  ],
  change: {
    request: 'Yeni hoparlör de kumandayla çalışsın.',
    detail: 'Projene speaker.ts eklendi. createRemotes speaker ve kidsSpeaker da döndürsün. Hoparlörün her basamağı 5 sestir, louder() iki basamak artırmalı.',
    files: {
      'speaker.ts': `export class Speaker {
  step = 4;
  up() { this.step++; }
}
`,
    },
    tests: [
      { name: 'Hoparlörün sesi 10 artar', run: (r) => { same(r.speaker.level(), 20); r.speaker.louder(); same(r.speaker.level(), 30); } },
      { name: 'Çocuk kumandası hoparlörde 40’ta durur', run: (r) => { repeat(5, () => r.kidsSpeaker.louder()); same(r.kidsSpeaker.level(), 40); } },
    ],
  },
  debrief: {
    title: 'Kumanda ve cihaz artık ayrı ayrı büyüyor',
    paragraphs: [
      'Hoparlör için tek bir sınıf yazdın, iki kumandayla da çalıştı. Eski düzende her kumanda türü için ayrı bir hoparlör sınıfı gerekirdi.',
      'Radyo ve hoparlörü ortak arayüze uydurmak Adapter’a benzer. Bridge’i farklı yapan, iki tarafın baştan ayrı çeşitlenecek şekilde tasarlanmasıdır.',
    ],
  },
};

export const flyweightExercise: Exercise = {
  title: 'Şehir haritası',
  brief:
    'Haritadaki her nokta kendi simgesini yeniden yüklüyor. 1000 ağaç varsa aynı resim 1000 kez iniyor. Aynı türdeki noktalar tek bir simgeyi paylaşsın. CityMap simgeyi kendisi kurmasın, hazır olanı istesin.',
  rules: [
    'createMap(output), add(tür, x, y) ve draw() aynı kalmalı, testler bunları çağırır.',
    'Bir simge kurulunca “load tür” yazar. Her tür yalnızca bir kez yüklenmeli.',
    mainRule,
  ],
  files: {
    'map.ts': `import { Icon } from './icon';
import type { Output } from './types';

export class CityMap {
  private places: { icon: Icon; x: number; y: number }[] = [];

  constructor(private output: Output) {}

  add(kind: string, x: number, y: number) {
    // Aynı resim her nokta için yeniden yükleniyor
    this.places.push({ icon: new Icon(kind, this.output), x, y });
  }

  draw() {
    return this.places.map(({ icon, x, y }) => \`\${icon.name} \${x},\${y}\`);
  }
}
`,
    'icon.ts': `import type { Output } from './types';

export class Icon {
  constructor(readonly name: string, output: Output) {
    output(\`load \${name}\`);
  }
}
`,
    'main.ts': `import { CityMap } from './map';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createMap = (output: Output) => new CityMap(output);
`,
    'types.ts': outputType,
  },
  locked: ['map.ts', 'icon.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createMap',
  core: { file: 'map.ts', className: 'CityMap' },
  coreAdvice: 'Simge kuralı için CityMap’i açman gerekti. 1. aşamaya dönüp hangi simgenin verileceğine simgeleri tutan sınıfın karar vermesini dene.',
  checks: [{ kind: 'constructs', classes: ['Icon'], name: 'CityMap simge kurmuyor', detail: 'map.ts içinde new ile kuruluyor' }],
  hints: [
    'Noktada iki tür bilgi var: herkes için aynı olan simge ve yalnızca ona özel olan yer. Paylaşılacak olan simge.',
    'Icons adında bir havuz yaz. get(tür), simge varsa onu verir, yoksa bir kez kurup saklar.',
    'CityMap havuzu constructor’dan alsın ve add() içinde ondan istesin. Havuzu main.ts kursun.',
  ],
  tests: [
    { name: 'Noktalar yerleriyle çizilir', run: (m) => { m.add('tree', 1, 2); m.add('school', 3, 4); same(m.draw(), ['tree 1,2', 'school 3,4']); } },
    { name: 'Aynı tür yalnızca bir kez yüklenir', run: (m, output) => { m.add('tree', 1, 1); m.add('tree', 2, 2); m.add('tree', 3, 3); same(output, ['load tree']); same(m.draw().length, 3); } },
    { name: 'Farklı türler ayrı ayrı yüklenir', run: (m, output) => { m.add('tree', 1, 1); m.add('bus', 2, 2); same(output, ['load tree', 'load bus']); } },
    { name: 'Kullanılmayan simge yüklenmez', run: (m, output) => { m.draw(); same(output, []); } },
  ],
  change: {
    request: 'Bazı türlerin resmi yok, harita bozuk görünüyor.',
    detail: 'Yalnızca tree, school ve bus türlerinin resmi var. Diğer bütün türler için “pin” simgesi kullanılsın. O da yalnızca bir kez yüklensin.',
    tests: [
      { name: 'Resmi olmayan tür pin olarak çizilir', run: (m) => { m.add('castle', 5, 5); same(m.draw(), ['pin 5,5']); } },
      { name: 'Farklı bilinmeyen türler tek pin paylaşır', run: (m, output) => { m.add('castle', 1, 1); m.add('zoo', 2, 2); m.add('tree', 3, 3); same(output, ['load pin', 'load tree']); } },
    ],
  },
  debrief: {
    title: 'Noktalar artık simgeleri paylaşıyor',
    paragraphs: [
      'Harita kaç nokta olursa olsun her resim bir kez yükleniyor. Pin kuralı da havuzda kaldığı için CityMap değişmedi.',
      'Paylaşılan simge hiç değişmemeli. Icon’daki readonly bunun içindi: biri bir ağacın adını değiştirebilseydi haritadaki bütün ağaçlar değişirdi.',
    ],
  },
};

export const chainExercise: Exercise = {
  title: 'Destek hattı',
  brief:
    'Support, gelen soruyu kimin yanıtlayacağına uzun bir if zinciriyle karar veriyor. Her yeni kişi bu fonksiyonu büyütüyor. Yanıtlayanları halkalara çevir: her halka ya yanıtlasın ya da soruyu sonrakine versin.',
  rules: [
    'createSupport() ve ask({ topic, urgent }) aynı kalmalı. ask(), yanıtlayanın adını döndürür.',
    'password sorusunu bot, invoice sorusunu billing, bug ve crash sorularını engineer yanıtlar. Kimse yanıtlamazsa manager.',
    mainRule,
  ],
  files: {
    'support.ts': `import type { Question } from './types';

export class Support {
  ask({ topic }: Question) {
    if (topic === 'password') return 'bot';
    if (topic === 'invoice') return 'billing';
    if (topic === 'bug' || topic === 'crash') return 'engineer';
    return 'manager';
  }
}
`,
    'types.ts': `export interface Question {
  topic: string;
  urgent?: boolean;
}
`,
    'main.ts': `import { Support } from './support';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createSupport = () => new Support();
`,
  },
  locked: ['support.ts', 'types.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createSupport',
  core: { file: 'support.ts', className: 'Support' },
  coreAdvice: 'Yeni kişi için Support’u açman gerekti. 1. aşamaya dönüp Support’a yanıtlayanları dışarıdan vermeyi dene.',
  checks: [{ kind: 'branching', variants: ['password', 'invoice', 'bug', 'crash'], name: 'Konuya göre dallanma yok', detail: 'tek bir fonksiyon birden çok konuyu ayırt ediyor' }],
  hints: [
    'Bir halkanın bilmesi gereken iki şey var: hangi soruyu yanıtlar ve kendinden sonra kim gelir?',
    'Halkaların hepsi aynı metodu sağlasın: ask(question). Yanıtlayamıyorsa next.ask(question) desin. Zincirin sonunda herkesi kabul eden manager dursun.',
    'Konu adları halka kurulurken verilsin: new Agent(\'billing\', [\'invoice\'], next). Zinciri main.ts kursun, Support yalnızca ilk halkayı bilsin.',
  ],
  tests: [
    { name: 'Parola sorusunu bot yanıtlar', run: (s) => same(s.ask({ topic: 'password' }), 'bot') },
    { name: 'Fatura sorusunu billing yanıtlar', run: (s) => same(s.ask({ topic: 'invoice' }), 'billing') },
    { name: 'Hata ve çökmeyi engineer yanıtlar', run: (s) => same([s.ask({ topic: 'bug' }), s.ask({ topic: 'crash' })], ['engineer', 'engineer']) },
    { name: 'Kimsenin bilmediği soru manager’a gider', run: (s) => same(s.ask({ topic: 'partnership' }), 'manager') },
  ],
  change: {
    request: 'Acil sorular beklemesin, nöbetçiye gitsin.',
    detail: 'urgent: true olan bütün soruları konusu ne olursa olsun “on-call” yanıtlasın. Acil olmayanlar eskisi gibi ilerlesin.',
    tests: [
      { name: 'Acil parola sorusu nöbetçiye gider', run: (s) => same(s.ask({ topic: 'password', urgent: true }), 'on-call') },
      { name: 'Bilinmeyen konudaki acil soru nöbetçiye gider', run: (s) => same(s.ask({ topic: 'fire', urgent: true }), 'on-call') },
      { name: 'Acil olmayan soru yolunu değiştirmez', run: (s) => { same(s.ask({ topic: 'x', urgent: true }), 'on-call'); same(s.ask({ topic: 'invoice', urgent: false }), 'billing'); } },
    ],
  },
  debrief: {
    title: 'Soru, yanıtlayacak kişiyi kendisi buluyor',
    paragraphs: [
      'Nöbetçi konuya değil aciliyete bakıyor. Halkalar yalnızca aynı metodu paylaştığı için bu fark kimseyi etkilemedi.',
      'Sıra önemli: nöbetçiyi zincirin sonuna koysaydın acil parola sorusunu bot yanıtlardı. Bu yüzden zincirin kurulduğu yer tek ve okunur olmalı.',
    ],
  },
};

export const commandExercise: Exercise = {
  title: 'Metin düzenleyici',
  brief:
    'Düzenleyicide yazma, silme ve geri alma var. Geri alma yalnızca yazmayı biliyor, silinen metin geri gelmiyor. History sınıfı işlemleri tek tek tanıyor ve her yeni işlemde büyüyor. Her işlemi, kendini geri alabilen bir nesneye çevir. History yalnızca bu nesneleri sırayla tutsun.',
  rules: [
    'createEditor() text, type(metin), erase(adet), undo() ve history döndürür. Bunlar aynı kalmalı.',
    'undo() işlemleri sondan başa geri alır. Geri alınacak bir şey yoksa hiçbir şey yapmaz.',
    mainRule,
  ],
  files: {
    'history.ts': `export class History {
  text = '';
  private typed: number[] = [];

  type(text: string) {
    this.text += text;
    this.typed.push(text.length);
  }

  erase(count: number) {
    // Silinen metin hiçbir yerde saklanmıyor
    this.text = this.text.slice(0, -count);
  }

  undo() {
    const length = this.typed.pop();
    if (length) this.text = this.text.slice(0, -length);
  }
}
`,
    'main.ts': `import { History } from './history';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createEditor() {
  const history = new History();
  return {
    history,
    get text() { return history.text; },
    type: (text: string) => history.type(text),
    erase: (count: number) => history.erase(count),
    undo: () => history.undo(),
  };
}
`,
  },
  locked: ['history.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createEditor',
  core: { file: 'history.ts', className: 'History' },
  coreAdvice: 'Yeni işlem için History’yi açman gerekti. 1. aşamaya dönüp geri almayı işlemin kendisine bırakmayı dene.',
  checks: [{ kind: 'mentions', names: ['text', 'type', 'erase', 'slice'], name: 'History işlemleri tek tek tanımıyor', detail: 'history.ts içinde kullanılıyor' }],
  hints: [
    'Metni History’den çıkar, kendi nesnesinde dursun: { text: string }. History’ye yalnızca yapılan işler kalsın.',
    'Command arayüzü yaz: run() ve undo(). TypeText ve EraseText bunu sağlasın. EraseText neyi sildiğini run() sırasında hatırlasın.',
    'history.run(command) komutu çalıştırıp listeye ekler, history.undo() sonuncuyu çıkarıp geri alır. type ve erase komutlarını main.ts kurar.',
  ],
  tests: [
    { name: 'Yazılan metin eklenir', run: (e) => { e.type('Hello'); e.type(' Ada'); same(e.text, 'Hello Ada'); } },
    { name: 'Silme sondan siler', run: (e) => { e.type('Hello'); e.erase(2); same(e.text, 'Hel'); } },
    { name: 'Yazma geri alınır', run: (e) => { e.type('Hello'); e.type(' Ada'); e.undo(); same(e.text, 'Hello'); } },
    { name: 'Silme geri alınır', run: (e) => { e.type('Hello'); e.erase(2); e.undo(); same(e.text, 'Hello'); } },
    { name: 'İşlemler sondan başa geri alınır', run: (e) => { e.type('Hello'); e.erase(4); e.type('i'); repeat(2, () => e.undo()); same(e.text, 'Hello'); e.undo(); same(e.text, ''); } },
    { name: 'Boş geçmişte geri alma sorun çıkarmaz', run: (e) => { e.undo(); same(e.text, ''); } },
  ],
  change: {
    request: 'Metni büyük harfe çeviren bir düğme istiyoruz.',
    detail: 'createEditor bir de upper() döndürsün. Bütün metni büyük harfe çevirir ve o da geri alınabilir. Geri alınca harfler eski hâline döner.',
    tests: [
      { name: 'upper() metni büyük harfe çevirir', run: (e) => { e.type('Hi Ada'); e.upper(); same(e.text, 'HI ADA'); } },
      { name: 'upper() geri alınınca harfler eski hâline döner', run: (e) => { e.type('Hi Ada'); e.upper(); e.undo(); same(e.text, 'Hi Ada'); } },
      { name: 'upper() diğer işlemlerle birlikte geri alınır', run: (e) => { e.type('Hi'); e.upper(); e.erase(1); repeat(2, () => e.undo()); same(e.text, 'Hi'); } },
    ],
  },
  debrief: {
    title: 'Her işlem kendi geri alınışını taşıyor',
    paragraphs: [
      'History ne yazmayı ne silmeyi biliyor, yalnızca sırayı tutuyor. upper() bu yüzden onu değiştirmeden eklendi.',
      'upper() eski metni saklamak zorundaydı, çünkü “HI ADA”ya bakıp eski harfleri bulamazsın. Tersi hesaplanamayan işlemlerde komut küçük bir memento taşır.',
    ],
  },
};

export const interpreterExercise: Exercise = {
  title: 'Gelen kutusu',
  brief:
    'Gelen kutusunda “from:ada and unread” gibi sorgularla arama yapılabiliyor. Inbox sorguyu parçalayıp kendisi yorumluyor. “not” yalnızca unread ile çalışıyor, “not from:ada” hiçbir şey bulmuyor. Dilin her kuralını küçük bir nesneye çevir, Inbox sorgu dilini bilmesin.',
  rules: [
    'createInbox() ve search(sorgu) aynı kalmalı. search(), uyan mesajların numaralarını döndürür.',
    'Dil: from:<isim>, unread, not <kural>, <kural> and <kural>.',
    mainRule,
  ],
  files: {
    'inbox.ts': `import type { Message } from './types';

export class Inbox {
  constructor(private messages: Message[]) {}

  search(query: string) {
    return this.messages.filter((message) => this.matches(query, message)).map((message) => message.id);
  }

  private matches(query: string, message: Message) {
    for (const part of query.split(' and ')) {
      if (part.startsWith('from:')) {
        if (message.from !== part.slice(5)) return false;
      } else if (part === 'unread') {
        if (!message.unread) return false;
      } else if (part === 'not unread') {
        if (message.unread) return false;
      } else {
        return false; // Diğer kurallarla "not" unutulmuş
      }
    }
    return true;
  }
}
`,
    'types.ts': `export interface Message {
  id: number;
  from: string;
  unread: boolean;
}
`,
    'main.ts': `import { Inbox } from './inbox';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createInbox() {
  return new Inbox([
    { id: 1, from: 'ada', unread: true },
    { id: 2, from: 'ada', unread: false },
    { id: 3, from: 'can', unread: true },
    { id: 4, from: 'elif', unread: false },
  ]);
}
`,
  },
  locked: ['inbox.ts', 'types.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createInbox',
  core: { file: 'inbox.ts', className: 'Inbox' },
  coreAdvice: 'Dile yeni bir kelime eklemek için Inbox’ı açman gerekti. 1. aşamaya dönüp sorguyu kurala çeviren kodu Inbox’ın dışına taşımayı dene.',
  checks: [{ kind: 'mentions', names: ['split', 'startsWith', 'slice', 'from', 'unread'], name: 'Inbox sorgu dilini bilmiyor', detail: 'inbox.ts içinde kullanılıyor' }],
  hints: [
    'Bütün kurallar aynı soruyu yanıtlar: matches(message). From, Unread, Not ve And sınıflarını bu arayüzle yaz.',
    'Not içinde bir kural, And içinde birden çok kural taşır. Not, içindekinin tersini söyler ve içindekinin ne olduğunu bilmez.',
    'parse(sorgu) yazıyı kurallara çevirsin: önce “ and ” ile böl, sonra baştaki “not ” kelimesine bak, en sonda from: ve unread kalır. Inbox bu fonksiyonu constructor’dan alsın.',
  ],
  tests: [
    { name: 'Gönderene göre bulur', run: (i) => same(i.search('from:ada'), [1, 2]) },
    { name: 'Okunmamışları bulur', run: (i) => same(i.search('unread'), [1, 3]) },
    { name: 'and iki kuralı birlikte ister', run: (i) => same(i.search('from:ada and unread'), [1]) },
    { name: 'not unread okunmuşları bulur', run: (i) => same(i.search('not unread'), [2, 4]) },
    { name: 'not, from ile de çalışır', run: (i) => same(i.search('not from:ada'), [3, 4]) },
    { name: 'and içinde not kullanılabilir', run: (i) => same(i.search('unread and not from:ada'), [3]) },
  ],
  change: {
    request: 'İki kişiden gelenleri birlikte arayabilelim.',
    detail: 'Dile or eklensin. and daha sıkı bağlanır: “from:elif or from:ada and unread”, elif’ten gelenler ile ada’dan gelen okunmamışları bulur.',
    tests: [
      { name: 'or iki kuraldan birini yeterli sayar', run: (i) => same(i.search('from:ada or from:can'), [1, 2, 3]) },
      { name: 'and, or’dan daha sıkı bağlanır', run: (i) => same(i.search('from:elif or from:ada and unread'), [1, 4]) },
      { name: 'or, not ile birlikte çalışır', run: (i) => same(i.search('not unread or from:can'), [2, 3, 4]) },
    ],
  },
  debrief: {
    title: 'Küçük bir dil yazdın',
    paragraphs: [
      'Or için tek bir kural ve parse() içinde tek bir adım yetti. And, Not ve From olduğu gibi kaldı.',
      'Öncelik, yazıyı hangi sırayla böldüğünden geliyor: önce or, sonra and. Parantez istenirse bölmek yetmez, o noktada hazır bir ayrıştırıcı kullanmak daha doğrudur.',
    ],
  },
};

export const iteratorExercise: Exercise = {
  title: 'Haber özeti',
  brief:
    'Sunucu haberleri sayfa sayfa veriyor. Digest ilk haberleri gösteriyor ve haber arıyor ama yalnızca ilk sayfaya bakıyor. Sayfaları gezme işini Digest’ten al. O yalnızca sıradaki haberi istesin. Dikkat: gerekmeyen sayfa yüklenmemeli.',
  rules: [
    'createDigest(output), first(adet) ve find(kelime) aynı kalmalı, testler bunları çağırır.',
    'Sunucu her sayfa için “load numara” yazar. Aranan bulunduysa sonraki sayfa yüklenmez.',
    mainRule,
  ],
  files: {
    'digest.ts': `import type { Server } from './server';

export class Digest {
  constructor(private server: Server) {}

  first(count: number) {
    // Yalnızca ilk sayfa geziliyor
    return this.server.page(1).slice(0, count);
  }

  find(word: string) {
    return this.server.page(1).find((title) => title.includes(word));
  }
}
`,
    'server.ts': `import type { Output } from './types';

const pages = [
  ['Rain expected', 'New bridge opens'],
  ['Team wins cup', 'Prices fall'],
  ['Library renewed', 'Cat rescued'],
];

export class Server {
  constructor(private output: Output) {}

  /** Sayfalar 1'den başlar, son sayfadan sonrası boştur */
  page(number: number): string[] {
    this.output(\`load \${number}\`);
    return pages[number - 1] ?? [];
  }
}
`,
    'main.ts': `import { Digest } from './digest';
import { Server } from './server';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createDigest = (output: Output) => new Digest(new Server(output));
`,
    'types.ts': outputType,
  },
  locked: ['digest.ts', 'server.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createDigest',
  core: { file: 'digest.ts', className: 'Digest' },
  coreAdvice: 'Yeni kaynak için Digest’i açman gerekti. 1. aşamaya dönüp Digest’e sunucu yerine gezilebilen bir haber listesi vermeyi dene.',
  checks: [{ kind: 'mentions', names: ['Server', 'server', 'page'], name: 'Digest sayfaları bilmiyor', detail: 'digest.ts içinde kullanılıyor' }],
  hints: [
    'Digest’in tek ihtiyacı sıradaki haber. TypeScript’te bunun adı Iterable<string>, for…of ile gezilir.',
    'Üreteç fonksiyonu işini kolaylaştırır: [Symbol.iterator] metodunu * ile yaz, sayfayı iste, haberleri yield et, boş sayfa gelince dur.',
    'first() içinde yeterince haber alınca döngüden hemen çık. Bir haber fazla istersen gereksiz sayfa yüklenir.',
  ],
  tests: [
    { name: 'İlk iki haber gelir', run: (d) => same(d.first(2), ['Rain expected', 'New bridge opens']) },
    { name: 'İki haber için yalnızca ilk sayfa yüklenir', run: (d, output) => { d.first(2); same(output, ['load 1']); } },
    { name: 'Haberler sonraki sayfalardan devam eder', run: (d) => same(d.first(5), ['Rain expected', 'New bridge opens', 'Team wins cup', 'Prices fall', 'Library renewed']) },
    { name: 'Son sayfadaki haber bulunur', run: (d) => same(d.find('Cat'), 'Cat rescued') },
    { name: 'Bulununca sonraki sayfa yüklenmez', run: (d, output) => { same(d.find('bridge'), 'New bridge opens'); same(output, ['load 1']); } },
    { name: 'Olmayan haber için undefined döner', run: (d) => same(d.find('Dragon'), undefined) },
  ],
  change: {
    request: 'Haberler bitince arşivden devam edelim.',
    detail: 'Projene archive.ts eklendi. Sunucudaki haberler bitince arşivdeki haberler sırayla gelsin, arama arşive de baksın.',
    files: { 'archive.ts': `export const archive = ['Old mill restored', 'First tram runs'];\n` },
    tests: [
      { name: 'Haberler arşivden devam eder', run: (d) => same(d.first(7).slice(5), ['Cat rescued', 'Old mill restored']) },
      { name: 'Arşivdeki haber bulunur', run: (d) => same(d.find('tram'), 'First tram runs') },
    ],
  },
  debrief: {
    title: 'Digest yalnızca “sıradaki” diyor',
    paragraphs: [
      'Sayfalı sunucu ve düz dizi tek bir gezinti oldu. Digest ikisinin farkını hiç görmedi.',
      'Haberler istendikçe geldiği için gereksiz sayfa yüklenmiyor. Bütün sayfaları önceden bir diziye doldursaydın testler bunu “load 2” satırından yakalardı.',
    ],
  },
};

export const mediatorExercise: Exercise = {
  title: 'Toplantı odası',
  brief:
    'Projeksiyon açılınca lamba sönüyor ve perde kapanıyor. Projector diğer iki cihazı doğrudan tanıyor. Perde ise projeksiyonu tanımıyor, bu yüzden film sırasında perde açılınca kimse projeksiyonu kapatmıyor. Cihazlar birbirini tanımasın, aralarındaki kuralları oda yönetsin.',
  rules: [
    'createRoom() projector, lamp ve curtain döndürür. start(), stop(), open(), close(), running, lit ve isOpen aynı kalmalı.',
    'Projeksiyon açılınca lamba söner, perde kapanır. Kapanınca lamba yanar, perde olduğu gibi kalır. Perde açılırsa çalışan projeksiyon kapanır.',
    mainRule,
  ],
  files: {
    'projector.ts': `import type { Curtain } from './curtain';
import type { Lamp } from './lamp';

export class Projector {
  running = false;

  constructor(private lamp: Lamp, private curtain: Curtain) {}

  start() {
    this.running = true;
    this.lamp.lit = false;
    this.curtain.close();
  }

  stop() {
    this.running = false;
    this.lamp.lit = true;
  }
}
`,
    'lamp.ts': `export class Lamp {
  lit = true;
}
`,
    'curtain.ts': `export class Curtain {
  isOpen = true;

  // Projeksiyon çalışırken açılırsa kimsenin haberi olmuyor
  open() { this.isOpen = true; }
  close() { this.isOpen = false; }
}
`,
    'main.ts': `import { Curtain } from './curtain';
import { Lamp } from './lamp';
import { Projector } from './projector';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createRoom() {
  const lamp = new Lamp();
  const curtain = new Curtain();
  return { lamp, curtain, projector: new Projector(lamp, curtain) };
}
`,
  },
  locked: ['projector.ts', 'lamp.ts', 'curtain.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createRoom',
  core: { file: 'projector.ts', className: 'Projector' },
  coreAdvice: 'Klima için Projector’ı açman gerekti. 1. aşamaya dönüp cihazların yalnızca olanı bildirmesini, kararı odanın vermesini dene.',
  checks: [{ kind: 'independent', files: ['lamp.ts', 'curtain.ts'], name: 'Projector diğer cihazları tanımıyor', detail: 'projector.ts bu dosyaya doğrudan veya dolaylı bağlı' }],
  hints: [
    'Cihaz kendi durumunu değiştirsin ve yalnızca haber versin: “açıldım”, “kapandım”. Haberi alan tarafı küçük bir arayüz olarak ayrı bir dosyaya yaz.',
    'Room bu arayüzü sağlasın ve bütün cihazları tanısın. Hangi haberde ne yapılacağı yalnızca orada dursun.',
    'Cihazlar odayı, oda cihazları bekler. Çözüm: cihazları önce kur, odayı onlara sonra ver. Ya da cihaza constructor’da haber verecek bir fonksiyon geç.',
  ],
  tests: [
    { name: 'Projeksiyon açılınca lamba söner, perde kapanır', run: (r) => { r.projector.start(); same([r.projector.running, r.lamp.lit, r.curtain.isOpen], [true, false, false]); } },
    { name: 'Projeksiyon kapanınca lamba yanar, perde kapalı kalır', run: (r) => { r.projector.start(); r.projector.stop(); same([r.projector.running, r.lamp.lit, r.curtain.isOpen], [false, true, false]); } },
    { name: 'Perde açılınca çalışan projeksiyon kapanır', run: (r) => { r.projector.start(); r.curtain.open(); same([r.projector.running, r.lamp.lit, r.curtain.isOpen], [false, true, true]); } },
    { name: 'Projeksiyon kapalıyken perde lambaya dokunmaz', run: (r) => { r.lamp.lit = false; r.curtain.close(); r.curtain.open(); same([r.lamp.lit, r.curtain.isOpen], [false, true]); } },
  ],
  change: {
    request: 'Klima toplantıda çok ses yapıyor.',
    detail: 'Projene airCon.ts eklendi. createRoom airCon da döndürsün. Projeksiyon çalışırken mode “quiet”, kapanınca “normal” olsun. Perde açıldığı için kapanırsa da normale dönsün.',
    files: { 'airCon.ts': `export class AirCon {\n  mode: 'normal' | 'quiet' = 'normal';\n}\n` },
    tests: [
      { name: 'Projeksiyon açılınca klima sessizleşir', run: (r) => { r.projector.start(); same(r.airCon.mode, 'quiet'); } },
      { name: 'Projeksiyon kapanınca klima normale döner', run: (r) => { r.projector.start(); r.projector.stop(); same(r.airCon.mode, 'normal'); } },
      { name: 'Perde açılınca klima da normale döner', run: (r) => { r.projector.start(); r.curtain.open(); same(r.airCon.mode, 'normal'); } },
    ],
  },
  debrief: {
    title: 'Kuralları artık oda biliyor',
    paragraphs: [
      'Projeksiyon klimadan habersiz. Yeni kuralı yalnızca odaya ekledin, perdeyle ilgili durum da kendiliğinden çalıştı.',
      'Bedeli şu: bütün kurallar tek yerde toplanıyor. Odaya ses sistemi, takvim ve kapı kilidi de gelirse Room şişer. O zaman onu konulara göre bölmek gerekir.',
    ],
  },
};

export const mementoExercise: Exercise = {
  title: 'Çizim tahtası',
  brief:
    'Tahtada renk, kalınlık ve çizgiler var. History, geri alabilmek için tahtanın alanlarını tek tek kopyalıyor ve çizgileri unutmuş. Tahtaya eklenen her alan History’yi de değiştiriyor. Tahta kendi kaydını kendisi çıkarsın, History kaydın içine bakmadan saklasın.',
  rules: [
    'createBoard() canvas ve history döndürür. history.save() o anki hâli saklar, history.undo() son kayda döner.',
    'Kayıt alındıktan sonra çizilenler eski kaydı değiştirmemeli. Kayıt yoksa undo() hiçbir şey yapmaz.',
    mainRule,
  ],
  files: {
    'history.ts': `import type { Canvas } from './canvas';

export class History {
  // Çizgiler burada unutulmuş
  private saves: { color: string; width: number }[] = [];

  constructor(private canvas: Canvas) {}

  save() {
    this.saves.push({ color: this.canvas.color, width: this.canvas.width });
  }

  undo() {
    const save = this.saves.pop();
    if (!save) return;
    this.canvas.color = save.color;
    this.canvas.width = save.width;
  }
}
`,
    'canvas.ts': `export class Canvas {
  color = 'black';
  width = 1;
  lines: string[] = [];

  draw(shape: string) {
    this.lines.push(\`\${this.color} \${shape} \${this.width}px\`);
  }
}
`,
    'main.ts': `import { Canvas } from './canvas';
import { History } from './history';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createBoard() {
  const canvas = new Canvas();
  return { canvas, history: new History(canvas) };
}
`,
  },
  locked: ['history.ts', 'canvas.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createBoard',
  core: { file: 'history.ts', className: 'History' },
  coreAdvice: 'Yeni alan için History’yi açman gerekti. 1. aşamaya dönüp kaydı çıkarma ve geri yükleme işini Canvas’a bırakmayı dene.',
  checks: [{ kind: 'mentions', names: ['color', 'width', 'lines'], name: 'History tahtanın alanlarını bilmiyor', detail: 'history.ts içinde kullanılıyor' }],
  hints: [
    'Canvas’a iki metot ekle: save() kendi kaydını döndürsün, restore(kayıt) ona geri dönsün.',
    'lines bir dizi. Kayda dizinin kendisini koyarsan sonradan çizilenler kayda da girer, kopyasını koy.',
    'History yalnızca kayıtları bir listede tutsun: saves.push(canvas.save()). Kaydın türünü Canvas’tan alabilir ama alanlarına bakmasın.',
  ],
  tests: [
    { name: 'Renk ve kalınlık geri gelir', run: ({ canvas, history }) => { history.save(); canvas.color = 'red'; canvas.width = 5; history.undo(); same([canvas.color, canvas.width], ['black', 1]); } },
    { name: 'Çizilen çizgi geri alınır', run: ({ canvas, history }) => { history.save(); canvas.draw('circle'); history.undo(); same(canvas.lines, []); } },
    { name: 'Sonradan çizilenler eski kayda karışmaz', run: ({ canvas, history }) => { canvas.draw('circle'); history.save(); canvas.draw('square'); history.undo(); same(canvas.lines, ['black circle 1px']); } },
    { name: 'Adımlar sondan başa geri alınır', run: ({ canvas, history }) => { history.save(); canvas.draw('a'); history.save(); canvas.draw('b'); history.undo(); same(canvas.lines.length, 1); history.undo(); same(canvas.lines.length, 0); } },
    { name: 'Kayıt yokken geri alma sorun çıkarmaz', run: ({ canvas, history }) => { canvas.draw('circle'); history.undo(); same(canvas.lines.length, 1); } },
  ],
  change: {
    request: 'Tahtanın arka plan rengi de değişebilsin.',
    detail: 'canvas.background eklensin, başta “white” olsun. Kaydedilip geri alınınca o da eski hâline dönmeli.',
    tests: [
      { name: 'Arka plan başta beyaz', run: ({ canvas }) => same(canvas.background, 'white') },
      { name: 'Arka plan da geri alınır', run: ({ canvas, history }) => { history.save(); canvas.background = 'blue'; history.undo(); same(canvas.background, 'white'); } },
    ],
  },
  debrief: {
    title: 'Tahta kendi kaydını çıkarıyor',
    paragraphs: [
      'Yeni alan yalnızca Canvas’ı değiştirdi, çünkü neyin kaydedileceğini bilen tek yer orası.',
      'Her kayıt bütün çizgilerin kopyasını taşıyor. Binlerce çizgi olursa bellek dolar. O zaman her adımı geri alan Command ya da değişmeyen kısımları paylaşan bir yapı düşünülür.',
    ],
  },
};

export const stateExercise: Exercise = {
  title: 'Yazı onayı',
  brief:
    'Bir yazı taslak, incelemede veya yayında olabilir. Article her metotta durumu karşılaştırıyor. Birinde yayında durumu unutulmuş ve yayındaki yazı değiştirilebiliyor. Her durumu kendi sınıfına çevir: neye izin verildiğini ve sıradaki durumu o bilsin.',
  rules: [
    'createArticle() ve edit(metin), submit(), approve(), reject(), text, label aynı kalmalı.',
    'Taslak düzenlenir ve incelemeye gönderilir. İncelemedeki onaylanır veya taslağa döner. İzin verilmeyen her işlem hata verir.',
    mainRule,
  ],
  files: {
    'article.ts': `export class Article {
  text = '';
  private status = 'draft';

  get label() {
    if (this.status === 'draft') return 'Draft';
    if (this.status === 'review') return 'In review';
    return 'Published';
  }

  edit(text: string) {
    // Yayındaki yazı burada unutulmuş
    if (this.status === 'review') throw new Error('İncelemedeyken değişmez');
    this.text = text;
  }

  submit() { this.move('draft', 'review'); }
  approve() { this.move('review', 'published'); }
  reject() { this.move('review', 'draft'); }

  private move(from: string, to: string) {
    if (this.status !== from) throw new Error('Bu durumda yapılamaz');
    this.status = to;
  }
}
`,
    'main.ts': `import { Article } from './article';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createArticle = () => new Article();
`,
  },
  locked: ['article.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createArticle',
  core: { file: 'article.ts', className: 'Article' },
  coreAdvice: 'Yeni durum için Article’ı açman gerekti. 1. aşamaya dönüp sıradaki duruma, durumların kendisinin karar vermesini dene.',
  checks: [{ kind: 'mentions', names: ['status', 'move'], name: 'Article durumları karşılaştırmıyor', detail: 'article.ts içinde kullanılıyor' }],
  hints: [
    'State arayüzü yaz: label, edit(), submit(), approve(), reject(). Metotlar sıradaki durumu döndürsün.',
    'Çoğu işlem çoğu durumda yasak. Hepsi hata veren bir temel sınıf yaz, her durum yalnızca izin verdiği işlemi değiştirsin.',
    'Article işi duruma bıraksın: this.state = this.state.approve(). İlk durumu constructor’dan alsın, main.ts new Article(new Draft()) desin.',
  ],
  tests: [
    { name: 'Yeni yazı taslaktır ve düzenlenir', run: (a) => { a.edit('Hi'); same([a.text, a.label], ['Hi', 'Draft']); } },
    { name: 'Gönderilen yazı incelemededir ve değişmez', run: (a) => { a.submit(); same(a.label, 'In review'); throws(() => a.edit('x')); } },
    { name: 'Reddedilen yazı yeniden taslak olur', run: (a) => { a.submit(); a.reject(); same(a.label, 'Draft'); a.edit('Hi'); same(a.text, 'Hi'); } },
    { name: 'Onaylar tamamlanınca yazı yayındadır', run: (a) => { a.submit(); publish(a); same(a.label, 'Published'); } },
    { name: 'Yayındaki yazı değiştirilemez', run: (a) => { a.edit('Hi'); a.submit(); publish(a); throws(() => a.edit('x')); same(a.text, 'Hi'); } },
    { name: 'Sırası gelmeyen işlem hata verir', run: (a) => { throws(() => a.approve()); throws(() => a.reject()); a.submit(); throws(() => a.submit()); } },
  ],
  change: {
    request: 'Yayından önce ikinci bir kişi de onaylasın.',
    detail: 'İlk onaydan sonra yazı “Second review” durumuna geçsin. İkinci onayla yayınlansın, reddedilirse taslağa dönsün. Bu durumda da düzenlenemez.',
    tests: [
      { name: 'İlk onay ikinci incelemeye geçirir', run: (a) => { a.submit(); a.approve(); same(a.label, 'Second review'); throws(() => a.edit('x')); } },
      { name: 'İkinci onay yayınlar', run: (a) => { a.submit(); a.approve(); same(a.label, 'Second review'); a.approve(); same(a.label, 'Published'); } },
      { name: 'İkinci inceleme taslağa döndürebilir', run: (a) => { a.submit(); a.approve(); same(a.label, 'Second review'); a.reject(); same(a.label, 'Draft'); } },
    ],
  },
  debrief: {
    title: 'Yazı kendi durumuna soruyor',
    paragraphs: [
      'Yeni durum bir sınıf ve bir geçişle geldi. Article’da ikinci bir onaydan söz eden hiçbir satır yok.',
      'Hepsi hata veren temel sınıf işe yaradı: yeni bir durum unutulan işlemlere izin vermez, onları reddeder. Güvenli olan varsayılan budur.',
    ],
  },
};
/** Approves until the article is out, however many approvals that takes. */
function publish(article: any) {
  for (let i = 0; i < 5 && article.label !== 'Published'; i++) article.approve();
}

export const templateMethodExercise: Exercise = {
  title: 'Temizlik robotu',
  brief:
    'Robotun süpürme ve silme programları var. Adımlar aynı: üsten çık, odaları gez, üsse dön. Program sınıfı ikisini de baştan sona ayrı yazmış, silmede üsse dönüş unutulmuş ve robotun pili bitiyor. Ortak sırayı bir kez yaz, programlar yalnızca odada ne yapılacağını söylesin.',
  rules: [
    'createRobot(output) vacuum ve mop döndürür, run(odalar) aynı kalmalı.',
    'Oda listesi boşsa robot üsten hiç çıkmaz.',
    mainRule,
  ],
  files: {
    'program.ts': `import type { Output } from './types';

export class Program {
  constructor(private output: Output, private kind: string) {}

  run(rooms: string[]) {
    if (this.kind === 'vacuum') {
      if (rooms.length === 0) return;
      this.output('leave dock');
      for (const room of rooms) this.output(\`vacuum \${room}\`);
      this.output('return to dock');
    } else if (this.kind === 'mop') {
      if (rooms.length === 0) return;
      this.output('leave dock');
      for (const room of rooms) this.output(\`mop \${room}\`);
      // Üsse dönüş burada unutulmuş
    }
  }
}
`,
    'main.ts': `import { Program } from './program';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createRobot(output: Output) {
  return {
    vacuum: new Program(output, 'vacuum'),
    mop: new Program(output, 'mop'),
  };
}
`,
    'types.ts': outputType,
  },
  locked: ['program.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createRobot',
  core: { file: 'program.ts', className: 'Program' },
  coreAdvice: 'Yeni program için Program’ı açman gerekti. 1. aşamaya dönüp odada yapılan işi soyut bir metoda ayırmayı dene.',
  checks: [
    { kind: 'extended', count: 2, name: 'Her program bir alt sınıf', detail: 'Program’dan türeyen en az iki sınıf olmalı' },
    { kind: 'branching', variants: ['vacuum', 'mop'], name: 'Program türüne göre dallanma yok', detail: 'tek bir fonksiyon birden çok programı ayırt ediyor' },
  ],
  hints: [
    'İki dalı yan yana koy. Değişen tek şey odada yapılan iş, gerisi aynı.',
    'Program’ı soyut yap: run() adımları sırayla yazar, abstract clean(room) boş kalır.',
    'Vacuum ve Mop sınıfları Program’dan türesin ve yalnızca clean() yazsın. run() metoduna dokunmasınlar.',
  ],
  tests: [
    { name: 'Süpürme: çıkar, süpürür, döner', run: (r, output) => { r.vacuum.run(['hall', 'kitchen']); same(output, ['leave dock', 'vacuum hall', 'vacuum kitchen', 'return to dock']); } },
    { name: 'Silme: çıkar, siler, döner', run: (r, output) => { r.mop.run(['hall']); same(output, ['leave dock', 'mop hall', 'return to dock']); } },
    { name: 'Oda yoksa robot üsten çıkmaz', run: (r, output) => { r.vacuum.run([]); r.mop.run([]); same(output, []); } },
  ],
  change: {
    request: 'Robot havayı da temizlesin.',
    detail: 'createRobot bir de air döndürsün. Her odada önce “open filter oda”, sonra “clean air oda” yazar. Çıkış ve dönüş aynı kalır.',
    tests: [
      { name: 'Hava: her odada iki adım', run: (r, output) => { r.air.run(['hall', 'kitchen']); same(output, ['leave dock', 'open filter hall', 'clean air hall', 'open filter kitchen', 'clean air kitchen', 'return to dock']); } },
      { name: 'Hava: oda yoksa çıkmaz', run: (r, output) => { r.air.run([]); same(output, []); } },
    ],
  },
  debrief: {
    title: 'Sıra tek yerde, programlar boşluğu dolduruyor',
    paragraphs: [
      'Hava programı üsse dönmeyi unutamazdı, çünkü o adımı yazmak onun işi değildi.',
      'Ortak akış ile alt sınıf arasındaki söz küçük kalmalı. Programlardan biri odaları ters sırada gezmek isterse run() içine bayrak ekleme, o işi dışarıdan verilen bir nesneye taşı.',
    ],
  },
};

export const visitorExercise: Exercise = {
  title: 'Web sayfası',
  brief:
    'Sayfa başlık, paragraf ve resimden oluşuyor. HTML ve düz metin çıktısı page.ts içinde. Düz metinde resim unutulmuş, sessizce atlanıyor. Her yeni çıktı bu dosyayı büyütüyor. Çıktıları sayfadan ayır: her çıktı, bütün parça türleri için ne yapacağını söyleyen ayrı bir sınıf olsun.',
  rules: [
    'createPage() page, html() ve plain() döndürür. Bunlar aynı kalmalı.',
    'Parça sınıfları page.ts içinde kalsın. Yeni bir çıktı eklenirken bu dosya değişmemeli.',
    'Düz metinde resim, köşeli parantez içinde açıklamasıyla görünür: [A cat].',
    mainRule,
  ],
  files: {
    'page.ts': `export class Heading { constructor(readonly title: string) {} }
export class Paragraph { constructor(readonly body: string) {} }
export class Picture { constructor(readonly file: string, readonly caption: string) {} }

export type Part = Heading | Paragraph | Picture;

export class Page {
  constructor(private parts: Part[]) {}

  toHtml() {
    return this.parts.map((part) => {
      if (part instanceof Heading) return \`<h1>\${part.title}</h1>\`;
      if (part instanceof Paragraph) return \`<p>\${part.body}</p>\`;
      return \`<img src="\${part.file}" alt="\${part.caption}">\`;
    });
  }

  toPlain() {
    const lines: string[] = [];
    for (const part of this.parts) {
      if (part instanceof Heading) lines.push(part.title.toUpperCase());
      else if (part instanceof Paragraph) lines.push(part.body);
      // Resim burada unutulmuş
    }
    return lines;
  }
}
`,
    'main.ts': `import { Heading, Page, Paragraph, Picture } from './page';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createPage() {
  const page = new Page([
    new Heading('My cat'),
    new Paragraph('She sleeps all day'),
    new Picture('cat.png', 'A cat'),
  ]);
  return {
    page,
    html: () => page.toHtml(),
    plain: () => page.toPlain(),
  };
}
`,
  },
  locked: ['page.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createPage',
  core: { file: 'page.ts', className: 'Page' },
  coreAdvice: 'Yeni çıktı için page.ts dosyasını açman gerekti. 1. aşamaya dönüp parçaların yalnızca kendi türünü söylemesini, işi dışarıdaki sınıfın yapmasını dene.',
  checks: [{ kind: 'mentions', names: ['toHtml', 'toPlain', 'toUpperCase'], name: 'Sayfa, çıktıları bilmiyor', detail: 'page.ts içinde kullanılıyor' }],
  hints: [
    'Visitor arayüzünü yaz: heading(), paragraph() ve picture(). Her metot o parçanın bilgisini alır ve bir satır döndürür.',
    'Her parçaya accept(visitor) ekle. Heading içindeki yalnızca visitor.heading(this.title) desin.',
    'Page.accept(visitor) bütün parçaları gezip satırları döndürsün. Html ve Plain sınıflarını ayrı dosyalara yaz, main.ts html: () => page.accept(new Html()) desin.',
  ],
  tests: [
    { name: 'HTML bütün parçaları içerir', run: (p) => same(p.html(), ['<h1>My cat</h1>', '<p>She sleeps all day</p>', '<img src="cat.png" alt="A cat">']) },
    { name: 'Düz metinde başlık büyük harfle', run: (p) => same(p.plain().slice(0, 2), ['MY CAT', 'She sleeps all day']) },
    { name: 'Düz metinde resim de var', run: (p) => same(p.plain()[2], '[A cat]') },
  ],
  change: {
    request: 'Editörler kelime sayısını görmek istiyor.',
    detail: 'createPage bir de words() döndürsün. Her parça için kelime sayısını sırayla verir. Resimde açıklamanın kelimeleri sayılır: [2, 4, 2].',
    tests: [{ name: 'Her parçanın kelimeleri sayılır', run: (p) => same(p.words(), [2, 4, 2]) }],
  },
  debrief: {
    title: 'Yeni iş, yeni bir sınıf oldu',
    paragraphs: [
      'Kelime sayacı page.ts dosyasına dokunmadı. Üç metodu da yazmak zorundaydın, birini atlasaydın editör hata gösterirdi. Unutulan resim hatası bu yüzden bir daha olamaz.',
      'Bedeli diğer yönde: sayfaya “video” parçası eklenirse üç çıktının üçü de değişir. Parçalar sık, işler seyrek değişiyorsa metotları parçaların kendisine yazmak daha iyidir.',
    ],
  },
};
