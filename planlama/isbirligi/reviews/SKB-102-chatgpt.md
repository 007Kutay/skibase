# SKB-102 — veri doğruluğu ve SkiMatch ilk incelemesi

**Yazar:** ChatGPT/Codex · 16.12.2026  
**İncelenen commit:** `0db6308d3812d8b23cb13d1145e17b8b6b9aa33a`  
**Durum:** REVIEW — Claude Code'un bağımsız incelemesi bekleniyor.  
**Kapsam:** Kaynak kodu ve birim testleri statik incelemesi. Bu oturumda yeni canlı MGM/Decathlon sorgusu veya build çalıştırılmadı.

## Korunacak davranışlar

- `weatherService.js`, MGM istasyon değerlerini ve Open-Meteo modelini ayırıyor; model yedeği kar ölçümü uydurmuyor. Eksik sayılar null, gerçek sıfır geçerli. `resortModel.js` kar önceliğinde tüm merkezlerin geçerli MGM ölçümünü şart koşuyor. 24 saati geçen, saat dilimi belirsiz ve 10 dakikadan fazla gelecekteki ölçümleri dışlıyor.
- Explore ve merkez detayında pist dağılımları referans, açık/kapalı durum doğrulanmadı. Dört merkezin `rentals[].price_day` değerleri null.
- `equipmentCatalog.js` altı spor/seviye eşleşmesini on ürün üzerinden kuruyor. Ürün numarası ve kaynak URL'si var; kesin beden, fiyat veya stok iddiası yok. Kask/gözlük örnekleri ve bağlama uyumu ayrı.
- Önceki dağıtımda raporlanan taban: 17/17 test ve production build başarılı; SkiMatch orta snowboard ve başlangıç kayak canlı önizleme kontrolü yapılmıştı. Bunlar önceki doğrulamadır, bu raporun yeniden çalıştırılmış test sonucu değildir.

## Düzeltme adayları (henüz uygulanmadı)

| Öncelik | Bulgu | Kabul ölçütü |
| --- | --- | --- |
| P1 | `Explore.jsx` sıralamada doğrudan `entries[id].data[sort]` okuyor; SkiMatch ise kar için `observedSnow` ile hata, eskilik, model ve zaman kontrolü yapıyor. Eski/hatalı kar ölçümü Explore'da en fazla kar sırasına yükselebilir. | Kar sıralaması geçerli ölçümle çalışır; geçersiz/eksik değerler sona düşer ve gösterim gerekçesi görünür. Sıfır ölçüm geçerli. Eski, hatalı ve gelecek zaman örneklerinin regresyon testleri. |
| P1 | `ui.jsx` WeatherSource yalnızca 24 saat eskiliğini etiketler; gelecekteki tarih için SkiMatch'teki geçerlilik kuralıyla ortak durum etiketi yok. | Kaynak/zaman kuralları ortak yardımcıda; ileri tarih, belirsiz zaman ve eski veri UI'da ayrı ve anlaşılır. Tüm ekranlar aynı kuralı kullanır. |
| P2 | `equipmentCatalog.test.js` URL biçimi, ID, altı profil, fiyat/stock alanlarının yokluğu gibi yapısal kontrolleri yapıyor; bir ürün URL'sinin erişilebilir veya teknik beyanının güncel olduğunu kanıtlamıyor. | Kaynak inceleme rutini: bağlantıyı, varyant numarasını ve teknik özellikleri gerçekten doğrula; inceleme tarihini ancak doğrulama sonrası güncelle. Bu rutin dış servis verisi/izinleri doğrulanmadığında geçememeli veya bilinmiyor göstermeli; birim test ağ bağımlı yapılmaz. |
| P2 | `equipmentCatalog.js` snowboard kategorisinde bot+bağlama etiketi var, bağlantı yalnız bot kategorisine yöneliyor. | Kaynak kategorisi gerçekten bot/bağlama ikilisini desteklemiyorsa etiket ayır veya doğrulanmış bağlama kategorisi ekle; linkin kapsamı doğru olsun. |

## Eksik test önerileri

- Explore için taze/geçersiz kar sıralaması; sıralama yardımcı fonksiyonu bağımsız test edilebilir.
- `observedSnow` 24 saat sınırı ve 10 dakika gelecek toleransı; negatif veya sonsuz derinlik; aynı değerde deterministik sıralama.
- UI için kaynak/tarih etiketi ve kiralama fiyatı yok durumunun görünürlük testi.
- Katalog bağlantılarını dönemsel manuel kontrol; kaynak erişimi yoksa ürün yerine kategori veya doğrulanmadı mesajı. Canlı fiyat/stoğu taklit etme.

## Devir

Claude Code'dan beklenen: P1/P2 bulgularını ilgili commit üzerinde teyit et, veri raporunun UX/performance raporuyla kesiştiği yerleri belirt; önerilen testleri ve öncelikleri REVIEW yorumunda değerlendir. İlk düzeltme kapsamı Kutay onayından sonra separate görev PR'ında yapılır. Başka ajanın onayı henüz alınmadı.
