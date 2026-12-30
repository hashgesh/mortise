import type { ThemeProblem } from '../themeFile';

export const locales = [
  { id: 'tr', name: 'Türkçe' },
  { id: 'en', name: 'English' },
] as const;
export type Locale = (typeof locales)[number]['id'];

const tr = {
  appName: 'Mortise',
  interfaceLanguage: 'Arayüz dili',
  theme: 'Tema',
  themes: { system: 'Sistemle aynı', light: 'Açık', dark: 'Koyu', sepia: 'Sepya', contrast: 'Yüksek kontrast' },
  themeFolder: 'Tema klasörü',
  themeProblem: (p: ThemeProblem) => `${p.file}: ${
    p.kind === 'json' ? `JSON okunamadı (${p.detail})`
    : p.kind === 'shape' ? 'colors ve syntax birer nesne olmalı'
    : p.kind === 'base' ? `base "light" veya "dark" olmalı, "${p.detail}" yazılmış`
    : p.kind === 'unknown' ? `${p.detail} diye bir alan yok`
    : `renk #rrggbb biçiminde olmalı (${p.detail})`}`,
  progress: (done: number, all: number) => `${done} / ${all} ders tamamlandı`,
  learned: 'Öğrenildi', practiced: 'Uygulandı', upcoming: 'Sırada',
  tabs: { ders: 'Anlatım', kod: 'Kod', quiz: 'Quiz', uygula: 'Egzersiz' },
  search: 'Konu ara', noResults: 'Eşleşen konu yok', topics: 'Konular', toggleSidebar: 'Konu listesini aç veya kapat', problem: 'Sorun', category: 'Kategori',
  openCode: 'Kodu gör',
  devices: {
    title: 'Görsel anlatım', together: 'Üçü bir arada', apart: 'Ayrı ayrı',
    lead: {
      radio: 'Radyoyu değiştirmek istiyorsun. Lamba neden sönsün?', lamp: 'Lambayı değiştirmek istiyorsun. Radyo neden sussun?',
      clock: 'Saati değiştirmek istiyorsun. Lamba neden sönsün?', none: 'Hepsi çalışıyor. Şimdi birini değiştir.',
    },
    change: { radio: 'Radyoyu değiştir', lamp: 'Lambayı değiştir', clock: 'Saati değiştir' },
    allWork: 'Hepsi çalışıyor.', allOff: 'Cihaz söküldü, üçü de kapandı.',
    oneOff: { radio: 'Yalnızca radyo kapandı.', lamp: 'Yalnızca lamba kapandı.', clock: 'Yalnızca saat kapandı.' },
    rule: 'Kodda da aynı: bir sınıfın değişmek için tek bir nedeni olmalı.',
  },
  photo: {
    title: 'Görsel anlatım', photo: 'Fotoğraf', gray: 'Siyah beyaz', frame: 'Çerçeve', date: 'Tarih',
    lead: 'Fotoğrafa bir özellik eklersin, elinde yine bir fotoğraf olur. O yüzden üstüne bir tane daha ekleyebilirsin.',
    hint: 'Tıkladığın sırayla eklenir. Önce çerçeveyi, sonra siyah beyazı dene.',
  }, openQuiz: 'Quize geç',
  idea: 'Fikir', programmingLanguage: 'Programlama dili',
  bad: 'Sorunlu', good: 'Düzeltilmiş', notNeeded: 'Ne zaman gerekmez', notAProblem: 'Ne zaman sorun değil',
  right: 'Doğru.', wrong: 'Bu değil.', tryAnother: 'Başka bir seçenek dene.',
  goPractice: 'Uygulamaya geç', nextLesson: (name: string) => `Sonraki ders: ${name}`,
  lessonDone: 'Ders tamamlandı.', lessonPending: 'Bütün sorular doğru olunca ders tamamlanır.', further: 'İleri okuma',
  phase1: 'Kodu hazırla', phase2: 'Yeni istek', productTeam: 'Ürün ekibi:',
  keepCore: (file: string) => `${file} dosyasını değiştirmeden yapabilir misin?`,
  rules: 'Kurallar', hints: 'İpuçları', showHint: 'İpucu göster', moreHint: 'Bir ipucu daha',
  code: 'Kod', newFile: '+ Yeni dosya', fileName: 'Dosya adı', fileExample: 'dosyaAdi.ts', add: 'Ekle', cancel: 'Vazgeç',
  badFileName: 'Harfle başlasın; harf, rakam, - ve _ kullan.', fileExists: 'Bu adda bir dosya var.',
  editorLoading: 'Editör yükleniyor…', evaluate: 'Değerlendir', evaluating: 'Değerlendiriliyor…',
  deleteFile: (file: string) => `${file} dosyasını sil`, backToPhase1: '1. aşamaya dön',
  resetWarning: 'Yazdığın kod silinecek.', resetYes: 'Evet, sıfırla', reset: 'Baştan başla',
  phase1Passed: 'Kod hazır görünüyor', phase2Passed: 'Tasarımın isteği karşıladı', notYet: 'Henüz olmadı',
  behavior: 'Davranış', structure: 'Yapı', touched: 'Yeni istek hangi dosyalara dokundu?',
  takeRequest: 'Yeni isteği al', realTest: 'Asıl sınav bu: tasarımın değişikliğe dayanacak mı?',
  pass: 'Geçti', fail: 'Kaldı',
  status: { new: 'yeni', changed: 'değişti', same: 'aynı', deleted: 'silindi' },
  engineLoadFailed: 'Değerlendirme motoru yüklenemedi. Sayfayı yenileyip tekrar dene.',
  engineFailed: 'Değerlendirme sırasında beklenmeyen bir hata oluştu.',
  timedOut: 'Kod 5 saniyede bitmedi. Sonsuz döngü olabilir.',
  loadFailed: 'Kod yüklenemedi',
  importMissing: (from: string, spec: string) => `${from}: "${spec}" bulunamadı`,
  exportMissing: (file: string, fn: string) => `${file} dosyası ${fn} fonksiyonunu export etmeli`,
  usesCore: (cls: string) => `${cls} sınıfı hâlâ kullanılıyor`,
  mustReturn: (fn: string, cls: string) => `${fn}() bir ${cls} döndürmeli`,
  coreSame: (file: string) => `${file} yeni istekte değişmedi`,
};

