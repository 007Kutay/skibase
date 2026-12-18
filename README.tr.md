<div align="center">

# ❄️ SkiBase

**🎄 2027 sezonu sürümü · Mutlu yıllar! 🎆**

Kayağa gidecek kişiler için, hangi merkezin seviyesine uygun olduğunu ve hangi ekipmanı seçeceğini bilmeme sorununu, 25 ildeki 26 kayak merkezinin (Uludağ ve Erciyes'ten Ergan, Davraz ve Nemrut'a) hava ve kar verisini kaynağı ve saatiyle gösterip seviyeye göre merkez ve ekipman önerisi vererek çözen web uygulaması.

**[🎿 SkiBase'i aç](https://skibase-cyan.vercel.app)** · [English version](https://skibase-cyan.vercel.app/?lang=en)

[🇬🇧 English README](README.md) · 🇹🇷 Türkçe

</div>

![Merkezler: iki merkezi seçip karşılaştırma ve merkez detayını açma](docs/img/merkezler.gif)

## ✨ Ne yapıyor

- 🏔️ **Merkezler:** 26 merkezin sıcaklığını, kar kalınlığını ve rüzgârını yan yana gösteriyor; merkez ya da il adıyla aranabiliyor. Her satırda verinin nereden geldiği ve hangi saate ait olduğu yazıyor. İki ya da daha fazla merkez seçilip tabloda karşılaştırılabiliyor. Merkeze tıklayınca beklenen kar yağışıyla 5 günlük tahmin, pist bilgisi, işletmecinin sayfalarına bağlantılar ve kiralama hesabı açılıyor: gereken kalemleri işaretleyince günlük ve toplam fiyat aralığı çıkıyor; mağazadaki satın alma fiyatı girilirse almanın kaçıncı günden sonra kâra geçtiği hesaplanıyor.
- 🎿 **SkiMatch:** Seviyeni (başlangıç, orta, ileri), sporunu (kayak, snowboard) ve önceliğini seçiyorsun. Merkezler buna göre sıralanıyor, her sıranın gerekçesi yazıyor. Altında Decathlon Türkiye kataloğundan seviyene uygun ekipman örnekleri ve ürün sayfalarının bağlantıları var.
- 💌 **Geri bildirim:** Ad ya da e-posta istemeyen anonim form. Mesajlar Web3Forms üzerinden geliştiricinin e-postasına gidiyor.
- 🌍 **Türkçe / English:** Sağ üstteki TR/EN düğmesiyle bütün arayüz, hava durumu açıklamaları ve ekipman önerileri İngilizceye geçiyor. Seçim tarayıcıda hatırlanıyor; `?lang=en` bağlantısı doğrudan İngilizce açıyor.
- 🎆 **Yeni yıl teması:** 15 Aralık–15 Ocak arasında (İstanbul saatiyle) üstte kapatılabilir bir "Mutlu yıllar" bandı, kar tanesi animasyonu ve emojili başlıklar çıkıyor. Hareket azaltma ayarı açıksa animasyon durur, mobilde gizlenir.

![SkiMatch: başlangıç seviye kayak için merkez sıralaması ve ekipman önerileri](docs/img/skimatch.gif)

## 🌨️ Veriyi nasıl ele alıyor

- **Hava:** Hava ve rüzgâr Open-Meteo modelinden geliyor. MGM istasyonuna ulaşılabildiğinde istasyon ölçümü kullanılıyor ve kaynak satırında "MGM İstasyon" yazıyor.
- **Kar:** Kar kalınlığı her merkezdeki MGM istasyonundan geliyor (uygulamadaki her merkezde istasyon var; MGM 34 ilde kayak merkezi istasyonu listeliyor, uygulamada şu an kar ölçümü gönderenler yer alıyor). İstasyonda ölçüm yoksa Open-Meteo model değeri gösteriliyor ve "Model tahmini" diye yazıyor. Ölçüm ve model aynı sıralamada karıştırılmıyor. 24 saatten eski, ileri tarihli ya da saat dilimi belirsiz veri nedeniyle birlikte gösteriliyor.
- **Kapsam:** 26 merkezin hepsinde hava ve kar canlı. Pist bilgisi, kiralama fiyatı ve fotoğraf altısı için araştırıldı (Uludağ, Erciyes, Palandöken, Kartalkaya, Sarıkamış, Kartepe); diğerlerinde "henüz eklenmedi" yazıyor ve SkiMatch yalnızca pist dağılımı bilinen merkezleri sıralıyor.
- **Pist bilgisi:** Pist uzunlukları ve zorluk oranları referans veri; işletmeci tarafından güncel olarak doğrulanmadı. Açık/kapalı pist ve lift durumu gösterilmiyor; işletmecinin sayfasına bağlantı veriliyor.
- **Kiralama fiyatları:** Her kalemin (kayak takımı, snowboard takımı, bot, kask, gözlük, mont, pantolon, eldiven) günlük fiyat aralığı yerel basından ve kiralama dükkânlarının kendi listelerinden alındı: 2026/27 sezonu, daha yenisi yoksa 2025/26. Kaynaklar her hesaplayıcının altında bağlantılı. Fiyatı yayımlanmamış kalem "fiyat bulunamadı" diye gösteriliyor ve toplama eklenmiyor; hiçbir fiyat tahmin değil.
- **Ekipman:** Fiyat ve stok bilgisi kopyalanmıyor. Ürün fotoğrafı ve güncel fiyat Decathlon'un ürün sayfasında. SkiBase, Decathlon'un resmi aracı değil.

## 🛠️ Kurulum

Node.js 20.19 veya 22.12 ve üstü gerekir.

```bash
git clone https://github.com/007Kutay/skibase.git
cd skibase/app
npm ci
npm run dev      # http://localhost:5173
```

Test ve üretim derlemesi:

```bash
npm test
npm run build
```

Uygulama `app/` klasöründe. Vercel'de Root Directory `app` olarak ayarlı. MGM verisi tarayıcıdan doğrudan alınamadığı için geliştirmede Vite proxy'si, canlıda `app/api/mgm` sunucusuz fonksiyonu kullanılıyor. Herhangi bir gizli anahtar gerekmiyor. Web3Forms erişim anahtarı herkese açık olacak şekilde tasarlandığı için `app/src/feedbackService.js` içinde duruyor.

## 🧰 Kullanılanlar

React 19, Vite, Tailwind CSS 4, MapLibre GL (merkez konum haritası, istenince yükleniyor), Open-Meteo, MGM, Web3Forms, Vercel.

## 📁 Dosyalar

| Yol | İçerik |
| --- | --- |
| `app/src/Explore.jsx` | Merkezler ekranı ve karşılaştırma |
| `app/src/SkiMatch.jsx`, `EquipmentGuide.jsx` | Seviyeye göre öneri ve ekipman |
| `app/src/resortModel.js` | Sıralama ve veri geçerlilik kuralları |
| `app/src/weatherService.js` | MGM ve Open-Meteo bağlantısı |
| `app/src/equipmentCatalog.js` | İncelenmiş Decathlon Türkiye ürün listesi |
| `app/src/i18n.js` | Türkçe ve İngilizce metinler |
| `app/src/season.js` | Yeni yıl teması tarihleri |
| `app/tests/` | Otomatik testler |
| `docs/` | Ekran kayıtları (GIF) ve teknik notlar |

Ayrıntılı teknik notlar: [docs/teknik-notlar.md](docs/teknik-notlar.md)

## 📜 Lisans

Kod [MIT](LICENSE) lisanslı. Merkez fotoğrafları Wikimedia Commons'tan alındı; her birinin fotoğrafçısı ve CC lisansı uygulamadaki "Fotoğraf bilgisi ve kaynaklar" bölümünde yazıyor. Plus Jakarta Sans yazı tipi [SIL Open Font License](app/public/fonts/OFL.txt) ile kullanılıyor.

<div align="center">

⛷️ 2027'de bol karlı pistler! ❄️

</div>
