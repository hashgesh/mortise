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
