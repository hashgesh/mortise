import type { Exercise } from './types';

const same = (actual: unknown, expected: unknown) => {
  const [a, e] = [actual, expected].map((x) => JSON.stringify(x));
  if (a !== e) throw new Error(`${a} ≠ ${e}`);
};
const throws = (run: () => void) => {
  try { run(); } catch { return; }
  throw new Error('no error was thrown');
};
const repeat = (times: number, run: () => void) => { for (let i = 0; i < times; i++) run(); };

/** Names the missing method; the browser's own message would show a minified variable. */
const subscribe = (auction: any, listener: (event: any) => void): (() => void) => {
  if (typeof auction.subscribe !== 'function') throw new Error('auction.subscribe is not a function');
  const stop = auction.subscribe(listener);
  if (typeof stop !== 'function') throw new Error('auction.subscribe() did not return a function');
  return stop;
};

const meeting = (desk: any, title: string) => {
  if (typeof desk.meeting !== 'function') throw new Error('desk.meeting is not a function');
  return desk.meeting(title);
};

export const strategyExercise: Exercise = {
  title: 'Müzik çalar',
  brief:
    'Player üç çalma modunu destekliyor. Mod, müzik çalarken değişebiliyor. Her modun kuralı hem next() hem previous() içinde duruyor, yani yeni bir mod iki yeri birden açtırıyor. Bir modun bütün kurallarını tek yerde topla ve Player’ı modlardan habersiz bırak.',
  rules: [
    'createPlayer(), current, setMode(mod), next() ve previous() aynı kalmalı, testler bunları çağırır.',
    'Mod değişince çalan parça değişmemeli.',
    'main.ts parçaların bağlandığı yerdir, onu her aşamada değiştirebilirsin.',
  ],
  files: {
    'player.ts': `export class Player {
  private index = 0;
  private mode = 'order';

  constructor(private tracks: string[]) {}

  get current() {
    return this.tracks[this.index];
  }

  setMode(mode: string) {
    this.mode = mode;
  }

  next() {
    const last = this.tracks.length - 1;
    switch (this.mode) {
      case 'order':
        // Listenin sonunda durur
        this.index = Math.min(this.index + 1, last);
        break;
      case 'repeat-all':
        this.index = this.index === last ? 0 : this.index + 1;
        break;
      case 'repeat-one':
        // Aynı parçada kalır
        break;
      default:
        throw new Error(\`Bilinmeyen mod: \${this.mode}\`);
    }
    return this.current;
  }

  previous() {
    const last = this.tracks.length - 1;
    switch (this.mode) {
      case 'order':
        // Listenin başında durur
        this.index = Math.max(this.index - 1, 0);
        break;
      case 'repeat-all':
        this.index = this.index === 0 ? last : this.index - 1;
        break;
      case 'repeat-one':
        break;
      default:
        throw new Error(\`Bilinmeyen mod: \${this.mode}\`);
    }
    return this.current;
  }
}
`,
    'main.ts': `import { Player } from './player';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createPlayer() {
  return new Player(['Intro', 'Verse', 'Bridge', 'Outro']);
}
`,
  },
  locked: ['player.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createPlayer',
  core: { file: 'player.ts', className: 'Player' },
  coreAdvice: 'Yeni mod için Player’ı açman gerekti. 1. aşamaya dönüp mod listesini sınıfın dışından vermeyi dene.',
  checks: [{
    kind: 'branching',
    variants: ['order', 'repeat-all', 'repeat-one', 'reverse'],
    name: 'Mod adına göre dallanma yok',
    detail: 'tek fonksiyon birden fazla modu ayırt ediyor',
  }],
  hints: [
    'next() ve previous() içindeki iki switch hep birlikte değişiyor. Birlikte değişenler aynı yerde durmalı.',
    'Her mod iki soruya cevap verir: “Sıradaki parça hangisi?” ve “Önceki parça hangisi?” İki metotlu bir interface yaz; metotlar şu anki sırayı ve parça sayısını alıp yeni sırayı döndürsün.',
    'Çalan parçanın sırası Player’da kalsın, modlar durum tutmasın. Player modları constructor’dan alsın, listeyi main.ts kursun.',
  ],
  tests: [
    { name: 'Sıralı: ilerler ve son parçada durur', run: (p) => { same(p.next(), 'Verse'); repeat(5, () => p.next()); same(p.current, 'Outro'); } },
    { name: 'Sıralı: geri gider ve ilk parçada durur', run: (p) => { repeat(2, () => p.next()); same(p.previous(), 'Verse'); repeat(5, () => p.previous()); same(p.current, 'Intro'); } },
    { name: 'Tümünü tekrarla: iki uçtan da döner', run: (p) => { p.setMode('repeat-all'); same(p.previous(), 'Outro'); same(p.next(), 'Intro'); } },
    { name: 'Tek parça: hep aynı parçada kalır', run: (p) => { p.next(); p.setMode('repeat-one'); same([p.next(), p.previous()], ['Verse', 'Verse']); } },
    { name: 'Mod değişince çalan parça korunur', run: (p) => { p.next(); p.setMode('repeat-all'); same(p.current, 'Verse'); p.setMode('order'); same(p.next(), 'Bridge'); } },
    { name: 'Bilinmeyen mod hata fırlatır', run: (p) => throws(() => { p.setMode('unknown'); p.next(); }) },
  ],
  change: {
    request: 'Dinleyiciler listeyi sondan başa da çalmak istiyor.',
    detail: 'Mod adı reverse. next() bir önceki parçaya, previous() bir sonraki parçaya geçer; iki uçta da başa sarar. Diğer modlar aynı kalmalı.',
    tests: [
      { name: 'Ters: next() geriye gider ve başa sarar', run: (p) => { p.setMode('reverse'); same([p.next(), p.next()], ['Outro', 'Bridge']); } },
      { name: 'Ters: previous() ileriye gider ve başa sarar', run: (p) => { p.setMode('reverse'); same([p.previous(), p.previous(), p.previous(), p.previous()], ['Verse', 'Bridge', 'Outro', 'Intro']); } },
    ],
  },
  debrief: {
    title: 'Birlikte değişen kuralları tek nesnede topladın',
    paragraphs: [
      'Her mod artık bir strategy: next ve previous kuralları yan yana duruyor, biri unutulamıyor. Player ise yalnızca çalan parçayı biliyor. Durum Player’da kaldığı için modu çalarken değiştirmek güvenli.',
      'Modlar bir sonraki moda kendileri karar verseydi bu yapı State pattern olurdu. Tek metotluk ve az sayıda kural için ayrı sınıflar yerine birer fonksiyon da yeterlidir.',
    ],
  },
};

export const observerExercise: Exercise = {
  title: 'Açık artırma',
  brief:
    'Auction teklifleri alıyor, sonra salondaki ekranı güncelliyor ve geçilen kişiye e-posta attırıyor. Teklifle ilgilenen her yeni ekip bu sınıfa bir satır daha ekletiyor. Auction yalnızca “yeni teklif var” desin, kimin dinlediğini bilmesin.',
  rules: [
    'createAuction(output), highest ve bid(isim, tutar) aynı kalmalı, testler bunları çağırır.',
    'auction.subscribe(listener) ekle. Her geçerli tekliften sonra listener bir BidPlaced almalı.',
    'subscribe, aboneliği bırakan bir fonksiyon döndürmeli.',
    'main.ts parçaların bağlandığı yerdir, onu her aşamada değiştirebilirsin.',
  ],
  files: {
    'auction.ts': `import { Mailer } from './mailer';
import { Screen } from './screen';
import type { Output } from './types';

export class Auction {
  private leader?: { bidder: string; amount: number };
  private screen: Screen;
  private mailer: Mailer;

  constructor(output: Output) {
    this.screen = new Screen(output);
    this.mailer = new Mailer(output);
  }

  get highest() {
    return this.leader?.amount ?? 0;
  }

  bid(bidder: string, amount: number) {
    if (amount <= this.highest) throw new Error('Teklif en yüksek teklifi geçmeli');
    const previous = this.leader;
    this.leader = { bidder, amount };

    // Teklifle ilgilenen herkes buraya ekleniyor
    this.screen.show(bidder, amount);
    if (previous) this.mailer.outbid(previous.bidder, amount);
  }
}
`,
    'main.ts': `import { Auction } from './auction';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createAuction(output: Output) {
  return new Auction(output);
}
`,
    'mailer.ts': `import type { Output } from './types';

export class Mailer {
  constructor(private output: Output) {}

  outbid(to: string, amount: number) {
    this.output(\`mail: \${to} \${amount}\`);
  }
}
`,
    'screen.ts': `import type { Output } from './types';

export class Screen {
  constructor(private output: Output) {}

  show(bidder: string, amount: number) {
    this.output(\`screen: \${bidder} \${amount}\`);
  }
}
`,
    'types.ts': `export interface BidPlaced {
  bidder: string;
  amount: number;
  /** Teklifi geçilen kişi, ilk teklifte yoktur */
  previousBidder?: string;
}

/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`,
  },
  locked: ['auction.ts', 'main.ts', 'mailer.ts', 'screen.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createAuction',
  core: { file: 'auction.ts', className: 'Auction' },
  coreAdvice: 'Yeni dinleyici için Auction’ı açman gerekti. 1. aşamaya dönüp dinleyicileri main.ts içinde abone etmeyi dene.',
  checks: [{
    kind: 'independent',
    files: ['screen.ts', 'mailer.ts'],
    name: 'Auction dinleyicilerini tanımıyor',
    detail: 'auction.ts bu dosyalara doğrudan veya dolaylı bağlı',
  }],
  hints: [
    'bid() içindeki satırları ikiye ayır: teklifi kabul etmek Auction’ın işi, sonrasında olanlar başkalarının.',
    'Auction bir dinleyici listesi tutsun. subscribe() listeye eklesin, bid() sonunda listedeki herkesi aynı BidPlaced ile çağırsın.',
    'Screen ve Mailer’ı main.ts içinde oluştur ve orada abone et. Bir dinleyici çağrılırken abonelikten çıkabilir; bu yüzden listenin kopyası üzerinde dön.',
  ],
  tests: [
    { name: 'Teklif ekranda görünür', run: (a, output) => { a.bid('Ada', 100); same(output, ['screen: Ada 100']); same(a.highest, 100); } },
    { name: 'Geçilen kişiye e-posta gider', run: (a, output) => { a.bid('Ada', 100); a.bid('Deniz', 150); same(output.filter((x) => x.startsWith('mail')), ['mail: Ada 150']); } },
    { name: 'Düşük teklif reddedilir, kimseye haber gitmez', run: (a, output) => { a.bid('Ada', 100); throws(() => a.bid('Deniz', 100)); same([a.highest, output.length], [100, 1]); } },
    {
      name: 'Dışarıdan abone olan dinleyici teklifi alır',
      run: (a) => {
        const seen: any[] = [];
        subscribe(a, (e) => seen.push([e.bidder, e.amount, e.previousBidder ?? null]));
        a.bid('Ada', 100);
        a.bid('Deniz', 150);
        same(seen, [['Ada', 100, null], ['Deniz', 150, 'Ada']]);
      },
    },
    {
      name: 'Aboneliği bırakan artık haber almaz',
      run: (a) => {
        let calls = 0;
        const stop = subscribe(a, () => calls++);
        a.bid('Ada', 100);
        stop();
        a.bid('Deniz', 150);
        same(calls, 1);
      },
    },
    {
      name: 'Haber alırken ayrılan dinleyici, sıradakini atlatmaz',
      run: (a) => {
        const seen: string[] = [];
        const stop = subscribe(a, () => { seen.push('first'); stop(); });
        subscribe(a, () => seen.push('second'));
        a.bid('Ada', 100);
        same(seen, ['first', 'second']);
      },
    },
  ],
  change: {
    request: 'Güvenlik ekibi büyük teklifleri anında görmek istiyor.',
    detail: '1000 ve üzeri her teklifte output’a “guard: isim tutar” yazılsın, örneğin guard: Ada 1000. Ekran ve e-posta aynı kalmalı.',
    tests: [
      { name: 'Güvenlik: 1000 ve üzeri bildirilir', run: (a, output) => { a.bid('Ada', 1000); a.bid('Deniz', 1200); same(output.filter((x) => x.startsWith('guard')), ['guard: Ada 1000', 'guard: Deniz 1200']); } },
      { name: 'Güvenlik: 1000 altı bildirilmez', run: (a, output) => { a.bid('Ada', 999); same(output, ['screen: Ada 999']); } },
    ],
  },
  debrief: {
    title: 'Auction artık yalnızca haber veriyor',
    paragraphs: [
      'Güvenlik ekibi Auction’a dokunmadan akışa katıldı. Haber veren taraf dinleyicilerin sayısını da türünü de bilmiyor; bağlantı yalnızca main.ts içinde kuruluyor.',
      'Bedeli, akışın tek dosyadan okunamaması: bir teklifin neye yol açtığını görmek için abonelere bakman gerekir. Bırakılmayan abonelik bellekte kalır, çağrı sırasına güvenmek de hataya açıktır. Tek ve değişmeyen bir alıcı varsa doğrudan çağrı daha anlaşılırdır.',
    ],
  },
};

const mainRule = 'main.ts parçaların bağlandığı yerdir, onu her aşamada değiştirebilirsin.';

export const factoryMethodExercise: Exercise = {
  title: 'Oyun bölümleri',
  brief:
    'Level, bir bölümü başlatır: düşmanları sırayla oluşturur, duyurur ve toplam canı hesaplar. Bu akış her bölümde aynı, yalnızca düşman değişiyor. Ama hangi düşmanın oluşturulacağı akışın ortasında seçiliyor. Akışı Level’da bırak, düşman seçimini alt sınıflara taşı.',
  rules: [
    'createLevels(output), forest, cave ve start(adet) aynı kalmalı, testler bunları çağırır.',
    'Her bölüm Level’ın bir alt sınıfı olmalı ve kendi düşmanını oluşturmalı.',
    mainRule,
  ],
  files: {
    'level.ts': `import { Bat, Wolf } from './enemies';
import type { Enemy, Output } from './types';

export class Level {
  constructor(private kind: string, private output: Output) {}

  start(count: number) {
    if (count < 1) throw new Error('En az bir düşman gerekli');

    let health = 0;
    for (let i = 1; i <= count; i++) {
      // Ortak akış, düşman türlerini de tanıyor
      let enemy: Enemy;
      if (this.kind === 'forest') enemy = new Wolf();
      else if (this.kind === 'cave') enemy = new Bat();
      else throw new Error(\`Bilinmeyen bölüm: \${this.kind}\`);

      this.output(\`spawn: \${enemy.name} \${i}\`);
      health += enemy.health;
    }
    return health;
  }
}
`,
    'enemies.ts': `import type { Enemy } from './types';

export class Wolf implements Enemy {
  name = 'wolf';
  health = 30;
}

export class Bat implements Enemy {
  name = 'bat';
  health = 10;
}
`,
    'main.ts': `import { Level } from './level';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createLevels(output: Output) {
  return {
    forest: new Level('forest', output),
    cave: new Level('cave', output),
  };
}
`,
    'types.ts': `export interface Enemy {
  name: string;
  health: number;
}

/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`,
  },
  locked: ['level.ts', 'enemies.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createLevels',
  core: { file: 'level.ts', className: 'Level' },
  coreAdvice: 'Yeni bölüm için Level’ı açman gerekti. 1. aşamaya dönüp düşman oluşturmayı alt sınıfların yazdığı bir metoda bırakmayı dene.',
  checks: [
    { kind: 'independent', files: ['enemies.ts'], name: 'Level düşman türlerini tanımıyor', detail: 'level.ts bu dosyaya doğrudan veya dolaylı bağlı' },
    { kind: 'extended', count: 2, name: 'Bölümler Level’ın alt sınıfı', detail: 'Level’ı extends eden en az iki sınıf olmalı' },
  ],
  hints: [
    'start() içinde bölüme göre değişen tek şey hangi düşmanın oluşturulduğu. Geri kalanı hep aynı.',
    'Level’ı abstract yap ve içine gövdesiz bir metot koy: protected abstract createEnemy(): Enemy. start() onu çağırsın.',
    'ForestLevel ve CaveLevel, Level’dan türesin ve yalnızca createEnemy() yazsın. main.ts artık bu iki sınıfı kursun.',
  ],
  tests: [
    { name: 'Orman: kurtlar sırayla çıkar', run: (l, output) => { l.forest.start(2); same(output, ['spawn: wolf 1', 'spawn: wolf 2']); } },
    { name: 'Orman: toplam can 2 kurt için 60', run: (l) => same(l.forest.start(2), 60) },
    { name: 'Mağara: yarasalar çıkar, toplam can 30', run: (l, output) => { same(l.cave.start(3), 30); same(output[2], 'spawn: bat 3'); } },
    { name: 'Sıfır düşmanla bölüm başlamaz', run: (l, output) => { throws(() => l.forest.start(0)); same(output, []); } },
  ],
  change: {
    request: 'Çöl bölümü ekliyoruz, içinde akrepler var.',
    detail: 'createLevels bir de desert döndürsün. Düşmanın adı scorpion, canı 45. Diğer bölümler aynı kalmalı.',
    tests: [
      { name: 'Çöl: akrepler çıkar', run: (l, output) => { l.desert.start(1); same(output, ['spawn: scorpion 1']); } },
      { name: 'Çöl: 2 akrep 90 can', run: (l) => same(l.desert.start(2), 90) },
      { name: 'Çöl de sıfır düşmanla başlamaz', run: (l) => { if (!l.desert) throw new Error('levels.desert is missing'); throws(() => l.desert.start(0)); } },
    ],
  },
  debrief: {
    title: 'createEnemy() bir factory method',
    paragraphs: [
      'Akış Level’da bir kez yazılı. Çöl bölümü onu miras aldı, sıfır düşman kontrolü de kendiliğinden geldi. Alt sınıfların cevapladığı tek soru: “Düşman kim?”',
      'Burada kalıtımın karşılığı var, çünkü paylaşılan bir akış var ve nesne akışın içinde defalarca oluşturuluyor. Akış olmasaydı düşmanı kuran bir fonksiyonu parametreyle vermek daha sade olurdu.',
    ],
  },
};

export const builderExercise: Exercise = {
  title: 'Toplantı planlayıcı',
  brief:
    'Calendar hazır toplantılar açıyor. Meeting altı parametre aldığı için çağrılarda hangi true’nun ne olduğu anlaşılmıyor. Yeri olmayan veya süresi sıfır olan toplantılar da kurulabiliyor. Toplantıyı adı belli adımlarla kuran bir builder yaz ve Calendar’ı ona geçir.',
  rules: [
    'createDesk(), calendar.standup() ve calendar.review() aynı sonucu vermeli.',
    'desk.meeting(başlık) bir builder döndürmeli. Adımları: minutes(n), room(ad), online(), recorded(), attendees(...isimler) ve build().',
    'Süre yazılmazsa 30 dakikadır. Süre 1’den azsa ya da oda da online da seçilmemişse build() hata fırlatmalı.',
    mainRule,
  ],
  files: {
    'calendar.ts': `import { Meeting } from './meeting';

export class Calendar {
  standup() {
    // Hangi true neyi açıyor?
    return new Meeting('Standup', 15, undefined, true, false, ['Ada', 'Deniz']);
  }

  review() {
    return new Meeting('Review', 60, 'A1', false, true, []);
  }
}
`,
    'meeting.ts': `export class Meeting {
  constructor(
    readonly title: string,
    readonly minutes: number,
    readonly room: string | undefined,
    readonly online: boolean,
    readonly recorded: boolean,
    readonly attendees: string[],
  ) {}
}
`,
    'main.ts': `import { Calendar } from './calendar';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createDesk() {
  return { calendar: new Calendar() };
}
`,
  },
  locked: ['calendar.ts', 'meeting.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createDesk',
  core: { file: 'calendar.ts', className: 'Calendar' },
  coreAdvice: 'Yeni seçenek için hazır toplantıları da değiştirmen gerekti. 1. aşamaya dönüp varsayılan değerleri builder’ın içinde tutmayı dene.',
  checks: [{ kind: 'constructs', classes: ['Meeting'], name: 'Calendar, Meeting’i doğrudan kurmuyor', detail: 'calendar.ts içinde new ile kuruluyor' }],
  hints: [
    'Builder, değerleri biriktiren küçük bir sınıf. Her adım bir alanı yazar ve return this ile kendisini döndürür; zincir böyle oluşur.',
    'Varsayılanları alanların başlangıç değeri yap: minutes 30, online false, recorded false. Kontrolleri build() içine koy.',
    'build() her çağrıda yeni bir Meeting kursun ve katılımcı listesini kopyalasın. Yoksa builder’ı kullanmaya devam etmek, verilmiş toplantıyı da değiştirir.',
  ],
  tests: [
    { name: 'Standup: 15 dakika, online, iki kişi', run: (d) => { const m = d.calendar.standup(); same([m.title, m.minutes, m.online, m.recorded, m.attendees], ['Standup', 15, true, false, ['Ada', 'Deniz']]); } },
    { name: 'Review: A1 odasında 60 dakika, kayıtlı', run: (d) => { const m = d.calendar.review(); same([m.title, m.minutes, m.room, m.online, m.recorded], ['Review', 60, 'A1', false, true]); } },
    { name: 'Yazılmayan adımlar varsayılan değeri alır', run: (d) => { const m = meeting(d, 'Demo').room('B2').build(); same([m.title, m.minutes, m.room, m.online, m.recorded, m.attendees], ['Demo', 30, 'B2', false, false, []]); } },
    { name: 'Adımlar her sırada zincirlenir', run: (d) => { const m = meeting(d, 'Demo').attendees('Ada').recorded().online().minutes(45).build(); same([m.minutes, m.online, m.recorded, m.attendees], [45, true, true, ['Ada']]); } },
    { name: 'Yeri olmayan toplantı kurulamaz', run: (d) => { const b = meeting(d, 'Demo').minutes(20); throws(() => b.build()); } },
    { name: 'Süre en az 1 dakika', run: (d) => { const b = meeting(d, 'Demo').online(); throws(() => b.minutes(0).build()); } },
    {
      name: 'Kurulan toplantı sonradan değişmez',
      run: (d) => {
        const b = meeting(d, 'Demo').online().attendees('Ada');
        const first = b.build();
        b.minutes(90).attendees('Deniz').build();
        same([first.minutes, first.attendees], [30, ['Ada']]);
      },
    },
  ],
  change: {
    request: 'Toplantılara hatırlatma süresi eklensin.',
    detail: 'Builder’a remind(dakika) adımı, toplantıya remind alanı ekle. Yazılmazsa 10 dakikadır, hazır toplantılar da 10 alır.',
    tests: [
      { name: 'Hatırlatma ayarlanabilir', run: (d) => same(meeting(d, 'Demo').online().remind(5).build().remind, 5) },
      { name: 'Hatırlatma yazılmazsa 10 dakika', run: (d) => same(meeting(d, 'Demo').online().build().remind, 10) },
      { name: 'Hazır toplantılar da 10 dakika önce hatırlatır', run: (d) => same([d.calendar.standup().remind, d.calendar.review().remind], [10, 10]) },
    ],
  },
  debrief: {
    title: 'Yeni seçenek, eski çağrılara dokunmadı',
    paragraphs: [
      'Çağrılar artık kendini anlatıyor ve geçersiz toplantı hiç oluşmuyor. Hatırlatma, builder’da bir adım ve bir varsayılan olarak eklendi; Calendar’ın bundan haberi yok.',
      'TypeScript’te aynı kazancın çoğunu, varsayılanları olan tek bir nesne parametresiyle de alırsın. Builder, adımlar arasında kural varsa veya nesne parça parça toplanıyorsa öne çıkar.',
    ],
  },
};

export const singletonExercise: Exercise = {
  title: 'Sıra numarası',
  brief:
    'Bankadaki A ve B gişeleri aynı sıradan numara vermeli. Bunun için Counter bir singleton yapılmış ve Kiosk ona gizlice erişiyor. Sonuç: sayaç hiç sıfırlanmıyor, bir testin aldığı numara sonrakine taşıyor. Sayaç yine tek olsun, ama tekliğini sınıf değil main.ts sağlasın.',
  rules: [
    'createBank(), a, b ve take() aynı kalmalı, testler bunları çağırır.',
    'A ve B aynı sayacı paylaşmalı.',
    'createBank() her çağrıldığında sıra 1’den başlamalı.',
    mainRule,
  ],
  files: {
    'kiosk.ts': `import { Counter } from './counter';

export class Kiosk {
  constructor(private name: string) {}

  take() {
    // Bağımlılık imzada görünmüyor
    return \`\${this.name}-\${Counter.getInstance().next()}\`;
  }
}
`,
    'counter.ts': `export class Counter {
  private static instance?: Counter;
  private last = 0;

  private constructor() {}

  static getInstance() {
    return (Counter.instance ??= new Counter());
  }

  next() {
    return ++this.last;
  }
}
`,
    'main.ts': `import { Kiosk } from './kiosk';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createBank() {
  return { a: new Kiosk('A'), b: new Kiosk('B') };
}
`,
  },
  locked: ['kiosk.ts', 'counter.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createBank',
  core: { file: 'kiosk.ts', className: 'Kiosk' },
  coreAdvice: 'VIP gişesi için Kiosk’u açman gerekti. 1. aşamaya dönüp sayacı Kiosk’a constructor’dan vermeyi dene.',
  checks: [{ kind: 'mentions', names: ['getInstance'], name: 'Kiosk sayaca gizlice erişmiyor', detail: 'kiosk.ts global nesneye uzanıyor' }],
  hints: [
    'Kiosk’un sayaca ihtiyacı var ama onu bulmak zorunda değil. İhtiyacını constructor’da istesin.',
    'Counter’dan static instance’ı, getInstance()’ı ve private constructor’ı kaldır; geriye sıradan bir sınıf kalsın.',
    'createBank() içinde bir tane Counter kur ve ikisine de aynısını ver. Teklik artık bu satırda.',
  ],
  tests: [
    { name: 'A ve B aynı sıradan numara verir', run: (b) => same([b.a.take(), b.b.take(), b.a.take()], ['A-1', 'B-2', 'A-3']) },
    { name: 'Yeni banka 1’den başlar', run: (b) => same(b.b.take(), 'B-1') },
    { name: 'Önceki bankanın numaraları taşınmaz', run: (b) => same([b.a.take(), b.b.take()], ['A-1', 'B-2']) },
  ],
  change: {
    request: 'VIP müşteriler kendi sıralarını beklesin.',
    detail: 'createBank bir de vip döndürsün. Adı V, sırası A ve B’den ayrı ve 1’den başlıyor: V-1, V-2.',
    tests: [
      { name: 'VIP kendi sırasını kullanır', run: (b) => same([b.a.take(), b.vip.take(), b.vip.take()], ['A-1', 'V-1', 'V-2']) },
      { name: 'VIP, A ve B’nin sırasını ilerletmez', run: (b) => { b.vip.take(); same([b.a.take(), b.b.take()], ['A-1', 'B-2']); } },
    ],
  },
  debrief: {
    title: 'Teklik, sınıfın değil kurulumun kararı oldu',
    paragraphs: [
      'A ve B hâlâ tek sayacı paylaşıyor. VIP için ikinci sayaç gerektiğinde main.ts’te bir satır yetti. Counter singleton kalsaydı bu istek, sınıfı baştan yazdırırdı.',
      '“Bundan yalnızca bir tane olur” cümlesi çoğu zaman bugün için doğrudur. Bu kararı sınıfın içine yazmazsan yarın değiştirmek ucuz kalır, testler de birbirini etkilemez.',
    ],
  },
};

export const adapterExercise: Exercise = {
  title: 'Randevu hatırlatma',
  brief:
    'Reminders, hastalara SmsGate kütüphanesiyle mesaj atıyor. Kütüphane numarayı yalnızca rakam olarak istiyor ve sonucu kod olarak döndürüyor. Bu ayrıntılar her metotta tekrar ediyor. Reminders için sade bir sözleşme yaz, kütüphaneye çeviriyi bir adapter yapsın.',
  rules: [
    'createClinic(output), local, appointment(telefon, gün) ve overdue(telefon, tutar) aynı kalmalı.',
    'smsGate.ts dış kütüphane, değiştirilemez.',
    mainRule,
  ],
  files: {
    'reminders.ts': `import { SmsGate } from './smsGate';
import type { Output } from './types';

export class Reminders {
  private gate: SmsGate;

  constructor(output: Output) {
    this.gate = new SmsGate(output);
  }

  /** Mesaj gittiyse true döner */
  appointment(phone: string, day: string) {
    const result = this.gate.dispatch({ to: phone.replace(/\\D/g, ''), body: \`appointment \${day}\` });
    return result.code === 0;
  }

  overdue(phone: string, amount: number) {
    const result = this.gate.dispatch({ to: phone.replace(/\\D/g, ''), body: \`overdue \${amount}\` });
    return result.code === 0;
  }
}
`,
    'main.ts': `import { Reminders } from './reminders';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createClinic(output: Output) {
  return { local: new Reminders(output) };
}
`,
    'smsGate.ts': `import type { Output } from './types';

// Dış kütüphane, değiştiremiyoruz
export class SmsGate {
  constructor(private output: Output) {}

  /** Numara yalnızca rakam olmalı. code 0 ise mesaj gitti. */
  dispatch(message: { to: string; body: string }): { code: number } {
    if (!/^\\d{10,}$/.test(message.to)) return { code: 21 };
    this.output(\`sms: \${message.to} \${message.body}\`);
    return { code: 0 };
  }
}
`,
    'types.ts': `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`,
  },
  locked: ['reminders.ts', 'main.ts', 'smsGate.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createClinic',
  core: { file: 'reminders.ts', className: 'Reminders' },
  coreAdvice: 'Yeni sağlayıcı için Reminders’ı açman gerekti. 1. aşamaya dönüp mesaj göndereni dışarıdan vermeyi dene.',
  checks: [
    { kind: 'independent', files: ['smsGate.ts'], name: 'Reminders kütüphaneyi tanımıyor', detail: 'reminders.ts bu dosyaya doğrudan veya dolaylı bağlı' },
    { kind: 'untouched', files: ['smsGate.ts', 'chatHub.ts'], name: 'Dış kütüphane değiştirilmedi', detail: 'bu dosya bizim değil, ilk hâline döndür' },
  ],
  hints: [
    'Reminders’ın gerçekte ihtiyacı olan tek şey: “bu numaraya bu metni gönder, gitti mi söyle.”',
    'Bunu bir interface olarak yaz: send(phone: string, text: string): boolean. Reminders constructor’dan bunu alsın.',
    'SmsGate’i saran bir adapter yaz. Rakamları ayıklama ve code === 0 kontrolü yalnızca orada olsun. main.ts ikisini bağlasın.',
  ],
  tests: [
    { name: 'Randevu mesajı gider', run: (c, output) => { same(c.local.appointment('0555 111 22 33', 'monday'), true); same(output, ['sms: 05551112233 appointment monday']); } },
    { name: 'Gecikmiş ödeme mesajı gider', run: (c, output) => { same(c.local.overdue('(0555) 111-2233', 250), true); same(output, ['sms: 05551112233 overdue 250']); } },
    { name: 'Hatalı numarada false döner, mesaj gitmez', run: (c, output) => { same([c.local.appointment('123', 'monday'), c.local.overdue('123', 5)], [false, false]); same(output, []); } },
  ],
  change: {
    request: 'Yurt dışındaki hastalara ChatHub üzerinden yazalım.',
    detail: 'chatHub.ts dosyası projene eklendi, o da dış kütüphane. createClinic bir de abroad döndürsün; o ChatHub ile göndersin. local aynı kalmalı.',
    files: {
      'chatHub.ts': `import type { Output } from './types';

// Dış kütüphane, değiştiremiyoruz
export class ChatHub {
  constructor(private output: Output) {}

  /** Kanal, + ile başlayan ve boşluksuz bir numara olmalı */
  publish(channel: string, lines: string[]): 'sent' | 'blocked' {
    if (!/^\\+\\d{10,}$/.test(channel)) return 'blocked';
    this.output(\`chat: \${channel} \${lines.join(' / ')}\`);
    return 'sent';
  }
}
`,
    },
    tests: [
      { name: 'Yurt dışı: mesaj ChatHub ile gider', run: (c, output) => { same(c.abroad.appointment('+49 30 1234 5678', 'monday'), true); same(output, ['chat: +493012345678 appointment monday']); } },
      { name: 'Yurt dışı: gecikmiş ödeme de gider', run: (c, output) => { same(c.abroad.overdue('+49 30 1234 5678', 90), true); same(output, ['chat: +493012345678 overdue 90']); } },
      { name: 'Yurt dışı: hatalı numarada false döner', run: (c, output) => { same(c.abroad.appointment('+49', 'monday'), false); same(output, []); } },
    ],
  },
  debrief: {
    title: 'Her kütüphanenin huyu kendi adapter’ında kaldı',
    paragraphs: [
      'Biri rakam ve kod istiyor, diğeri + ve metin döndürüyor. Reminders bunların hiçbirini bilmiyor, yalnızca “gönder” diyor. İkinci kütüphane, ikinci bir adapter demek oldu.',
      'Sözleşmeyi kütüphaneye değil kendi ihtiyacına göre yazdığın için bu mümkün oldu. dispatch({ to, body }) biçimini sözleşme yapsaydın, ChatHub’ı da SmsGate gibi davranmaya zorlardın.',
    ],
  },
};

export const decoratorExercise: Exercise = {
  title: 'Sözlük',
  brief:
    'Translator önce önbellek, sonra yedek özelliği kazandı: bilinmeyen kelimede hata vermek yerine kelimenin kendisini döndürüyor. Her özellik bir bayrak ve birkaç dal ekledi. Translator yalnızca çevirsin, her özelliği aynı sözleşmeyi sağlayan ayrı bir sarmalayıcıya taşı.',
  rules: [
    'createTranslators(output), plain, cached, safe ve translate(kelime) aynı kalmalı.',
    'safe hem önbelleği hem yedeği kullanır.',
    mainRule,
  ],
  files: {
    'translator.ts': `import type { Output } from './types';

const words: Record<string, string> = { cat: 'gato', house: 'casa', sun: 'sol' };

export class Translator {
  private cache = new Map<string, string>();

  constructor(private output: Output, private useCache = false, private useFallback = false) {}

  // Her ek özellik bu metoda bir bayrak ve bir dal ekliyor
  translate(word: string): string {
    const known = this.cache.get(word);
    if (this.useCache && known !== undefined) return known;

    this.output(\`lookup: \${word}\`);
    const found = words[word];
    if (found === undefined) {
      if (this.useFallback) return word;
      throw new Error(\`Kelime bulunamadı: \${word}\`);
    }
    if (this.useCache) this.cache.set(word, found);
    return found;
  }
}
`,
    'main.ts': `import { Translator } from './translator';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createTranslators(output: Output) {
  return {
    plain: new Translator(output),
    cached: new Translator(output, true),
    safe: new Translator(output, true, true),
  };
}
`,
    'types.ts': `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`,
  },
  locked: ['translator.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createTranslators',
  core: { file: 'translator.ts', className: 'Translator' },
  coreAdvice: 'Yeni özellik için Translator’ı açman gerekti. 1. aşamaya dönüp özellikleri onu saran ayrı sınıflara taşımayı dene.',
  checks: [{ kind: 'mentions', names: ['useCache', 'useFallback', 'cache'], name: 'Translator yalnızca çeviriyor', detail: 'translator.ts ek özellikleri hâlâ taşıyor' }],
  hints: [
    'Önce sözleşmeyi yaz: translate(word: string): string. Hem Translator hem sarmalayıcılar bunu sağlasın.',
    'Bir sarmalayıcı, içindekini constructor’dan alır ve işi ona bırakır. Önbellek önce kendi kaydına bakar, yoksa içeridekine sorar.',
    'Yedek, içeridekini try/catch ile çağırır. main.ts’te üst üste koy: safe = yedek(önbellek(çevirmen)).',
  ],
  tests: [
    { name: 'plain: kelimeyi çevirir', run: (t) => same([t.plain.translate('cat'), t.plain.translate('sun')], ['gato', 'sol']) },
    { name: 'plain: her seferinde sözlüğe bakar', run: (t, output) => { t.plain.translate('cat'); t.plain.translate('cat'); same(output, ['lookup: cat', 'lookup: cat']); } },
    { name: 'plain ve cached: bilinmeyen kelime hata fırlatır', run: (t) => { throws(() => t.plain.translate('xyz')); throws(() => t.cached.translate('xyz')); } },
    { name: 'cached: aynı kelimeye bir kez bakar', run: (t, output) => { same([t.cached.translate('cat'), t.cached.translate('cat')], ['gato', 'gato']); same(output, ['lookup: cat']); } },
    { name: 'safe: bilinmeyen kelimeyi olduğu gibi döndürür', run: (t) => same(t.safe.translate('xyz'), 'xyz') },
    { name: 'safe: bilinen kelimede önbelleği kullanır', run: (t, output) => { same([t.safe.translate('house'), t.safe.translate('house')], ['casa', 'casa']); same(output, ['lookup: house']); } },
  ],
  change: {
    request: 'Kullanıcılar “ Cat ” yazınca da çalışsın.',
    detail: 'createTranslators bir de tidy döndürsün. safe’in yaptığı her şeyi yapsın, önce kelimenin kenar boşluklarını silsin ve küçük harfe çevirsin. “ Cat ” ile “cat” sözlüğe yalnızca bir kez baktırmalı.',
    tests: [
      { name: 'tidy: boşluk ve büyük harfi düzeltir', run: (t) => same(t.tidy.translate('  Cat '), 'gato') },
      { name: 'tidy: “ Cat ” ve “cat” için bir kez bakar', run: (t, output) => { t.tidy.translate(' Cat '); t.tidy.translate('cat'); same(output, ['lookup: cat']); } },
      { name: 'tidy: bilinmeyen kelimeyi düzeltilmiş hâliyle döndürür', run: (t) => same(t.tidy.translate(' Xyz '), 'xyz') },
      { name: 'safe büyük harfi hâlâ düzeltmez', run: (t) => same(t.safe.translate('Cat'), 'Cat') },
    ],
  },
  debrief: {
    title: 'Özellikleri üst üste koydun',
    paragraphs: [
      'Her sarmalayıcı tek iş yapıyor ve hepsi aynı sözleşmeyi sağlıyor. tidy için Translator’a dokunmadın, bir kat daha sardın.',
      'Sıra önemliydi: düzeltme önbelleğin dışında olmasaydı “ Cat ” ile “cat” ayrı ayrı saklanırdı. Katman sayısı arttıkça hangi sıranın neden seçildiğini main.ts’te görünür tutmak gerekir.',
    ],
  },
};

export const abstractFactoryExercise: Exercise = {
  title: 'Davetiye',
  brief:
    'Invitation, davet ve hatırlatma yazıyor. İki üslup var: resmî ve samimi. Hitap ile kapanış aynı üsluptan gelmeli, ama üslup her parçada yeniden soruluyor. Hatırlatmada biri unutulmuş: samimi hitabın altında resmî kapanış çıkıyor. Birbirine uyan parçaları tek yerden al, Invitation üslubun adını bilmesin.',
  rules: [
    'createInvitations(), formal, friendly, invite(isim) ve remind(isim) aynı kalmalı, testler bunları çağırır.',
    'Bir üslubun hitabı ve kapanışı birlikte, tek bir nesneden gelmeli.',
    mainRule,
  ],
  files: {
    'invitation.ts': `export class Invitation {
  constructor(private style: string) {}

  invite(name: string) {
    return [this.greeting(name), 'You are invited on Friday.', this.closing()].join('\\n');
  }

  remind(name: string) {
    // Üslup burada unutulmuş
    return [this.greeting(name), 'Do not forget Friday.', 'Kind regards'].join('\\n');
  }

  private greeting(name: string) {
    switch (this.style) {
      case 'formal': return \`Dear \${name},\`;
      case 'friendly': return \`Hi \${name}!\`;
      default: throw new Error(\`Bilinmeyen üslup: \${this.style}\`);
    }
  }

  private closing() {
    switch (this.style) {
      case 'formal': return 'Kind regards';
      case 'friendly': return 'See you there';
      default: throw new Error(\`Bilinmeyen üslup: \${this.style}\`);
    }
  }
}
`,
    'main.ts': `import { Invitation } from './invitation';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createInvitations() {
  return {
    formal: new Invitation('formal'),
    friendly: new Invitation('friendly'),
  };
}
`,
  },
  locked: ['invitation.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createInvitations',
  core: { file: 'invitation.ts', className: 'Invitation' },
  coreAdvice: 'Yeni üslup için Invitation’ı açman gerekti. 1. aşamaya dönüp hitap ile kapanışı birlikte veren nesneyi dışarıdan almayı dene.',
  checks: [{ kind: 'branching', variants: ['formal', 'friendly', 'kids'], name: 'Üslup adına göre dallanma yok', detail: 'tek bir fonksiyon birden çok üslubu ayırt ediyor' }],
  hints: [
    'Bir üslup iki soruyu birlikte cevaplar: “Nasıl seslenirim?” ve “Nasıl bitiririm?” Bu ikisi hiç ayrılmamalı.',
    'İki metotlu bir arayüz yaz: greeting(name) ve closing(). Her üslup için bunu sağlayan bir sınıf aç.',
    'Invitation bu nesneyi constructor’dan alsın, invite() de remind() de parçaları ondan istesin. Hangi üslubun verileceğine main.ts karar versin.',
  ],
  tests: [
    { name: 'Resmî davet: hitap ve kapanış resmî', run: (i) => same(i.formal.invite('Ada'), 'Dear Ada,\nYou are invited on Friday.\nKind regards') },
    { name: 'Samimi davet: hitap ve kapanış samimi', run: (i) => same(i.friendly.invite('Ada'), 'Hi Ada!\nYou are invited on Friday.\nSee you there') },
    { name: 'Resmî hatırlatma resmî biter', run: (i) => same(i.formal.remind('Ada'), 'Dear Ada,\nDo not forget Friday.\nKind regards') },
    { name: 'Samimi hatırlatma samimi biter', run: (i) => same(i.friendly.remind('Ada'), 'Hi Ada!\nDo not forget Friday.\nSee you there') },
  ],
  change: {
    request: 'Çocuk partileri için de davetiye istiyoruz.',
    detail: 'createInvitations bir de kids döndürsün. Hitap “Hey Ada!!”, kapanış “Bring your toys”. Diğer üsluplar aynı kalmalı.',
    tests: [
      { name: 'Çocuk daveti: hitap ve kapanış uyumlu', run: (i) => same(i.kids.invite('Ada'), 'Hey Ada!!\nYou are invited on Friday.\nBring your toys') },
      { name: 'Çocuk hatırlatması: hitap ve kapanış uyumlu', run: (i) => same(i.kids.remind('Ada'), 'Hey Ada!!\nDo not forget Friday.\nBring your toys') },
    ],
  },
  debrief: {
    title: 'Üslup nesnen bir abstract factory',
    paragraphs: [
      'Üslup bir kez, main.ts’te seçiliyor. Hitap ile kapanış aynı nesneden geldiği için karışmaları artık mümkün değil. Hatırlatmadaki hata da bu yüzden kendiliğinden kayboldu.',
      'Buradaki parçalar kısa metinler, bu yüzden doğrudan metin döndürmek yetti. Parçaların kendi davranışı olsaydı, metotlar metin yerine nesne döndürürdü. Bedeli aynı: davetiyeye üçüncü bir parça eklersen bütün üslupları açman gerekir.',
    ],
  },
};

export const prototypeExercise: Exercise = {
  title: 'Görev panosu',
  brief:
    'Panodaki kartlar çoğaltılabiliyor. Board bunun için kartın türüne bakıp alanlarını tek tek kopyalıyor. Kontrol listesinde bir hata da var: kopyada bir maddeyi işaretleyince asıl kartta da işaretleniyor. Kopyalama işini kartların kendisine ver, Board kart türlerini tanımasın.',
  rules: [
    'createBoard(), cards ve duplicate(sıra) aynı kalmalı, testler bunları kullanır.',
    'Kopya, aslının hemen arkasına eklenir ve aslından bağımsızdır.',
    mainRule,
  ],
  files: {
    'board.ts': `import { ChecklistCard, NoteCard } from './cards';

export class Board {
  constructor(readonly cards: (NoteCard | ChecklistCard)[]) {}

  duplicate(index: number) {
    const card = this.cards[index];
    if (!card) throw new Error('Kart yok');

    // Her yeni kart türü buraya bir dal daha ekler
    const copy = card instanceof NoteCard
      ? new NoteCard(card.title, card.text)
      : new ChecklistCard(card.title, [...card.items]);
    this.cards.splice(index + 1, 0, copy);
  }
}
`,
    'cards.ts': `export class NoteCard {
  constructor(public title: string, public text: string) {}
}

export interface Item {
  text: string;
  done: boolean;
}

export class ChecklistCard {
  constructor(public title: string, public items: Item[]) {}

  add(text: string) {
    this.items.push({ text, done: false });
  }

  check(index: number) {
    this.items[index].done = true;
  }
}
`,
    'main.ts': `import { Board } from './board';
import { ChecklistCard, NoteCard } from './cards';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createBoard() {
  return new Board([
    new NoteCard('Idea', 'Paint the door'),
    new ChecklistCard('Shopping', [{ text: 'Milk', done: false }, { text: 'Bread', done: false }]),
  ]);
}
`,
  },
  locked: ['board.ts', 'cards.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createBoard',
  core: { file: 'board.ts', className: 'Board' },
  coreAdvice: 'Yeni kart için Board’u açman gerekti. 1. aşamaya dönüp kartlardan kendi kopyalarını istemeyi dene.',
  checks: [{ kind: 'independent', files: ['cards.ts'], name: 'Board kart türlerini tanımıyor', detail: 'board.ts bu dosyaya doğrudan veya dolaylı bağlı' }],
  hints: [
    'Bir kartın nasıl kopyalanacağını en iyi kim bilir? İçindeki alanları zaten bilen sınıf.',
    'Ayrı bir dosyaya küçük bir arayüz yaz: title ve copy(). Her kart copy() ile kendi yenisini döndürsün, Board yalnızca bu arayüzü tanısın.',
    '[...items] yeni bir liste yapar ama içindeki maddeler hâlâ ortaktır. Maddeleri de kopyala: items.map((item) => ({ ...item })).',
  ],
  tests: [
    { name: 'Kopya, aslının hemen arkasına eklenir', run: (b) => { b.duplicate(0); same(b.cards.slice(0, 3).map((c: any) => c.title), ['Idea', 'Idea', 'Shopping']); } },
    { name: 'Not kartı bütün alanlarıyla kopyalanır', run: (b) => { b.duplicate(0); same(b.cards[1].text, 'Paint the door'); } },
    { name: 'Nottaki değişiklik aslına geçmez', run: (b) => { b.duplicate(0); b.cards[1].text = 'Sell the door'; same(b.cards[0].text, 'Paint the door'); } },
    { name: 'Listeye eklenen madde aslına geçmez', run: (b) => { b.duplicate(1); b.cards[2].add('Eggs'); same([b.cards[1].items.length, b.cards[2].items.length], [2, 3]); } },
    { name: 'Kopyada işaretlenen madde aslında işaretlenmez', run: (b) => { b.duplicate(1); b.cards[2].check(0); same([b.cards[1].items[0].done, b.cards[2].items[0].done], [false, true]); } },
    { name: 'İşaretli madde kopyada da işaretli gelir', run: (b) => { b.cards[1].check(1); b.duplicate(1); same(b.cards[2].items.map((i: any) => i.done), [false, true]); } },
    { name: 'Olmayan kart çoğaltılamaz', run: (b) => { const count = b.cards.length; throws(() => b.duplicate(9)); same(b.cards.length, count); } },
  ],
  change: {
    request: 'Panoya anket kartı da ekleyelim.',
    detail: 'createBoard üçüncü sıraya “Lunch” başlıklı bir anket koysun, seçenekleri Soup ve Pizza. vote(seçenek) oy verir, votes(seçenek) oy sayısını döndürür. Çoğaltılan anketin seçenekleri aynıdır ama oyları sıfırdan başlar.',
    tests: [
      { name: 'Anket: oylar sayılır', run: (b) => { b.cards[2].vote('Soup'); b.cards[2].vote('Soup'); same([b.cards[2].title, b.cards[2].votes('Soup'), b.cards[2].votes('Pizza')], ['Lunch', 2, 0]); } },
      { name: 'Anketin kopyası sıfır oyla başlar', run: (b) => { b.cards[2].vote('Pizza'); b.duplicate(2); same([b.cards[3].title, b.cards[3].votes('Pizza'), b.cards[2].votes('Pizza')], ['Lunch', 0, 1]); } },
      { name: 'Kopyaya verilen oy aslına geçmez', run: (b) => { b.duplicate(2); b.cards[3].vote('Soup'); same([b.cards[2].votes('Soup'), b.cards[3].votes('Soup')], [0, 1]); } },
    ],
  },
  debrief: {
    title: 'Her kart kendi prototype’ı oldu',
    paragraphs: [
      'Board artık yalnızca copy() diyor. Anket eklenince ona hiç dokunmadın; oyların sıfırlanması gibi özel bir kural bile anketin kendi içinde kaldı.',
      'İşaretleme hatası kopyanın derinliğinden geliyordu. Liste kopyalanmıştı ama içindeki maddeler ortaktı. Kopya yazarken her alan için sor: “Bu sonradan değişebilir mi?” Değişebiliyorsa onu da kopyala.',
    ],
  },
};

const join = (library: any) => library.join('Ada', 'ada@x.io');

export const godObjectExercise: Exercise = {
  title: 'Kütüphane',
  brief:
    'Library her şeyi yapıyor: üyeleri tutuyor, kitapları ödünç veriyor, gecikme ücretini hesaplıyor ve e-posta yazıyor. Kod çalışıyor, ama küçük bir ücret değişikliği için bile bütün sınıfı okumak gerekiyor. Her veriyi ve kuralı bir sahibine ver. Library yalnızca akışı yönetsin.',
  rules: [
    'createLibrary(output), join, borrow, giveBack, debt ve pay aynı kalmalı, testler bunları çağırır.',
    'Library kendi verisini tutmamalı: üyeler, ödünçler ve borçlar başka sınıflarda durmalı.',
    mainRule,
  ],
  files: {
    'library.ts': `import type { Output } from './types';

export class Library {
  private emails = new Map<string, string>();
  private borrowers = new Map<string, string>();
  private debts = new Map<string, number>();

  constructor(private output: Output) {}

  join(name: string, email: string) {
    if (this.emails.has(name)) throw new Error('Bu üye zaten var');
    this.emails.set(name, email);
  }

  borrow(name: string, book: string) {
    if (!this.emails.has(name)) throw new Error('Üye bulunamadı');
    if (this.debt(name) > 0) throw new Error('Önce borç ödenmeli');
    if (this.borrowers.has(book)) throw new Error('Kitap başkasında');
    this.borrowers.set(book, name);
    this.output(\`mail to \${this.emails.get(name)}: enjoy \${book}\`);
  }

  giveBack(book: string, days: number) {
    const name = this.borrowers.get(book);
    if (name === undefined) throw new Error('Bu kitap ödünç verilmemiş');
    this.borrowers.delete(book);

    // 14 gün ücretsiz, sonrası günde 2
    const fee = Math.max(0, days - 14) * 2;
    if (fee > 0) {
      this.debts.set(name, this.debt(name) + fee);
      this.output(\`mail to \${this.emails.get(name)}: late fee \${fee}\`);
    }
  }

  debt(name: string) {
    return this.debts.get(name) ?? 0;
  }

  pay(name: string) {
    this.debts.delete(name);
  }
}
`,
    'main.ts': `import { Library } from './library';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createLibrary(output: Output) {
  return new Library(output);
}
`,
    'types.ts': `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`,
  },
  locked: ['library.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createLibrary',
  core: { file: 'library.ts', className: 'Library' },
  coreAdvice: 'Ücret kuralı için Library’yi açman gerekti. 1. aşamaya dönüp ücret hesabını kendi sınıfına taşımayı dene.',
  checks: [{ kind: 'constructs', classes: ['Map', 'Set', 'Array'], name: 'Library kendi verisini tutmuyor', detail: 'library.ts içinde new ile kuruluyor' }],
  hints: [
    'Alanlara bak: hangi metotlar hangi alanı birlikte kullanıyor? Her alan ve onu kullanan kod birlikte taşınır.',
    'Üç küçük sınıf çıkıyor: Members (e-postalar), Loans (kitap kimde) ve Fees (gecikme kuralı ve borçlar). İstersen e-posta yazmayı da ayır.',
    'Hepsini birden taşıma. Önce Fees’i çıkar, testleri çalıştır, sonra sıradakine geç. Library bu nesneleri constructor’dan alsın, main.ts kursun.',
  ],
  tests: [
    { name: 'Üye kitap alınca e-posta gider', run: (l, output) => { join(l); l.borrow('Ada', 'Dune'); same(output, ['mail to ada@x.io: enjoy Dune']); } },
    { name: 'Üye olmayan kitap alamaz', run: (l, output) => { throws(() => l.borrow('Ada', 'Dune')); same(output, []); } },
    { name: 'Aynı üye iki kez kaydolamaz', run: (l) => { join(l); throws(() => join(l)); } },
    { name: 'Başkasındaki kitap ödünç verilmez', run: (l) => { join(l); l.join('Deniz', 'deniz@x.io'); l.borrow('Ada', 'Dune'); throws(() => l.borrow('Deniz', 'Dune')); } },
    { name: 'Zamanında dönen kitap ücretsizdir', run: (l) => { join(l); l.borrow('Ada', 'Dune'); l.giveBack('Dune', 14); same(l.debt('Ada'), 0); l.borrow('Ada', 'Dune'); } },
    { name: '3 gün gecikme 6 borç yazar', run: (l, output) => { join(l); l.borrow('Ada', 'Dune'); l.giveBack('Dune', 17); same(l.debt('Ada'), 6); same(output[1], 'mail to ada@x.io: late fee 6'); } },
    { name: 'Borçlu üye ödeyene kadar kitap alamaz', run: (l) => { join(l); l.borrow('Ada', 'Dune'); l.giveBack('Dune', 17); throws(() => l.borrow('Ada', 'Emma')); l.pay('Ada'); l.borrow('Ada', 'Emma'); } },
    { name: 'Ödünç verilmemiş kitap geri alınmaz', run: (l) => { join(l); throws(() => l.giveBack('Dune', 3)); } },
  ],
  change: {
    request: 'Üyeler yüksek ücretten şikâyetçi, bir üst sınır koyalım.',
    detail: 'Gecikme ücreti kitap başına en fazla 20 olsun. E-postada da sınırlanmış ücret yazsın. Birden çok geç kitap varsa borçlar yine toplanır.',
    tests: [
      { name: '60 gün sonra dönen kitap 20 borç yazar', run: (l, output) => { join(l); l.borrow('Ada', 'Dune'); l.giveBack('Dune', 60); same(l.debt('Ada'), 20); same(output[1], 'mail to ada@x.io: late fee 20'); } },
      { name: 'Sınır kitap başınadır: iki kitap 40', run: (l) => { join(l); l.borrow('Ada', 'Dune'); l.borrow('Ada', 'Emma'); l.giveBack('Dune', 60); l.giveBack('Emma', 60); same(l.debt('Ada'), 40); } },
    ],
  },
  debrief: {
    title: 'Library artık yalnızca akışı yönetiyor',
    paragraphs: [
      'Ücret sınırı tek bir küçük sınıfta değişti. Üyelere ve ödünçlere dokunmadığın için onları bozma ihtimalin de yoktu.',
      'Gerçek projede bunu bir günde yapma. Her seferinde bir parça taşı, eski sınıf işi ona devretsin, testler yeşilken ilerle. Library hâlâ herkesi tanıyor ama veri tutmuyor ve hesap yapmıyor. Bu, akışı yöneten bir sınıf için normaldir.',
    ],
  },
};
