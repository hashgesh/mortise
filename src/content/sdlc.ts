import type { Lesson, SortExercise } from './types';

interface Phase { lesson: Lesson; sort: SortExercise }

export const requirements: Phase = {
  lesson: {
    problem: 'Lokanta “iptal düğmesi olsun” dedi, ekip aynı gün yaptı. Ertesi hafta fırındaki pizzalar iptal edilmeye başladı. Kimse “ne zamana kadar iptal edilebilsin?” diye sormamıştı.',
    idea: [
      'Gereksinim, yazılımın ne yapması gerektiğini anlatan cümledir. İyi bir gereksinim kimin, neyi, hangi durumda yapabildiğini söyler. Nasıl yapılacağını söylemez.',
      'İnsanlar çoğu zaman ihtiyacı değil, akıllarına gelen çözümü anlatır: “Buraya bir düğme koyun.” Neden istediklerini sor. Altından bambaşka bir ihtiyaç çıkabilir.',
      'Yazdığın cümleyi bitince deneyebilmelisin. “Hızlı olsun” denenemez. “Arama 1 saniyede sonuç versin” denenir.',
    ],
    avoidWhen: [
      'Geri dönmesi kolay, küçük işler. Bir yazım hatası için belge yazmak gerekmez, konuşmak yeter.',
      'Kimsenin ne istediğini henüz bilmediği yeni fikirler. Uzun liste yerine küçük bir deneme yapıp göstermek daha çok şey öğretir.',
    ],
    quiz: [
      { question: '“Rapor ekranı kullanışlı olsun.” Bu cümlenin sorunu ne?', options: ['Çok kısa', 'Bitince olup olmadığı denenemez', 'Teknik ayrıntı içermiyor'], answer: 1, why: '“Kullanışlı” herkes için başka bir şey. Kim, hangi işi, ne kadar sürede yapabilmeli?' },
      { question: 'Müşteri “Excel’e aktarma düğmesi istiyorum” dedi. İlk ne sorarsın?', options: ['Düğme ne renk olsun?', 'Hangi Excel sürümü?', 'O dosyayla ne yapacaksın?'], answer: 2, why: 'Belki her ay müdürüne tek bir toplam gönderiyor. O zaman ihtiyaç dosya değil, kendiliğinden giden bir özet.' },
      { question: 'Gereksinimleri ne zaman bir daha konuşmazsın?', options: ['Kod yazılmaya başlayınca', 'Müşteri onaylayınca', 'Böyle bir an yok'], answer: 2, why: 'Kullananlar yazılımı gördükçe yeni şeyler fark eder. Önemli olan değişikliğin erken ve ucuzken duyulması.' },
    ],
    further: [],
  },
  sort: {
    title: 'Kütüphane uygulaması',
    brief: 'Mahalle kütüphanesi bir uygulama istiyor. Görüşmede aldığın notlar bunlar. Hangisini olduğu gibi yazıp yapmaya başlayabilirsin, hangisi için önce soru sormalısın?',
    bins: [
      { id: 'clear', name: 'Yazılabilir', help: 'Kimin neyi, hangi durumda yapacağı belli. Bitince denenebilir.' },
      { id: 'ask', name: 'Önce sor', help: 'İhtiyaç var ama sınırı belli değil. İki kişi iki farklı şey anlar.' },
      { id: 'solution', name: 'Nedenini sor', help: 'Bu bir çözüm. Altındaki ihtiyaç söylenmemiş.' },
    ],
    cards: [
      { text: 'Bir üye aynı anda en fazla 5 kitap alabilir.', bin: 'clear', why: 'Kişi, sınır ve durum belli. 6. kitabı vermeyi deneyerek kontrol edersin.' },
      { text: 'Arama hızlı olsun.', bin: 'ask', why: 'Kaç saniye, kaç kitap içinde? Sayı olmadan bittiğini söyleyemezsin.' },
      { text: 'Ana sayfaya kırmızı bir düğme koyun.', bin: 'solution', why: 'Belki geciken kitapları gözden kaçırıyorlar. Asıl ihtiyaç düğme olmayabilir.' },
      { text: 'Beklenen kitap geri gelince sıradaki üyeye bildirim gider.', bin: 'clear', why: 'Ne zaman, kime, ne olacağı yazıyor.' },
      { text: 'Geç getirenlere uygun bir ceza kesilsin.', bin: 'ask', why: '“Uygun” kaç gün, kaç lira? Bunu sen değil kütüphane belirler.' },
      { text: 'Kayıtlar Excel’deki gibi bir tabloda dursun.', bin: 'solution', why: 'Alıştıkları şeyi söylüyorlar. Tabloda ne yaptıklarını öğren: sıralama mı, toplama mı?' },
    ],
    change: {
      request: 'Kütüphaneci telefonla üç şey daha söyledi.',
      detail: 'Yeni notları da aynı şekilde ayır.',
      cards: [
        { text: 'Çocuklar bazı kitapları görmesin.', bin: 'ask', why: 'Kaç yaşına kadar çocuk, hangi kitaplar, kim işaretleyecek?' },
        { text: 'Üye kartı okutulunca elindeki kitaplar 2 saniye içinde listelenir.', bin: 'clear', why: 'Olay, sonuç ve süre belli. Kronometreyle bile denenir.' },
        { text: 'Yapay zekâ ekleyin, herkeste var.', bin: 'solution', why: 'Hangi işi kolaylaştıracağı söylenmemiş. İhtiyaç bulunmadan yapılacak bir şey yok.' },
      ],
    },
    debrief: {
      title: 'En ucuz hata, yazılmadan yakalanan hatadır',
      paragraphs: [
        'Yanlış anlaşılan bir cümleyi görüşmede düzeltmek bir soru sürer. Aynı yanlış yayından sonra kod, test ve kullanıcı güveni demektir.',
        '“Nedenini sor” dediklerin kötü istek değil. İnsanlar ihtiyacını çözümle anlatır, onu geri çevirmek senin işin.',
      ],
    },
  },
};

