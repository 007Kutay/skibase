# SkiBase teknik notlar

[🇬🇧 English](technical-notes.md) · 🇹🇷 Türkçe

README'de kısa tutulan konuların ayrıntısı. Güncelleme: 16.12.2026.

## Hava verisi

- **Kaynaklar:** Open-Meteo bütün merkezleri tek bir çoklu konum isteğinde döndürür ([belge](https://open-meteo.com/en/docs)). MGM istasyon isteği her merkez için ayrı gider. Model verisi MGM'yi beklemeden ekrana gelir. MGM yanıt verirse istasyon ölçümü modelin yerine geçer.
- **Yenileme:** Veriler sekme oturumunda en fazla bir saat saklanır ve 10 dakikada bir yenilenir. Ekranda MGM verisi varsa yenileme sırasında model verisi onun üstüne yazılmaz. Yeni MGM isteği başarısız olursa model verisine geçilir.
- **Kar kalınlığı:** Open-Meteo `snow_depth` (model, metre → cm) "Model tahmini" olarak gösterilir. Yalnızca MGM istasyonunda ölçüm yoksa kullanılır. 17.12.2026'ya kadar MGM aracı (`[...path].js`) Vercel'de yalnızca tek parçalı adresleri yakalayıp 404 verdiği için canlıda hiç MGM verisi görünmüyordu; artık izin listeli tek bir `api/mgm.js` var. İlk günü iki günden eski MGM tahmini (Kartepe istasyonununki 2017'den) yok sayılır.
- **Kar ölçümünün geçerliliği** (`resortModel.js`, `snowReading`):
  - Kaynak MGM olmalı.
  - Zaman damgasında saat dilimi bulunmalı.
  - Ölçüm 24 saatten eski olmamalı ve 10 dakikadan fazla ileri tarihli olmamalı.
  - Geçersiz ölçüm ekranda nedeniyle yazılır ("24 saatten eski", "Gelecek tarihli veri", "Saat dilimi belirsiz").
  - Gerçek 0 cm geçerli bir değerdir.
- **Rüzgâr uyarısı:** 40 km/sa üstünde gösterilir. Liftlerin açık ya da kapalı olduğunun kanıtı değildir.

## SkiMatch sıralaması

- **Seviyeye uygun pistler:** Seviyene karşılık gelen pist renginin referans payı kullanılır.
- **Uzun pist ağı:** %40 seviye payı, %60 göreli pist uzunluğu.
- **Bol kar:** %40 seviye payı, %60 göreli kar kalınlığı. Yalnızca bütün merkezlerde güncel ve aynı türden kar verisi varsa (hepsi MGM ya da hepsi model) uygulanır; yoksa sıralama sadece seviyeye göre yapılır ve bu ekranda yazar.
- **Eşit puan:** Eşit puanlı merkezlerde gerekçeye "Aynı puanda başka merkez var" eklenir.

Spor türü sıralamayı değil ekipman önerisini değiştirir. Ağırlıklar MVP için seçilmiş basit kurallardır; bir güvenlik ya da uygunluk puanı değildir.

## Ekipman kataloğu

`app/src/equipmentCatalog.js`, Decathlon Türkiye sitesinden elle incelenmiş ürünleri içerir:
- 3 kayak ve 3 snowboard seviye eşleşmesi
- 1 başlangıç botu
- 1 kask
- 2 farklı ışık koşulu için gözlük

Her ürünün numarası, teknik özellikleri ve kaynak bağlantısı vardır. Son inceleme 16.12.2026. Fiyat ve stok kopyalanmaz. Decathlon katalog fotoğraflarını yeniden kullanma izni olmadığı için ekipman grupları simgeyle gösterilir; ürün fotoğrafı bağlantıdaki ürün sayfasındadır. Katalog güncellenirken ürün numarası, teknik bilgi ve seviye eşleşmesi yeniden kontrol edilmeli.

## Diller (TR / EN)

- `app/src/i18n.js` Türkçe ve İngilizce sözlükleri aynı anahtarlarla tutar. Bir test iki dilde anahtarların ve yer tutucuların aynı olduğunu denetler.
- Dil önce `?lang=` adres parametresinden, sonra tarayıcıda kayıtlı seçimden (`localStorage`, `skibase-lang`) alınır; yoksa Türkçe açılır.
- Veri kaynaklarından gelen Türkçe ifadeler (MGM/Open-Meteo hava açıklamaları, gün adları, kiralama kalemleri) ifade tablosuyla çevrilir; karşılığı yoksa olduğu gibi gösterilir.
- Yüzdeler dile göre yazılır: Türkçede `%45`, İngilizcede `45%`.
- Geri bildirim kategorileri seçili dilde görünür, e-postaya her zaman Türkçe gider.

## Yeni yıl teması

- `app/src/season.js` temayı İstanbul tarihine göre 15 Aralık–15 Ocak arasında açar; bu aralığın dışında hiçbir şey değişmez.
- Bant kapatılabilir ve tarayıcı oturumu boyunca kapalı kalır (`sessionStorage`).
- Kar yağışı süs amaçlıdır (`aria-hidden`); cihaz hareket azaltma istediğinde durur, küçük ekranlarda gizlenir.

## Kiralama fiyatları

`app/src/rentalPrices.js` her merkez ve kalem için günlük fiyat aralığı tutar. Her aralığın iki ucu da bir kiralama dükkânının ya da yerel basının yayımladığı fiyattır (kaynaklar dosyada ve uygulamada). Fiyatı yayımlanmamış kalem `null`dır, "fiyat bulunamadı" diye gösterilir ve toplama eklenmez. Satın alma fiyatı saklanmaz: kullanıcı mağazadaki fiyatı yazar, uygulama almanın kiralamanın kaçıncı günleri arasında kâra geçtiğini hesaplar. Son araştırma: 17.12.2026.

## Geri bildirim

Form yalnızca konu, isteğe bağlı puan ve mesajı Web3Forms'a gönderir. Ad, e-posta, IP ya da cihaz bilgisi eklenmez. Başarı mesajı yalnızca Web3Forms `success: true` döndürünce gösterilir. Anahtar boşsa form "henüz bağlanmadı" der ve gönderimi engeller.

## Performans

- Yazı tipinin latin ve latin-ext alt kümeleri `app/public/fonts` içinden önceden yüklenir; bu, mobilde yazı tipi değişiminden kaynaklanan kaymayı (CLS) 0,118'den 0'a indirdi.
- SkiMatch, merkez detayı ve geri bildirim ayrı kod parçalarıdır. MapLibre yalnızca "Haritayı aç" ile yüklenir.
- Ölçüm yöntemi ve sonuçlar: [planlama/isbirligi/reviews/SKB-101-claude.md](../planlama/isbirligi/reviews/SKB-101-claude.md)

## Pist ve işletmeci kaynakları

Pist verisi doğrulanmadığı için her merkezde işletmecinin kendi sayfasına bağlantı verilir (`resorts.json` → `piste_sources`). Bağlantılar 16.12.2026'da kontrol edildi.

## Fotoğraflar

Merkez fotoğrafları Wikimedia Commons'tan alındı. Küçültülüp WebP'ye çevrildi; CC BY-SA olanların türevleri aynı lisansla kalır.

| Merkez | Fotoğrafçı | Lisans | Çekim |
| --- | --- | --- | --- |
| Uludağ | Deryoshii123 | CC BY-SA 4.0 | 2018 |
| Erciyes | Hmyr2021 | CC BY-SA 4.0 | 2018 |
| Palandöken | Zeynel Cebeci | CC BY-SA 4.0 | 2015 |
| Kartalkaya | Ozge Utan | CC BY 2.0 | 2011 |
| Sarıkamış | Gürsoy Solmaz | CC BY-SA 4.0 | 2020 |
| Kartepe | Kocaeligönüllüsü | CC BY-SA 4.0 | 2011 |
| Saklıkent | Dogukansahil | CC BY-SA 4.0 | 2020 |
| Hesarek | 12Bingol12 | CC BY-SA 4.0 | 2021 |
| Nemrut | Herbert Frank | CC BY 2.0 | 2018 |
| Kümbet | Zeynel Cebeci | CC BY-SA 4.0 | 2019 |
| Zigana | Hamdigumus | CC0 | 2014 |
| Davraz | Isparta (Turkish Wikipedia) | Public domain | 2006 |
| Bozdağ | ggfahri | CC BY-SA 3.0 | — |
| Yedikuyular | Zkarapatlak | CC BY-SA 4.0 | 2023 |
| Ilgaz | Berna Dede | CC BY-SA 4.0 | 2019 |
| Akdağ | BerkeKat | CC BY-SA 4.0 | 2025 |

Kaynak sayfaları uygulamada ve [tasarım rehberinde](../planlama/AI_SLOP_TASARIM_REHBERI.md) listelidir.

## Geliştirme süreci

Proje kuralları [AGENTS.md](../AGENTS.md) dosyasında, görev geçmişi [planlama/isbirligi](../planlama/isbirligi/README.md) klasöründe ve GitHub issue'larında.
