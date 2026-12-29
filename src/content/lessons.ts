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

export const factoryMethod: Lesson = {
  problem: 'Dosya içe aktaran bir akışın var: metni parçala, boşları at, kaydet. Akış hep aynı, yalnızca parçalayan sınıf biçime göre değişiyor. Bu seçim akışın ortasında yapıldığı için her yeni biçim, çalışan akışı yeniden açtırıyor.',
  idea: [
    'Factory Method, ortak akışı bir üst sınıfta tutar ve akışın ihtiyaç duyduğu nesneyi kurma işini ayrı bir metoda bırakır. Alt sınıflar yalnızca o metodu yazar.',
    'Akış, Parser sözleşmesini bilir ama hangi Parser’ın geldiğini bilmez. Yeni biçim, yeni bir alt sınıf demektir.',
    'İçinde switch olan ve nesne döndüren sıradan bir fonksiyona da sık sık “factory” denir. O da işe yarar ama bu pattern değildir: burada seçimi koşul değil, alt sınıf yapar. Go’da kalıtım olmadığı için aynı iş, kuran fonksiyonu dışarıdan vererek yapılır.',
  ],
  bad: 'Akış ile nesne seçimi iç içe. Her yeni biçim run metodunu değiştirir.',
  good: 'Akış bir kez yazılır. Hangi Parser’ın kurulacağını her alt sınıf kendisi söyler.',
  avoidWhen: [
    'Kurulacak tek bir sınıf varsa onu doğrudan new ile kurmak en açık yoldur.',
    'Değişen yalnızca nesneyse ve ortak bir akış yoksa, nesneyi parametre olarak vermek alt sınıf açmaktan daha sadedir.',
  ],
  quiz: [
    { question: 'Factory Method’da hangi sınıfın kurulacağına kim karar verir?', options: ['Akıştaki bir switch', 'Metodu yazan alt sınıf', 'Kurulan nesnenin kendisi'], answer: 1, why: 'Üst sınıf yalnızca “bana bir Parser ver” der. Cevabı alt sınıf verir.' },
    { question: 'JSON dosyaları da içe aktarılacak. Düzeltilmiş kodda ne yaparsın?', options: ['JsonImporter adında yeni bir alt sınıf yazarım', 'run içine bir if daha eklerim', 'Importer’a format alanı eklerim'], answer: 0, why: 'Akış değişmediği için run’a dokunmaya gerek yok.' },
    { question: 'Hangi durumda Factory Method gereksizdir?', options: ['Üç alt sınıf aynı akışı paylaşıyorsa', 'Yeni biçimleri başka ekipler ekleyecekse', 'Paylaşılan bir akış yoksa ve nesne parametreyle verilebiliyorsa'], answer: 2, why: 'Pattern’in kazancı ortak akışı korumaktan gelir. Akış yoksa kalıtım yalnızca yük olur.' },
  ],
  further: [{ label: 'Refactoring Guru: Factory Method', url: 'https://refactoring.guru/design-patterns/factory-method' }],
};