export type Messages = typeof tr;

const en: Messages = {
  appName: 'Mortise',
  interfaceLanguage: 'Interface language',
  theme: 'Theme',
  themes: { system: 'Match system', light: 'Light', dark: 'Dark', sepia: 'Sepia', contrast: 'High contrast' },
  themeFolder: 'Theme folder',
  themeProblem: (p) => `${p.file}: ${
    p.kind === 'json' ? `could not read the JSON (${p.detail})`
    : p.kind === 'shape' ? 'colors and syntax must be objects'
    : p.kind === 'base' ? `base must be "light" or "dark", found "${p.detail}"`
    : p.kind === 'unknown' ? `there is no field called ${p.detail}`
    : `colors must look like #rrggbb (${p.detail})`}`,
  progress: (done, all) => `${done} of ${all} lessons completed`,
  learned: 'Learned', practiced: 'Practiced', upcoming: 'Coming up',
  tabs: { ders: 'Lesson', kod: 'Code', quiz: 'Quiz', uygula: 'Exercise' },
  search: 'Find topic', noResults: 'No matching topic', topics: 'Topics', toggleSidebar: 'Show or hide the topic list', problem: 'The problem', category: 'Category',
  openCode: 'See the code',
  devices: {
    title: 'Visual explanation', together: 'Three in one', apart: 'Separate',
    lead: {
      radio: 'You want to change the radio. Why should the lamp go out?', lamp: 'You want to change the lamp. Why should the radio go silent?',
      clock: 'You want to change the clock. Why should the lamp go out?', none: 'Everything works. Now change one of them.',
    },
    change: { radio: 'Change the radio', lamp: 'Change the lamp', clock: 'Change the clock' },
    allWork: 'Everything works.', allOff: 'The device is taken apart, so all three are off.',
    oneOff: { radio: 'Only the radio is off.', lamp: 'Only the lamp is off.', clock: 'Only the clock is off.' },
    rule: 'The same goes for code: a class should have only one reason to change.',
  },
  photo: {
    title: 'Visual explanation', photo: 'Photo', gray: 'Black and white', frame: 'Frame', date: 'Date',
    lead: 'Add a feature to a photo and you still have a photo. That is why you can add one more on top.',
    hint: 'Features are added in the order you click. Try the frame first, then black and white.',
  }, openQuiz: 'Go to the quiz',
  idea: 'The idea', programmingLanguage: 'Programming language',
  bad: 'Problematic', good: 'Improved', notNeeded: 'When you don’t need it', notAProblem: 'When it isn’t a problem',
  right: 'Correct.', wrong: 'Not this one.', tryAnother: 'Try another option.',
  goPractice: 'Go to practice', nextLesson: (name) => `Next lesson: ${name}`,
  lessonDone: 'Lesson completed.', lessonPending: 'The lesson is complete once every answer is correct.', further: 'Further reading',
  phase1: 'Prepare the code', phase2: 'New request', productTeam: 'Product team:',
  keepCore: (file) => `Can you do it without changing ${file}?`,
  rules: 'Rules', hints: 'Hints', showHint: 'Show a hint', moreHint: 'One more hint',
  code: 'Code', newFile: '+ New file', fileName: 'File name', fileExample: 'fileName.ts', add: 'Add', cancel: 'Cancel',
  badFileName: 'Start with a letter; use letters, digits, - and _.', fileExists: 'A file with this name already exists.',
  editorLoading: 'Loading the editor…', evaluate: 'Evaluate', evaluating: 'Evaluating…',
  deleteFile: (file) => `Delete ${file}`, backToPhase1: 'Back to step 1',
  resetWarning: 'The code you wrote will be deleted.', resetYes: 'Yes, reset', reset: 'Start over',
  phase1Passed: 'The code looks ready', phase2Passed: 'Your design handled the request', notYet: 'Not there yet',
  behavior: 'Behavior', structure: 'Structure', touched: 'Which files did the new request touch?',
  takeRequest: 'Take the new request', realTest: 'This is the real test: will your design survive a change?',
  pass: 'Pass', fail: 'Fail',
  status: { new: 'new', changed: 'changed', same: 'unchanged', deleted: 'deleted' },
  engineLoadFailed: 'The evaluation engine could not load. Refresh the page and try again.',
  engineFailed: 'An unexpected error occurred during evaluation.',
  timedOut: 'The code did not finish within 5 seconds. It may contain an infinite loop.',
  loadFailed: 'The code could not be loaded',
  importMissing: (from, spec) => `${from}: "${spec}" was not found`,
  exportMissing: (file, fn) => `${file} must export the ${fn} function`,
  usesCore: (cls) => `${cls} is still in use`,
  mustReturn: (fn, cls) => `${fn}() must return a ${cls}`,
  coreSame: (file) => `${file} did not change for the new request`,
};

export const messages: Record<Locale, Messages> = { tr, en };
