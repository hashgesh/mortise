import type { Topic } from './types';

function near(actual: unknown, expected: number) {
  if (typeof actual !== 'number' || Math.abs(actual - expected) > 0.005) {
    throw new Error(`${String(actual)} ≠ ${expected}`);
  }
}

export const ocp: Topic = {
  id: 'ocp',
  name: 'Open/Closed Principle',
  short: 'OCP',
  summary: 'Yeni davranış eklerken çalışan kodu yeniden açmamak.',
  lesson: {
    problem:
      'Bir kargo modülün var ve üç firmayla sorunsuz çalışıyor. Dördüncü firma gelince aynı fonksiyonu açıp bir dal daha ekliyorsun. Beşincide biri yanlışlıkla ikinci firmanın hesabını bozuyor. Hata yeni kodda değil, aylardır çalışan ve kimsenin değiştirmek istemediği kodda çıkıyor.',
    idea: [
      'Open/Closed Principle, bir modülün genişlemeye açık, değişikliğe kapalı olmasını ister. Yeni bir davranış mümkün olduğunca yeni kod yazılarak eklenir, çalışan ve test edilmiş kod yerinde kalır.',
      'Bunun yolu, değişen kısmı bulup onu bir sözleşmenin (interface) arkasına almaktır. Ana modül sözleşmeyi bilir, sözleşmeyi kimin yerine getirdiğini bilmez.',
      '“Kapalı” demek “hiç dokunulmaz” demek değildir. Hata düzeltmek için kod elbette açılır. Kapalılık, öngördüğün belirli bir değişim türüne karşıdır; burada o tür “yeni kargo firması”dır. Nesneleri birbirine bağlayan başlangıç kodu da yeni parçayı tanımak için değişir, bu normaldir.',
    ],
    bad: 'Her firma aynı kodu paylaşır. Birini eklemek, hepsini yeniden test etmek demektir.',
    good: 'Yeni firma, ortak sözleşmeyi sağlayan yeni bir parçadır. Kargo servisi değişmez.',
    avoidWhen: [
      'Seçenekler gerçekten sabitse. İki değerli bir durum için basit bir if daha okunaklıdır.',
      'Değişimin yönünü henüz bilmiyorsan. İlk örnekte soyutlama kurmak çoğu zaman yanlış yeri soyutlar; ikinci veya üçüncü örneği beklemek ucuzdur.',
      'Sık eklenen şey yeni tür değil, yeni işlemse. Bu durumda her yeni işlem bütün sınıfları değiştirir ve dallanan tek fonksiyon daha iyi olabilir.',
    ],
    quiz: [
      {
        question: 'Aşağıdakilerden hangisi OCP’ye en uygun durumdur?',
        options: [
          'Yeni rapor biçimi için mevcut ReportService sınıfına bir else if eklemek',
          'Yeni rapor biçimi için yeni bir sınıf yazıp başlangıç kodunda kaydetmek',
          'ReportService sınıfını kopyalayıp ReportService2 yapmak',
        ],
        answer: 1,
        why: 'Çalışan servis aynı kalır. Değişen tek mevcut yer, parçaları birbirine bağlayan başlangıç kodudur.',
      },
      {
        question: 'ShippingService içinde bir hesap hatası buldun. OCP’ye göre ne yaparsın?',
        options: [
          'Sınıf değişikliğe kapalı olduğu için alt sınıf yazıp hatayı orada düzeltirim',
          'Sınıfı açıp hatayı düzeltirim',
          'Hatayı çağıran tarafta telafi ederim',
        ],
        answer: 1,
        why: 'Prensip hata düzeltmeyi yasaklamaz. Yeni davranış eklerken eski kodu açma ihtiyacını azaltmayı hedefler.',
      },
      {
        question: 'if zincirini, aynı sınıfın içindeki bir nesne tablosuna ({ hizli: ..., ekonomik: ... }) çevirdin. Ne kazandın?',
        options: [
          'Sınıf artık yeni firmalara karşı tamamen kapalı',
          'Hiçbir şey, iki kod birebir aynı',
          'Kod daha düzenli, ama yeni firma için sınıf yine değişiyor',
        ],
        answer: 2,
        why: 'Tablo okumayı kolaylaştırır. Kapalılık için tablonun içeriği sınıfa dışarıdan verilmelidir.',
      },
      {
        question: 'Hangi durumda soyutlama eklemeyi ertelemek daha doğru?',
        options: [
          'Tek bir bildirim kanalın var ve ikincisinin geleceği belirsiz',
          'Son üç sprintte üç yeni ödeme sağlayıcısı eklendi',
          'Eklentileri başka ekipler yazacak',
        ],
        answer: 0,
        why: 'Kanıt yokken kurulan soyutlama hem karmaşıklık ekler hem de çoğu zaman yanlış yerde durur.',
      },
    ],
    further: [
      { label: 'Refactoring Guru: Strategy', url: 'https://refactoring.guru/design-patterns/strategy' },
      { label: 'Refactoring Guru: Switch Statements', url: 'https://refactoring.guru/smells/switch-statements' },
      {
        label: 'Refactoring Guru: Replace Conditional with Polymorphism',
        url: 'https://refactoring.guru/replace-conditional-with-polymorphism',
      },
    ],
  },
  exercise: {
    title: 'Ödeme komisyonu',
    brief:
      'Ekibin ödeme modülünü devraldın. FeeCalculator üç ödeme yönteminin komisyonunu doğru hesaplıyor, ama her yeni yöntemde bu sınıf yeniden açılıyor. Davranışı bozmadan kodu yeni yöntemlere hazırla. Bitirdiğinde ürün ekibinden yeni bir istek gelecek.',
    rules: [
      'createFeeCalculator() ve calculate(payment) aynı kalmalı, testler bunları çağırır.',
      'İstediğin kadar yeni dosya açabilirsin.',
      'main.ts parçaların bağlandığı yerdir, onu her aşamada değiştirebilirsin.',
    ],
    files: {
      'feeCalculator.ts': `import type { Payment } from './types';

export class FeeCalculator {
  calculate(payment: Payment): number {
    switch (payment.method) {
      case 'card':
        // %2.9 + 0.30 sabit ücret
        return payment.amount * 0.029 + 0.3;
      case 'transfer':
        // Sabit ücret
        return 1.5;
      case 'wallet':
        // %1.5, en fazla 5
        return Math.min(payment.amount * 0.015, 5);
      default:
        throw new Error(\`Desteklenmeyen ödeme yöntemi: \${payment.method}\`);
    }
  }
}
`,
      'main.ts': `import { FeeCalculator } from './feeCalculator';

// Uygulamanın parçaları burada birbirine bağlanır.
export function createFeeCalculator() {
  return new FeeCalculator();
}
`,
      'types.ts': `export interface Payment {
  method: string;
  amount: number;
}
`,
    },
    locked: ['feeCalculator.ts', 'main.ts', 'types.ts'],
    entry: 'main.ts',
    factory: 'createFeeCalculator',
    core: { file: 'feeCalculator.ts', className: 'FeeCalculator' },
    coreAdvice: 'Yeni yöntem için çalışan sınıfı açman gerekti. 1. aşamaya dönüp yöntem listesini sınıfın dışından vermeyi dene.',
    checks: [{
      kind: 'branching',
      variants: ['card', 'transfer', 'wallet', 'crypto'],
      name: 'Yöntem adına göre dallanma yok',
      detail: 'tek fonksiyon birden fazla yöntemi ayırt ediyor',
    }],
    hints: [
      'Yeni bir ödeme yöntemi geldiğinde hangi satırlar değişiyor, hangileri hep aynı kalıyor? Değişenleri ayır.',
      'Her yöntemin cevapladığı soru aynı: “Bu tutarın komisyonu ne kadar?” Bu soruyu bir interface olarak yaz.',
      'FeeCalculator hangi yöntemlerin var olduğunu kendisi bilmesin. Listeyi constructor’dan alsın, listeyi main.ts kursun.',
    ],
    tests: [
      { name: 'Kart: 100 için 3.20', run: (c) => near(c.calculate({ method: 'card', amount: 100 }), 3.2) },
      { name: 'Havale: tutardan bağımsız 1.50', run: (c) => near(c.calculate({ method: 'transfer', amount: 9000 }), 1.5) },
      { name: 'Cüzdan: 100 için 1.50', run: (c) => near(c.calculate({ method: 'wallet', amount: 100 }), 1.5) },
      { name: 'Cüzdan: komisyon 5 ile sınırlı', run: (c) => near(c.calculate({ method: 'wallet', amount: 1000 }), 5) },
      {
        name: 'Bilinmeyen yöntem hata fırlatır',
        run: (c) => {
          let threw = false;
          try {
            c.calculate({ method: 'cek', amount: 10 });
          } catch {
            threw = true;
          }
          if (!threw) throw new Error('no error was thrown');
        },
      },
    ],
    change: {
      request: 'Kripto ile ödeme ekleyelim, bu hafta çıkması lazım.',
      detail: 'Yöntem adı crypto. Komisyon tutarın %1’i, en az 2. Diğer yöntemler aynı kalmalı.',
      tests: [
        { name: 'Kripto: 1000 için 10', run: (c) => near(c.calculate({ method: 'crypto', amount: 1000 }), 10) },
        { name: 'Kripto: komisyon en az 2', run: (c) => near(c.calculate({ method: 'crypto', amount: 50 }), 2) },
      ],
    },
    debrief: {
      title: 'Kullandığın yapının adı Strategy',
      paragraphs: [
        'Aynı işi farklı yollarla yapan kuralları ortak bir sözleşmenin arkasına aldın ve hangisinin çalışacağını dışarıdan verdin. Bu yapı Strategy olarak bilinir ve OCP’ye ulaşmanın en yaygın yollarından biridir.',
        'Bedeli de var: daha fazla dosya, daha dolaylı bir okuma. Bu bedel, yeni yöntem gerçekten sık geliyorsa karşılığını verir. Yöntem sayısı yıllardır ikiyse switch yeterlidir.',
      ],
    },
  },
};