export const builder: Lesson = {
  problem: 'Uçuş araması yedi parametre alıyor: nereden, nereye, yetişkin, çocuk, aktarmasız, iade edilebilir, en yüksek fiyat. Çağıran kodda yan yana duran true, false ve 0 değerlerinin ne demek olduğunu anlamak için her seferinde constructor’ı açıyorsun. İkisinin yeri karışsa derleyici uyarmıyor.',
  idea: [
    'Builder, bir nesneyi adı belli küçük adımlarla kurar. Zorunlu bilgiler başta istenir, geri kalanı yalnızca gerekiyorsa yazılır.',
    'Kontroller build adımında toplanır. Kurallara uymayan veya yarım kalmış bir nesne hiç oluşmaz, oluşan nesne de sonradan değişmez.',
    'Bazı dillerde bunun için ayrı bir sınıf gerekmez. Python’da adlandırılmış argümanlar, C#’ta required ve init, TypeScript’te nesne parametresi, Go’da functional options çoğu durumda yeter. Java ve C++ örneklerinde klasik builder’ı görüyorsun.',
  ],
  bad: 'Değerlerin anlamı yalnızca sıralarından belli. Yanlış sıra derlenir ve sessizce yanlış arama yapar.',
  good: 'Her değer adıyla yazılır, verilmeyenler makul bir varsayılan alır, kurallar tek yerde denetlenir.',
  avoidWhen: [
    'İki üç zorunlu alan varsa constructor daha kısa ve daha açıktır.',
    'Dilin adlandırılmış argümanları varsa önce onları dene.',
  ],
  quiz: [
    { question: 'Builder hangi sorunu çözer?', options: ['Birçok seçeneği olan nesnenin okunaksız ve hataya açık kurulması', 'Nesnenin yavaş kurulması', 'Aynı nesneden yalnızca bir tane olması gerekliliği'], answer: 0, why: 'Kazanç, çağıran kodun okunabilmesi ve hatalı nesnenin hiç oluşmamasıdır.' },
    { question: '“En az bir yetişkin olmalı” kuralı nerede denetlenmeli?', options: ['Aramayı kullanan her yerde', 'Nesne tamamlanırken, build içinde', 'Hiçbir yerde, kullanıcı doğru girer'], answer: 1, why: 'Kural kurulurken denetlenirse geri kalan kod nesnenin geçerli olduğuna güvenebilir.' },
    { question: 'Python’da altı isteğe bağlı alanı olan bir sınıf yazıyorsun. İlk tercihin ne olmalı?', options: ['Her alan için metodu olan bir Builder sınıfı', 'Altı ayrı alt sınıf', 'Varsayılanı olan adlandırılmış argümanlar'], answer: 2, why: 'Dil zaten adla değer verebiliyorsa ayrı bir builder aynı işi daha uzun yazar.' },
  ],
  further: [{ label: 'Refactoring Guru: Builder', url: 'https://refactoring.guru/design-patterns/builder' }],
};

export const singleton: Lesson = {
  problem: 'Vergi oranı bütün uygulamada aynı olmalı, bu yüzden ayarları her yerden erişilen tek bir nesneye koydun. Şimdi bir test oranı sıfırlayınca ilgisiz testler de kalıyor, bir sınıfın ayarlara bağlı olduğunu ise ancak içini okuyunca anlıyorsun.',
  idea: [
    'Singleton iki şeyi birden yapar: nesneden yalnızca bir tane olmasını sağlar ve ona her yerden erişim verir. İhtiyaç çoğunlukla yalnızca birincisidir.',
    'Sorunun kaynağı genellikle ikincisidir. Her yerden erişilen ve değişebilen nesne, global değişken gibi davranır: bağımlılıklar gizlenir, testler birbirini etkiler.',
    'Daha sağlam yol, nesneyi uygulama başlarken bir kez kurup ihtiyacı olana vermektir. Nesne yine tektir ama bunu sınıfın kendisi değil, kuran kod sağlar.',
    'Klasik biçimi gerçekten gerekiyorsa tembel kurulumu elle yazma, dilin güvenli aracını kullan: Java’da enum, C#’ta Lazy<T>, Go’da sync.OnceValue, C++’ta fonksiyon içi static.',
  ],
  bad: 'Invoice ayarlara gizlice erişiyor. Birçok dilde bu tembel kurulum, eş zamanlı çağrıda iki nesne de üretebilir.',
  good: 'Tek nesne başlangıçta kurulur ve parametreyle verilir. Test, kendi ayarını verip geçer.',
  avoidWhen: [
    'Nesneyi yalnızca “her yerden erişmek kolay olsun” diye singleton yapma.',
    'Durum tutmayan yardımcı kod için nesneye bile gerek yoktur, fonksiyon yeterlidir.',
    'Bir gün ikincisi gerekebilecekse (ikinci veritabanı, ikinci müşteri), tekliği sınıfın içine yazmak geri dönüşü zorlaştırır.',
  ],
  quiz: [
    { question: 'Singleton’ın testleri zorlaştıran yanı hangisi?', options: ['Bellekte az yer kaplaması', 'Her yerden erişilen durumun testler arasında paylaşılması', 'Adının kötü olması'], answer: 1, why: 'Bir testin değiştirdiği durum sonrakine taşınır, testler çalışma sırasına bağlı hâle gelir.' },
    { question: 'Tek bir ayar nesnesi istiyorsun ama bağımlılıklar da görünür kalsın. Ne yaparsın?', options: ['Başlangıçta bir kez kurup ihtiyacı olana parametreyle veririm', 'getInstance metodunu her sınıfta çağırırım', 'Her sınıfta yeni bir ayar nesnesi kurarım'], answer: 0, why: 'Teklik korunur, kimin neye ihtiyaç duyduğu da imzadan okunur.' },
    { question: 'Java’da “if (instance == null)” ile yapılan tembel kurulumun riski nedir?', options: ['Nesne hiç kurulmaz', 'Derleme yavaşlar', 'İki thread aynı anda girerse iki nesne oluşabilir'], answer: 2, why: 'Kontrol ile atama arasında başka bir thread araya girebilir. enum veya static alan bu sorunu dilin kendisine çözdürür.' },
  ],
  further: [{ label: 'Refactoring Guru: Singleton', url: 'https://refactoring.guru/design-patterns/singleton' }],
};