export const planning: Phase = {
  lesson: {
    problem: 'Okul, sınav sonuçlarını saat 10.00’da açıkladı. Sayfa, sonucu göstermeden önce her öğrenciye e-posta göndermeyi bekliyordu. Bin kişi aynı anda girince posta tıkandı, site de onunla birlikte durdu.',
    idea: [
      'Tasarım, kod yazmadan önce parçaları ve aralarındaki bağları kararlaştırmaktır. Şu soruya cevap verir: bir parça yavaşlar veya bozulursa kim etkilenir?',
      'Her şeye baştan karar vermen gerekmez. Sonradan değiştirmesi pahalı olanlara şimdi karar ver: veriler nasıl saklanacak, kim neyi görebilecek, parçalar nasıl konuşacak? Gerisi bekleyebilir.',
      'Bir kâğıda çizilmiş birkaç kutu ve ok çoğu zaman yeter. Çizerken “burası çökerse?” diye sormak, sorunu ortaya çıkarır.',
    ],
    avoidWhen: [
      'Küçük ve benzeri daha önce yapılmış işler. Var olan düzene uymak ayrı bir tasarımdan iyidir.',
      'Bilmediğin bir konuyu masada çözmeye çalıştığında. Bir günlük küçük bir deneme, bir haftalık çizimden çok şey söyler.',
    ],
    quiz: [
      { question: 'Hangisine kod yazmadan önce karar vermek en önemli?', options: ['Düğmelerin rengi', 'Hasta kayıtlarını kimin görebileceği', 'Menünün sırası'], answer: 1, why: 'Yetki her ekrana ve her kayda dokunur. Sonradan eklemek bütün uygulamayı gezmek demektir.' },
      { question: 'Sonuç sayfası, posta gönderimini bekliyor. Nasıl düzeltirsin?', options: ['Postayı sıraya koyar, sayfayı hemen gösteririm', 'Daha hızlı posta programı alırım', 'Öğrencilere sırayla girmelerini söylerim'], answer: 0, why: 'İki iş birbirinden ayrılınca posta yavaşlasa da sonuçlar görünür.' },
      { question: 'İyi bir tasarım belgesi en az neyi anlatmalı?', options: ['Bütün sınıfları ve metotları', 'Kullanılan renkleri', 'Neye, neden karar verildiğini'], answer: 2, why: 'Sınıflar koddan okunur. Koddan okunamayan şey, neden bu yolun seçildiğidir.' },
    ],
    further: [],
  },
  sort: {
    title: 'Hastane randevusu',
    brief: 'Randevu uygulamasına başlıyorsunuz. Masada bir sürü soru var, hepsine bugün karar verilemez. Hangileri yanlış olursa sonradan değiştirmek çok pahalı, hangileri bekleyebilir?',
    bins: [
      { id: 'now', name: 'Şimdi karar ver', help: 'Bütün kayıtlara veya parçalara dokunur. Sonradan değiştirmek pahalı.' },
      { id: 'later', name: 'Sonraya bırak', help: 'Tek yerde durur. Kullananları gördükten sonra kolayca değişir.' },
    ],
    cards: [
      { text: 'Bir hastanın kayıtlarını kimler görebilir?', bin: 'now', why: 'Yetki her ekranı etkiler. Yanlışı ayrıca kişisel bilgilerin sızması demektir.' },
      { text: 'Randevu düğmesi hangi renk olsun?', bin: 'later', why: 'Tek bir yerde değişir.' },
      { text: 'İnternet kesilince uygulama çalışmaya devam etmeli mi?', bin: 'now', why: 'Verinin nerede tutulduğunu ve nasıl eşitlendiğini baştan belirler.' },
      { text: 'Hatırlatma mesajında ne yazsın?', bin: 'later', why: 'Bir metin. Kullananların tepkisine göre her gün değişebilir.' },
      { text: 'Randevu, doktora mı yoksa odaya mı bağlı?', bin: 'now', why: 'Kayıtların şeklini belirler. Binlerce randevudan sonra değiştirmek zor.' },
      { text: 'Doktor listesi ada göre mi, bölüme göre mi sıralansın?', bin: 'later', why: 'Aynı veri, farklı sıralama. Kullananlara sorup değiştirirsin.' },
    ],
    change: {
      request: 'Hastane gelecek yıl iki şube daha açacak.',
      detail: 'Bu haber yeni sorular getirdi. Onları da ayır.',
      cards: [
        { text: 'Her kayıt hangi şubeye ait olduğunu bilecek mi?', bin: 'now', why: 'Şimdi bir alan eklemek kolay. Bir yıllık kaydın şubesini sonradan bulmak zor.' },
        { text: 'Şubelerin logosu nerede dursun?', bin: 'later', why: 'Görünüşle ilgili, tek yerde değişir.' },
        { text: 'İki şubeye giden hasta tek kişi mi sayılacak?', bin: 'now', why: 'Hayır dersen aynı kişinin iki dosyası olur. Sonradan birleştirmek hem zor hem tehlikeli.' },
      ],
    },
    debrief: {
      title: 'Tasarım, neyi bekletebileceğini de bilmektir',
      paragraphs: [
        'İkinci ve üçüncü şubeyi bugün yapmadın. Yalnızca onları imkânsız hâle getirecek kararlardan kaçındın.',
        'Bir kararı ertelemek unutmak değildir. “Şunu görünce karar vereceğiz” diye yazmak yeter.',
      ],
    },
  },
};

