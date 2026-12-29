import type { Lesson } from './types';

export const srp: Lesson = {
  problem: 'Muhasebe KDV oranını değiştirmek istiyor, tasarım ekibi fatura şablonunu yeniliyor, altyapı ekibi dosyaları buluta taşıyor. Üç istek de aynı Invoice sınıfına çıkıyor. Şablonu düzelten kişi, farkında olmadan vergi hesabını bozabiliyor.',
  idea: [
    'Single Responsibility Principle, bir modülün değişmek için tek bir nedeni olmasını ister. Buradaki neden çoğu zaman bir kişi veya ekiptir: bu kodun değişmesini kim ister?',
    'Prensip “sınıf tek iş yapsın” ya da “tek metodu olsun” demek değildir. Invoice sınıfının beş metodu olabilir. Hepsi muhasebe kuralları için değişiyorsa sorumluluk hâlâ tektir.',
    'Pratik test: son birkaç değişikliğe bak. Aynı dosya birbirinden bağımsız isteklerle tekrar tekrar açıldıysa, içinde birden fazla sorumluluk vardır.',
  ],
  bad: 'Muhasebe, görünüm ve depolama aynı sınıfta. Üç ayrı ekibin isteği aynı dosyada çakışır.',
  good: 'Her parça tek bir ekibin isteğiyle değişir. Vergi hesabı, dosya sistemi olmadan test edilebilir.',
  avoidWhen: [
    'Parçalar hep birlikte değişiyorsa. Ayırmak tek değişikliği dört dosyaya yayar.',
    'Kod küçük ve kısa ömürlüyse. Tek seferlik bir betikte üç sınıf gereksizdir.',
  ],
  quiz: [
    { question: 'SRP’de “tek sorumluluk” en doğru nasıl anlaşılır?', options: ['Sınıfın tek bir public metodu olması', 'Sınıfın tek bir değişim nedeni olması', 'Sınıfın 100 satırı geçmemesi'], answer: 1, why: 'Ölçü metot veya satır sayısı değil, değişikliği isteyen nedenlerin sayısıdır.' },
    { question: 'Hangisi SRP ihlaline en güçlü işarettir?', options: ['Aynı dosyanın hem vergi hem şablon isteklerinde değişmesi', 'Sınıfın altı metodu olması', 'Sınıfın başka bir sınıfı kullanması'], answer: 0, why: 'Bağımsız istekler aynı dosyada buluşuyorsa, biri diğerini bozabilir.' },
    { question: 'Her değişiklikte birlikte düzenlenen dört küçük sınıfın var. Ne düşünürsün?', options: ['SRP mükemmel uygulanmış', 'Daha da küçük parçalara bölünmeli', 'Sorumluluk fazla bölünmüş olabilir, birleştirmeyi değerlendiririm'], answer: 2, why: 'Birlikte değişen şeyler bir arada durmalıdır. SRP ayırmak kadar bir araya getirmekle de ilgilidir.' },
  ],
  further: [{ label: 'Refactoring Guru: Divergent Change', url: 'https://refactoring.guru/smells/divergent-change' }],
};