export const adapter: Lesson = {
  problem: 'Yol hesabı için aldığın kütüphane mesafeyi mil olarak veriyor ve durakları liste olarak istiyor. Uygulaman ise kilometreyle çalışıyor. Çevirme işlemi yakıt hesabında, süre hesabında ve raporda tekrar ediyor; birinde unutulursa sonuç sessizce yanlış çıkıyor.',
  idea: [
    'Adapter, elindeki sınıfın arayüzünü ihtiyacın olan arayüze çevirir. Uygulama kendi diliyle yazılmış sözleşmeyi görür, çeviriyi adapter yapar.',
    'Önce sözleşmeyi uygulamanın ihtiyacına göre yaz: “iki nokta arası kaç kilometre?” Sonra kütüphaneyi bu sözleşmeye uyduran küçük bir sınıf ekle.',
    'Kütüphane değişirse veya yenisi gelirse yalnızca adapter değişir. Testte de gerçek kütüphane yerine sabit bir mesafe verebilirsin.',
  ],
  bad: 'Milden kilometreye çeviri ve kütüphanenin liste biçimi her metotta tekrar ediyor.',
  good: 'Çeviri tek sınıfta. Trip, mil diye bir şey olduğunu bilmiyor.',
  avoidWhen: [
    'İki tarafın kodu da sendeyse araya çevirmen koymak yerine arayüzlerden birini düzelt.',
    'Kütüphanenin arayüzü ihtiyacına zaten uyuyorsa, yalnızca aktaran bir katman ekleme.',
  ],
  quiz: [
    { question: 'Adapter’ın işi nedir?', options: ['Nesneye yeni davranış eklemek', 'Karmaşık bir alt sistemi tek kapının arkasına almak', 'Var olan bir arayüzü beklenen arayüze çevirmek'], answer: 2, why: 'İlk seçenek Decorator’ı, ikincisi Facade’ı anlatır.' },
    { question: 'Distances sözleşmesindeki metodun adı ve birimi neye göre seçilmeli?', options: ['Kütüphanenin metoduna göre', 'Uygulamanın ihtiyacına göre', 'Alfabetik sıraya göre'], answer: 1, why: 'Sözleşme kütüphaneye benzerse, kütüphane değiştiğinde uygulama da değişmek zorunda kalır.' },
    { question: 'Yeni bir harita sağlayıcısına geçiyorsun. Düzeltilmiş kodda ne değişir?', options: ['Yeni bir adapter yazılır ve kurulumda o verilir', 'Trip içindeki bütün hesaplar', 'Distances sözleşmesi'], answer: 0, why: 'Trip yalnızca sözleşmeyi bildiği için sağlayıcının değiştiğinden haberi olmaz.' },
  ],
  further: [{ label: 'Refactoring Guru: Adapter', url: 'https://refactoring.guru/design-patterns/adapter' }],
};