export const development: Phase = {
  lesson: {
    problem: 'Ada ve Can aynı ekran üzerinde üç hafta ayrı ayrı çalıştı. Kodları birleştirdikleri gün 214 satır çakıştı. Birini seçe seçe ilerlediler ve Kaydet düğmesi kayboldu. Kimse fark etmedi.',
    idea: [
      'Geliştirme, kararları çalışan koda çevirmektir. Zor yanı kod yazmak değil, aynı koda birçok kişinin dokunmasıdır.',
      'Küçük parçalar hâlinde çalış ve sık sık birleştir. Bir günlük iş çakışırsa beş dakikada çözülür, üç haftalık iş çakışırsa kimse neyin doğru olduğunu bilmez.',
      'Birleştirmeden önce başka biri değişikliği okusun. Buna kod incelemesi denir. Amacı hata avlamak kadar, kodu en az iki kişinin bilmesini sağlamaktır.',
    ],
    avoidWhen: [
      'Atılacak denemeler. Bir fikri görmek için yazılan ve silinecek kodu inceletmek vakit kaybıdır.',
      'Tek başına çalışıyorsan inceleyecek kimse olmayabilir. Küçük parçalar hâlinde kaydetmek o zaman da işe yarar.',
    ],
    quiz: [
      { question: 'Hangi değişikliği incelemek daha kolay ve daha faydalı?', options: ['2.000 satırlık tek değişiklik', '80 satırlık, tek bir iş yapan değişiklik', 'İkisi de aynı'], answer: 1, why: 'Büyük değişiklikte insanlar göz gezdirip onaylar. Küçüğü gerçekten okunur.' },
      { question: 'İncelemede girintiler ve boşluklar konuşulup duruyor. Ne yaparsın?', options: ['Daha dikkatli olmalarını isterim', 'İncelemeyi bırakırım', 'O işi kendiliğinden yapan bir araca veririm'], answer: 2, why: 'Makinenin yapabildiğini insana yaptırma. İnsan mantığa ve anlaşılırlığa baksın.' },
      { question: 'İncelemede kabul edilmeyen yorum hangisi?', options: ['“Bunu yazan hiçbir şey bilmiyor.”', '“Liste boşsa burası hata verir mi?”', '“Adı total yerine unpaid olabilir mi?”'], answer: 0, why: 'Yorum koda yapılır, kişiye değil. Soru sormak çoğu zaman en iyi yoldur.' },
    ],
    further: [],
  },
  sort: {
    title: 'Kod incelemesi',
    brief: 'Bir internet mağazasının ödeme değişikliğini inceliyorsun. Aklına gelenler bunlar. Hangisi birleştirmeyi durdurur, hangisi yalnızca öneridir, hangisini insan değil araç söylemeli?',
    bins: [
      { id: 'block', name: 'Önce düzelt', help: 'Yanlış çalışıyor veya zarar verir. Bu hâliyle birleşmemeli.' },
      { id: 'suggest', name: 'Öner', help: 'Çalışıyor ama daha iyi olabilir. Kararı yazana bırak.' },
      { id: 'tool', name: 'Araç söylesin', help: 'Görüş gerektirmez. Kendiliğinden denetlenebilir.' },
    ],
    cards: [
      { text: 'Kart numarası kayıt dosyasına yazılıyor.', bin: 'block', why: 'Kayıtları okuyan herkes kart numaralarını görür. Beklemez.' },
      { text: 'Bu iki satır ayrı bir fonksiyon olsa daha kolay okunur.', bin: 'suggest', why: 'Makul bir fikir ama kod doğru çalışıyor.' },
      { text: 'Girinti iki boşluk yerine dört boşluk.', bin: 'tool', why: 'Biçimlendirici kendisi düzeltir. Üzerinde konuşmaya değmez.' },
      { text: 'Sepet boşken ödeme sayfası hata veriyor.', bin: 'block', why: 'Gerçek bir kullanıcı bunu ilk gün yaşar.' },
      { text: 'Kullanılmayan bir import kalmış.', bin: 'tool', why: 'Kod denetleyen araçlar bunu her seferinde bulur, insan bazen kaçırır.' },
      { text: '“data” yerine “order” adı daha açıklayıcı.', bin: 'suggest', why: 'İyi bir öneri. Yalnız bunun için birleştirmeyi durdurma.' },
    ],
    change: {
      request: 'Cuma 17.00, kampanya yarın. Hızlıca onaylar mısın?',
      detail: 'Acele var. Şu üç yorumu da ayır. Acele, hangisinin yerini değiştirir?',
      cards: [
        { text: 'Düğmeye iki kez basınca para iki kez çekiliyor.', bin: 'block', why: 'Acele bunu daha da önemli yapar: kampanyada herkes aynı anda basacak.' },
        { text: 'Bu dosya ileride ikiye bölünebilir.', bin: 'suggest', why: 'Doğru ama yarını etkilemez. Not al, sonra yap.' },
        { text: 'Bir satır izin verilenden uzun.', bin: 'tool', why: 'Cuma 17.00’de de pazartesi 09.00’da da aracın işi.' },
      ],
    },
    debrief: {
      title: 'Her yorumun ağırlığı aynı değil',
      paragraphs: [
        'Yorumun başına “öneri:” yazmak bile yeter. Karşındaki neyi yapmak zorunda olduğunu anlar, tartışma kısalır.',
        'Acele gerçek hataları küçültmez, yalnızca önerileri erteletir.',
      ],
    },
  },
};