export const lsp: Lesson = {
  problem: 'Storage bekleyen bir yedekleme kodun var ve aylardır çalışıyor. Bir gün ona ReadOnlyStorage veriliyor. Derleyici itiraz etmiyor, çünkü tür uygun. Kod gece yarısı, yazma anında çöküyor.',
  idea: [
    'Liskov Substitution Principle, üst tür beklenen her yerde alt türün sorunsuz kullanılabilmesini ister. Çağıran kod, eline hangi alt türün geçtiğini bilmek zorunda kalmamalıdır.',
    'Konu metot imzaları değil, verilen sözdür. Alt tür daha fazlasını şart koşamaz, daha azını teslim edemez ve üst türün koruduğu kuralları bozamaz.',
    'Belirtileri tanıdıktır: “desteklenmiyor” hatası fırlatan metotlar, boş bırakılan override’lar ve çağıran tarafta alt türe göre yazılmış if’ler. Bunlar genellikle hiyerarşinin yanlış kurulduğunu gösterir.',
  ],
  bad: 'Salt okunur depo, yazılabilir deponun alt türü gibi davranıyor ama yazma sözünü tutamıyor.',
  good: 'Okuma ve yazma ayrı sözler. Yazmaya ihtiyacı olan kod Writable ister, hatalı kullanım baştan engellenir.',
  avoidWhen: [
    'Prensip kalıtım ve interface için geçerlidir. Alt tür ilişkisi yoksa zorlamaya gerek yok.',
    'Sözleşme en baştan “bu işlem desteklenmeyebilir” diyorsa hata fırlatmak ihlal değildir. Yine de çağıranı kontrol yapmaya zorladığı için son çare olmalıdır.',
  ],
  quiz: [
    { question: 'Alt sınıfta bir metot yalnızca “desteklenmiyor” hatası fırlatıyor. En iyi ilk adım nedir?', options: ['Hatayı yakalayıp yok saymak', 'Metodu üst türden ayrı bir sözleşmeye taşımayı düşünmek', 'Çağıran koda alt tür kontrolü eklemek'], answer: 1, why: 'Alt tür o sözü veremiyorsa, söz ortak türde durmamalıdır.' },
    { question: 'Üst tür her pozitif tutarı kabul ediyor, alt tür yalnızca 100 ve üstünü. Bu LSP’ye uyar mı?', options: ['Evet, imza aynı', 'Evet, alt tür daha güvenli', 'Hayır, alt tür fazladan şart koşuyor'], answer: 2, why: 'Üst türe güvenerek 50 gönderen kod artık bozulur. Alt tür ön koşulu ağırlaştıramaz.' },
    { question: 'Go gibi kalıtımı olmayan bir dilde LSP ihlal edilebilir mi?', options: ['Evet, bir interface’i sağlayıp sözünü tutmayarak', 'Hayır, kalıtım yoksa konu kapanır', 'Yalnızca generic kullanılırsa'], answer: 0, why: 'Prensip kalıtım mekanizmasıyla değil, birinin yerine diğerinin geçebilmesiyle ilgilidir.' },
  ],
  further: [{ label: 'Refactoring Guru: Refused Bequest', url: 'https://refactoring.guru/smells/refused-bequest' }],
};

export const isp: Lesson = {
  problem: 'Akıllı ev uygulamana bir lamba ekliyorsun. SmartDevice interface’i sıcaklık ayarı ve müzik çalma da istiyor, boş metotlar yazıp geçiyorsun. Sonra biri play metoduna ses seviyesi ekliyor ve müzikle ilgisi olmayan lamba sınıfı derlenmez oluyor.',
  idea: [
    'Interface Segregation Principle, hiçbir kodun kullanmadığı metotlara bağımlı kalmamasını ister. Büyük bir sözleşme yerine, kullanan tarafın ihtiyacına göre küçük sözleşmeler tercih edilir.',
    'Sınırı uygulayan sınıf değil, kullanan kod belirler. “Akşam modu” yalnızca açma düğmesine ihtiyaç duyuyorsa, tek isteği o olmalıdır.',
    'LSP ile yakın akrabadır. Şişkin interface boş veya hata fırlatan metotlara yol açar, onlar da LSP’yi bozar.',
  ],
  bad: 'Lamba, hiç kullanmayacağı iki metodu taşıyor ve onların her değişikliğinden etkileniyor.',
  good: 'Her cihaz yalnızca yapabildiklerini söyler. Birden fazla yeteneği olan cihaz birden fazla sözleşme sağlar.',
  avoidWhen: [
    'Metotlar her zaman birlikte kullanılıyorsa. Okuma ve kapatma gibi ayrılmaz parçaları bölmek yalnızca kalabalık yapar.',
    'Her metoda bir interface yazmaya başladıysan. Hedef en küçük değil, kullanan tarafa en uygun sözleşmedir.',
  ],
  quiz: [
    { question: 'Interface’in sınırını en iyi ne belirler?', options: ['Onu kullanan kodun ihtiyacı', 'Uygulayan sınıfın bütün metotları', 'Projedeki sınıf sayısı'], answer: 0, why: 'Sözleşme, kullanan tarafın ne istediğini anlatır.' },
    { question: 'Hangisi ISP ihlalinin tipik işaretidir?', options: ['Bir sınıfın iki interface sağlaması', 'Interface’i sağlamak için yazılmış boş metotlar', 'Interface’te üç metot olması'], answer: 1, why: 'Boş metot, sınıfın istemediği bir sözleşmeye zorlandığını gösterir.' },
    { question: 'read ve close metotları her kullanımda birlikte çağrılıyor. Ayırmalı mısın?', options: ['Evet, interface tek metotlu olmalı', 'Evet, SRP bunu ister', 'Hayır, kullanan taraf ikisine de ihtiyaç duyuyor'], answer: 2, why: 'Hiçbir kullanan gereksiz metoda bağlı değilse, bölmenin faydası yoktur.' },
  ],
  further: [],
};