export const decorator: Lesson = {
  problem: 'Fiyat listen önce önbellek, sonra kayıt özelliği kazandı. Her biri constructor’a bir bayrak, price metoduna birkaç dal ekledi. Şimdi yeniden deneme ve süre ölçümü isteniyor; fiyatı bulan tek satır, kendisiyle ilgisi olmayan kodun içinde kayboldu.',
  idea: [
    'Decorator, bir nesneyi aynı sözleşmeyi sağlayan başka bir nesneyle sarar. Saran nesne işi içeridekine bırakır, öncesinde veya sonrasında kendi işini yapar.',
    'Sözleşme aynı kaldığı için sarmalar üst üste konabilir ve kullanan taraf farkı görmez. Hangi özelliklerin açık olduğuna nesneyi kuran kod karar verir.',
    'Sıra sonucu değiştirir. Kayıt dıştaysa her istek yazılır, önbellek dıştaysa yalnızca önbellekte bulunmayanlar yazılır.',
    'Fonksiyonları sarabilen dillerde sınıf gerekmez. Python’un @ yazımı da tam olarak bunu yapar.',
  ],
  bad: 'Üç ayrı iş tek metotta. Her yeni özellik bir bayrak ve yeni dallar demek.',
  good: 'Her özellik kendi sarmalayıcısında. İstediğini, istediğin sırayla takarsın.',
  avoidWhen: [
    'Ek davranış her zaman gerekiyorsa ve hiç değişmiyorsa doğrudan metodun içine yazmak daha açıktır.',
    'Sarmalar birbirinin ayrıntısını bilmek zorunda kalıyorsa ayrılık gerçek değildir.',
    'Beş altı kat sarma hata ayıklamayı zorlaştırır. Katman sayısını az tut.',
  ],
  quiz: [
    { question: 'Decorator’ın sardığı nesneyle aynı sözleşmeyi sağlaması neden önemli?', options: ['Kullanan kod sarılı olanla olmayanı ayırt etmeden çalışabilsin diye', 'Daha az bellek kullansın diye', 'Alt sınıf yazılamasın diye'], answer: 0, why: 'Sarmaların üst üste konabilmesi de aynı sözleşmeden gelir.' },
    { question: 'LoggedPrices(CachedPrices(PriceList)) sırasında aynı ürün iki kez soruluyor. Kaç kayıt yazılır?', options: ['Bir, çünkü ikincisi önbellekten gelir', 'İki, çünkü kayıt en dışta', 'Hiç'], answer: 1, why: 'Her istek önce kaydı görür. Yalnızca gerçek sorguları kaydetmek istersen kaydı önbelleğin içine al.' },
    { question: 'Decorator ile Adapter arasındaki temel fark nedir?', options: ['Decorator yalnızca Python’da vardır', 'Fark yoktur', 'Decorator arayüzü korur ve davranış ekler, Adapter arayüzü değiştirir'], answer: 2, why: 'İkisi de bir nesneyi sarar ama amaçları farklıdır.' },
  ],
  further: [{ label: 'Refactoring Guru: Decorator', url: 'https://refactoring.guru/design-patterns/decorator' }],
};

export const abstractFactory: Lesson = {
  problem: 'Raporlar HTML veya Markdown olarak çıkıyor. Başlığı yazan kod biçimi soruyor, listeyi yazan kod da soruyor. Üçüncü biçim eklenince birini güncellemeyi unuttun: Markdown başlığın altına HTML listesi geldi ve hiçbir yerde hata çıkmadı.',
  idea: [
    'Abstract Factory, birbirine uyması gereken nesneleri tek bir yerden verir. Biçim bir kez, factory seçilirken belirlenir; başlık ile liste artık farklı biçimlerden gelemez.',
    'Kullanan kod yalnızca sözleşmeleri görür: Parts, Heading ve Bullets. HTML mi Markdown mı olduğunu bilmez.',
    'Factory Method ile karıştırma. Orada alt sınıf, ortak bir akışın içindeki tek nesneyi seçer. Burada ise ayrı bir nesne, birbirine uyan bir takımın tamamını kurar.',
    'Bedeli de var: yeni bir biçim eklemek kolaydır, takıma yeni bir parça (örneğin tablo) eklemek ise bütün factory’leri değiştirir.',
  ],
  bad: 'Biçim her parçada yeniden soruluyor. Parçaların uyumunu yalnızca senin dikkatin sağlıyor.',
  good: 'Biçim bir kez seçiliyor. Aynı factory’den gelen parçalar hep birbirine uyuyor.',
  avoidWhen: [
    'Tek bir nesne türü değişiyorsa takım yoktur, nesneyi doğrudan vermek yeter.',
    'Yalnızca bir takım varsa ve ikincisi ufukta görünmüyorsa bu kadar sözleşme boşuna yazılır.',
    'Takım değil de parça listesi sık değişiyorsa her ekleme bütün factory’lere dokunur.',
  ],
  quiz: [
    { question: 'Abstract Factory’nin sağladığı asıl güvence nedir?', options: ['Nesnelerin daha hızlı kurulması', 'Her nesneden yalnızca bir tane olması', 'Birlikte kullanılan nesnelerin aynı takımdan gelmesi'], answer: 2, why: 'Hepsi aynı factory’den geldiği için HTML başlık ile Markdown liste yan yana düşemez.' },
    { question: 'Düzeltilmiş koda düz metin biçimi eklenecek. Ne yaparsın?', options: ['Parts sözleşmesini sağlayan yeni bir factory yazarım', 'Report’a bir koşul eklerim', 'Var olan iki factory’yi değiştiririm'], answer: 0, why: 'Yeni takım, yeni factory demektir. Report ve eski takımlar aynı kalır.' },
    { question: 'Hangi değişiklik bu tasarımda pahalıdır?', options: ['Yeni bir biçim eklemek', 'Her biçime tablo parçası eklemek', 'Raporun başlığını değiştirmek'], answer: 1, why: 'Parts sözleşmesine yeni bir metot gelir ve bütün factory’lerin onu yazması gerekir.' },
  ],
  further: [{ label: 'Refactoring Guru: Abstract Factory', url: 'https://refactoring.guru/design-patterns/abstract-factory' }],
};

