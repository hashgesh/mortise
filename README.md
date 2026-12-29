# Mortise

SOLID, design patternler ve antipatternleri öğreten, uygulatan ve değerlendiren desktop uygulaması (Electron). Arayüz tarayıcıda da çalışır.

    npm install
    npm run dev     # geliştirme
    npm test        # değerlendirme motoru testleri
    npm run build   # dist/ klasörüne statik çıktı
    npm run desktop # desktop penceresinde aç
    npm run package # kurulum paketi (release/)
    npm run check:samples # ders örneklerini derleyicilerden geçir

- `src/content`: dersler. Yeni ders: `lessons.ts` içine metin, `samples/<konu>/` içine her dil için `bad` ve `good`, `index.ts` içine kayıt.
- Kullanıcı temaları: `~/.mortise/themes/*.json`. Örnek `desktop/example-theme.json`, biçim `desktop/theme.schema.json`.
- `src/i18n`: arayüz metinleri (Türkçe, İngilizce). Derslerin İngilizcesi `*.en.ts` dosyalarındadır.
- `src/engine`: kullanıcı kodunu worker içinde derler, test eder ve AST ile inceler. Dallanma ve değişiklik kontrolleri OCP tarzı egzersizler içindir; diğer konular kendi yapı kontrollerini ister.
- `src/ui`: konu ağacı ve anlatım, kod, quiz, egzersiz sekmeleri.
- `desktop`: Electron penceresi, menü çubuğu ve kısayollar.

İçerik ve kodlar özgündür; dış kaynaklara yalnızca bağlantı verilir.
