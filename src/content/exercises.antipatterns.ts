import { mainRule, repeat, same, throws } from './exercises';
import type { Exercise } from './types';

const outputType = `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`;

export const spaghettiCodeExercise: Exercise = {
  title: 'Otopark ücreti',
  brief:
    'Ücret, iç içe geçmiş if’lerle hesaplanıyor. Elektrikli araçlar yarı fiyat ödemeli ama üyeysen o satıra hiç gelinmiyor. Hangi kuralın ne zaman çalıştığını bulmak zor. Her kuralı ayrı bir adım yap, Parking adımları sırayla uygulasın.',
  rules: [
    'createParking() ve fee({ hours, member, stamp, electric }) aynı kalmalı.',
    'Sıra: saati 8 lira, üyeye ilk saat bedava, market kaşesi 10 lira düşürür ama ücret sıfırın altına inmez, elektrikli araç kalanın yarısını öder.',
    mainRule,
  ],
  files: {
    'parking.ts': `import type { Visit } from './types';

export class Parking {
  fee({ hours, member, stamp, electric }: Visit) {
    let total = hours * 8;
    if (member) {
      total -= 8;
      if (stamp) {
        if (total > 10) total -= 10;
        else total = 0;
      }
      // Elektrikli araç indirimi buraya hiç gelmiyor
    } else {
      if (stamp) {
        if (total > 10) total -= 10;
        else total = 0;
      }
      if (electric) total /= 2;
    }
    return total;
  }
}
`,
    'types.ts': `export interface Visit {
  hours: number;
  member?: boolean;
  stamp?: boolean;
  electric?: boolean;
  night?: boolean;
}
`,
    'main.ts': `import { Parking } from './parking';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createParking = () => new Parking();
`,
  },
  locked: ['parking.ts', 'types.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createParking',
  core: { file: 'parking.ts', className: 'Parking' },
  coreAdvice: 'Yeni kural için Parking’i açman gerekti. 1. aşamaya dönüp kuralları dışarıdan verilen bir liste yapmayı dene.',
  checks: [
    { kind: 'nested', depth: 1, name: 'İç içe if yok', detail: 'bir if başka bir if’in içinde' },
    { kind: 'mentions', names: ['member', 'stamp', 'electric'], name: 'Parking kuralları tek tek bilmiyor', detail: 'parking.ts içinde kullanılıyor' },
  ],
  hints: [
    'Kuralları kâğıda alt alta yaz. Her biri tek cümle: “Üyeyse 8 lira düş.” Hiçbiri diğerinin içinde değil.',
    'Her kural aynı biçimde bir fonksiyon olsun: ziyareti ve şu ana kadarki ücreti alır, yeni ücreti döndürür. Kural uymuyorsa ücreti olduğu gibi geri verir.',
    'Parking kural listesini constructor’dan alsın ve sırayla uygulasın. Listeyi ve sırasını main.ts belirler.',
  ],
  tests: [
    { name: 'Üç saat 24 lira', run: (p) => same(p.fee({ hours: 3 }), 24) },
    { name: 'Üyeye ilk saat bedava', run: (p) => same([p.fee({ hours: 3, member: true }), p.fee({ hours: 1, member: true })], [16, 0]) },
    { name: 'Kaşe 10 lira düşürür, sıfırın altına inmez', run: (p) => same([p.fee({ hours: 3, stamp: true }), p.fee({ hours: 1, stamp: true })], [14, 0]) },
    { name: 'Elektrikli araç yarısını öder', run: (p) => same(p.fee({ hours: 3, electric: true }), 12) },
    { name: 'Elektrikli aracı olan üye iki indirimi de alır', run: (p) => same(p.fee({ hours: 3, member: true, electric: true }), 8) },
    { name: 'Bütün indirimler birlikte çalışır', run: (p) => same(p.fee({ hours: 5, member: true, stamp: true, electric: true }), 11) },
  ],
  change: {
    request: 'Gece park edenler en fazla 20 lira ödesin.',
    detail: 'night: true olan ziyaretlerde ücret, bütün indirimlerden sonra 20 lirayı geçmesin. Daha azsa olduğu gibi kalsın.',
    tests: [
      { name: 'Gece ücreti 20 lirada durur', run: (p) => same(p.fee({ hours: 10, night: true }), 20) },
      { name: 'Sınır, indirimlerden sonra uygulanır', run: (p) => same([p.fee({ hours: 10, member: true, electric: true, night: true }), p.fee({ hours: 4, electric: true, night: true })], [20, 16]) },
      { name: 'Gündüz için sınır yok', run: (p) => { same(p.fee({ hours: 10, night: true }), 20); same(p.fee({ hours: 10 }), 80); } },
    ],
  },
  debrief: {
    title: 'Kurallar artık yukarıdan aşağıya okunuyor',
    paragraphs: [
      'Gece kuralı listenin sonuna eklenen tek bir satır oldu. Hangi dalın içine yazacağını düşünmedin.',
      'Üç kısa ve düz if için liste kurmak gerekmez, alt alta yazmak yeter. Liste, kurallar arttığında veya yere göre değiştiğinde işe yarar.',
    ],
  },
};

export const goldenHammerExercise: Exercise = {
  title: 'Telefon rehberi',
  brief:
    'Ekip her şeyi virgüllü metin olarak saklamaya alışmış, rehberi de öyle yapmış. “Ann” aranınca “Anna”nın numarası çıkıyor, adında virgül olan kişiler bozuluyor. İşe uygun bir yapı seç: Contacts metnin içinde arama yapmasın.',
  rules: [
    'createPhoneBook() contacts döndürür. add(isim, numara), phone(isim) ve names() aynı kalmalı.',
    'names() isimleri eklenme sırasıyla verir. Rehberde olmayan isim için phone() undefined döndürür.',
    mainRule,
  ],
  files: {
    'contacts.ts': `export class Contacts {
  // Bütün rehber tek bir metin: "isim,numara" satırları
  private text = '';

  add(name: string, phone: string) {
    this.text += \`\${name},\${phone}\\n\`;
  }

  phone(name: string): string | undefined {
    const line = this.text.split('\\n').find((l) => l.startsWith(name));
    return line?.split(',')[1];
  }

  names() {
    return this.text.split('\\n').slice(0, -1).map((line) => line.split(',')[0]);
  }
}
`,
    'main.ts': `import { Contacts } from './contacts';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createPhoneBook() {
  const contacts = new Contacts();
  return { contacts };
}
`,
  },
  locked: ['contacts.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createPhoneBook',
  core: { file: 'contacts.ts', className: 'Contacts' },
  coreAdvice: 'Dosya biçimi için Contacts’ı açman gerekti. Dosya metnini rehberin dışında, names() ve phone() ile üretmeyi dene.',
  checks: [{ kind: 'mentions', names: ['split', 'startsWith', 'indexOf', 'join', 'RegExp'], name: 'Contacts metin parçalamıyor', detail: 'contacts.ts içinde kullanılıyor' }],
  hints: [
    'Rehbere sorduğun soru ne? “Bu ismin numarası kaç?” Bir anahtar verip değerini istiyorsun.',
    'Bunun için hazır bir yapı var: Map<string, string>. Eklenme sırasını da korur.',
    'add() için set, phone() için get, names() için [...map.keys()] yeter.',
  ],
  tests: [
    { name: 'Eklenen numara bulunur', run: ({ contacts: c }) => { c.add('Ada', '111'); c.add('Can', '222'); same([c.phone('Can'), c.phone('Ada')], ['222', '111']); } },
    { name: 'İsimler sırayla gelir', run: ({ contacts: c }) => { same(c.names(), []); c.add('Can', '222'); c.add('Ada', '111'); same(c.names(), ['Can', 'Ada']); } },
    { name: 'Olmayan isim için undefined döner', run: ({ contacts: c }) => { c.add('Ada', '111'); same(c.phone('Elif'), undefined); } },
    { name: 'Ann ile Anna karışmaz', run: ({ contacts: c }) => { c.add('Anna', '111'); c.add('Ann', '222'); same(c.phone('Ann'), '222'); } },
    { name: 'Adında virgül olan kişi bozulmaz', run: ({ contacts: c }) => { c.add('Smith, Ada', '111'); same([c.names(), c.phone('Smith, Ada')], [['Smith, Ada'], '111']); } },
  ],
  change: {
    request: 'Rehberi tablo programında açmak istiyoruz.',
    detail: 'createPhoneBook bir de csv() döndürsün. Her kişi bir satır, isim çift tırnak içinde: "Smith, Ada",111. Satırlar “\\n” ile birleşir.',
    tests: [
      { name: 'csv() her kişiyi bir satıra yazar', run: ({ contacts: c, csv }) => { c.add('Ada', '111'); c.add('Can', '222'); same(csv(), '"Ada",111\n"Can",222'); } },
      { name: 'Virgüllü isim tek sütunda kalır', run: ({ contacts: c, csv }) => { c.add('Smith, Ada', '111'); same(csv(), '"Smith, Ada",111'); } },
    ],
  },
  debrief: {
    title: 'Virgüllü metin şimdi doğru yerde',
    paragraphs: [
      'Virgüllü metin kötü bir araç değildi, yanlış işteydi. Başka bir programa dosya verirken en uygun seçim o.',
      'Bildiğin aracı kullanmak hızlıdır. Uyarı işareti şu: aracın açıklarını kapatmak için kod yazmaya başladıysan, büyük ihtimalle başka bir araç gerekiyor.',
    ],
  },
};

export const lavaFlowExercise: Exercise = {
  title: 'Eski alarm',
  brief:
    'Alarm sınıfı, kimsenin silmeye cesaret edemediği eski kodlarla dolu. Bunlardan biri kaldırılmış yaz saati düzeltmesi: hâlâ çalışıyor ve yaz aylarında alarmı bir saat geç çaldırıyor. Testler davranışı koruyor, o yüzden rahat ol: işe yaramayan her şeyi sil.',
  rules: [
    'createAlarm() alarm döndürür. ring(saat, ay) aynı kalmalı.',
    'Alarm bütün aylarda kurulduğu saatte “beep” sesiyle çalar.',
    mainRule,
  ],
  files: {
    'alarm.ts': `import { bell } from './oldSounds';

const USE_OLD_SOUND = false;

export class Alarm {
  ring(hour: number, month: number) {
    const sound = USE_OLD_SOUND ? bell : 'beep';
    // const sound = pickSound(month);
    return \`\${two(this.legacyShift(hour, month))}:00 \${sound}\`;
  }

  // 2014: yaz saati. Ne yaptığından emin değiliz, DOKUNMAYIN!
  private legacyShift(hour: number, month: number) {
    return month > 3 && month < 11 ? hour + 1 : hour;
  }

  // Eski erteleme, belki bir gün lazım olur
  snoozeV1(hour: number, minute: number) {
    return \`\${two(hour)}:\${two(minute + 5)}\`;
  }
}

const two = (n: number) => String(n).padStart(2, '0');
`,
    'oldSounds.ts': `// 2012'den kalma
export const bell = 'riiing';
export const rooster = 'cock-a-doodle-doo';
`,
    'main.ts': `import { Alarm } from './alarm';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createAlarm() {
  const alarm = new Alarm();
  return { alarm };
}
`,
  },
  locked: ['alarm.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createAlarm',
  core: { file: 'alarm.ts', className: 'Alarm' },
  coreAdvice: 'Erteleme için Alarm’ı açman gerekti. Erteleme bir saat hesabı, onu ayrı bir dosyada küçük bir fonksiyon olarak yazmayı dene.',
  checks: [
    { kind: 'mentions', names: ['legacyShift', 'snoozeV1', 'USE_OLD_SOUND'], name: 'Alarm’da eski kod kalmadı', detail: 'alarm.ts içinde duruyor' },
    { kind: 'independent', files: ['oldSounds.ts'], name: 'Alarm eski seslere bağlı değil', detail: 'alarm.ts bu dosyaya doğrudan veya dolaylı bağlı' },
  ],
  hints: [
    'Her parça için tek soru sor: bunu şu anda kim çağırıyor? Hiç kimse ise silinebilir.',
    'USE_OLD_SOUND hep false, yani bell hiç kullanılmıyor. Bayrağı, sesi ve oldSounds.ts dosyasını birlikte sil.',
    'legacyShift çağrılıyor ama yaptığı iş artık yanlış. Yaz testi bunu gösteriyor. Onu da sil, saati olduğu gibi kullan.',
  ],
  tests: [
    { name: 'Kışın kurulduğu saatte çalar', run: ({ alarm }) => same(alarm.ring(7, 1), '07:00 beep') },
    { name: 'Yazın da kurulduğu saatte çalar', run: ({ alarm }) => same(alarm.ring(7, 7), '07:00 beep') },
    { name: 'Yaz gecesi 23 alarmı 23’te çalar', run: ({ alarm }) => same(alarm.ring(23, 8), '23:00 beep') },
  ],
  change: {
    request: 'Erteleme düğmesi istiyoruz.',
    detail: 'createAlarm bir de snooze(zaman) döndürsün. “07:00” gibi bir saati alır, 10 dakika sonrasını verir: “07:10”. Saat başını ve gece yarısını doğru geçmeli.',
    tests: [
      { name: 'Erteleme 10 dakika ekler', run: ({ snooze }) => same(snooze('07:00'), '07:10') },
      { name: 'Saat başını geçer', run: ({ snooze }) => same(snooze('07:55'), '08:05') },
      { name: 'Gece yarısını geçer', run: ({ snooze }) => same(snooze('23:55'), '00:05') },
    ],
  },
  debrief: {
    title: '“Belki lazım olur” kodu lazım olmadı',
    paragraphs: [
      'Erteleme sonunda istendi ama eski snoozeV1 işe yaramazdı: 5 dakika ekliyordu ve 07:55’ten sonra “07:60” diyordu.',
      'Sildiğin hiçbir şey kaybolmaz, git geçmişinde durur. Silmeden önce iki şey yap: kimsenin çağırmadığına bak ve davranışı koruyan testler olduğundan emin ol.',
    ],
  },
};

export const copyPasteProgrammingExercise: Exercise = {
  title: 'Kullanıcı adı',
  brief:
    'Kullanıcı adı üç formda soruluyor ve kural üçüne de kopyalanmış. Kopyalar zamanla ayrılmış: profil formu 20 karaktere izin veriyor, davet formu boşlukları silmiyor. Kural tek bir yerde yazılsın, formlar onu kullansın.',
  rules: [
    'createForms() signUp, profile ve invite döndürür. Hepsinde submit(isim) aynı kalmalı.',
    'İsmin başındaki ve sonundaki boşluklar silinir. Kalan 3 ile 15 karakter arasında değilse sonuç “Invalid name” olur.',
    mainRule,
  ],
  files: {
    'forms.ts': `export class SignUpForm {
  submit(name: string) {
    const clean = name.trim();
    if (clean.length < 3 || clean.length > 15) return 'Invalid name';
    return \`Welcome \${clean}\`;
  }
}

export class ProfileForm {
  submit(name: string) {
    const clean = name.trim();
    // Sınır burada eski kalmış
    if (clean.length < 3 || clean.length > 20) return 'Invalid name';
    return \`Saved \${clean}\`;
  }
}

export class InviteForm {
  submit(name: string) {
    // Boşlukları silmek burada unutulmuş
    if (name.length < 3 || name.length > 15) return 'Invalid name';
    return \`Invited \${name}\`;
  }
}
`,
    'main.ts': `import { InviteForm, ProfileForm, SignUpForm } from './forms';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createForms() {
  return { signUp: new SignUpForm(), profile: new ProfileForm(), invite: new InviteForm() };
}
`,
  },
  locked: ['forms.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createForms',
  core: { file: 'forms.ts', className: 'SignUpForm' },
  coreAdvice: 'Kural değişince formları açman gerekti. 1. aşamaya dönüp hem temizleme hem denetleme işini tek bir fonksiyona taşımayı dene.',
  checks: [
    { kind: 'mentions', names: ['trim', 'length'], name: 'Formlar kuralı kendileri yazmıyor', detail: 'forms.ts içinde kullanılıyor' },
    { kind: 'repeated', values: ['15'], name: 'Sınır yalnızca bir yerde yazıyor', detail: 'aynı sınır birden çok yerde' },
  ],
  hints: [
    'Üç kopyayı yan yana koy. Aynı olması gereken ne, gerçekten farklı olan ne? Farklı olan yalnızca son satır.',
    'Bir dosyaya tek bir fonksiyon yaz: ismi alsın, geçerliyse temiz hâlini, değilse undefined döndürsün.',
    'Formda iki satır kalır: const clean = cleanName(name) ve clean varsa mesaj, yoksa “Invalid name”.',
  ],
  tests: [
    { name: 'Üç form da geçerli ismi kabul eder', run: (f) => same(all(f, 'Ada'), ['Welcome Ada', 'Saved Ada', 'Invited Ada']) },
    { name: 'Üç form da kısa ismi reddeder', run: (f) => same(all(f, 'Al'), Array(3).fill('Invalid name')) },
    { name: 'Üç form da 16 karakteri reddeder', run: (f) => same(all(f, 'a'.repeat(16)), Array(3).fill('Invalid name')) },
    { name: '15 karakter hâlâ geçerli', run: (f) => same(f.signUp.submit('a'.repeat(15)), `Welcome ${'a'.repeat(15)}`) },
    { name: 'Üç form da boşlukları siler', run: (f) => same(all(f, ' Ada '), ['Welcome Ada', 'Saved Ada', 'Invited Ada']) },
  ],
  change: {
    request: 'Kullanıcı adında artık boşluk olmasın.',
    detail: 'Ortasında boşluk olan isimler, örneğin “Ada Can”, bütün formlarda “Invalid name” olsun. Baştaki ve sondaki boşluklar eskisi gibi silinir.',
    tests: [
      { name: 'Ortadaki boşluk bütün formlarda reddedilir', run: (f) => same(all(f, 'Ada Can'), Array(3).fill('Invalid name')) },
      { name: 'Kenardaki boşluklar hâlâ silinir', run: (f) => same(all(f, ' Ada '), ['Welcome Ada', 'Saved Ada', 'Invited Ada']) },
    ],
  },
  debrief: {
    title: 'Kural değişti, tek dosya değişti',
    paragraphs: [
      'Üç formu tek tek gezmedin, birini unutma ihtimalin de yoktu.',
      'Birbirine benzeyen her kod kopya değildir. Şunu sor: biri değişince diğeri de değişmek zorunda mı? Kullanıcı adı kuralında evet. İki formun rastlantıyla aynı olan mesajlarında hayır.',
    ],
  },
};
const all = (forms: any, name: string) => [forms.signUp, forms.profile, forms.invite].map((form) => form.submit(name));

export const singletonAddictionExercise: Exercise = {
  title: 'Dart salonu',
  brief:
    'Salonda iki dart tahtası var ama puan ve ses her yerden erişilen tek nesnelerde duruyor. Sağdaki oyuncu atınca soldakinin puanı da artıyor. Yeni açılan oyun bile eski puanla başlıyor. Her oyun kendi puanını tutsun, kullanacağı sesi dışarıdan alsın.',
  rules: [
    'createBoards(output) left ve right döndürür. hit(puan) ve total aynı kalmalı.',
    'Her atışta “thud”, 50 ve üzeri atışta ardından “cheer” sesi çıkar.',
    mainRule,
  ],
  files: {
    'game.ts': `import { Score } from './score';
import { Sounds } from './sounds';

export class Game {
  get total() { return Score.instance.points; }

  hit(points: number) {
    Score.instance.points += points;
    Sounds.instance.play('thud');
    if (points >= 50) Sounds.instance.play('cheer');
  }
}
`,
    'score.ts': `export class Score {
  // Bütün oyunlar aynı puanı paylaşıyor
  static readonly instance = new Score();
  points = 0;
}
`,
    'sounds.ts': `import type { Output } from './types';

export class Sounds {
  static readonly instance = new Sounds();
  output: Output = () => {};
  play(name: string) { this.output(name); }
}
`,
    'main.ts': `import { Game } from './game';
import { Sounds } from './sounds';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createBoards(output: Output) {
  Sounds.instance.output = output;
  return { left: new Game(), right: new Game() };
}
`,
    'types.ts': outputType,
  },
  locked: ['game.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createBoards',
  core: { file: 'game.ts', className: 'Game' },
  coreAdvice: 'Sessiz tahta için Game’i açman gerekti. 1. aşamaya dönüp sesi constructor’dan almayı dene.',
  checks: [{ kind: 'mentions', names: ['instance'], name: 'Game ortak nesnelere uzanmıyor', detail: 'game.ts içinde kullanılıyor' }],
  hints: [
    'İki nesneye ayrı ayrı bak. Puan kimin? Oyunun kendisinin. Ses kimin? Salonun, oyun onu yalnızca kullanıyor.',
    'Puanı Game’in kendi alanı yap. Score sınıfına artık gerek kalmayabilir.',
    'Game sesi constructor’dan alsın: new Game(sounds). İki oyun aynı Sounds nesnesini paylaşabilir ama onu main.ts kurar, static alan gerekmez.',
  ],
  tests: [
    { name: 'Atışlar toplanır', run: ({ left }) => { const before = left.total; left.hit(20); left.hit(5); same(left.total - before, 25); } },
    { name: 'Yeni oyun sıfırdan başlar', run: ({ left, right }) => same([left.total, right.total], [0, 0]) },
    { name: 'Bir tahta diğerini etkilemez', run: ({ left, right }) => { right.hit(20); left.hit(5); same([left.total, right.total], [5, 20]); } },
    { name: 'Her atışta ses çıkar', run: ({ left, right }, output) => { left.hit(20); right.hit(50); same(output, ['thud', 'thud', 'cheer']); } },
  ],
  change: {
    request: 'Kütüphanedeki tahta sessiz olsun.',
    detail: 'createBoards bir de library döndürsün. Puanı normal sayar ama hiç ses çıkarmaz. Diğer iki tahta eskisi gibi ses çıkarır.',
    tests: [
      { name: 'Kütüphane tahtası sessizce sayar', run: ({ library }, output) => { library.hit(50); library.hit(5); same(library.total, 55); same(output, []); } },
      { name: 'Diğer tahtalar ses çıkarmaya devam eder', run: ({ library, left }, output) => { library.hit(50); left.hit(50); same(output, ['thud', 'cheer']); } },
    ],
  },
  debrief: {
    title: 'Her oyun ihtiyacını kapıdan alıyor',
    paragraphs: [
      'Sessiz tahta için sesin kendisini değiştirmedin, o oyuna sessiz bir ses verdin. Tek ortak nesnede bu mümkün değildi: ya hepsi susardı ya hiçbiri.',
      'Baştaki testler birbirini de bozuyordu, çünkü puan testler arasında kalıyordu. Tek tek geçip birlikte kalan testler, gizli ortak nesnelerin en sık görülen işaretidir.',
    ],
  },
};

export const prematureOptimizationExercise: Exercise = {
  title: 'Çalma listesi',
  brief:
    'Playlist toplam süreyi ve en uzun şarkıyı “hızlı olsun” diye ayrıca saklıyor. Kimse yavaşlığı ölçmemiş, liste en fazla birkaç yüz şarkı. Ama şarkı silinince saklanan en uzun şarkı eski kalıyor. Saklanan kopyaları kaldır, sorulduğunda hesapla.',
  rules: [
    'createPlayer(output) playlist döndürür. add(isim, saniye), remove(isim), length() ve longest() aynı kalmalı.',
    'longest() en uzun şarkının adını verir. Liste boşsa undefined döndürür.',
    mainRule,
  ],
  files: {
    'playlist.ts': `interface Song { title: string; seconds: number }

export class Playlist {
  private songs: Song[] = [];
  // Hızlı olsun diye saklanıyor, kimse ölçmedi
  private savedLength = 0;
  private savedLongest?: Song;

  add(title: string, seconds: number) {
    const song = { title, seconds };
    this.songs.push(song);
    this.savedLength += seconds;
    if (!this.savedLongest || seconds > this.savedLongest.seconds) this.savedLongest = song;
  }

  remove(title: string) {
    const index = this.songs.findIndex((song) => song.title === title);
    if (index < 0) return;
    this.savedLength -= this.songs[index].seconds;
    this.songs.splice(index, 1);
    // En uzun şarkıyı güncellemek unutulmuş
  }

  length() { return this.savedLength; }
  longest() { return this.savedLongest?.title; }
}
`,
    'main.ts': `import { Playlist } from './playlist';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createPlayer(output: Output) {
  const playlist = new Playlist();
  return { playlist };
}
`,
    'types.ts': outputType,
  },
  locked: ['playlist.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createPlayer',
  core: { file: 'playlist.ts', className: 'Playlist' },
  coreAdvice: 'Kapak resimleri için Playlist’i açman gerekti. Saklama işini, yavaş olan şeyin yanına yazmayı dene.',
  checks: [{ kind: 'mentions', names: ['savedLength', 'savedLongest'], name: 'Playlist hesaplanabilen şeyi saklamıyor', detail: 'playlist.ts içinde duruyor' }],
  hints: [
    'Şarkı listesi zaten her şeyi biliyor. Toplam da en uzun da ondan çıkarılabilir.',
    'length() için reduce ile topla. longest() için listeyi gezip en uzunu bul.',
    'Saklanan iki alanı ve onları güncelleyen satırları sil. add() ve remove() yalnızca listeyle uğraşsın.',
  ],
  tests: [
    { name: 'Süreler toplanır', run: ({ playlist: p }) => { same(p.length(), 0); p.add('Rain', 200); p.add('Sun', 240); same(p.length(), 440); } },
    { name: 'En uzun şarkı bulunur', run: ({ playlist: p }) => { same(p.longest(), undefined); p.add('Rain', 200); p.add('Sun', 240); p.add('Moon', 180); same(p.longest(), 'Sun'); } },
    { name: 'Silinen şarkının süresi düşer', run: ({ playlist: p }) => { p.add('Rain', 200); p.add('Sun', 240); p.remove('Rain'); p.remove('Snow'); same(p.length(), 240); } },
    { name: 'En uzun şarkı silinince yenisi bulunur', run: ({ playlist: p }) => { p.add('Rain', 200); p.add('Sun', 240); p.remove('Sun'); same(p.longest(), 'Rain'); } },
    { name: 'Liste boşalınca en uzun şarkı kalmaz', run: ({ playlist: p }) => { p.add('Rain', 200); p.remove('Rain'); same(p.longest(), undefined); } },
  ],
  change: {
    request: 'Kapak resimleri 2 saniyede açılıyor. Ölçtük.',
    detail: 'Projene covers.ts eklendi. createPlayer bir de cover(isim) döndürsün. Aynı şarkının kapağı ikinci kez istendiğinde yeniden yüklenmesin.',
    files: {
      'covers.ts': `import type { Output } from './types';

/** Ölçüldü: her kapak yaklaşık 2 saniyede iniyor */
export class Covers {
  constructor(private output: Output) {}

  load(title: string) {
    this.output(\`load \${title}\`);
    return \`\${title}.jpg\`;
  }
}
`,
    },
    tests: [
      { name: 'Kapak gelir', run: ({ cover }, output) => { same(cover('Rain'), 'Rain.jpg'); same(output, ['load Rain']); } },
      { name: 'Aynı kapak bir kez yüklenir', run: ({ cover }, output) => { repeat(3, () => same(cover('Rain'), 'Rain.jpg')); same(output, ['load Rain']); } },
      { name: 'Farklı kapaklar karışmaz', run: ({ cover }, output) => { same([cover('Rain'), cover('Sun'), cover('Rain')], ['Rain.jpg', 'Sun.jpg', 'Rain.jpg']); same(output, ['load Rain', 'load Sun']); } },
    ],
  },
  debrief: {
    title: 'Saklamak kötü değil, ölçmeden saklamak kötü',
    paragraphs: [
      'Aynı tekniği bu kez doğru yerde kullandın: kapakların yavaş olduğu ölçüldü ve kapak değişmediği için saklanan kopya eskimiyor.',
      'Birkaç yüz sayıyı toplamak milisaniyenin çok altında sürer. Orada saklamak kimsenin fark etmediği bir kazanç için gerçek bir hata getirmişti.',
    ],
  },
};

export const anemicDomainModelExercise: Exercise = {
  title: 'Hediye kartı',
  brief:
    'GiftCard yalnızca bakiyeyi tutuyor, nasıl harcanacağını bilmiyor. Kuralı her satış noktası kendisi yazıyor. Web sitesi bakiye denetimini unutmuş, kart eksiye düşüyor. Kuralı kartın içine taşı: kart, kurala uymayan ödemeyi kendisi reddetsin.',
  rules: [
    'createShop() card, till ve web döndürür. pay(tutar) ve card.balance aynı kalmalı. Kart 100 lirayla başlar.',
    'Bakiyeden büyük ödeme hata verir ve bakiyeyi değiştirmez.',
    mainRule,
  ],
  files: {
    'checkouts.ts': `import type { GiftCard } from './giftCard';

export class Till {
  constructor(private card: GiftCard) {}

  pay(amount: number) {
    if (amount > this.card.balance) throw new Error('Yetersiz bakiye');
    this.card.balance -= amount;
    return \`till: \${amount}\`;
  }
}

export class WebShop {
  constructor(private card: GiftCard) {}

  pay(amount: number) {
    // Bakiye denetimi burada unutulmuş
    this.card.balance -= amount;
    return \`web: \${amount}\`;
  }
}
`,
    'giftCard.ts': `// Yalnızca veri, kuralını bilmiyor
export class GiftCard {
  balance = 100;
}
`,
    'main.ts': `import { Till, WebShop } from './checkouts';
import { GiftCard } from './giftCard';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createShop() {
  const card = new GiftCard();
  return { card, till: new Till(card), web: new WebShop(card) };
}
`,
  },
  locked: ['checkouts.ts', 'giftCard.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createShop',
  core: { file: 'checkouts.ts', className: 'Till' },
  coreAdvice: 'Kartın yeni kuralı için satış noktalarını açman gerekti. 1. aşamaya dönüp harcama kuralını GiftCard’a taşımayı dene.',
  checks: [{ kind: 'mentions', names: ['balance'], name: 'Satış noktaları bakiyeye dokunmuyor', detail: 'checkouts.ts içinde kullanılıyor' }],
  hints: [
    'Satış noktası karta “bakiyen kaç?” diye sormasın, “30 lira harca” desin.',
    'GiftCard’a spend(tutar) metodu yaz. Denetim ve düşme işi orada olsun.',
    'Bakiyeyi dışarıdan değiştirilemez yap: private bir alan ve get balance(). Artık kuralı atlamanın yolu kalmaz.',
  ],
  tests: [
    { name: 'Kasadaki ödeme bakiyeden düşer', run: ({ card, till }) => { same(till.pay(30), 'till: 30'); same(card.balance, 70); } },
    { name: 'Web ödemesi bakiyeden düşer', run: ({ card, web }) => { same(web.pay(30), 'web: 30'); same(card.balance, 70); } },
    { name: 'Kasa fazlasını reddeder', run: ({ card, till }) => { throws(() => till.pay(101)); same(card.balance, 100); } },
    { name: 'Web fazlasını reddeder', run: ({ card, web }) => { throws(() => web.pay(101)); same(card.balance, 100); } },
    { name: 'Bakiyenin tamamı harcanabilir', run: ({ card, till, web }) => { till.pay(60); web.pay(40); same(card.balance, 0); } },
  ],
  change: {
    request: 'Kaybolan kart dondurulabilsin.',
    detail: 'card.freeze() çağrıldıktan sonra hiçbir yerden ödeme yapılamasın, ödemeler hata versin. Bakiye kartta kalsın.',
    tests: [
      { name: 'Dondurulan kart hiçbir yerde geçmez', run: ({ card, till, web }) => { card.freeze(); throws(() => till.pay(10)); throws(() => web.pay(10)); } },
      { name: 'Dondurulan kartın bakiyesi kalır', run: ({ card, till }) => { till.pay(30); card.freeze(); throws(() => till.pay(10)); same(card.balance, 70); } },
    ],
  },
  debrief: {
    title: 'Kart kendi kuralını koruyor',
    paragraphs: [
      'Dondurma kuralını yalnızca karta yazdın, iki satış noktası da kendiliğinden uydu. Yarın telefonla satış eklense o da uyar.',
      'Her sınıfın davranışı olması gerekmez. Yalnızca taşınan veri, örneğin bir sunucudan gelen yanıt, düz bir nesne olarak kalabilir. Kuralı olan verinin kuralı yanında durmalı.',
    ],
  },
};

export const magicNumbersExercise: Exercise = {
  title: 'Kahve makinesi',
  brief:
    'Su sıcaklığı 90 dereceden 95’e çıkarılırken koddaki bütün 90’lar 95 yapılmış. Oysa birinin sıcaklıkla ilgisi yoktu: makine her 90 fincanda temizlik istiyordu. Sayılara isim ver ki bir daha karışmasınlar.',
  rules: [
    'createMachines() home döndürür. brew(fincan) ve needsCleaning() aynı kalmalı.',
    'Fincan başına 7 gram kahve ve 40 ml su, su 95 derece. Toplam 90 fincandan sonra temizlik gerekir.',
    mainRule,
  ],
  files: {
    'machine.ts': `export class CoffeeMachine {
  private made = 0;

  brew(cups: number) {
    this.made += cups;
    return \`\${cups * 7} g, \${cups * 40} ml, \${95}°C\`;
  }

  needsCleaning() {
    return this.made >= 95; // Bu sayı sıcaklık değildi
  }
}
`,
    'main.ts': `import { CoffeeMachine } from './machine';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createMachines() {
  return { home: new CoffeeMachine() };
}
`,
  },
  locked: ['machine.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createMachines',
  core: { file: 'machine.ts', className: 'CoffeeMachine' },
  coreAdvice: 'Yeni makinenin sayıları için CoffeeMachine’i açman gerekti. 1. aşamaya dönüp sayıları isimleriyle constructor’dan almayı dene.',
  checks: [{ kind: 'unnamed', name: 'Her sayının bir adı var', detail: 'isimsiz sayı' }],
  hints: [
    'Her sayının yanına ne olduğunu yaz: gram, mililitre, derece, fincan. İşte isimlerin.',
    'İsimde birim de olsun: gramsPerCup, mlPerCup, celsius, cupsBeforeCleaning.',
    'Bu dördü makinenin ayarı. Bir Settings arayüzünde topla ve constructor’dan al. Ev makinesinin değerlerini main.ts versin.',
  ],
  tests: [
    { name: 'Bir fincanın ölçüleri doğru', run: ({ home }) => same(home.brew(1), '7 g, 40 ml, 95°C') },
    { name: 'Üç fincanda sıcaklık aynı kalır', run: ({ home }) => same(home.brew(3), '21 g, 120 ml, 95°C') },
    { name: '89 fincanda temizlik gerekmez', run: ({ home }) => { home.brew(89); same(home.needsCleaning(), false); } },
    { name: '90 fincanda temizlik gerekir', run: ({ home }) => { home.brew(88); home.brew(2); same(home.needsCleaning(), true); } },
  ],
  change: {
    request: 'Ofis için büyük bir makine aldık.',
    detail: 'createMachines bir de office döndürsün. Fincan başına 9 gram kahve ve 60 ml su, su 92 derece. 200 fincandan sonra temizlik ister.',
    tests: [
      { name: 'Ofis makinesinin ölçüleri doğru', run: ({ office }) => same(office.brew(2), '18 g, 120 ml, 92°C') },
      { name: 'Ofis makinesi 200 fincanda temizlik ister', run: ({ office }) => { office.brew(199); same(office.needsCleaning(), false); office.brew(1); same(office.needsCleaning(), true); } },
      { name: 'Ev makinesi aynı kalır', run: ({ home, office }) => { same(office.brew(1), '9 g, 60 ml, 92°C'); same(home.brew(1), '7 g, 40 ml, 95°C'); } },
    ],
  },
  debrief: {
    title: 'Sayılar artık ne olduklarını söylüyor',
    paragraphs: [
      'İkinci makine için yalnızca dört isimli değer yazdın. celsius ile cupsBeforeCleaning yan yana dururken birini diğeriyle karıştırmak zor.',
      'Her sayıya isim gerekmez. 0’dan başlamak, 1 eklemek veya ikiye bölmek kendini anlatır. TWO = 2 gibi bir isim ise hiçbir şey anlatmaz.',
    ],
  },
};