export const prototype: Lesson = {
  problem: 'Sunum programında “slaytı çoğalt” düğmesi var. Kod önce slaytın türüne bakıyor, sonra alanları tek tek kopyalıyor. Yeni bir slayt türü eklenince düğme onda çalışmadı. Metin slaytında daha kötüsü oldu: kopyaya eklenen satır asıl slaytta da belirdi.',
  idea: [
    'Prototype, kopyalama işini nesnenin kendisine verir. Kopyayı isteyen kod yalnızca copy() der; nesnenin türünü de gizli alanlarını da bilmesi gerekmez.',
    'Asıl karar kopyanın derinliğidir. Yüzeysel kopyada iki nesne aynı listeyi paylaşır, derin kopyada her birinin kendi listesi olur. Sonradan değişebilen her parça için bu kararı bilerek ver.',
    'Diller hazır araçlar sunar ama her biri aynı şeyi yapmaz. Python’da deepcopy derin kopyalar. C#’ta with ve Go’da struct ataması yüzeyseldir. TypeScript’te structuredClone sınıf metotlarını taşımaz. Java’da Cloneable yerine kendi copy() metodunu veya copy constructor’ı tercih et.',
  ],
  bad: 'Deck bütün slayt türlerini tanıyor. Paylaşılan liste yüzünden kopyayı düzenlemek aslını bozuyor.',
  good: 'Her slayt kendini kopyalıyor ve listesini paylaşmıyor. Deck yalnızca copy() çağırıyor.',
  avoidWhen: [
    'Nesne hiç değişmiyorsa kopyaya gerek yoktur, aynı nesneyi paylaşmak güvenlidir.',
    'Nesne birkaç basit değerle kolayca kurulabiliyorsa yenisini kurmak daha açıktır.',
    'Nesne açık bir dosya veya bağlantı tutuyorsa kopyasının ne demek olduğu belirsizdir.',
  ],
  quiz: [
    { question: 'Kopyaya satır ekleyince asıl slayt da değişti. Neden?', options: ['copy() iki kez çağrıldı', 'İki slayt aynı listeyi paylaşıyor', 'Slaytların başlığı aynı'], answer: 1, why: 'Yüzeysel kopya listenin kendisini değil, ona giden referansı kopyalar.' },
    { question: 'Video slaytı ekleniyor. Düzeltilmiş kodda Deck’te ne değişir?', options: ['duplicate içine yeni bir dal eklenir', 'Deck videonun alanlarını öğrenir', 'Hiçbir şey, VideoSlide kendi copy() metodunu yazar'], answer: 2, why: 'Deck yalnızca Slide sözleşmesini kullanıyor, yeni türü tanıması gerekmiyor.' },
    { question: 'Hangi nesneyi kopyalamak gereksizdir?', options: ['Hiç değişmeyen bir para birimi nesnesi', 'Kullanıcının düzenlediği bir slayt', 'İçinde satır listesi olan bir taslak'], answer: 0, why: 'Değişmeyen nesneyi herkes güvenle paylaşabilir.' },
  ],
  further: [{ label: 'Refactoring Guru: Prototype', url: 'https://refactoring.guru/design-patterns/prototype' }],
};
