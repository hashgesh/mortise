import type { Lesson } from './types';

export const srp: Lesson = {
  problem: 'Fişi İngilizceye çeviren kişi yalnızca yazım biçimini değiştirdi: 40,50 yerine 40.50. Ama aynı sınıf toplamı da bu yazıdan okuyordu. Kimse hesaba dokunmadığı hâlde müşteriden 6.050 lira çekildi.',
  idea: [
    'Değişim nedeni çoğu zaman bir kişi veya ekiptir. Kendine sor: bu kodun değişmesini kim ister? Fişin görünümünü tasarımcı, toplamı muhasebe değiştirir. İki ayrı istek, iki ayrı sınıf.',
    'Bu, “sınıfın tek metodu olsun” demek değildir. Bill sınıfının beş metodu olabilir. Hepsi hesap kuralları için değişiyorsa sorumluluk hâlâ tektir.',
    'Pratik test: son birkaç değişikliğe bak. Aynı dosya birbirinden bağımsız isteklerle tekrar tekrar açıldıysa, içinde birden fazla sorumluluk vardır.',
  ],
  bad: 'Görünüm, hesap ve ödeme aynı sınıfta. Fişin dili değişince çekilen para da değişiyor.',
  good: 'Hesap, fişin nasıl göründüğünü bilmiyor. Fiş hangi dilde basılırsa basılsın çekilen para aynı.',
  avoidWhen: [
    'Parçalar hep birlikte değişiyorsa. Ayırmak tek değişikliği dört dosyaya yayar.',
    'Kod küçük ve kısa ömürlüyse. Tek seferlik bir betikte üç sınıf gereksizdir.',
  ],
  quiz: [
    { question: 'SRP’de “tek sorumluluk” en doğru nasıl anlaşılır?', options: ['Sınıfın tek bir public metodu olması', 'Sınıfın tek bir değişim nedeni olması', 'Sınıfın 100 satırı geçmemesi'], answer: 1, why: 'Ölçü metot veya satır sayısı değil, değişikliği isteyen nedenlerin sayısıdır.' },
    { question: 'Hangisi SRP ihlaline en güçlü işarettir?', options: ['Aynı dosyanın hem hesap hem fiş tasarımı isteklerinde değişmesi', 'Sınıfın altı metodu olması', 'Sınıfın başka bir sınıfı kullanması'], answer: 0, why: 'Bağımsız istekler aynı dosyada buluşuyorsa, biri diğerini bozabilir.' },
    { question: 'Her değişiklikte birlikte düzenlenen dört küçük sınıfın var. Ne düşünürsün?', options: ['SRP mükemmel uygulanmış', 'Daha da küçük parçalara bölünmeli', 'Sorumluluk fazla bölünmüş olabilir, birleştirmeyi değerlendiririm'], answer: 2, why: 'Birlikte değişen şeyler bir arada durmalıdır. SRP ayırmak kadar bir araya getirmekle de ilgilidir.' },
  ],
  further: [{ label: 'Refactoring Guru: Divergent Change', url: 'https://refactoring.guru/smells/divergent-change' }],
};

export const lsp: Lesson = {
  problem: 'Oynatıcı, +10 düğmesini her Video için gösteriyor. Live da bir Video sayıldığı için kod sorunsuz derleniyor. Canlı maçta düğmeye basan ilk kişide yayın duruyor.',
  idea: [
    'Üst sınıfı kullanan kod, eline hangi alt sınıfın geçtiğini bilmek zorunda kalmamalı.',
    'Konu metot adları değil, verilen sözdür. Alt sınıf daha fazlasını şart koşamaz, daha azını veremez ve üst sınıfın koruduğu kuralları bozamaz.',
    'Belirtileri tanıdıktır: “desteklenmiyor” hatası fırlatan metotlar, boş bırakılan override’lar ve alt sınıfa göre yazılmış if’ler. Çözüm çoğu zaman hiyerarşiyi düzeltmektir: Live, Video’dan değil Playable’dan türer.',
  ],
  bad: 'Canlı yayın bir video gibi duruyor ama ileri sarma sözünü tutamıyor.',
  good: 'İleri sarma sözünü yalnızca Video veriyor. Canlı yayın bu sözü vermediği için bozamıyor.',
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
  problem: 'Televizyon için yazılmış Device arayüzünü lambada da kullanıyorsun. Arayüz kanal ve ses de istediği için boş metotlar yazıp geçiyorsun. Uygulama her metoda bir düğme koyduğu için lambanın ekranında çalışmayan iki düğme çıkıyor.',
  idea: [
    'Sınırı uygulayan sınıf değil, kullanan kod belirler. “Hepsini aç” düğmesi yalnızca turnOn metoduna ihtiyaç duyuyorsa, tek isteği o olmalıdır.',
    'Bir cihaz birden fazla küçük arayüz sağlayabilir. Lamba açılır ve kısılır. Televizyon açılır, kanal ve ses değiştirir.',
    'LSP ile yakın akrabadır. Şişkin arayüz boş veya hata fırlatan metotlara yol açar, onlar da LSP’yi bozar.',
  ],
  bad: 'Lamba, hiç kullanmayacağı iki metodu taşıyor ve onların her değişikliğinden etkileniyor.',
  good: 'Her cihaz yalnızca yapabildiklerini söylüyor. Lambada kanal ve ses diye bir şey yok.',
  avoidWhen: [
    'Metotlar her zaman birlikte kullanılıyorsa. Okuma ve kapatma gibi ayrılmaz parçaları bölmek yalnızca kalabalık yapar.',
    'Her metoda bir interface yazmaya başladıysan. Hedef en küçük değil, kullanan tarafa en uygun sözleşmedir.',
  ],
  quiz: [
    { question: 'Interface’in sınırını en iyi ne belirler?', options: ['Onu kullanan kodun ihtiyacı', 'Uygulayan sınıfın bütün metotları', 'Projedeki sınıf sayısı'], answer: 0, why: 'Sözleşme, kullanan tarafın ne istediğini anlatır.' },
    { question: 'Hangisi ISP ihlalinin tipik işaretidir?', options: ['Bir sınıfın iki interface sağlaması', 'Interface’i sağlamak için yazılmış boş metotlar', 'Interface’te üç metot olması'], answer: 1, why: 'Boş metot, sınıfın istemediği bir sözleşmeye zorlandığını gösterir.' },
    { question: 'changeChannel ve setVolume metotları her kullanımda birlikte çağrılıyor. Ayırmalı mısın?', options: ['Evet, interface tek metotlu olmalı', 'Evet, SRP bunu ister', 'Hayır, kullanan taraf ikisine de ihtiyaç duyuyor'], answer: 2, why: 'Hiçbir kullanan gereksiz metoda bağlı değilse, bölmenin faydası yoktur.' },
  ],
  further: [],
};

export const dip: Lesson = {
  problem: 'Taksi uygulaması haritayı kendi içinde oluşturuyor. Harita servisi çökünce yedeğe geçmek için çalışan uygulamanın kodunu açman gerekiyor. Test ederken de her seferinde gerçek harita servisine bağlanıyorsun.',
  idea: [
    'Taksi çağırmak ana iştir. Hangi harita servisinin kullanıldığı bir detaydır. Veritabanı ve e-posta servisi de öyle.',
    'Tersine dönen şey arayüzün sahibidir. Maps arayüzünü taksi uygulaması kendi ihtiyacına göre yazar, harita servisleri ona uyar.',
    'Arayüz yedeğe kendiliğinden geçmez, geçişi kolaylaştırır. Hangi haritanın verileceğine uygulamayı başlatan kod karar verir.',
    'Dependency injection bu prensibin kendisi değil, onu uygulamanın bir yoludur: nesne ihtiyacını kendisi üretmez, dışarıdan alır. Bunun için bir framework gerekmez, constructor yeterlidir.',
  ],
  bad: 'TaxiApp haritayı kendisi oluşturuyor. Harita çökünce yerine başkasını veremezsin.',
  good: 'TaxiApp yalnızca “kaç dakika?” diye soruyor. Canlıda CityMap, o çökünce BackupMap, testte sahte bir harita verilir.',
  avoidWhen: [
    'Bağımlılık kararlıysa. Dilin standart kütüphanesindeki metin veya liste sınıflarını soyutlamak bir şey kazandırmaz.',
    'Interface tek bir sınıfın birebir kopyasıysa ve ne test ne de değişim ihtiyacı varsa. Bu durumda yalnızca okuma zorlaşır.',
  ],
  quiz: [
    { question: 'Maps arayüzü en doğru nerede tanımlanır?', options: ['Harita servisinin kütüphanesinin yanında', 'Onu kullanan taksi uygulamasının yanında', 'Bütün arayüzlerin durduğu ortak pakette'], answer: 1, why: 'Arayüzün sahibi ana iştir. Tersine çevrilen bağımlılık tam olarak budur.' },
    { question: 'Dependency injection ile DIP arasındaki ilişki nedir?', options: ['İkisi aynı şeydir', 'DIP yalnızca bir DI framework’ü ile uygulanır', 'DI, DIP’yi uygulamanın bir yoludur'], answer: 2, why: 'Somut bir sınıfı da dışarıdan verebilirsin. O zaman DI vardır ama bağımlılık hâlâ detayadır.' },
    { question: 'Hangisini soyutlamanın faydası en azdır?', options: ['Ödeme sağlayıcısı', 'Standart kütüphanedeki liste sınıfı', 'E-posta servisi'], answer: 1, why: 'Kararlı ve yan etkisi olmayan bir bağımlılığı saklamanın kazancı yoktur.' },
  ],
  further: [],
};