export const dip: Lesson = {
  problem: 'Sipariş onayını test etmek istiyorsun ama test her çalıştığında gerçek e-posta gidiyor. Şirket e-posta yerine SMS’e geçince de sipariş kuralları hiç değişmediği hâlde OrderService sınıfını açman gerekiyor.',
  idea: [
    'Dependency Inversion Principle, iş kurallarının teknik detaylara değil, ikisinin de bir soyutlamaya bağlı olmasını ister. E-posta, veritabanı ve dosya sistemi birer detaydır.',
    'Tersine dönen şey sözleşmenin sahibidir. Notifier interface’ini sipariş modülü kendi diliyle tanımlar, SMTP kodu ona uyar. Böylece detay iş kuralına bağlanır, iş kuralı detaya değil.',
    'Dependency injection bu prensibin kendisi değil, onu uygulamanın bir yoludur: nesne ihtiyacını kendisi üretmez, dışarıdan alır. Bunun için bir framework gerekmez, constructor yeterlidir.',
  ],
  bad: 'OrderService, SMTP sınıfını kendisi üretiyor. Gerçek posta sunucusu olmadan test edilemez.',
  good: 'Sipariş kuralı yalnızca “müşteriye haber ver” der. Testte sahte, canlıda SMTP bildirimi verilir.',
  avoidWhen: [
    'Bağımlılık kararlıysa. Dilin standart kütüphanesindeki metin veya liste sınıflarını soyutlamak bir şey kazandırmaz.',
    'Interface tek bir sınıfın birebir kopyasıysa ve ne test ne de değişim ihtiyacı varsa. Bu durumda yalnızca okuma zorlaşır.',
  ],
  quiz: [
    { question: 'Notifier interface’i en doğru nerede tanımlanır?', options: ['SMTP kütüphanesinin yanında', 'Onu kullanan sipariş modülünün yanında', 'Bütün interface’lerin durduğu ortak pakette'], answer: 1, why: 'Sözleşmenin sahibi iş kuralıdır. Tersine çevrilen bağımlılık tam olarak budur.' },
    { question: 'Dependency injection ile DIP arasındaki ilişki nedir?', options: ['İkisi aynı şeydir', 'DIP yalnızca bir DI framework’ü ile uygulanır', 'DI, DIP’yi uygulamanın bir yoludur'], answer: 2, why: 'Somut bir sınıfı da dışarıdan verebilirsin. O zaman DI vardır ama bağımlılık hâlâ detayadır.' },
    { question: 'Hangisini soyutlamanın faydası en azdır?', options: ['Ödeme sağlayıcısı', 'Standart kütüphanedeki liste sınıfı', 'E-posta servisi'], answer: 1, why: 'Kararlı ve yan etkisi olmayan bir bağımlılığı saklamanın kazancı yoktur.' },
  ],
  further: [],
};

