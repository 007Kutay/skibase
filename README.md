# SkiBase | Kayak merkezi keşfi ve ekipman danışmanlığı

SkiBase, Türkiye'deki kayak merkezlerini keşfetmeyi, koşulları karşılaştırmayı ve ziyaretçinin seviyesine göre ekipman önerisi oluşturmayı amaçlayan React/Vite uygulamasıdır. Dört merkezli, sade ve veri odaklı dağ koşulları bülteni üzerinden MVP genişletilmektedir.

## MVP — Explore ve SkiMatch

- **Explore:** Uludağ, Erciyes, Palandöken ve Kartalkaya; sıcaklık, kar kalınlığı, rüzgâr, veri kaynağı/zamanı, pist zorluk dağılımı, merkez detayları. 2–4 merkez yan yana karşılaştırılabilir.
- **SkiMatch:** Başlangıç/orta/ileri seviye, kayak/snowboard, pist uyumu/bol kar/uzun pist ağı tercihleri; açıklanabilir sıralama ve genel ekipman önerisi.
- **Staff Dashboard:** Bir sonraki faz için navigasyon girişi. Henüz personel girişi veya ürün, stok, fiyat ve kiralama yönetimi içermez.
- Merkez detaylarında mevcut konum haritası, 5 günlük tahmin, genel bölge/pist rehberi ve kiralama kategorileri bulunur. Harita modülü yalnızca detay açıldığında yüklenir.

## Veri ve doğruluk

Hava katmanı MGM istasyon verisini ve günlük tahmini kullanır; gerektiğinde Open-Meteo model verisine geçer. Tüm ekranlar merkez kimliğine göre ortak veri anlık görüntüsünü kullanır. 10 dakikada bir yenileme ve manuel yenileme vardır.

- Eksik ölçüm gerçek sıfır değildir. Yedek model kar ölçümü sağlamıyorsa kar alanı bilinmiyor kalır.
- Son başarısız yenileme ve kaynak zamanı gösterilir; 24 saatten eski tarihli ölçüm işaretlenir.
- Rüzgâr uyarısı tesisin açık/kapalı olduğunun kanıtı değildir.
- Mevcut `resorts.json` pist uzunluğu/dağılımı ve bölge açıklamaları doğrulanmamış referans verileridir. Canlı pist durumu henüz doğrudan entegre edilmedi.
- Resmî/işletmeci pist kaynakları 16 Aralık 2026'da kontrol edilip bağlantı olarak eklendi: [Uludağinfo](https://www.uludaginfo.com/tr/harita), [Erciyes haritası](https://www.erciyeskayak.com/tr/pist-haritasi), [Erciyes durum](https://www.erciyeskayak.com/tr/pist-ve-teleferik-durumu), [Ejder3200](https://www.ejder3200.com/merkez/palandoken?tab=pistes), [Kartal Otel](https://kartalotel.com/kayak/pist-haritasi/), [Kaya Palazzo](https://kayapalazzohotels.com/kaya-palazzo-ski-mountain-resort/kayak/). İçerikleri SkiBase içinde kopyalanmaz; işletmeci sayfasında açılır.
- Kart görselleri referanstır; konum/pist kanıtı değildir.

### SkiMatch sıralaması

Ağırlıklar MVP için seçilmiş basit kurallardır, bilimsel uygunluk derecesi veya güvenlik skoru değildir. Seviye önceliğinde ilgili pist yüzdesi kullanılır. Uzun pist ağı önceliğinde %40 seviye, %60 göreli pist uzunluğu kullanılır. Bol kar önceliğinde %40 seviye, %60 göreli kar kalınlığı; ancak tüm merkezler için son 24 saate ait, zaman dilimi belirli ve hatasız MGM ölçümleri mevcutsa. Aksi durumda tüm merkezler yalnızca seviye ölçütüyle sıralanır, gerekçe gösterilir. Spor türü ekipman önerisini değiştirir; doğrulanmış spor altyapısı olmadığı için merkez puanına eklenmez.

## Geliştirme ve test

```bash
cd app
npm ci
npm run dev
npm test
npm run build
```

`npm test` Node test runner ile öneri sıralamasını, eksik ve eski ölçümleri, MGM/Open-Meteo yedeklemeyi test eder. Genel ekipman türleri stok garantisi veya kişiye özel ekipman ayarı değildir.

### Dizinler

- `app/src/Dashboard.jsx`: Ortak gezinme ve mevcut merkez detay paneli.
- `app/src/Explore.jsx`: Keşif ve karşılaştırma.
- `app/src/SkiMatch.jsx`: Tercihler ve öneri sonuçları.
- `app/src/resortModel.js`: Öneri ve veri geçerlilik kuralları.
- `app/src/useResortWeather.js`: Ortak yenileme ve merkeze göre önbellek.
- `app/src/weatherService.js`: MGM/Open-Meteo kaynak katmanı.
- `app/src/resorts.json`: Referans veriler ve işletmeci bağlantıları.
- `app/tests/`: Otomatik testler.

## Vercel

Root Directory: `app/`. Geliştirmede Vite `/api-mgm` proxy, üretimde mevcut Vercel serverless köprüsü kullanılır. Preview doğrulanmadan ana dala birleştirme yapılmamalı.

## Sonraki faz

1. İşletmecilerden izinli ve doğrulanmış pist/lift API veya beslemesi; güncellik ve kaynak bazlı veri sözleşmesi.
2. Gerçek ürün envanteri, teknik özellikler, stok, fiyat, kiralama ve personel yetkilendirmesi.
3. Envanterin SkiMatch ile paylaşılması, rakip analizi, canlı API ve Vercel önizleme testleri.

