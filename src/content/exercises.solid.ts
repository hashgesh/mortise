import { mainRule, repeat, same } from './exercises';
import type { Exercise } from './types';

const outputType = `/** Dış dünyaya giden mesajlar, testler bunları okur */
export type Output = (line: string) => void;
`;

export const srpExercise: Exercise = {
  title: 'Koşu günlüğü',
  brief:
    'RunLog koşuları tutuyor, ekrana hazırlıyor ve dosyaya yazılacak metni üretiyor. Ekran için yuvarlama eklenince kayıtlı mesafeler de yuvarlanmış, haftalık toplam yanlış çıkıyor. Üç işi ayır: RunLog yalnızca koşuları tutsun ve toplasın.',
  rules: [
    'createRunLog() log, screen() ve csv() döndürür. log.add(gün, km) ve log.total() aynı kalmalı.',
    'Ekranda mesafe tam sayıya yuvarlanır. Dosyada ve toplamda gerçek değer kullanılır.',
    mainRule,
  ],
  files: {
    'runLog.ts': `export interface Run { day: string; km: number }

export class RunLog {
  private runs: Run[] = [];

  add(day: string, km: number) {
    this.runs.push({ day, km });
  }

  total() {
    return this.runs.reduce((sum, run) => sum + run.km, 0);
  }

  screen() {
    return this.runs.map((run) => {
      // Kayıtlı koşu da yuvarlanıyor
      run.km = Math.round(run.km);
      return \`\${run.day}: \${run.km} km\`;
    });
  }

  csv() {
    return this.runs.map((run) => \`\${run.day},\${run.km}\`);
  }
}
`,
    'main.ts': `import { RunLog } from './runLog';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createRunLog() {
  const log = new RunLog();
  return { log, screen: () => log.screen(), csv: () => log.csv() };
}
`,
  },
  locked: ['runLog.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createRunLog',
  core: { file: 'runLog.ts', className: 'RunLog' },
  coreAdvice: 'Ekran için gelen istek RunLog’u açtırdı. 1. aşamaya dönüp ekran ve dosya yazılarını RunLog’un dışına taşımayı dene.',
  checks: [{ kind: 'mentions', names: ['Math', 'screen', 'csv'], name: 'RunLog ekran ve dosyayla ilgilenmiyor', detail: 'runLog.ts içinde kullanılıyor' }],
  hints: [
    'Şunu sor: bu dosyayı kim değiştirtir? Ekranı tasarlayan, dosyayı okuyan ve toplamı isteyen üç ayrı kişi var.',
    'Ekran ve dosya metnini iki ayrı dosyada fonksiyon olarak yaz. İkisi de koşu listesini alsın, metin döndürsün.',
    'RunLog’a koşuları okumak için bir yol ekle. Liste readonly olsun ki dışarıdan kimse kaydı değiştiremesin.',
  ],
  tests: [
    { name: 'Toplam gerçek mesafeleri toplar', run: ({ log }) => { log.add('Mon', 5.5); log.add('Tue', 2.25); same(log.total(), 7.75); } },
    { name: 'Ekran mesafeyi yuvarlar', run: ({ log, screen }) => { log.add('Mon', 5.4); log.add('Tue', 2.5); same(screen().map((line: string) => line.replace(' ★', '')), ['Mon: 5 km', 'Tue: 3 km']); } },
    { name: 'Dosya gerçek mesafeyi yazar', run: ({ log, csv }) => { log.add('Mon', 5.4); same(csv(), ['Mon,5.4']); } },
    { name: 'Ekrana bakmak toplamı değiştirmez', run: ({ log, screen }) => { log.add('Mon', 5.5); log.add('Tue', 2.25); screen(); same(log.total(), 7.75); } },
    { name: 'Ekrana bakmak dosyayı değiştirmez', run: ({ log, screen, csv }) => { log.add('Mon', 5.4); screen(); same(csv(), ['Mon,5.4']); } },
  ],
  change: {
    request: 'Ekranda en uzun koşunun yanında yıldız olsun.',
    detail: 'En uzun koşunun satırı “ ★” ile bitsin: “Tue: 8 km ★”. Eşitlikte ilk koşu yıldızı alır. Karşılaştırma gerçek mesafeyle yapılır, dosya değişmez.',
    tests: [
      { name: 'En uzun koşu yıldız alır', run: ({ log, screen }) => { log.add('Mon', 5); log.add('Tue', 8); same(screen(), ['Mon: 5 km', 'Tue: 8 km ★']); } },
      { name: 'Gerçek mesafeler karşılaştırılır', run: ({ log, screen }) => { log.add('Mon', 7.6); log.add('Tue', 8.4); log.add('Wed', 8.4); same(screen(), ['Mon: 8 km', 'Tue: 8 km ★', 'Wed: 8 km']); } },
      { name: 'Yıldız dosyaya yazılmaz', run: ({ log, screen, csv }) => { log.add('Mon', 5); same(screen(), ['Mon: 5 km ★']); same(csv(), ['Mon,5']); } },
    ],
  },
  debrief: {
    title: 'Ekran değişti, kayıtlar yerinde duruyor',
    paragraphs: [
      'Yıldızı eklerken toplamı veya dosyayı bozma ihtimalin yoktu, çünkü o kodlar başka yerde.',
      'Tek sorumluluk “tek metot” demek değil. add() ve total() birlikte duruyor, çünkü ikisi de aynı sebeple değişir: koşuların nasıl tutulduğu.',
    ],
  },
};

export const lspExercise: Exercise = {
  title: 'Yedekleme',
  brief:
    'Backup, dosyayı bütün klasörlere kopyalıyor. Bazı klasörler salt okunur ama yine de Folder’dan türüyor ve write() çağrılınca hata veriyor. CD için bir if eklenmiş, arşiv unutulmuş: yedekleme yarıda kalıyor. Yazılamayan klasör, yazılabileceğine söz vermesin.',
  rules: [
    'createBackup() save(dosya) ve find(dosya) sağlayan bir Backup döndürür. İkisi de klasör adlarını listeler.',
    'save() yalnızca yazılabilen klasörlere kopyalar. find() bütün klasörlere bakar. Klasör sırası aynı kalmalı.',
    mainRule,
  ],
  files: {
    'backup.ts': `import { CdFolder, type Folder } from './folders';

export class Backup {
  constructor(private folders: Folder[]) {}

  save(file: string) {
    const saved: string[] = [];
    for (const folder of this.folders) {
      if (folder instanceof CdFolder) continue; // Arşiv burada unutulmuş
      folder.write(file);
      saved.push(folder.name);
    }
    return saved;
  }

  find(file: string) {
    return this.folders.filter((folder) => folder.has(file)).map((folder) => folder.name);
  }
}
`,
    'folders.ts': `export class Folder {
  constructor(readonly name: string, protected files: string[] = []) {}
  has(file: string) { return this.files.includes(file); }
  write(file: string) { this.files.push(file); }
}

export class CdFolder extends Folder {
  write() { throw new Error('Salt okunur'); }
}

export class ArchiveFolder extends Folder {
  write() { throw new Error('Salt okunur'); }
}
`,
    'main.ts': `import { Backup } from './backup';
import { ArchiveFolder, CdFolder, Folder } from './folders';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createBackup() {
  return new Backup([
    new Folder('disk', ['cv.pdf']),
    new CdFolder('cd', ['song.mp3']),
    new ArchiveFolder('archive', ['cv.pdf']),
    new Folder('usb'),
  ]);
}
`,
  },
  locked: ['backup.ts', 'folders.ts', 'main.ts'],
  entry: 'main.ts',
  factory: 'createBackup',
  core: { file: 'backup.ts', className: 'Backup' },
  coreAdvice: 'Yeni klasör için Backup’ı açman gerekti. 1. aşamaya dönüp yazılabilen klasörleri ayrı bir tür yapmayı dene.',
  checks: [{ kind: 'mentions', names: ['CdFolder', 'ArchiveFolder'], name: 'Backup özel klasörleri tanımıyor', detail: 'backup.ts içinde kullanılıyor' }],
  hints: [
    'Bütün klasörlerin gerçekten tutabildiği söz ne? Okumak. Yazmak yalnızca bazılarının sözü.',
    'Folder’da yalnızca name ve has() kalsın. write() metodunu ondan türeyen WritableFolder’a taşı. Hata veren write() metotlarına artık gerek yok.',
    'Backup iki liste alsın: aranacak bütün klasörler ve yazılabilenler. Hangi klasörün hangi listeye gireceğini main.ts bilir.',
  ],
  tests: [
    { name: 'Dosya bütün klasörlerde aranır', run: (b) => same(b.find('cv.pdf'), ['disk', 'archive']) },
    { name: 'Yedek, yazılabilen bütün klasörlere gider', run: (b) => same(b.save('trip.jpg'), ['disk', 'usb']) },
    { name: 'Yedeklenen dosya bulunur', run: (b) => { b.save('trip.jpg'); same(b.find('trip.jpg'), ['disk', 'usb']); } },
    { name: 'CD’deki dosya da bulunur', run: (b) => same(b.find('song.mp3'), ['cd']) },
  ],
  change: {
    request: 'Arkadaşımın paylaştığı klasörde de arama yapılsın.',
    detail: 'Projene shared.ts eklendi. Bu klasör en sona eklensin. İçinde arama yapılır ama yazılamaz, yedeklemeye girmemeli.',
    files: {
      'shared.ts': `/** Arkadaşının paylaştığı klasör, yalnızca okunur */
export class SharedFolder {
  readonly name = 'shared';
  has(file: string) { return file === 'party.mp4'; }
}
`,
    },
    tests: [
      { name: 'Paylaşılan klasörde de aranır', run: (b) => { same(b.find('party.mp4'), ['shared']); same(b.find('cv.pdf'), ['disk', 'archive']); } },
      { name: 'Paylaşılan klasör yedeklemeyi bozmaz', run: (b) => { same(b.find('party.mp4'), ['shared']); same(b.save('trip.jpg'), ['disk', 'usb']); } },
    ],
  },
  debrief: {
    title: 'Her klasör yalnızca tutabileceği sözü veriyor',
    paragraphs: [
      'Backup artık türlere bakmıyor. Paylaşılan klasörü yazılabilenler listesine koymaya çalışsaydın, editör program çalışmadan uyarırdı.',
      'Bir alt sınıfta metodu boş bırakıyor veya hata verdiriyorsan dur. Çoğu zaman sorun alt sınıfta değil, üst sınıfın fazla söz vermesindedir.',
    ],
  },
};

export const ispExercise: Exercise = {
  title: 'Gece modu',
  brief:
    'Akıllı evde her cihaz tek bir büyük Device arayüzünü sağlıyor. Fişe takılı lambanın pili yok ama battery() yazmak zorunda kalmış ve 0 döndürmüş. Bu yüzden telefona “lambanın pili bitiyor” uyarısı geliyor. Arayüzü küçük parçalara böl, her cihaz yalnızca yapabildiğini sağlasın.',
  rules: [
    'createNightMode(output) start() ve lowBattery() sağlayan bir NightMode döndürür. İkisi de aynı kalmalı.',
    'start() önce kapanabilenleri kapatır, sonra kilitlenebilenleri kilitler. lowBattery(), pili 20’nin altındaki cihazların adını listeler.',
    mainRule,
  ],
  files: {
    'nightMode.ts': `import type { Device } from './device';

export class NightMode {
  constructor(private devices: Device[]) {}

  start() {
    for (const device of this.devices) device.turnOff();
    for (const device of this.devices) device.lock();
  }

  lowBattery() {
    return this.devices.filter((device) => device.battery() < 20).map((device) => device.name);
  }
}
`,
    'device.ts': `export interface Device {
  readonly name: string;
  turnOff(): void;
  lock(): void;
  battery(): number;
}
`,
    'devices.ts': `import type { Device } from './device';
import type { Output } from './types';

export class Lamp implements Device {
  readonly name = 'lamp';
  constructor(private output: Output) {}
  turnOff() { this.output('lamp off'); }
  // Lambanın bunlarla işi yok
  lock() {}
  battery() { return 0; }
}

export class Door implements Device {
  readonly name = 'door';
  constructor(private output: Output) {}
  lock() { this.output('door locked'); }
  battery() { return 15; }
  // Kapı kapatılmaz, kilitlenir
  turnOff() {}
}

export class Speaker implements Device {
  readonly name = 'speaker';
  constructor(private output: Output) {}
  turnOff() { this.output('speaker off'); }
  battery() { return 80; }
  lock() {}
}
`,
    'main.ts': `import { Door, Lamp, Speaker } from './devices';
import { NightMode } from './nightMode';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createNightMode(output: Output) {
  return new NightMode([new Lamp(output), new Door(output), new Speaker(output)]);
}
`,
    'types.ts': outputType,
  },
  locked: ['nightMode.ts', 'devices.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createNightMode',
  core: { file: 'nightMode.ts', className: 'NightMode' },
  coreAdvice: 'Yeni cihaz için NightMode’u açman gerekti. 1. aşamaya dönüp ona her iş için yalnızca o işi yapabilen cihazları vermeyi dene.',
  checks: [{ kind: 'mentions', names: ['Device'], name: 'NightMode büyük Device arayüzünü istemiyor', detail: 'nightMode.ts içinde kullanılıyor' }],
  hints: [
    'NightMode’un her satırı cihazdan tek bir şey istiyor: kapan, kilitlen ya da pilini söyle.',
    'Üç küçük arayüz yaz: Switchable, Lockable ve BatteryPowered. Bir sınıf birden çok arayüz sağlayabilir: class Speaker implements Switchable, BatteryPowered.',
    'NightMode üç ayrı liste alsın. Aynı hoparlör iki listede olabilir, bu yüzden cihazları main.ts içinde önce değişkenlere koy. Sonra boş metotları sil.',
  ],
  tests: [
    { name: 'Lamba ve hoparlör kapanır, kapı kilitlenir', run: (n, output) => { n.start(); same(output, ['lamp off', 'speaker off', 'door locked']); } },
    { name: 'Kapının pili az, lambanın pili yok', run: (n) => same(n.lowBattery().filter((name: string) => name !== 'smoke detector'), ['door']) },
    { name: 'Pil sormak hiçbir cihazı kapatmaz', run: (n, output) => { n.lowBattery(); same(output, []); } },
  ],
  change: {
    request: 'Duman dedektörünün pilini de takip edelim.',
    detail: 'Projene smoke.ts eklendi. Dedektörün yalnızca pili var. Pil listesinin sonunda görünsün, gece modunda ona dokunulmasın.',
    files: {
      'smoke.ts': `export class SmokeDetector {
  readonly name = 'smoke detector';
  battery() { return 10; }
}
`,
    },
    tests: [
      { name: 'Dedektörün pili de listelenir', run: (n) => same(n.lowBattery(), ['door', 'smoke detector']) },
      { name: 'Gece modu dedektöre dokunmaz', run: (n, output) => { same(n.lowBattery().length, 2); n.start(); same(output, ['lamp off', 'speaker off', 'door locked']); } },
    ],
  },
  debrief: {
    title: 'Dedektör olduğu gibi yerine oturdu',
    paragraphs: [
      'Dedektörü değiştirmedin bile. Eski düzende ona boş turnOff() ve lock() metotları yazman gerekirdi.',
      'Arayüzleri, sağlayan sınıfa göre değil kullanan koda göre böl. Hep birlikte istenen metotlar aynı arayüzde kalabilir, her metoda ayrı arayüz açmak gerekmez.',
    ],
  },
};

export const dipExercise: Exercise = {
  title: 'Not defteri',
  brief:
    'Notes, notları nereye yazacağına kendisi karar veriyor: içinde DiskStore kuruyor. Bu yüzden başka bir yere kaydedemiyor, diske dokunmadan denenemiyor. İhtiyacını bir arayüzle söylesin, kaydeden parça ona dışarıdan verilsin.',
  rules: [
    'createNotes(output) notes döndürür. notes.add(metin) ve notes.all() aynı kalmalı.',
    'Baştaki ve sondaki boşluklar silinir, boş not eklenmez.',
    mainRule,
  ],
  files: {
    'notes.ts': `import { DiskStore } from './diskStore';
import type { Output } from './types';

export class Notes {
  private store: DiskStore;

  constructor(output: Output) {
    // Nereye yazılacağı burada sabitleniyor
    this.store = new DiskStore(output);
  }

  add(text: string) {
    const clean = text.trim();
    if (clean) this.store.save([...this.store.load(), clean]);
  }

  all() {
    return this.store.load();
  }
}
`,
    'diskStore.ts': `import type { Output } from './types';

export class DiskStore {
  private lines: string[] = [];

  constructor(private output: Output) {}

  load() { return this.lines; }

  save(lines: string[]) {
    this.lines = lines;
    this.output(\`disk: \${lines.length}\`);
  }
}
`,
    'main.ts': `import { Notes } from './notes';
import type { Output } from './types';

// Uygulamanın parçaları burada birbirine bağlanır.
export const createNotes = (output: Output) => ({ notes: new Notes(output) });
`,
    'types.ts': outputType,
  },
  locked: ['notes.ts', 'diskStore.ts', 'main.ts', 'types.ts'],
  entry: 'main.ts',
  factory: 'createNotes',
  core: { file: 'notes.ts', className: 'Notes' },
  coreAdvice: 'Yeni kayıt yeri için Notes’u açman gerekti. 1. aşamaya dönüp kaydeden parçayı constructor’dan almayı dene.',
  checks: [{ kind: 'independent', files: ['diskStore.ts'], name: 'Notes diski tanımıyor', detail: 'notes.ts bu dosyaya doğrudan veya dolaylı bağlı' }],
  hints: [
    'Notes’un ihtiyacı disk değil, iki söz: load() satırları verir, save(satırlar) onları saklar.',
    'Bu iki metotla bir Store arayüzü yaz ve Notes’un yanına koy. İhtiyacı söyleyen taraf Notes, arayüz de onun.',
    'Notes constructor’dan bir Store alsın. new DiskStore(output) satırı main.ts dosyasına taşınsın.',
  ],
  tests: [
    { name: 'Eklenen notlar sırayla gelir', run: ({ notes }) => { notes.add('milk'); notes.add('bread'); same(notes.all(), ['milk', 'bread']); } },
    { name: 'Boşluklar silinir, boş not eklenmez', run: ({ notes }) => { notes.add('  milk '); notes.add('   '); same(notes.all(), ['milk']); } },
    { name: 'Her not diske yazılır', run: ({ notes }, output) => { repeat(2, () => notes.add('milk')); same(output, ['disk: 1', 'disk: 2']); } },
  ],
  change: {
    request: 'Telefonda notlar buluta kaydedilsin.',
    detail: 'Projene cloud.ts eklendi. createNotes bir de phone döndürsün: aynı kurallarla çalışan, notları buluta kaydeden ikinci bir defter. Bulut tek bir metin saklar, satırları “\\n” ile birleştir. Henüz hiçbir şey yoksa get() undefined döndürür.',
    files: {
      'cloud.ts': `import type { Output } from './types';

export class Cloud {
  private text?: string;
  constructor(private output: Output) {}

  get() { return this.text; }

  put(text: string) {
    this.text = text;
    this.output('cloud: ' + JSON.stringify(text));
  }
}
`,
    },
    tests: [
      { name: 'Telefon notları buluta yazar', run: ({ phone }, output) => { phone.add('milk'); phone.add(' bread '); same(output, ['cloud: "milk"', 'cloud: "milk\\nbread"']); same(phone.all(), ['milk', 'bread']); } },
      { name: 'Boş bulutta not yoktur', run: ({ phone }) => same(phone.all(), []) },
      { name: 'İki defter birbirine karışmaz', run: ({ notes, phone }) => { notes.add('desk'); phone.add('walk'); same([notes.all(), phone.all()], [['desk'], ['walk']]); } },
    ],
  },
  debrief: {
    title: 'Notes ihtiyacını söylüyor, gerisi ona uyuyor',
    paragraphs: [
      'Eskiden Notes diske bağlıydı. Artık disk de bulut da Notes’un istediği arayüze uyuyor. “Tersine çevrilen” bağımlılık bu.',
      'Aynı kapıdan testte bellekte tutan bir kayıt da verebilirsin. Ama her sınıfa arayüz gerekmez: trim() için bir soyutlama yazmadın, çünkü onu değiştirmek isteyen kimse yok.',
    ],
  },
};