export const testing: Phase = {
  lesson: {
    problem: 'Otobüs turnikesi 50 lira ve 5 lira bakiyeyle denendi, ikisi de doğru çalıştı. İlk sabah kartında tam 20 lira olanlar geçemedi. Bilet de 20 liraydı. Kod “büyükse” diyordu, “büyük veya eşitse” demeliydi.',
    idea: [
      'Test, yazılımın beklediğin gibi davrandığını kullanıcıdan önce görmektir. Kendiliğinden çalışan bir test bunu her değişiklikte yeniden yapar.',
      'Hatalar en çok sınırlarda durur: tam eşit, sıfır, boş liste, ilk ve son gün. Kural nerede değişiyorsa orayı dene.',
      'Üç boy test vardır. Küçük olan tek bir kuralı dener ve çok hızlıdır. Orta boy, iki parçanın birlikte çalıştığına bakar. Büyük olan uygulamayı bir kullanıcı gibi baştan sona gezer, yavaştır. Çok sayıda küçük, az sayıda büyük test yaz.',
    ],
    avoidWhen: [
      'Her satırı test etmeye çalışmak. İçinde karar olmayan, yalnızca değer taşıyan kodda bulunacak hata azdır.',
      'Görünüşün güzel olup olmadığı. Ona bir insan bakmalı.',
    ],
    quiz: [
      { question: 'Kargo 750 lira ve üzerinde bedava. Hangi üç değeri denersin?', options: ['100, 500, 1000', '750, 751, 752', '749, 750, 751'], answer: 2, why: 'Kural 750’de değişiyor. Tam sınırı ve iki yanını denemek yanlış yazılmış bir karşılaştırmayı yakalar.' },
      { question: 'Neden bütün testleri uygulamayı baştan sona gezen türden yazmazsın?', options: ['Yavaştırlar ve bozulunca nedenini söylemezler', 'Hata bulamazlar', 'Yalnızca telefonda çalışırlar'], answer: 0, why: 'Büyük test “bir yerde sorun var” der. Küçük test hangi kuralın bozulduğunu gösterir.' },
      { question: 'Kullanıcı bir hata bildirdi. Düzeltmeden önce ne yazarsın?', options: ['Özür mesajı', 'Hatayı gösteren ve şu an kalan bir test', 'Yeni bir özellik'], answer: 1, why: 'Test önce kalır, düzeltince geçer. Aynı hata bir daha gelirse hemen görürsün.' },
    ],
    further: [],
  },
  sort: {
    title: 'Pizza siparişi',
    brief: 'Pizza sipariş uygulamasını test edeceksin. Her maddeyi, onu yakalayabilecek en küçük teste ver.',
    bins: [
      { id: 'small', name: 'Küçük test', help: 'Tek bir kural. Başka hiçbir parça gerekmez. Adı: birim testi.' },
      { id: 'middle', name: 'Orta test', help: 'İki parça birlikte çalışıyor mu? Örneğin kod ve veritabanı. Adı: entegrasyon testi.' },
      { id: 'large', name: 'Büyük test', help: 'Kullanıcı gibi, ekrandan baştan sona. Adı: uçtan uca test.' },
    ],
    cards: [
      { text: 'Yüzde 10 indirim 0, 1 ve 100 lirada doğru hesaplanıyor.', bin: 'small', why: 'Yalnızca bir hesap. Binlercesi bir saniyede çalışır.' },
      { text: 'Sipariş veritabanına yazılınca aynı şekilde geri okunuyor.', bin: 'middle', why: 'Kodun ve veritabanının birbirini anladığına bakıyorsun.' },
      { text: 'Müşteri pizza seçiyor, ödüyor ve onay ekranını görüyor.', bin: 'large', why: 'En önemli yol bu. Bir kez baştan sona denenmeye değer.' },
      { text: 'Telefon numarası eksik yazılınca geçersiz sayılıyor.', bin: 'small', why: 'Bir metin alıp evet veya hayır diyen tek bir kural.' },
      { text: 'Ödeme servisi “kart reddedildi” deyince sipariş beklemede kalıyor.', bin: 'middle', why: 'Uygulamanın, servisin cevabını doğru anladığına bakıyorsun.' },
      { text: 'Yeni üye kaydoluyor ve ilk siparişini veriyor.', bin: 'large', why: 'Birçok ekrandan geçen gerçek bir yolculuk.' },
    ],
    change: {
      request: 'Dün gece indirim yanlış hesaplanmış.',
      detail: 'Hata bildirimiyle birlikte üç yeni madde geldi. Yine en küçük testi seç.',
      cards: [
        { text: 'Gece indirimi tam 00.00’da başlıyor.', bin: 'small', why: 'Hata ekranda görülse de kural tek bir karşılaştırma. Saati vererek denersin.' },
        { text: 'Mutfak ekranı yeni siparişi sunucudan alıyor.', bin: 'middle', why: 'İki parçanın arasındaki konuşmayı deniyorsun.' },
        { text: 'Kurye “teslim ettim” deyince müşteri bunu telefonunda görüyor.', bin: 'large', why: 'Kurye uygulaması, sunucu ve müşteri uygulaması birlikte çalışmalı.' },
      ],
    },
    debrief: {
      title: 'En küçük yeterli test en iyisidir',
      paragraphs: [
        'Gece indirimi hatasını uygulamayı gece yarısı açarak da yakalayabilirdin. Küçük test aynı şeyi milisaniyede, günün her saatinde yapar.',
        'Bu dağılıma test piramidi denir: altta çok sayıda küçük, ortada biraz, tepede birkaç büyük test.',
      ],
    },
  },
};