## Hız ve geri bildirim (MVP v2)

- Var olan referans görseller WebP boyutuna dönüştürüldü; kaynakları kart üzerindeki bağlantılarda korunur. Tam ekran arkaplan görseli ve iç içe blur efektleri yerine sade açık yüzeyler kullanılır.
- Font yerel paketten yüklenir. SkiMatch, merkez detayı ve geri bildirim ekranları ayrı kod parçalarıdır; MapLibre yalnızca "Haritayı aç" düğmesiyle yüklenir.
- Open-Meteo dört konumu tek [çoklu-konum isteğinde](https://open-meteo.com/en/docs) döndürür. Model verisi MGM'yi beklemez, MGM başarılıysa istasyon verisi modele üstün gelir. Hava verileri sekme oturumunda en fazla bir saat korunur ve 10 dakikada yenilenir.
- Geri bildirim formu hesap, ad veya e-posta istemez; yalnızca konu, isteğe bağlı puan, mesaj ve kayıt zamanı/tekrar önleyici rastgele kayıt kimliği saklanır. Altyapı sağlayıcıları teknik erişim günlükleri tutabilir. Kullanıcıya kişisel bilgi yazmaması bildirilir.

### Anonim geri bildirimin üretimde etkinleştirilmesi

1. Yalnızca yöneticilerin eriştiği özel bir Upstash Redis veritabanı oluşturun veya mevcut bir veritabanını bağlayın.
2. Vercel projesinin server-side Environment Variables bölümüne `UPSTASH_REDIS_REST_URL` ve `UPSTASH_REDIS_REST_TOKEN` değerlerini ekleyin. **VITE_ ön eki kullanmayın; token'ı repoya yazmayın.**
3. Yeniden dağıtın. `GET /api/feedback` yapılandırmanın hazır olup olmadığını döndürür; gerçek kaydı onaylamak için formdan test gönderin. `POST /api/feedback` yalnızca veritabanı başarılı kayıt yanıtı verdiğinde başarı gösterir.
4. Yönetici Upstash Console'da `skibase:feedback:messages` listesinden geri bildirimleri görebilir. Liste son 1000 mesajı saklar. Genel spam koruması dakikada 40 kabul girişimi ve 24 saatlik rastgele istek kimliği tekilleştirmesi kullanır; uygulama IP/cihaz kimliği saklamaz.
5. Vercel'de herhangi bir DB bağlantısı yoksa form bunu açıkça bildirir ve gönderimi engeller. Yerel Vercel geliştirme ortamında (`vercel dev`) yapılandırılmış değişkenlerle gerçek API denenebilir.

Upstash bağlantı biçimi: [Upstash Redis REST API](https://upstash.com/docs/redis/features/restapi).

### Tasarım yönü (2026-12-16)

SkiBase'in arayüzü veri odaklı dağ bülteni biçiminde yeniden düzenlendi. Fotoğraf kaynağı, lisansı ve arşiv tarihi belirtilir; pist referans bilgileri güncel işletmeci durumu olarak sunulmaz. Araştırma kaynakları, fotoğraf lisans listesi ve sürdürülebilir tasarım kontrol listesi: [AI slop tasarım rehberi](planlama/AI_SLOP_TASARIM_REHBERI.md).

### Decathlon Türkiye ekipman referansı

SkiMatch, `app/src/equipmentCatalog.js` içindeki elle incelenmiş Decathlon Türkiye ürün kataloğunu kullanır. 3 kayak ve 3 snowboard seviye kombinasyonu, 1 başlangıç botu, 1 kask ve 2 farklı ışık koşulu için gözlük örneği içerir. Her ürün, teknik nitelikleri, ürün numarası ve doğrudan kaynak bağlantısıyla sunulur. Beden/kişiye özel uyum mağazada uzmanla doğrulanmalıdır; marka veya model garantisi yoktur.

- Kaynak inceleme tarihi: 16.12.2026. Fiyat/stok bilgisi kopyalanmaz; kullanıcı kaynağı açar.
- [Decathlon Türkiye kayak ve snowboard ekipmanları](https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/kayak-ve-snowboard-ekipmanlari)
- [Decathlon kayak takımı seçim rehberi](https://www.decathlon.com.tr/c/htp/kayak-takimini-beraber-secelim-mi_642acf15-9786-4999-9f9b-4329bae03f32)
- Resmî ortaklık, yetkili satış veya canlı stok/fiyat entegrasyonu değildir. Kiralama ve mağaza stoku ayrı veri kaynakları olarak kalır.
- Katalog kaynağı güncellendiğinde kaynak URL, inceleme tarihi, ürün teknik bilgileri ve seviye eşleşmesi yeniden kontrol edilmeli. Stok veya kampanya tahmini yapılmamalı.

## Ortak AI geliştirme alanı

Claude Code ve ChatGPT/Codex için [ortak çalışma merkezi](planlama/isbirligi/README.md), [görev ve faz planı](planlama/isbirligi/ROADMAP.md) ve [AGENTS.md](AGENTS.md) kuralları kullanılır. Her ajan kendi görev dalı, GitHub issue ve PR kaydıyla çalışır; karşılıklı inceleme ve kullanıcı yayın onayı olmadan main'e birleştirme yapılmaz. Claude Code başlangıç: [CLAUDE.md](CLAUDE.md).