export const strategy: Lesson = {
  problem: 'Otoparkın saatlik, günlük ve abone tarifeleri var. Hepsi tek bir fee fonksiyonunda. Belediye bir de gece tarifesi istiyor, üstelik aynı otopark gündüz bir kuralla, gece başka bir kuralla çalışacak.',
  idea: [
    'Strategy, aynı işi farklı yollarla yapan kuralları ayrı parçalara koyar ve birbirinin yerine takılabilir yapar. Otopark bir tarifesi olduğunu bilir, tarifenin nasıl hesapladığını bilmez.',
    'Üç rol vardır: ortak sözleşme (Tariff), onu sağlayan kurallar (saatlik, günlük) ve kuralı kullanan nesne (ParkingLot). Hangi kuralın kullanılacağına dışarıdaki kod karar verir.',
    'Fonksiyonların değer olarak taşınabildiği dillerde ayrı sınıflara gerek kalmaz. TypeScript, Python, Go ve C++ örneklerinde tarife yalnızca bir fonksiyondur. Pattern aynıdır, biçimi hafiftir.',
  ],
  bad: 'Bütün tarifeler otoparkın içinde. Yeni tarife de, tarife değiştirme de bu sınıfı büyütür.',
  good: 'Tarife dışarıdan verilir ve çalışma anında değişebilir. Her kural tek başına test edilir.',
  avoidWhen: [
    'İki kural varsa ve yıllardır değişmiyorsa bir if yeterlidir.',
    'Kurallar birbirinin iç durumuna ihtiyaç duyuyor veya kendi aralarında geçiş yapıyorsa, aradığın yapı State olabilir.',
  ],
  quiz: [
    { question: 'Strategy’de hangi kuralın kullanılacağını genellikle kim seçer?', options: ['Kuralı kullanan nesnenin içindeki switch', 'Nesneyi kuran veya kullanan dış kod', 'Kuralların kendisi'], answer: 1, why: 'Seçim içeride yapılırsa nesne yine bütün kuralları tanımak zorunda kalır.' },
    { question: 'Python’da tek metotluk bir strategy için en sade çözüm nedir?', options: ['Soyut sınıf ve üç alt sınıf', 'Kuralı fonksiyon olarak vermek', 'Kuralların adını metin olarak vermek'], answer: 1, why: 'Dil fonksiyonu değer olarak taşıyabiliyorsa ek sınıf bir şey kazandırmaz.' },
    { question: 'Sipariş “hazırlanıyor”dan “kargoda”ya geçiyor ve davranışı değişiyor. Hangisi daha uygun?', options: ['Strategy, çünkü davranış değişiyor', 'Observer, çünkü bir olay var', 'State, çünkü nesne kendi durumları arasında geçiyor'], answer: 2, why: 'Yapıları benzer ama niyetleri farklıdır. Strategy dışarıdan seçilir, State nesnenin yaşam döngüsünü anlatır.' },
  ],
  further: [{ label: 'Refactoring Guru: Strategy', url: 'https://refactoring.guru/design-patterns/strategy' }],
};

export const observer: Lesson = {
  problem: 'Sıcaklık sensörün ekranı ve alarmı doğrudan çağırıyor. Mobil bildirim, kayıt ve rapor da eklenince sensör kodu, ölçümle ilgisi olmayan beş modülü tanımak zorunda kalıyor. Alarmı kapatmak için bile sensörü değiştiriyorsun.',
  idea: [
    'Observer, bir olayı yayınlayan ile o olayla ilgilenenleri ayırır. Sensör yalnızca “sıcaklık değişti” der. Kimin dinlediğini, kaç kişi olduğunu ve ne yapacaklarını bilmez.',
    'Dinleyenler çalışırken abone olur ve ayrılır. Yeni bir ilgili eklemek sensöre dokunmaz.',
    'En sık hata aboneliği bırakmayı unutmaktır. Sensör dinleyiciyi tuttuğu sürece nesne bellekte kalır ve artık kullanılmayan ekranlar tepki vermeye devam eder. Bir dinleyicinin hatasının diğerlerini engelleyip engellemeyeceğine de baştan karar ver.',
  ],
  bad: 'Sensör, ilgilenen her modülü adıyla tanıyor. Yeni ilgili, sensörde değişiklik demek.',
  good: 'Sensör yalnızca dinleyici listesini bilir. İsteyen abone olur, işi bitince ayrılır.',
  avoidWhen: [
    'Tek ve değişmeyen bir ilgili varsa doğrudan çağrı daha okunaklıdır.',
    'Adımların sırası önemliyse. Dinleyiciler arasında gizli bir sıra, bulunması zor hatalar üretir.',
    'Olaylar zincirleme yeni olaylar doğuruyorsa akışı izlemek zorlaşır, açık bir iş akışı daha iyidir.',
  ],
  quiz: [
    { question: 'Observer hangi bağımlılığı ortadan kaldırır?', options: ['Dinleyicinin olay bilgisine olan bağımlılığını', 'Yayınlayanın somut dinleyicilere olan bağımlılığını', 'Bütün bağımlılıkları'], answer: 1, why: 'Dinleyici olayı tanımaya devam eder. Yayınlayan ise artık kimseyi adıyla tanımaz.' },
    { question: 'Kapattığın ekran hâlâ sıcaklık olaylarına tepki veriyor. En olası neden?', options: ['Abonelik bırakılmamış', 'Sensör çok hızlı ölçüyor', 'Olay adı yanlış'], answer: 0, why: 'Yayınlayan dinleyiciyi tuttuğu sürece onu çağırır ve bellekte yaşatır.' },
    { question: 'Stok düşme mutlaka faturadan önce olmalı. İkisini aynı olayın dinleyicisi yapmak iyi mi?', options: ['Evet, abone olma sırası yeterli', 'Evet, observer sırayı garanti eder', 'Hayır, zorunlu sırayı açık bir akışta yazmak daha güvenli'], answer: 2, why: 'İş kuralı olan bir sıra, abone olma sırasına gizlenmemelidir.' },
  ],
  further: [{ label: 'Refactoring Guru: Observer', url: 'https://refactoring.guru/design-patterns/observer' }],
};