export const release: Phase = {
  lesson: {
    problem: 'Mesajlaşma uygulamasının yeni sürümü cuma akşamı herkese birden gönderildi. Eski telefonlarda açılmıyordu. Milyonlarca kişi hafta sonunu mesajsız geçirdi, çünkü geri almanın bir yolu düşünülmemişti.',
    idea: [
      'Yayına alma, yazılımı gerçek kullanıcılara ulaştırmaktır. Ne kadar test edersen et, gerçek dünyada görmediğin bir telefon veya alışkanlık çıkar.',
      'Bu yüzden herkese birden verme. Önce küçük bir gruba ver, ölçülere bak, sorun yoksa artır. Hata olursa az kişi görür.',
      'Göndermeden önce şunu cevapla: kötü giderse nasıl geri alırız? Geri almak bir düğme kadar kolaysa yayına almak korkutucu olmaz ve daha sık yapılır.',
    ],
    avoidWhen: [
      'On kişinin kullandığı bir iç araçta gruplara bölmek gerekmez. Haber verip güncellemek yeter. Geri alma yolu orada da olsun.',
      'Kapatılması gereken ciddi bir güvenlik açığında yavaş yavaş açmak doğru olmayabilir. O zaman herkese hızlıca verilir.',
    ],
    quiz: [
      { question: 'Yeni sürümü önce kullanıcıların %2’sine vermek ne kazandırır?', options: ['Sürüm daha hızlı çalışır', 'Hata çıkarsa az kişi etkilenir', 'Test yazmaya gerek kalmaz'], answer: 1, why: 'Testin yerine geçmez. Testin göremediğini küçük bir zararla gösterir.' },
      { question: 'Yayından hemen sonra ödeme hataları iki katına çıktı. İlk ne yaparsın?', options: ['Sürümü geri alırım, nedenini sonra ararım', 'Nedenini bulana kadar beklerim', 'Yarına kadar izlerim'], answer: 0, why: 'Önce zararı durdur. Nedeni, kimse para kaybetmezken de aranır.' },
      { question: 'Hangisi yayına almayı daha güvenli yapar?', options: ['Yılda bir büyük sürüm', 'Yalnız cuma akşamları yayınlamak', 'Sık sık küçük sürümler'], answer: 2, why: 'Küçük sürümde bir şey bozulursa bakılacak yer azdır.' },
    ],
    further: [],
  },
  sort: {
    title: 'Yeni sürüm yayında',
    brief: 'Mesajlaşma uygulamasının yeni sürümünü kullanıcıların %2’sine açtın. Bir saat sonra ekranda bu bilgiler var. Her birini tek başına görsen ne yapardın?',
    bins: [
      { id: 'go', name: 'Devam et', help: 'Beklenen durum. Grubu büyütmeye engel değil.' },
      { id: 'watch', name: 'Bekle, izle', help: 'Kötüye gidebilir ama henüz belli değil. Grubu büyütme, ölçmeye devam et.' },
      { id: 'back', name: 'Geri al', help: 'Kullanıcılar şu anda zarar görüyor. Önce durdur, sonra araştır.' },
    ],
    cards: [
      { text: 'Hata oranı eski sürümle aynı.', bin: 'go', why: 'Görmek istediğin tam olarak bu.' },
      { text: 'Eski telefonların yarısında uygulama açılmıyor.', bin: 'back', why: 'Bu kişiler uygulamayı hiç kullanamıyor. %2’de gördüğün için şanslısın.' },
      { text: 'Pilin çabuk bittiğini söyleyen iki kişi var.', bin: 'watch', why: 'İki kişi az, tesadüf olabilir. Pil ölçüsüne bak, birkaç saat daha bekle.' },
      { text: 'Bazıları yeni simgeyi beğenmemiş.', bin: 'go', why: 'Alışkanlık değişince beklenir. Not al ama yayını durdurma.' },
      { text: 'Gönderilen mesajların bir kısmı karşıya ulaşmıyor.', bin: 'back', why: 'Uygulamanın asıl işi bozuk ve kullanıcı bunun farkında değil.' },
      { text: 'Açılış 1,0 saniyeden 1,1 saniyeye çıkmış.', bin: 'watch', why: 'Küçük bir fark. Büyüyor mu, sabit mi, görmeden artırma.' },
    ],
    change: {
      request: 'Düzelttik. Yeni sürüm şimdi %50’de.',
      detail: 'Artık kullanıcıların yarısı yeni sürümde. Gelen üç bilgiyi ayır.',
      cards: [
        { text: 'Sunucunun belleği her saat biraz daha doluyor.', bin: 'watch', why: 'Şimdilik kimse etkilenmiyor ama yönü kötü. %100’e çıkmadan nedenini bul.' },
        { text: 'Hata oranı binde 1’den yüzde 4’e çıktı.', bin: 'back', why: '40 kat artış. Kullanıcıların yarısı bu sürümdeyken beklenmez.' },
        { text: 'Destek ekibine gelen soru sayısı değişmedi.', bin: 'go', why: 'Sessizlik iyi haber.' },
      ],
    },
    debrief: {
      title: 'Geri almak yenilgi değildir',
      paragraphs: [
        'İyi ekipler hata yapmadıkları için değil, hatayı az kişi görmüşken geri aldıkları için güvenilir olur.',
        'Kararı önceden yaz: “hata oranı %1’i geçerse geri alırız.” Gece yarısı tartışmak zorunda kalmazsın.',
      ],
    },
  },
};

