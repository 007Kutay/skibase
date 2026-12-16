# SkiBase | Kayak merkezi keşfi ve ekipman danışmanlığı

SkiBase, Türkiye'deki kayak merkezlerini keşfetmeyi, koşulları karşılaştırmayı ve ziyaretçinin seviyesine göre ekipman önerisi oluşturmayı amaçlayan React/Vite uygulamasıdır. Mevcut buzlu cam tasarımı ve dört merkezli danışmanlık paneli korunarak MVP genişletilmektedir.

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