export const godObject: Lesson = {
  problem: 'Projede herkesin bildiği bir ShopManager sınıfı var. Giriş, sepet, stok, kupon ve raporlar onun içinde. Her PR ona dokunuyor, her birleştirmede çakışma çıkıyor ve kimse tamamını anlamadığı için yeni kod da oraya ekleniyor.',
  idea: [
    'God Object, sistemin büyük kısmını bilen ve yöneten tek nesnedir. Bir günde oluşmaz. “Zaten burada, bir metot daha ekleyeyim” kararı yüzlerce kez tekrarlanır.',
    'Asıl zarar boyut değil, paylaşılan durumdur. Sepet metodu oturum alanını, rapor metodu sepeti değiştirebilir. Bir satırın etkisini anlamak için bütün sınıfı bilmek gerekir.',
    'Çıkış yolu yeniden yazmak değildir. Birlikte kullanılan alanları ve metotları bul, bunları küçük bir sınıfa taşı, eski sınıf bir süre işi ona devretsin. Çağıranlar yeni sınıfa geçtikçe eskisini küçült. Her adımı testle koru.',
  ],
  bad: 'Oturum, sepet ve bildirim aynı alanları paylaşıyor. Sepeti test etmek için kullanıcı kurmak gerekiyor.',
  good: 'Her parça kendi verisinin sahibi. Checkout yalnızca akışı yönetir ve kısa kalır.',
  avoidWhen: [
    'Büyük sınıf her zaman God Object değildir. Tek bir konuya odaklanan uzun bir parser bölünmeden de sağlıklı olabilir.',
    'Bir facade birçok parçaya dokunabilir. İşi kendisi yapmıyor ve durum tutmuyorsa sorun yoktur.',
    'Hiç değişmeyen eski bir sınıfı yalnızca çirkin olduğu için bölme. Önce sık değişen kodla ilgilen.',
  ],
  quiz: [
    { question: 'God Object’i en çok zararlı yapan nedir?', options: ['Dosyanın uzun olması', 'İlgisiz işlerin aynı durumu paylaşması', 'Adında Manager geçmesi'], answer: 1, why: 'Uzunluk ve isim yalnızca işarettir. Değişikliği riskli yapan, ortak durumdur.' },
    { question: '4000 satırlık bir God Object devraldın. En güvenli başlangıç?', options: ['Sıfırdan yeniden yazmak', 'Metotları alfabetik olarak on dosyaya dağıtmak', 'Birlikte kullanılan alan ve metotları testle koruyarak tek tek çıkarmak'], answer: 2, why: 'Küçük ve geri alınabilir adımlar davranışı korur. Rastgele bölmek ortak durumu çözmez.' },
    { question: 'Bir Checkout sınıfı sepet, ödeme ve bildirim nesnelerini sırayla çağırıyor, kendisi durum tutmuyor. God Object mi?', options: ['Hayır, yalnızca akışı yönetiyor', 'Evet, üç sınıfı tanıyor', 'Evet, bütün akış tek yerde'], answer: 0, why: 'Koordinasyon da bir sorumluluktur. Sorun, işin ve verinin tamamını üstlenince başlar.' },
  ],
  further: [
    { label: 'Refactoring Guru: Large Class', url: 'https://refactoring.guru/smells/large-class' },
    { label: 'Refactoring Guru: Extract Class', url: 'https://refactoring.guru/extract-class' },
  ],
};