export const maintenance: Phase = {
  lesson: {
    problem: 'Hava durumu uygulaması iki yıldır sorunsuz çalışıyordu. Harita aldığı servis üç ay önce “eski sürümü kapatıyoruz” diye yazmıştı. Mesaj kimsenin bakmadığı bir adrese düştü. Bir sabah herkesin haritası boş geldi.',
    idea: [
      'Bakım, yayındaki yazılımı çalışır ve kullanışlı tutmaktır. Kod kendi kendine eskimez ama çevresi değişir: telefonlar, servisler, yasalar, kullanıcılar.',
      'Bir yazılımın ömrünün büyük kısmı burada geçer. Bu yüzden uyarıları gören biri, yapılacakların bir listesi ve o listeye ayrılmış zaman olmalı.',
      'Her istek yapılmaz. Şu anda zarar veren hemen, zarar verecek olan zamanı gelmeden yapılır. Kimsenin işine yaramayan ise açıkça reddedilir.',
    ],
    avoidWhen: [
      'Kısa ömürlü yazılımlar. Bir günlük etkinliğin sayfası için bakım planı gerekmez, kapanış tarihi gerekir.',
      'Kimsenin kullanmadığı bir özelliği ayakta tutmak. En ucuz bakım, kaldırmaktır.',
    ],
    quiz: [
      { question: 'Kod hiç değişmediği hâlde uygulama neden bozulabilir?', options: ['Kod zamanla yıpranır', 'Çevresindeki servisler ve cihazlar değişir', 'Bozulmaz'], answer: 1, why: 'Kullandığın her dış servisin kendi takvimi vardır.' },
      { question: 'Servis “3 ay sonra kapanıyoruz” diye yazdı. Ne yaparsın?', options: ['Tarihiyle listeye yazıp önceden bitiririm', 'Kapanınca bakarım', 'Bugün her işi bırakırım'], answer: 0, why: 'Acil değil ama tarihi belli. Son güne bırakılırsa acil olur.' },
      { question: 'Bir düzeltmeden sonra aynı hata üçüncü kez geldi. En iyi sonraki adım ne?', options: ['Aynı düzeltmeyi yine yapmak', 'Kullanıcılara alışmalarını söylemek', 'Asıl nedeni bulup bir test eklemek'], answer: 2, why: 'Tekrar eden hata, belirtinin düzeltildiğini ama nedenin durduğunu gösterir.' },
    ],
    further: [],
  },
  sort: {
    title: 'Pazartesi listesi',
    brief: 'Bir alışveriş uygulamasına bakıyorsun. Pazartesi sabahı liste dolu. Neyi hemen yaparsın, neyi tarihiyle sıraya alırsın, neye hayır dersin?',
    bins: [
      { id: 'now', name: 'Hemen', help: 'Kullanıcılar şu anda zarar görüyor veya her an görebilir.' },
      { id: 'queue', name: 'Sıraya al', help: 'Değerli ama bugün olması gerekmiyor. Listeye, varsa tarihiyle yaz.' },
      { id: 'no', name: 'Hayır de', help: 'Emeği, getireceğinden çok. Nedenini söyleyerek reddet.' },
    ],
    cards: [
      { text: 'Bazı müşterilerden para iki kez çekiliyor.', bin: 'now', why: 'Her geçen dakika yeni bir müşteri etkileniyor.' },
      { text: 'Harita servisinin eski sürümü 3 ay sonra kapanıyor.', bin: 'queue', why: 'Bugün çalışıyor ama tarihi belli. Son haftaya bırakma.' },
      { text: 'Uygulamayı yeni çıkan dille baştan yazalım.', bin: 'no', why: 'Kullanıcı bir şey kazanmaz, aylarca başka iş yapılamaz.' },
      { text: 'Kullandığınız bir kütüphanede güvenlik açığı bulundu ve herkese duyuruldu.', bin: 'now', why: 'Duyurulduğu anda onu arayanlar da öğrendi.' },
      { text: 'Yardım sayfasında bir yazım hatası var.', bin: 'queue', why: 'Küçük ve kolay. Sıradaki sürümle gider.' },
      { text: 'Yılda iki kişinin açtığı rapora on yeni renk eklensin.', bin: 'no', why: 'Eklenen her şeye sonradan da bakılır. İki kişi için değmez.' },
    ],
    change: {
      request: 'Bu ay ekipte iki kişi eksik.',
      detail: 'Zaman azaldı. Yeni gelen üç maddeyi ayır.',
      cards: [
        { text: 'Bir adrese giren herkes başkalarının siparişlerini görebiliyor.', bin: 'now', why: 'Kişisel bilgiler açıkta. Ekibin büyüklüğü bunu değiştirmez.' },
        { text: 'Sitenin güvenlik sertifikası 5 hafta sonra bitiyor.', bin: 'queue', why: 'Bitince tarayıcılar siteyi açmaz. Bugün değil ama takvime mutlaka yaz.' },
        { text: 'Ayda bir açılan rapor 4 saniye yerine 3 saniyede gelsin.', bin: 'no', why: 'Kimse fark etmez. Zaman azken bunu açıkça söylemek gerekir.' },
      ],
    },
    debrief: {
      title: 'Bakım, seçim yapmaktır',
      paragraphs: [
        'Listedeki her şey birinin isteği. Hepsine evet dersen hiçbiri zamanında bitmez.',
        'Sıraya aldığın işin bir tarihi olsun. Tarihi olmayan iş, unutulmuş iştir. Harita servisi hikâyesi böyle başlamıştı.',
      ],
    },
  },
};