export const strategy: Lesson = {
  problem: 'Otoparkın saatlik, günlük ve abone tarifeleri var. Hepsi tek bir fee fonksiyonunda. Belediye bir de gece tarifesi istiyor, üstelik aynı otopark gündüz bir kuralla, gece başka bir kuralla çalışacak.',
  idea: [
    'Her tarife kendi parçasında durur ve hepsi aynı soruyu yanıtlar: bu kadar saat kaç para? Bu yüzden biri diğerinin yerine takılabilir.',
    'Üç rol vardır: ortak sözleşme (Tariff), onu sağlayan kurallar (saatlik, günlük) ve kuralı kullanan nesne (ParkingLot). Hangi kuralın kullanılacağına dışarıdaki kod karar verir.',
    'Fonksiyonların değer olarak taşınabildiği dillerde ayrı sınıflara gerek kalmaz. TypeScript, Python, Go, C++ ve Rust örneklerinde tarife yalnızca bir fonksiyondur. Pattern aynıdır, biçimi hafiftir.',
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
    'Sensör yalnızca “sıcaklık değişti” der. Kimin dinlediğini, kaç kişi olduğunu ve ne yapacaklarını bilmez.',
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
    'Böyle bir sınıf bir günde oluşmaz. “Zaten burada, bir metot daha ekleyeyim” kararı yüzlerce kez tekrarlanır.',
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
  problem: 'Dosya içe aktaran bir akışın var: dosyayı aç, parçala, temizle. Akış hep aynı, yalnızca parçalayan sınıf dosyanın biçimine göre değişiyor. Bu seçim akışın ortasında yapıldığı için her yeni biçim, çalışan akışı yeniden açtırıyor.',
  idea: [
    'Kurma işi ayrı bir metoda taşınır, adı da oradan gelir: factory method. Alt sınıflar yalnızca o metodu yazar.',
    'Akış, Parser sözleşmesini bilir ama hangi Parser’ın geldiğini bilmez. Yeni biçim, yeni bir alt sınıf demektir.',
    'İçinde switch olan ve nesne döndüren sıradan bir fonksiyona da sık sık “factory” denir. O da işe yarar ama bu pattern değildir: burada seçimi koşul değil, alt sınıf yapar. Go’da ve Rust’ta kalıtım yoktur. Go’da kuran fonksiyon dışarıdan verilir, Rust’ta ortak akış trait’in içinde durur.',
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
    'Zorunlu bilgiler başta istenir, geri kalanı yalnızca gerekiyorsa yazılır.',
    'Kontroller build adımında toplanır. Kurallara uymayan veya yarım kalmış bir nesne hiç oluşmaz, oluşan nesne de sonradan değişmez.',
    'Bazı dillerde bunun için ayrı bir sınıf gerekmez. Python’da adlandırılmış argümanlar, C#’ta required ve init, TypeScript’te nesne parametresi, Go’da functional options çoğu durumda yeter. Java, C++ ve Rust örneklerinde klasik builder’ı görüyorsun.',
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
    'Klasik biçimi gerçekten gerekiyorsa tembel kurulumu elle yazma, dilin güvenli aracını kullan: Java’da enum, C#’ta Lazy<T>, Go’da sync.OnceValue, C++’ta fonksiyon içi static, Rust’ta OnceLock.',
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
  problem: 'Yol hesabı için aldığın kütüphane mesafeyi mil olarak veriyor ve durakları liste olarak istiyor. Uygulaman ise kilometreyle çalışıyor. Çevirme işlemi yakıt hesabında, süre hesabında ve mesafe ekranında tekrar ediyor; birinde unutulursa sonuç sessizce yanlış çıkıyor.',
  idea: [
    'Uygulama kendi diliyle yazılmış bir sözleşme görür. Arkadaki kütüphaneyi ve çeviriyi yalnızca adapter bilir.',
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
  problem: 'Fotoğraf uygulamanda siyah beyaz, çerçeve ve tarih özellikleri var. Kullanıcı bunları birlikte seçebildiği için her birleşime ayrı bir sınıf yazdın. Dördüncü özellik gelirse sınıf sayısı ikiye katlanacak.',
  idea: [
    'Saran nesne, sardığı nesneyle aynı arayüzü sağlar. İşi içeridekine bırakır, öncesinde veya sonrasında kendi işini yapar.',
    'Arayüz aynı kaldığı için sarmalar üst üste konabilir ve kullanan taraf farkı görmez. Hangi özelliklerin açık olduğuna nesneyi kuran kod karar verir.',
    'Sıra sonucu değiştirir. Önce siyah beyaz, sonra çerçeve eklersen çerçeve renkli kalır. Önce çerçeve, sonra siyah beyaz eklersen çerçeve de grileşir.',
    'Fonksiyonları sarabilen dillerde sınıf da gerekmez. Python’un @ yazımı tam olarak bunu yapar.',
  ],
  bad: 'Her birleşim ayrı bir sınıf. Çerçeve ekleme kodu iki, tarih ekleme kodu dört yerde tekrar ediyor.',
  good: 'Her özellik tek bir sınıfta. İstediğini, istediğin sırayla sararsın.',
  avoidWhen: [
    'Ek davranış her zaman gerekiyorsa ve hiç değişmiyorsa doğrudan metodun içine yazmak daha açıktır.',
    'Sarmalar birbirinin ayrıntısını bilmek zorunda kalıyorsa ayrılık gerçek değildir.',
    'Beş altı kat sarma hata ayıklamayı zorlaştırır. Katman sayısını az tut.',
  ],
  quiz: [
    { question: 'Decorator’ın sardığı nesneyle aynı sözleşmeyi sağlaması neden önemli?', options: ['Kullanan kod sarılı olanla olmayanı ayırt etmeden çalışabilsin diye', 'Daha az bellek kullansın diye', 'Alt sınıf yazılamasın diye'], answer: 0, why: 'Sarmaların üst üste konabilmesi de aynı sözleşmeden gelir.' },
    { question: 'Gray(Framed(Photo)) sırasıyla sarılan fotoğraf nasıl görünür?', options: ['Fotoğraf gri, çerçeve renkli', 'Fotoğraf da çerçeve de gri', 'Yalnızca çerçeve gri'], answer: 1, why: 'Gray en dışta olduğu için içindeki her şeyi grileştirir. Çerçeve renkli kalsın istersen Framed en dışta olmalı.' },
    { question: 'Decorator ile Adapter arasındaki temel fark nedir?', options: ['Decorator yalnızca Python’da vardır', 'Fark yoktur', 'Decorator arayüzü korur ve davranış ekler, Adapter arayüzü değiştirir'], answer: 2, why: 'İkisi de bir nesneyi sarar ama amaçları farklıdır.' },
  ],
  further: [{ label: 'Refactoring Guru: Decorator', url: 'https://refactoring.guru/design-patterns/decorator' }],
};

export const abstractFactory: Lesson = {
  problem: 'Notlar HTML veya Markdown olarak yazılıyor. Başlığı yazan kod biçimi soruyor, listeyi yazan kod da soruyor. Birini güncellemeyi unuttun: Markdown başlığın altına HTML listesi geldi ve hiçbir yerde hata çıkmadı.',
  idea: [
    'Biçim bir kez, factory seçilirken belirlenir; başlık ile liste artık farklı biçimlerden gelemez.',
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
    'Kopyayı isteyen kod yalnızca copy() der. Yeni bir slayt türü gelince kendi copy() metodunu getirir, düğmenin kodu değişmez.',
    'Asıl karar kopyanın derinliğidir. Yüzeysel kopyada iki nesne aynı listeyi paylaşır, derin kopyada her birinin kendi listesi olur. Sonradan değişebilen her parça için bu kararı bilerek ver.',
    'Diller hazır araçlar sunar ama her biri aynı şeyi yapmaz. Python’da deepcopy derin kopyalar. C#’ta with ve Go’da struct ataması yüzeyseldir. TypeScript’te structuredClone sınıf metotlarını taşımaz. Java’da Cloneable yerine kendi copy() metodunu veya copy constructor’ı tercih et. Rust’ta Clone listenin içini de kopyalar; paylaşmak için bunu Rc ile açıkça yazman gerekir.',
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

export const composite: Lesson = {
  problem: 'Telefonundaki depolama ekranı bir klasörün boyutunu gösteriyor. Kod önce dosyaları topluyor, klasöre rastlayınca bir kat daha iniyor. Biri klasörün içindeki klasöre bir klasör daha koyunca oradaki video hesaba girmedi. Aynı kontrol silme ve paylaşma kodunda da tekrar ediyor.',
  idea: [
    'Dosya ile klasör aynı arayüzü sağlar: size(). Dosya kendi boyutunu söyler, klasör ise içindekilere sorup toplar.',
    'Klasörün içinde klasör olması özel bir durum değildir, çünkü klasör içindekinin ne olduğuna bakmaz. Derinliği kod değil, yapının kendisi belirler.',
    'Bu pattern ağaç biçimindeki yapılar içindir: menü ve alt menü, ekip ve alt ekip, ekrandaki kutular. Verin ağaç değilse uymaz.',
    'Rust’ta ve benzeri dillerde türler belliyse bir enum ve kendini çağıran bir fonksiyon aynı işi görür. Go örneğinde ise klasör, Item listesinin kendisidir.',
  ],
  bad: 'Boyutu hesaplayan kod her öğenin türünü soruyor ve kaç kat ineceği koda yazılı.',
  good: 'Dosya da klasör de size() sorusunu yanıtlıyor. Kaç kat olduğu fark etmiyor.',
  avoidWhen: [
    'Verin iç içe geçmiyorsa düz bir liste yeter.',
    'Tek parça ile grup gerçekte çok farklı davranıyorsa ortak arayüz, dosyada anlamsız kalan add() gibi metotlarla dolar.',
    'Ağaç çok büyükse her seferinde baştan toplamak yavaş kalır. O zaman sonucu saklamayı da düşünmen gerekir.',
  ],
  quiz: [
    { question: 'Klasörün size() metodu, içindeki öğe bir klasörse ne yapar?', options: ['Türüne bakıp farklı bir hesap yapar', 'Ona da size() diye sorar', 'Onu atlar'], answer: 1, why: 'Dosya ile klasör aynı arayüzü sağlar. Klasör bu yüzden içindekinin türünü bilmek zorunda kalmaz.' },
    { question: 'Yapıya kısayol türü ekleniyor, boyutu 0. Düzeltilmiş kodda ne değişir?', options: ['Yalnızca yeni bir Shortcut sınıfı eklenir', 'Folder içindeki toplama değişir', 'Boyutu soran bütün ekranlar değişir'], answer: 0, why: 'Shortcut, Item arayüzünü sağlar ve 0 döndürür. Folder yine aynı soruyu sorar.' },
    { question: 'Hangisi Composite için iyi bir adaydır?', options: ['Sıralı bir fiyat listesi', 'Tek bir ayar dosyası', 'Alt menüleri olan bir menü'], answer: 2, why: 'Alt menü de bir menüdür. İç içe geçen bu yapı bir ağaçtır.' },
  ],
  further: [{ label: 'Refactoring Guru: Composite', url: 'https://refactoring.guru/design-patterns/composite' }],
};

export const facade: Lesson = {
  problem: 'Otelden çıkışta üç şey olmalı: hesap kapanır, oda kartı devre dışı kalır, temizlik istenir. Bu adımları önce resepsiyon ekranı yazdı, sonra mobil uygulama kendisi için yeniden yazdı ve kartı unuttu. Uygulamadan çıkış yapan misafirin kartı odayı hâlâ açıyor.',
  idea: [
    'Adımlar tek bir sınıfa, burada Hotel’e taşınır. Resepsiyon ve mobil uygulama yalnızca checkOut(oda) der.',
    'Yeni bir adım gelirse, örneğin otopark kartını kapatmak, tek bir yere yazılır ve bütün ekranlar onu kazanır.',
    'Facade arkadaki sınıfları yasaklamaz. Temizlik ekibinin ekranı Cleaning’i doğrudan kullanabilir. Facade yalnızca en sık gereken yolu kolaylaştırır.',
    'Adapter ile karıştırma. Adapter var olan bir arayüzü başka bir arayüze uydurur. Facade ise birçok parçanın önüne yeni ve daha basit bir arayüz koyar.',
  ],
  bad: 'Çıkış adımları iki ekranda ayrı ayrı yazılı. Biri kartı kapatmayı unutmuş.',
  good: 'Adımlar yalnızca Hotel’de. İki ekran da aynı metodu çağırıyor.',
  avoidWhen: [
    'Arkada tek bir sınıf varsa facade yalnızca çağrıyı aktaran boş bir kat olur.',
    'Facade’e her yeni iş ekleniyorsa bir süre sonra God Object’e dönüşür. Konulara göre birkaç küçük facade daha iyidir.',
    'Her kullananın adımları gerçekten farklıysa tek kapı, seçenek parametreleriyle dolup taşar.',
  ],
  quiz: [
    { question: 'Çıkışa “otopark kartını kapat” adımı ekleniyor. Düzeltilmiş kodda nereyi değiştirirsin?', options: ['Resepsiyonu ve mobil uygulamayı', 'Yalnızca Hotel’i', 'Bill sınıfını'], answer: 1, why: 'Adımlar yalnızca Hotel’de yazılı. Ekranlar aynı metodu çağırmaya devam eder.' },
    { question: 'Temizlik ekibinin ekranı Cleaning’i doğrudan çağırıyor. Bu yanlış mı?', options: ['Evet, her şey facade’den geçmeli', 'Evet, Cleaning gizli olmalı', 'Hayır, facade bir kolaylıktır, yasak değildir'], answer: 2, why: 'Facade ortak yolu basitleştirir. Tek bir parçaya ihtiyacı olan onu doğrudan kullanabilir.' },
    { question: 'Facade ile Adapter arasındaki fark nedir?', options: ['Facade birçok parçaya basit bir giriş açar, Adapter bir arayüzü başkasına uydurur', 'Facade yalnızca web içindir', 'Fark yoktur'], answer: 0, why: 'Adapter uyumsuzluğu çözer, Facade karmaşıklığı gizler.' },
  ],
  further: [{ label: 'Refactoring Guru: Facade', url: 'https://refactoring.guru/design-patterns/facade' }],
};

export const proxy: Lesson = {
  problem: 'E-posta uygulaman ekleri listeliyor. Her ek, nesnesi kurulurken sunucudan iniyor. Kullanıcı yalnızca plan.pdf dosyasına bakacaktı ama 900 MB’lık film de indi ve mobil verisi bitti.',
  idea: [
    'E-posta, dosyanın kendisi yerine LazyFile alır. LazyFile dosyanın adını bilir, indirmeyi ilk open() çağrısına bırakır ve inen dosyayı saklar.',
    'E-posta aradaki farkı görmez, çünkü ikisi de Attachment arayüzünü sağlar. Bu yüzden vekil sonradan eklenebilir.',
    'Vekilin görevi yalnızca geciktirmek olmayabilir. İzin denetleyen, sonucu önbellekte tutan veya uzaktaki bir servisle konuşan vekiller de vardır.',
    'Decorator’a çok benzer, ikisi de aynı arayüzle sarar. Decorator davranış ekler ve onu dışarıdaki kod seçip üst üste koyar. Proxy ise asıl nesneye erişimi yönetir, çoğu zaman onu kendisi kurar.',
  ],
  bad: 'Ek, nesne kurulduğu anda iniyor. Listeyi göstermek bile bütün dosyaları indirtiyor.',
  good: 'Vekil yalnızca adı biliyor. Dosya ilk açılışta, bir kez iniyor.',
  avoidWhen: [
    'Asıl nesneyi kurmak ucuzsa ve her zaman kullanılıyorsa vekil yalnızca fazladan bir kattır.',
    'Gecikmenin ne zaman olacağı önemliyse dikkat et. İndirme artık açılışta başlar, kullanıcı orada bekler ve hata da orada çıkar.',
    'Birden fazla thread aynı anda açabiliyorsa örnekteki kontrol yetmez, dilin güvenli aracını kullan.',
  ],
  quiz: [
    { question: 'E-posta kodu neden LazyFile kullandığını fark etmez?', options: ['LazyFile daha hızlı olduğu için', 'LazyFile, ServerFile’ın bir kopyası olduğu için', 'İkisi de aynı arayüzü sağladığı için'], answer: 2, why: 'Mail yalnızca Attachment’ı tanır. Arkasında asıl dosya mı vekil mi var, bilmez.' },
    { question: 'plan.pdf iki kez açılıyor. Düzeltilmiş kodda kaç kez iner?', options: ['Bir', 'İki', 'Hiç'], answer: 0, why: 'LazyFile ilk açılışta inen dosyayı saklar, ikinci açılışta onu kullanır.' },
    { question: 'Hangisi bir proxy’dir?', options: ['Fotoğrafa çerçeve ekleyen sınıf', 'Raporu göstermeden önce kullanıcının iznine bakan, aynı arayüzlü sınıf', 'Mili kilometreye çeviren sınıf'], answer: 1, why: 'Erişimi yönetiyor. Çerçeve ekleyen Decorator, birim çeviren Adapter’dır.' },
  ],
  further: [{ label: 'Refactoring Guru: Proxy', url: 'https://refactoring.guru/design-patterns/proxy' }],
};

export const bridge: Lesson = {
  problem: 'Uygulamada iki tür mesaj ve üç kanal var. Her birleşim için ayrı bir sınıf yazılmış: AlarmSms, AlarmEmail, AlarmApp, ReminderSms, ReminderEmail. Altıncısı unutulmuş. Hatırlatmasını uygulama bildirimi olarak isteyen kullanıcıya hiçbir şey gelmedi.',
  idea: [
    'Burada birbirinden bağımsız iki soru var: ne söyleniyor ve nereden gönderiliyor? İkisini aynı sınıfa yazarsan sayılar çarpılır, ayırırsan toplanır.',
    'Mesaj, kanalı içinde taşır. Yeni bir kanal gelince mesajlara, yeni bir mesaj türü gelince kanallara dokunmazsın.',
    'Strategy’ye benzer, çünkü ikisi de bir nesneyi içeride tutar. Strategy’de tek bir işin kuralı değişir. Bridge’de iki taraf da kendi başına çeşitlenir.',
  ],
  bad: 'Her tür ile her kanal için ayrı sınıf var. Altı birleşimden biri unutulmuş ve bunu kimse fark etmiyor.',
  good: 'Türler ve kanallar ayrı. İki tür ve üç kanal, altı birleşimin hepsini kendiliğinden verir.',
  avoidWhen: [
    'Yalnızca bir taraf çeşitleniyorsa. Tek mesaj türün varsa kanalı değiştirebilmek yeter.',
    'İki taraf birbirine sıkı bağlıysa. Her birleşim özel davranış istiyorsa ayırmak bir şey kazandırmaz.',
  ],
  quiz: [
    { question: '4 mesaj türü ve 5 kanal var. Bridge ile kaç sınıf yazarsın?', options: ['20', '9', '5'], answer: 1, why: 'Dört tür ile beş kanal toplanır. Her birleşime sınıf yazsaydın 20 olurdu. Ortak arayüzleri saymadık.' },
    { question: 'Uygulamaya WhatsApp kanalı geliyor. Bridge ile ne değişir?', options: ['Her mesaj türüne bir WhatsApp sınıfı eklenir', 'Mesaj türleri WhatsApp’ı tanıyacak şekilde düzenlenir', 'Yalnızca yeni bir kanal sınıfı eklenir'], answer: 2, why: 'Mesajlar kanalın yalnızca deliver() metodunu bilir. Yeni kanal onlar için diğerleriyle aynıdır.' },
    { question: 'Hangisi Bridge için iyi bir işarettir?', options: ['Sınıf adlarının iki bağımsız özelliği birleştirmesi: PdfSalesReport, HtmlSalesReport, PdfStockReport', 'Bir sınıfın çok uzun olması', 'Başka bir kütüphanenin arayüzünün uymaması'], answer: 0, why: 'Biçim ve rapor konusu ayrı ayrı çeşitleniyor. Uymayan arayüz için Adapter kullanılır.' },
  ],
  further: [{ label: 'Refactoring Guru: Bridge', url: 'https://refactoring.guru/design-patterns/bridge' }],
};

export const flyweight: Lesson = {
  problem: 'Grup sohbetinde aynı kedi çıkartması 1000 kez gönderilmiş. Her mesaj 2 MB’lık resmi kendisi için yeniden yüklüyor. Toplam 2 GB ediyor ve telefon uygulamayı kapatıyor.',
  idea: [
    'Nesnenin bilgilerini ikiye ayır: herkes için aynı olanlar ve yalnızca ona özel olanlar. Burada resim ortak, gönderen özel.',
    'Ortak kısım bir kez oluşturulur ve bir havuzda durur. Mesajlar resmin kendisini değil, yerini tutar.',
    'Paylaşılan kısım hiç değişmemeli. Biri resmi değiştirirse aynı resmi kullanan bütün mesajlar değişir.',
  ],
  bad: 'Her çıkartma resmini kendisi yüklüyor. Ekranda aynı görünen 1000 resim, bellekte de 1000 kez duruyor.',
  good: 'Resim bir kez yükleniyor ve bütün çıkartmalar onu paylaşıyor. Mesajda yalnızca gönderen kalıyor.',
  avoidWhen: [
    'Nesne sayısı azsa. On çıkartma için havuz kurmak kodu boşuna karıştırır.',
    'Belleği ölçmediysen. Önce sorunun gerçekten tekrar eden veri olduğunu gör.',
  ],
  quiz: [
    { question: 'Çıkartmanın hangi bilgisi paylaşılmamalı?', options: ['Resmi', 'Gönderen kişi', 'Resmin genişliği'], answer: 1, why: 'Gönderen her mesajda farklıdır. Resim ve ölçüsü aynı çıkartma için hep aynıdır.' },
    { question: 'Paylaşılan nesne neden değişmez olmalı?', options: ['Bir yerde yapılan değişiklik onu kullanan herkeste görünür', 'Değişmez nesneler diske yazılamaz', 'Havuz yalnızca metin tutabilir'], answer: 0, why: 'Bir mesajda kediyi ters çevirirsen 1000 mesajdaki kedi de ters döner.' },
    { question: 'Flyweight ile Singleton arasındaki fark nedir?', options: ['Fark yoktur', 'Flyweight daha hızlıdır', 'Singleton tek nesnedir, Flyweight’te her farklı değer için bir paylaşılan nesne olur'], answer: 2, why: 'Kedi için bir resim, köpek için bir resim. Amaç tek nesne tutmak değil, tekrarı kaldırmaktır.' },
  ],
  further: [{ label: 'Refactoring Guru: Flyweight', url: 'https://refactoring.guru/design-patterns/flyweight' }],
};

export const chainOfResponsibility: Lesson = {
  problem: 'Şirkette ekip lideri 1.000, müdür 20.000, direktör 100.000 liraya kadar masraf onaylayabiliyor. Bütün sınırlar tek bir fonksiyonda duruyor. Müdürün satırına üst sınır yazılmamış, bu yüzden 50.000 liralık masrafı müdür onayladı ve direktör hiç görmedi.',
  idea: [
    'Her kişi zincirin bir halkasıdır. Yalnızca iki şey bilir: kendi sınırını ve kendinden sonrakini.',
    'İstek ilk halkaya verilir. Halka ya yanıtlar ya da bir sonrakine geçirir. İsteği gönderen, kimin yanıtlayacağını bilmez.',
    'Zincirin sonunu unutma. Kimse yanıtlamazsa ne olacağı belli olmalı. Buradaki örnek “nobody” döndürüyor.',
  ],
  bad: 'Bütün sınırlar ve sıraları tek fonksiyonda. İkinci koşul her şeyi yakalıyor, üçüncüye hiç gelinmiyor.',
  good: 'Herkes yalnızca kendi sınırına bakıyor. Sınırını aşan masraf kendiliğinden bir sonrakine gidiyor.',
  avoidWhen: [
    'Yanıtlayacak kişi baştan belliyse. Onu doğrudan çağırmak daha açıktır.',
    'Halkalar az ve hiç değişmiyorsa. Üç satırlık doğru bir if zinciri okumak daha kolaydır.',
  ],
  quiz: [
    { question: 'Zincirdeki müdür, direktör hakkında ne bilir?', options: ['Sınırını', 'Adını ve sınırını', 'Yalnızca kendinden sonra bir halka olduğunu'], answer: 2, why: 'Bu sayede araya yeni bir halka girdiğinde müdürün kodu değişmez.' },
    { question: 'Müdür ile direktör arasına bölge müdürü geliyor. Ne değişir?', options: ['Zincirin kurulduğu yer', 'Bütün halkaların kodu', 'Masrafı gönderen ekran'], answer: 0, why: 'Yeni halka araya bağlanır. Diğer halkalar ve gönderen aynı kalır.' },
    { question: 'Hangisi bu pattern’e benzer çalışır?', options: ['Fotoğrafa üst üste çerçeve ve tarih eklemek', 'Destek talebinin önce bota, çözülmezse temsilciye, o da çözemezse uzmana gitmesi', 'Bütün abonelere aynı anda haber vermek'], answer: 1, why: 'Talep, yanıtlayabilen birini bulana kadar ilerliyor. Çerçeve eklemek Decorator, haber vermek Observer’dır.' },
  ],
  further: [{ label: 'Refactoring Guru: Chain of Responsibility', url: 'https://refactoring.guru/design-patterns/chain-of-responsibility' }],
};

export const command: Lesson = {
  problem: 'Kullanıcı alışveriş listesinden sütü yanlışlıkla sildi ve geri al’a bastı. Hiçbir şey olmadı. Geri alma kodu yalnızca son eklenen maddeyi biliyordu, silme sonradan eklenmiş ve burası unutulmuştu.',
  idea: [
    'Yapılan işi bir nesneye çevir. Remove nesnesi neyi, hangi sıradan sildiğini hatırlar. Bu yüzden onu geri koyabilir.',
    'Geçmiş, yapılmış komutların listesidir. Geri al denince sonuncuyu alır ve undo() der. Komutun ne iş yaptığını bilmesi gerekmez.',
    'İş nesne olunca başka şeyler de yapılabilir: sıraya koymak, sonra çalıştırmak, kayda geçirmek. Düğme ve klavye kısayolu da aynı komutu kullanabilir.',
  ],
  bad: 'Geri alma ayrı bir yerde ve yalnızca eklemeyi tanıyor. Her yeni işlem burada da hatırlanmak zorunda.',
  good: 'Her işlem kendi geri alınışını da taşıyor. Yeni işlem eklerken geçmişe dokunulmuyor.',
  avoidWhen: [
    'Geri alma, sıraya koyma veya kayıt gerekmiyorsa. Düz bir metot çağrısı yeterlidir.',
    'İşlemin geri dönüşü yoksa. Gönderilmiş bir e-posta undo() ile geri gelmez.',
  ],
  quiz: [
    { question: 'Remove komutu neden sırayı da hatırlıyor?', options: ['Daha hızlı silmek için', 'Geri alınınca maddeyi eski yerine koymak için', 'Listeyi alfabetik tutmak için'], answer: 1, why: 'Yalnızca adını bilseydi süt listenin sonuna eklenirdi, eski yerine değil.' },
    { question: 'Uygulamaya “maddeyi yeniden adlandır” işlemi geliyor. Command ile ne yaparsın?', options: ['run() ve undo() içeren bir Rename sınıfı eklerim', 'History sınıfına bir koşul eklerim', 'Add sınıfına yeniden adlandırmayı da eklerim'], answer: 0, why: 'History her komutu aynı şekilde kullanır. Yeni işlem yeni bir sınıftır.' },
    { question: 'Command ile Strategy arasındaki fark nedir?', options: ['Command yalnızca düğmelerde kullanılır', 'Strategy geri alınabilir, Command alınamaz', 'Strategy bir işin nasıl yapılacağını seçer, Command yapılacak işin kendisini saklar'], answer: 2, why: 'Komut saklanır, sıraya girer ve geri alınır. Strateji ise aynı iş için takılan bir kuraldır.' },
  ],
  further: [{ label: 'Refactoring Guru: Command', url: 'https://refactoring.guru/design-patterns/command' }],
};

export const state: Lesson = {
  problem: 'Sipariş kargoya verildi. Müşteri iptal düğmesine bastı, 900 lira iade edildi ve paket de kapıya geldi. Siparişte paid, shipped ve cancelled diye üç ayrı bayrak vardı. İptal kodunda shipped kontrolü unutulmuştu, bu yüzden sipariş aynı anda hem yolda hem iptaldi.',
  idea: [
    'Üç evet/hayır bayrağı sekiz birleşim eder ama gerçekte yalnızca birkaçı anlamlıdır. State’te sipariş her an tek bir durumdadır, anlamsız birleşim oluşamaz.',
    'Her durum bir sınıftır ve o durumda neyin mümkün olduğunu bilir. Shipped iptali reddeder, Paid ise parayı iade edip Cancelled durumuna geçer.',
    'Strategy’ye benzer, ikisinde de iş içerideki bir nesneye verilir. Strategy’yi dışarısı seçer. State’te ise durumlar birbirine kendisi geçer.',
  ],
  bad: 'Durum üç bayrağa dağılmış. Her metot hepsini doğru kontrol etmek zorunda, biri unutulunca para gidiyor.',
  good: 'Sipariş tek bir durumda. Kargodaki siparişin iptal isteğini Shipped durumu geri çeviriyor.',
  avoidWhen: [
    'İki üç durum varsa ve davranış neredeyse aynıysa. Tek bir alan ve kısa bir koşul yeter.',
    'Durumlar arasında geçiş yoksa. Yalnızca seçilen bir kural varsa Strategy daha uygundur.',
  ],
  quiz: [
    { question: 'Üç ayrı bayrak yerine tek bir durum tutmanın en büyük kazancı nedir?', options: ['Daha az bellek', 'Hem yolda hem iptal gibi anlamsız birleşimler oluşamaz', 'Metotların daha kısa adları olur'], answer: 1, why: 'Bayraklar birbirinden habersizdir. Tek durum olunca çelişki yazılamaz.' },
    { question: '“Teslim edildi” durumu geliyor ve bu durumda iade mümkün. State ile ne yaparsın?', options: ['Bütün metotlara delivered koşulu eklerim', 'Order sınıfına yeni bir bayrak eklerim', 'Delivered sınıfını yazar, Shipped’den ona geçiş eklerim'], answer: 2, why: 'Yeni durumun kuralları tek sınıfta toplanır. Yalnızca ona geçen durum değişir.' },
    { question: 'State ile Strategy arasındaki fark nedir?', options: ['State’te durumlar bir sonraki duruma kendisi geçebilir', 'Strategy yalnızca ödemede kullanılır', 'State tek sınıfla yazılır'], answer: 0, why: 'Stratejiler birbirini tanımaz. Durumlar ise sıradakinin hangisi olduğunu bilir.' },
  ],
  further: [{ label: 'Refactoring Guru: State', url: 'https://refactoring.guru/design-patterns/state' }],
};

export const templateMethod: Lesson = {
  problem: 'Telefonda yer açmak için fotoğraflar buluta kopyalanıp telefondan siliniyor. Hafıza kartı için yazılan sürüm, silmeden önce hepsinin kopyalandığını kontrol ediyordu. Bulut sürümünde bu adım unutuldu. Bağlantı koptu, 3 fotoğraftan 2’si kayboldu.',
  idea: [
    'İki sürümün adımları aynı: kopyala, kontrol et, sil. Değişen yalnızca kopyalama. Ortak sıra üst sınıfta bir kez yazılır.',
    'Alt sınıf yalnızca copy() adımını doldurur. Kontrol etmeyi unutamaz, çünkü o adımı yazan kendisi değildir.',
    'Factory Method, bunun özel bir hâlidir: alt sınıfa bırakılan adım bir nesne kurmaktır. Go ve Rust’ta sınıf kalıtımı yok. Aynı fikir orada arayüz veya trait ile yazılır.',
  ],
  bad: 'Her sürüm bütün adımları kendisi yazmış. Bulut sürümü kontrolü atlamış ve telefondaki fotoğrafları silmiş.',
  good: 'Sıra tek yerde. Kopya eksikse silme adımına hiç gelinmiyor, hangi sürüm olursa olsun.',
  avoidWhen: [
    'Sürümlerin adımları farklı sıradaysa. Ortak akışa sığdırmak için bayraklar eklemeye başlarsın.',
    'Çok sayıda adım alt sınıfa bırakılıyorsa. Küçük parçaları dışarıdan vermek, yani Strategy, daha rahat olur.',
  ],
  quiz: [
    { question: 'Template Method’da adımların sırasını kim belirler?', options: ['Üst sınıf', 'Alt sınıf', 'Metodu çağıran kod'], answer: 0, why: 'Alt sınıf yalnızca boş bırakılan adımları doldurur.' },
    { question: 'USB belleğe yedekleme geliyor. Ne yazarsın?', options: ['Kopyalama, kontrol ve silme adımlarının hepsini', 'Üst sınıfa USB koşulu', 'Yalnızca copy() adımını içeren bir alt sınıf'], answer: 2, why: 'Kontrol ve silme üst sınıftan hazır gelir.' },
    { question: 'Aynı işi kalıtım olmadan yapmak istersen ne kullanırsın?', options: ['Singleton', 'Değişen adımı dışarıdan verilen bir nesne, yani Strategy', 'Prototype'], answer: 1, why: 'Go örneği tam olarak bunu yapıyor: sıra bir fonksiyonda, kopyalayan dışarıdan geliyor.' },
  ],
  further: [{ label: 'Refactoring Guru: Template Method', url: 'https://refactoring.guru/design-patterns/template-method' }],
};

export const memento: Lesson = {
  problem: 'Oyuncu 7. bölümde, 350 altınla oyunu kaydetti. Yüklediğinde bölüm doğruydu ama altın 0’dı. Kayıt menüsü oyunun alanlarını tek tek kopyalıyordu. Altın oyuna sonradan eklendi, menüye eklemeyi kimse hatırlamadı.',
  idea: [
    'Neyin kaydedileceğini en iyi oyunun kendisi bilir. Kaydı o çıkarır, geri yüklemeyi de o yapar.',
    'Kayıt kapalı bir kutudur. Menü onu saklar, sıraya koyar, geri verir ama içine bakmaz. Böylece oyunun iç yapısı değişse de menü aynı kalır.',
    'Kayıt, alındığı andaki hâli korumalıdır. İçinde sonradan değişen bir liste varsa listenin kendisini değil, kopyasını sakla.',
  ],
  bad: 'Kayıt menüsü oyunun içini biliyor. Oyuna yeni bir alan gelince menü sessizce eksik kaydediyor.',
  good: 'Oyun kendi kaydını çıkarıyor. Menü yalnızca kayıtları tutuyor.',
  avoidWhen: [
    'Durum çok büyükse ve sık kaydediliyorsa. Her seferinde tam kopya almak belleği doldurur.',
    'Geri almak için yapılan işin tersini uygulamak kolaysa. O zaman Command daha hafiftir.',
  ],
  quiz: [
    { question: 'Kayıt menüsü, kaydın içinde ne olduğunu bilmeli mi?', options: ['Evet, yoksa saklayamaz', 'Hayır, yalnızca saklar ve geri verir', 'Yalnızca bölüm numarasını bilmeli'], answer: 1, why: 'İçini bilseydi oyundaki her yeni alan menüyü de değiştirirdi.' },
    { question: 'Oyuna çanta geliyor ve içinde bir eşya listesi var. save() ne yapmalı?', options: ['Listenin kopyasını saklamalı', 'Aynı listeyi kayda koymalı', 'Menüden listeyi istemeli'], answer: 0, why: 'Aynı liste paylaşılırsa kayıttan sonra alınan eşyalar eski kayda da girer.' },
    { question: 'Hangisi Memento yerine Command ile daha kolay çözülür?', options: ['Oyunu bir bölümün başına döndürmek', 'Ayarların tamamını eski hâline almak', 'Listeden silinen tek maddeyi geri koymak'], answer: 2, why: 'Tek maddeyi geri koymak için bütün listeyi saklamaya gerek yok, yapılan işin tersi yeter.' },
  ],
  further: [{ label: 'Refactoring Guru: Memento', url: 'https://refactoring.guru/design-patterns/memento' }],
};

export const mediator: Lesson = {
  problem: 'Evin elektriği 3500 watt kaldırıyor. Su ısıtıcısı çalışmadan önce fırının kapalı olduğuna bakıyordu. Sonra eve çamaşır makinesi geldi, ısıtıcı onu tanımıyordu. İkisi birlikte çalıştı, sigorta attı.',
  idea: [
    'Her cihaz diğerlerini tanırsa bağlantılar hızla artar: 3 cihazda 3, 10 cihazda 45 ikili. Yeni gelen cihazı hepsine öğretmek gerekir.',
    'Mediator ortaya girer. Cihaz yalnızca panoya sorar: “Çalışabilir miyim?” Toplamı bilen ve karar veren panodur.',
    'Observer’dan farkı, karar vermesidir. Observer olanı duyurur ve kimin ne yaptığıyla ilgilenmez. Mediator ise kimin ne yapacağını düzenler.',
  ],
  bad: 'Cihazlar birbirini tek tek tanıyor. Sonradan gelen çamaşır makinesi ısıtıcıya öğretilmemiş.',
  good: 'Cihazlar yalnızca panoyu tanıyor. Pano toplamı hesaplıyor ve ısıtıcıyı bekletiyor.',
  avoidWhen: [
    'Yalnızca iki nesne konuşuyorsa. Araya üçüncüsünü koymak işi uzatır.',
    'Bütün kurallar tek mediator’a yığılıyorsa. Zamanla God Object olur, konulara göre bölmek gerekir.',
  ],
  quiz: [
    { question: 'Eve klima geliyor. Mediator ile hangi cihazların kodu değişir?', options: ['Hepsi', 'Yalnızca su ısıtıcısı', 'Hiçbiri'], answer: 2, why: 'Klima da panoya sorar. Diğer cihazlar onun varlığından haberdar bile olmaz.' },
    { question: 'Mediator’ın en bilinen tehlikesi nedir?', options: ['Her kuralı toplayıp God Object’e dönüşmesi', 'Yalnızca bir cihazla çalışması', 'Cihazların birbirini tanımak zorunda kalması'], answer: 0, why: 'Karar vermek tek yerde toplandığı için o yer kolayca şişer.' },
    { question: 'Hangisi mediator gibi çalışır?', options: ['Bir gazetenin abonelerine gönderilmesi', 'Uçakların birbiriyle değil, kuleyle konuşup iniş sırası alması', 'Bir belgenin kopyalanması'], answer: 1, why: 'Kule sırayı belirler, uçaklar birbirini tanımaz. Gazete Observer’a, kopya Prototype’a benzer.' },
  ],
  further: [{ label: 'Refactoring Guru: Mediator', url: 'https://refactoring.guru/design-patterns/mediator' }],
};

export const iterator: Lesson = {
  problem: 'Doğum günü daveti rehberdeki herkese gidecekti. Rehber kişileri sayfa sayfa tutuyordu ve daveti yazan kişi bunu bilmiyordu. Kod yalnızca ilk sayfayı gezdi. 5 kişiden 3’ü davet almadı.',
  idea: [
    'Koleksiyonun içi sayfa, ağaç veya düz liste olabilir. Onu gezen kod bunu bilmemeli, yalnızca “sıradaki” demeli.',
    'Kaldığı yeri gezen nesne bilir: şu an hangi sayfadayım, kaçıncı kişideyim? Sayfa bitince sonrakine kendisi geçer.',
    'Çoğu dilde hazırdır: for döngüsü zaten iterator kullanır. Kendi koleksiyonuna bunu öğretirsen herkes onu sıradan bir liste gibi gezer.',
  ],
  bad: 'Gezen kod sayfaları bilmek zorunda. Yalnızca ilk sayfayı geziyor ve hata vermiyor.',
  good: 'Rehber kendini gezdiriyor. Davet kodu sayfalardan habersiz, herkese ulaşıyor.',
  avoidWhen: [
    'Elinde zaten düz bir liste varsa. Dilin kendi döngüsü yeterlidir, ayrı sınıf yazma.',
    'Gezerken koleksiyon değişecekse. Önce kopyasını al veya değişiklikleri sonraya bırak.',
  ],
  quiz: [
    { question: 'Hangi sayfada kalındığını kim bilmeli?', options: ['Daveti gönderen kod', 'Iterator', 'Davet edilen kişi'], answer: 1, why: 'Kalınan yer gezmenin ayrıntısıdır. Dışarıda durursa her döngü onu yeniden yazar.' },
    { question: 'Rehber artık kişileri sayfa yerine harflere göre tutuyor. Iterator varsa davet kodunda ne değişir?', options: ['Hiçbir şey', 'Döngünün içi', 'Harf sayısı eklenir'], answer: 0, why: 'Davet kodu yalnızca sıradaki kişiyi ister. İç düzen iterator’ın işidir.' },
    { question: 'Iterator’ın bir faydası da nedir?', options: ['Kişileri şifrelemesi', 'Listeyi kısaltması', 'Bütün sayfaları baştan yüklemeden, gerektikçe ilerleyebilmesi'], answer: 2, why: 'Sıradaki kişi istenince sonraki sayfa alınabilir. Aradığını ilk sayfada bulursan gerisi hiç yüklenmez.' },
  ],
  further: [{ label: 'Refactoring Guru: Iterator', url: 'https://refactoring.guru/design-patterns/iterator' }],
};

export const visitor: Lesson = {
  problem: 'Tarif uygulamasında tarif ekranda gösteriliyor ve sesli okunuyor. Tariflere sonradan alerji uyarısı eklendi. Ekrana eklendi ama sesli okuma unutuldu. Hata da çıkmadı, uyarı sessizce atlandı. Telefonu dinleyerek yemek yapan kişi fıstığı duymadı.',
  idea: [
    'Parça türleri adım, süre ve uyarı. İşler göstermek ve okumak. Her iş, bütün türler için ne yapacağını söylemek zorunda.',
    'Visitor bir iştir ve her tür için bir metodu vardır. Tür eklenince arayüze yeni metot gelir, onu yazmayan iş derlenmez.',
    'Bedeli de budur: yeni iş eklemek kolay, yeni tür eklemek bütün işleri açtırır. Rust’ta enum ve match, C++’ta variant aynı güvenceyi daha az kodla verir.',
  ],
  bad: 'Her iş türleri kendisi ayırıyor. Tanımadığı tür gelince sessizce atlıyor.',
  good: 'Reader her tür için ne diyeceğini yazmak zorunda. Alerji uyarısı atlanamıyor.',
  avoidWhen: [
    'Türler sık değişiyorsa. Her yeni tür bütün visitor’ları değiştirir.',
    'Tek bir iş varsa. Metodu parçaların kendisine yazmak daha basittir.',
  ],
  quiz: [
    { question: 'Tarifi yazdırılabilir dosyaya çevirme işi geliyor. Visitor ile ne yazarsın?', options: ['Step, Timer ve Allergy sınıflarına birer metot', 'Tek bir yeni visitor sınıfı', 'Yeni bir parça türü'], answer: 1, why: 'Yeni iş yeni bir visitor’dır. Parça sınıflarına dokunulmaz.' },
    { question: 'Tarife “video” parçası ekleniyor. Ne olur?', options: ['Hiçbir şey değişmez', 'Yalnızca Printer değişir', 'Bütün visitor’lara video metodu eklemek gerekir'], answer: 2, why: 'Pattern’in bedeli budur, ama aynı zamanda güvencesidir. Kimse videoyu unutamaz.' },
    { question: 'accept() metodu ne iş yapar?', options: ['Parça kendi türüne uyan visitor metodunu çağırır', 'Visitor’ın izni olup olmadığına bakar', 'Parçayı listeden siler'], answer: 0, why: 'Parça kendi türünü bilir. Böylece dışarıda tür kontrolü yapmaya gerek kalmaz.' },
  ],
  further: [{ label: 'Refactoring Guru: Visitor', url: 'https://refactoring.guru/design-patterns/visitor' }],
};

export const interpreter: Lesson = {
  problem: 'Fotoğraf uygulamasında etiketle arama var: “cat and sofa” yazınca ikisi de olan fotoğraflar geliyor. Kullanıcı “cat and not dog” yazdı ve sonuç boş çıktı. Kod yazıyı yalnızca “and” ile bölüyordu, “not dog” diye bir etiket aradı.',
  idea: [
    'Küçük bir dilin varsa her kuralını bir nesne yap: Tag, Not, And. Hepsi aynı soruyu yanıtlar: bu fotoğraf uyuyor mu?',
    'Kurallar iç içe girer. Not içine Tag, And içine Not koyabilirsin. Bu yapı Composite’in aynısıdır.',
    'Yazıyı kurallara çevirmek ayrı bir iştir, adı ayrıştırmadır (parsing). Pattern bununla ilgilenmez, kuralların nasıl çalıştığını anlatır.',
  ],
  bad: 'Arama dili bir yazı bölme işlemine sıkışmış. Yeni bir kelime gelince onu etiket sanıyor.',
  good: 'Her kural kendi sınıfında. “not” geldiğinde Not kuralı içindekinin tersini söylüyor.',
  avoidWhen: [
    'Dil büyüyorsa. Parantez, öncelik ve fonksiyon gerekiyorsa hazır bir ayrıştırıcı kullan.',
    'Seçenekler belliyse. Birkaç onay kutusu, yazılan bir dilden daha kolaydır.',
  ],
  quiz: [
    { question: '“cat and not dog” hangi yapıya çevrilir?', options: ['And(Tag(cat), Not(Tag(dog)))', 'Not(And(Tag(cat), Tag(dog)))', 'Tag(cat and not dog)'], answer: 0, why: '“not” yalnızca dog için geçerli. İkincisi kedi ile köpeğin birlikte olmadığı her fotoğrafı getirirdi.' },
    { question: 'Dile “or” geliyor. Kurallarda ne değişir?', options: ['Tag, Not ve And sınıfları', 'Hiçbir şey, kendiliğinden çalışır', 'Yeni bir Or sınıfı gelir, var olan kurallar aynı kalır'], answer: 2, why: 'Or da matches() sorusunu yanıtlar. Yazıyı çeviren kısmın da “or” kelimesini öğrenmesi gerekir.' },
    { question: 'Interpreter hangi pattern’in yapısını kullanır?', options: ['Singleton', 'Composite', 'Adapter'], answer: 1, why: 'Kurallar başka kuralları içinde taşır ve hepsi aynı arayüzü sağlar.' },
  ],
  further: [{ label: 'Refactoring Guru: tüm katalog (Interpreter’ı anlatmıyor)', url: 'https://refactoring.guru/design-patterns/catalog' }],
};

export const spaghettiCode: Lesson = {
  problem: 'Sinema bileti 100 lira. Üyeye 20, kuponu olana 10 lira indirim var. Hem üye hem kuponlu müşteri 70 lira ödemeliydi, 90 ödedi. Üyelik indirimi, “kupon yoksa” dalının içinde kalmıştı ve bunu iç içe altı koşulun arasında kimse görmedi.',
  idea: [
    'Adı, birbirine dolanmış makarnadan gelir: bir ucu çekersin, nereden çıkacağını bilemezsin. Bir günde olmaz, her istekte araya bir if daha eklenerek oluşur.',
    'Asıl sorun, birbirinden bağımsız kuralların iç içe girmesidir. Üyelik indirimi kupona bağlı değildi ama kodda onun altına yazılmıştı.',
    'Çözmek için önce bugünkü davranışı testlerle sabitle. Sonra her kuralı adıyla ayrı bir fonksiyona çıkar. İstenmeyen durumları en başta eleyip çıkmak da iç içe koşulları azaltır.',
  ],
  bad: 'Üç bağımsız kural iç içe girmiş. Kuponu olan üye, üyelik satırına hiç ulaşmıyor.',
  good: 'Her kural kendi fonksiyonunda. Toplam tek satırda okunuyor.',
  avoidWhen: [
    'Uzun ama düz bir fonksiyon spagetti değildir. Yukarıdan aşağı okunuyorsa bölmek zorunda değilsin.',
    'Bir kere çalışıp atılacak bir betik için düzenlemeye vakit harcama.',
  ],
  quiz: [
    { question: 'Spagetti kodun en belirgin işareti nedir?', options: ['Dosyada çok yorum olması', 'Bağımsız kuralların birbirinin içine yazılması', 'Fonksiyonun beş satırdan uzun olması'], answer: 1, why: 'Bir kuralı anlamak için diğerlerini de izlemek gerekiyorsa kod dolanmıştır.' },
    { question: 'Böyle bir fonksiyonu düzeltmeye nereden başlarsın?', options: ['Bugünkü davranışı testlerle sabitlemekten', 'Hepsini silip baştan yazmaktan', 'Değişken adlarını kısaltmaktan'], answer: 0, why: 'Test yoksa düzeltirken neyi bozduğunu göremezsin.' },
    { question: 'Kuralları ayrı fonksiyonlara çıkarmanın kazancı nedir?', options: ['Program her zaman hızlanır', 'Kod satırı kesinlikle azalır', 'Her kural tek başına okunur ve test edilir'], answer: 2, why: 'Üyelik indirimini kuponu düşünmeden deneyebilirsin.' },
  ],
  further: [
    { label: 'Refactoring Guru: Long Method', url: 'https://refactoring.guru/smells/long-method' },
    { label: 'Refactoring Guru: Replace Nested Conditional with Guard Clauses', url: 'https://refactoring.guru/replace-nested-conditional-with-guard-clauses' },
  ],
};

export const goldenHammer: Lesson = {
  problem: 'Ekip metin kontrollerini regex ile yapmayı çok iyi biliyordu. Randevu tarihini de regex ile kontrol etti. Regex yazının biçimine bakar, takvimi bilmez. 31.02.2026 biçim olarak doğruydu ve randevu olmayan bir güne kaydedildi.',
  idea: [
    'Elinde tek alet çekiçse her şey çivi gibi görünür. İyi bildiğin araç her sorunun aracı değildir.',
    'Bu tuzağa genellikle başarılı bir işten sonra düşülür: aynı veritabanı, aynı framework, aynı pattern her yere uygulanır. Bu uygulamadaki pattern’ler de buna dâhil.',
    'Araca değil soruna bak. “Bu işi zaten bilen bir şey var mı?” diye sor. Tarihi, dilin kendi tarih türü bilir.',
  ],
  bad: 'Tarih, yazı gibi kontrol ediliyor. Biçim doğru olduğu için 31 Şubat geçiyor.',
  good: 'Tarihi, takvimi bilen kod kontrol ediyor. Olmayan gün reddediliyor.',
  avoidWhen: [
    'Bildiğin araç işi gerçekten çözüyorsa. Yalnızca yenisini denemek için değiştirmek de ayrı bir tuzaktır.',
    'Farkın önemi yoksa. Küçük bir iç araçta ekibin bildiği yol yeterli olabilir.',
  ],
  quiz: [
    { question: 'Regex burada neden yetmedi?', options: ['Yavaş olduğu için', 'Yanlış yazıldığı için', 'Biçimi kontrol eder, takvimi bilmez'], answer: 2, why: 'Hangi ayın kaç gün olduğunu bilmek yazı biçimiyle ilgili değildir.' },
    { question: 'Hangisi golden hammer’dır?', options: ['Üç satırlık bir hesap için Factory, Strategy ve Observer kurmak', 'Listeyi sıralamak için dilin sıralama fonksiyonunu kullanmak', 'Tarih için tarih kütüphanesi kullanmak'], answer: 0, why: 'Yeni öğrenilen pattern’ler de çekice dönüşebilir. Önce sorun, sonra pattern.' },
    { question: 'Bu tuzaktan nasıl korunursun?', options: ['Her projede yeni bir dil kullanarak', 'Aracı seçmeden önce sorunu ve en az bir başka seçeneği yazarak', 'Hiç hazır araç kullanmayarak'], answer: 1, why: 'İkinci bir seçenek yazmak, alışkanlıkla değil karşılaştırarak seçmeni sağlar.' },
  ],
  further: [{ label: 'Refactoring Guru: Criticism of Patterns', url: 'https://refactoring.guru/design-patterns/criticism' }],
};

export const lavaFlow: Lesson = {
  problem: 'Kodda “2019’dan kalma, dokunmayın” diyen bir satır vardı. Ne işe yaradığını bilen kalmamıştı, silmeye kimse cesaret edemedi. Bir müşteri internette eski PARTY19 kuponunu buldu ve yıllar önce biten kampanyadan yarı fiyata alışveriş yaptı.',
  idea: [
    'Lav akarken sıcaktır, sonra donup taş olur. Aceleyle yazılan deneme kodu da projede donup kalır. Zamanla kimse neden orada olduğunu bilmez.',
    'Ölü kod zararsız görünür ama okunur, derlenir, taşınır ve bazen buradaki gibi hâlâ çalışır.',
    'Silmek geri dönülmez değildir, eski hâli git’te durur. Emin değilsen önce kullanılıp kullanılmadığını ölç, sonra küçük bir PR ile kaldır.',
  ],
  bad: 'Eski kampanya kodu korkudan silinmemiş. Kupon hâlâ geçiyor.',
  good: 'Yalnızca bugünkü kuponlar var ve her birinin bitiş tarihi belli. Eskisi git geçmişinde.',
  avoidWhen: [
    'Garip görünen kod her zaman ölü değildir. Yılda bir çalışan bir rapor da olabilir, önce ölç.',
    'Neden orada olduğunu açıklayan bir yorumu veya testi varsa. O kod donmuş değil, belgelenmiştir.',
  ],
  quiz: [
    { question: 'Yoruma alınmış eski kodu ne yaparsın?', options: ['Silerim, gerekirse git’ten bulurum', 'Lazım olur diye bırakırım', 'Başka bir dosyaya taşırım'], answer: 0, why: 'Yorumdaki kod test edilmez ve hızla eskir. Geçmişi saklamak git’in işidir.' },
    { question: 'Kullanılıp kullanılmadığından emin olmadığın bir fonksiyon buldun. İlk adım?', options: ['Hemen silmek', 'Üstüne “dokunmayın” yazmak', 'Kimin çağırdığını aramak ve gerekirse kayıt tutup izlemek'], answer: 2, why: 'Karar bilgiyle verilir. “Dokunmayın” notu lavı bir kat daha kalınlaştırır.' },
    { question: 'Yeni bir kampanya kodunun lava dönüşmesini ne önler?', options: ['Uzun bir isim', 'Bitiş tarihi koymak ve o gün silmek', 'Ayrı bir sınıfa yazmak'], answer: 1, why: 'Geçici kodun ne zaman gideceği baştan belli olursa unutulmaz.' },
  ],
  further: [{ label: 'Refactoring Guru: Dead Code', url: 'https://refactoring.guru/smells/dead-code' }],
};

export const copyPasteProgramming: Lesson = {
  problem: 'Ücretsiz kargo sınırı 500 liraydı ve hesap iki sayfaya kopyalanmıştı. Sınır 750’ye çıktı, yalnızca sepet sayfası değişti. 600 liralık alışverişte sepet “kargo 40 lira” dedi, ödeme sayfası kargo almadı.',
  idea: [
    'Kopyalamak o an hızlıdır. Bedeli ilk değişiklikte ödenir: bütün kopyaları bulman gerekir ve hiçbiri diğerlerinin varlığını söylemez.',
    'Kopyalanan asıl şey satırlar değil, bilgidir. “Kargo kaç liradan sonra ücretsiz?” sorusunun tek bir cevabı ve tek bir yeri olmalı.',
    'Birbirine benzeyen her kod tekrar değildir. İki satır bugün aynı ama farklı nedenlerle değişiyorsa birleştirmek onları birbirine kilitler.',
  ],
  bad: 'Aynı kural iki sayfada yazılı. Biri değişti, diğeri eski sınırda kaldı.',
  good: 'Kural tek fonksiyonda. Sınır değişince iki sayfa da aynı anda değişiyor.',
  avoidWhen: [
    'İki kod yalnızca tesadüfen benziyorsa. Farklı kişilerin isteğiyle değişen kuralları ayrı tut.',
    'Ortak yapının ne olacağı henüz belli değilse. Üçüncü tekrarı beklemek çoğu zaman daha iyi bir çözüm gösterir.',
  ],
  quiz: [
    { question: 'Kopyalanan kodun asıl bedeli ne zaman ortaya çıkar?', options: ['Kural değiştiğinde', 'Kod yazılırken', 'Program açılırken'], answer: 0, why: 'Bir kopya unutulur ve uygulamanın iki yeri farklı cevap verir.' },
    { question: 'Hangisini birleştirmemelisin?', options: ['Aynı kargo kuralının iki kopyasını', 'Aynı KDV hesabının üç kopyasını', 'Bugün ikisi de 18 olan yaş sınırı ve ekran boşluğunu'], answer: 2, why: 'Sayılar aynı ama anlamları farklı. Birini değiştirmek diğerini bozar.' },
    { question: 'Kopyaları birleştirmeden önce ne yaparsın?', options: ['Hepsini silerim', 'Aralarında fark var mı diye karşılaştırırım', 'Yalnızca en uzununu bırakırım'], answer: 1, why: 'Kopyalar zamanla ayrışır. Küçük bir fark bilerek yapılmış veya bir hata olabilir.' },
  ],
  further: [{ label: 'Refactoring Guru: Duplicate Code', url: 'https://refactoring.guru/smells/duplicate-code' }],
};

export const singletonAddiction: Lesson = {
  problem: 'Uygulamada her yerden erişilen tek bir “şu anki kullanıcı” vardı. Ada iş grubuna bir mesaj yazdı. Mesaj yüklenirken aynı bilgisayarda Deniz giriş yaptı. Mesaj, gönderildiği andaki kullanıcıya baktı ve Deniz’in adıyla gitti.',
  idea: [
    'Singleton’a her yerden ulaşılır, bu yüzden parametre geçirmekten kolay gelir. Biri yetmez, ikincisi, onuncusu eklenir.',
    'Zararı gizli bağımlılıktır. send(text) imzasına bakınca kullanıcıya bağlı olduğunu göremezsin. Değeri de başka herhangi bir yer değiştirebilir.',
    'Çözüm sıradandır: ihtiyacın olanı constructor’dan veya parametreden al. Nesneyi programın başında bir kez oluşturup vermek, tek olmasını da sağlar.',
  ],
  bad: 'Mesaj, kullanıcıyı gizlice ortak bir yerden okuyor. O arada kullanıcı değişince yanlış isimle gidiyor.',
  good: 'Sohbet kime ait olduğunu baştan biliyor. Başkasının giriş yapması onu etkilemiyor.',
  avoidWhen: [
    'Gerçekten değişmeyen bir değer her yerden okunabilir. Pi sayısını parametre olarak taşımak gereksizdir.',
    'Kayıt tutma gibi programın sonucunu etkilemeyen işlerde ortak bir nesne çoğu ekipte kabul görür.',
  ],
  quiz: [
    { question: 'Her yerden erişilen değişken bir nesnenin en büyük zararı nedir?', options: ['Bellekte yer kaplaması', 'Fonksiyonun neye bağlı olduğunun görünmemesi', 'Adının uzun olması'], answer: 1, why: 'İmzada görünmeyen bağımlılık, okuyan için sürpriz, test eden için engeldir.' },
    { question: 'Mesaj hatasını en sağlam hangisi çözer?', options: ['Göndermeden önce biraz beklemek', 'Session’a ikinci bir alan eklemek', 'Kullanıcıyı Chat’e baştan vermek'], answer: 2, why: 'Mesajın sahibi oluştuğu anda bellidir. Sonradan ortak bir yere bakmaya gerek kalmaz.' },
    { question: 'Tek bir veritabanı bağlantısı istiyorsun. Singleton şart mı?', options: ['Hayır, başta bir kez oluşturup ihtiyacı olanlara veririm', 'Evet, başka yolu yok', 'Evet, bağlantı her zaman her yerden görünmeli'], answer: 0, why: 'Tek nesne olması ile her yerden ulaşılması ayrı şeylerdir. İhtiyacın olan yalnızca ilki.' },
  ],
  further: [{ label: 'Refactoring Guru: Singleton', url: 'https://refactoring.guru/design-patterns/singleton' }],
};

export const prematureOptimization: Lesson = {
  problem: 'Biri, bakiyeyi her seferinde toplamak yavaş olur diye sonucu sakladı. Kimse ölçmemişti, hesapta yalnızca birkaç hareket vardı. Yeni para gelince saklanan sonucu silmek unutuldu. Hesaba 500 lira yattı ama ekranda hâlâ 1.000 lira yazıyordu.',
  idea: [
    'Hızlandırmak bedava değildir. Saklanan her sonuç, güncel tutulması gereken ikinci bir gerçektir.',
    'Tahminler çoğu zaman yanılır. Programın zamanı genellikle beklemediğin küçük bir yerde geçer. Önce ölç, en yavaş yeri bul, yalnızca orayı değiştir.',
    'Sade kod sonradan hızlandırılabilir. Karmaşık kodu sonradan sadeleştirmek çok daha zordur.',
  ],
  bad: 'Ölçülmemiş bir yavaşlık için önbellek eklenmiş. Önbellek eskiyince bakiye yanlış görünüyor.',
  good: 'Bakiye her seferinde hareketlerden hesaplanıyor. Birkaç hareket için bu fark edilmez ve hep doğrudur.',
  avoidWhen: [
    'Ölçtün ve yavaş olduğunu gördün. O zaman hızlandırmak erken değildir.',
    'Baştan bilinen büyük kararlar. Milyonlarca kaydı tek tek sormamak iyi tasarımdır, erken optimizasyon değil.',
  ],
  quiz: [
    { question: 'Bir sayfanın yavaş olduğunu düşünüyorsun. İlk adım?', options: ['Her yere önbellek eklemek', 'Daha hızlı bir dile geçmek', 'Zamanın nerede geçtiğini ölçmek'], answer: 2, why: 'Ölçmeden hızlandırılan yer çoğu zaman yavaşlığın sebebi değildir.' },
    { question: 'Önbellek neden risklidir?', options: ['Asıl veri değişince eski sonucu göstermeye devam edebilir', 'Programın açılmasını engeller', 'Yalnızca sayılarla çalışır'], answer: 0, why: 'Artık iki yerde aynı bilgi var ve ikisini eşit tutmak senin işin.' },
    { question: 'Hangisi erken optimizasyon değildir?', options: ['Üç elemanlı listede özel bir sıralama yazmak', 'Ölçümde 4 saniye süren sorguya indeks eklemek', 'Belki lazım olur diye bakiyeyi saklamak'], answer: 1, why: 'Ölçülmüş ve hissedilen bir yavaşlık var. Değişikliğin işe yaradığı da tekrar ölçülebilir.' },
  ],
  further: [{ label: 'Refactoring Guru: Speculative Generality (yakın bir konu)', url: 'https://refactoring.guru/smells/speculative-generality' }],
};

export const anemicDomainModel: Lesson = {
  problem: '10 kişilik yoga dersine 11 kişi geldi. Telefonla kayıt alan kod, dersin dolu olup olmadığına bakıyordu. Sonradan yazılan internet kaydı bakmıyordu. YogaClass yalnızca bilgi tutuyordu, kendi kuralını bilmiyordu.',
  idea: [
    'Anemik, kansız demektir. Sınıfın verisi vardır ama davranışı yoktur, bütün kurallar onu kullanan servislere dağılmıştır.',
    'Kural verinin yanında durursa atlanamaz. YogaClass kişileri dışarıya açmaz, eklemenin tek yolu book() olur.',
    'Servisler yine olur: e-posta göndermek veya veritabanına yazmak onların işidir. “Ders dolu mu?” ise dersin kendi kuralıdır.',
  ],
  bad: 'Ders yalnızca veri. Kuralı her servis hatırlamak zorunda, internet kaydı unutmuş.',
  good: 'Kural dersin içinde. Hangi yoldan gelirse gelsin 11. kişi kabul edilmiyor.',
  avoidWhen: [
    'Veri yalnızca taşınıyorsa. Ekrandan sunucuya giden bir kaydın davranışa ihtiyacı yoktur.',
    'Uygulamada kural yoksa. Yalnızca kaydet ve göster yapan bir araçta düz veri yeterlidir.',
  ],
  quiz: [
    { question: 'YogaClass’taki people listesi neden dışarıya kapalı olmalı?', options: ['Listeyi daha hızlı yapmak için', 'Kuralı atlayıp doğrudan ekleyen kod yazılamasın diye', 'Bellekte daha az yer tutsun diye'], answer: 1, why: 'Liste açık kalırsa book() yalnızca bir öneri olur.' },
    { question: 'Hangisi YogaClass’ın içinde olmamalı?', options: ['Dersin dolu olup olmadığı', 'Aynı kişinin iki kez yazılamaması', 'Onay e-postasının gönderilmesi'], answer: 2, why: 'E-posta göndermek dersin kuralı değil, dış dünyayla ilgili bir iştir.' },
    { question: 'Anemik modelin en tipik işareti nedir?', options: ['Yalnızca get ve set metotları olan sınıflar ve kurallarla dolu servisler', 'Çok kısa sınıf adları', 'Sınıfın interface kullanması'], answer: 0, why: 'Veri bir yerde, onu koruyan kurallar başka yerlerdeyse biri er geç unutulur.' },
  ],
  further: [{ label: 'Refactoring Guru: Data Class', url: 'https://refactoring.guru/smells/data-class' }],
};

export const magicNumbers: Lesson = {
  problem: 'İade süresi 14 günden 30 güne çıkarıldı. Kodda ad verilmemiş 14’ler vardı, hepsi bul ve değiştir ile 30 yapıldı. Biri iade değil teslimat süresiydi. Müşteriler siparişlerinin 30 günde geleceğini gördü.',
  idea: [
    'Koddaki çıplak bir 14, neden 14 olduğunu söylemez. Yazan kişi bilir, altı ay sonra okuyan bilmez.',
    'Sayıya anlamını veren bir ad ver: RETURN_DAYS. Ad, sayının değerini değil amacını söylemeli. FOURTEEN bir şey kazandırmaz.',
    'Aynı değerde olan iki sayı aynı şey değildir. Anlamları farklıysa iki ayrı ad gerekir. Bu kural yazılar için de geçerlidir: kodun içindeki “A3” durumu da sihirli bir değerdir.',
  ],
  bad: 'Aynı görünen iki sayının anlamı farklıydı. Biri değişince diğeri de değişti.',
  good: 'Her sayının adı var. İade süresi değişince teslimat yerinde kalıyor.',
  avoidWhen: [
    'Anlamı yanında belli olan sayılar. Bir listede 0 ilk eleman, yüzde hesabında 100 herkesin bildiği sayılardır.',
    'Testlerdeki örnek değerler. Orada sayının kendisini görmek okumayı kolaylaştırır.',
  ],
  quiz: [
    { question: 'Hangisi daha iyi bir ad?', options: ['THIRTY = 30', 'RETURN_DAYS = 30', 'N = 30'], answer: 1, why: 'Ad amacı anlatmalı. Süre 45’e çıkarsa THIRTY adı yalan söylemeye başlar.' },
    { question: 'İade ve teslimat süresi ikisi de 14 gün olsaydı tek sabit yeter miydi?', options: ['Hayır, anlamları farklı, ayrı ayrı değişebilirler', 'Evet, aynı sayı', 'Evet, dosya kısalır'], answer: 0, why: 'Bugün eşit olmaları tesadüf. Tek ad onları birbirine bağlardı.' },
    { question: 'Hangisi sihirli sayı sayılmaz?', options: ['if (status == 7)', 'wait(86400)', 'items[0]'], answer: 2, why: 'Listenin ilk elemanı herkesçe bilinir. 7 ve 86400 ise açıklama ister.' },
  ],
  further: [{ label: 'Refactoring Guru: Replace Magic Number with Symbolic Constant', url: 'https://refactoring.guru/replace-magic-number-with-symbolic-constant' }],
};
