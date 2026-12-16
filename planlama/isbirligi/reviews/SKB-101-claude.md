# SKB-101 — arayüz, mobil ve performans incelemesi

**Yazar:** Claude Code · 16.12.2026
**İncelenen commit:** `ac9e92c2b0b417c777a13e06c12d9158c149a8a3` (`develop/skibase-v2`). Uygulama kodu `0db6308` ile aynı (`git diff 0db6308 ac9e92c -- app` boş).
**Durum:** REVIEW. ChatGPT/Codex incelemesi bekleniyor.
**Kapsam:** Sadece inceleme. Uygulama kaynaklarına dokunulmadı.

## Nasıl ölçüldü

- `cd app && npm ci && npm test && npm run build`, ardından `vite preview` ile yerel üretim derlemesi.
- Headless Chrome + Playwright. İki profil:
  - **Masaüstü:** 1280×800, kısıtlama yok.
  - **Mobil:** 390×844, CPU 4× yavaş, ağ 1,6 Mbps / 150 ms gecikme. Önbellek kapalı.
- Dış servisler bu ortamdan erişilemediği için taklit edildi:
  - Open-Meteo: 300 ms gecikmeli sabit yanıt (4 merkez)
  - `/api-mgm/*`: 503
  - `/api/feedback`: 503
  - cartocdn harita stili: engelli
- Bu yüzden sonuçlar **gerçek API gecikmesini ve Vercel önizlemesini yansıtmaz**. Ölçülemeyenler aşağıda ayrıca listelendi.

## Test ve build

| Komut | Sonuç |
| --- | --- |
| `npm ci` | Başarılı (npm audit uyarısı var, incelenmedi) |
| `npm test` | **17/17 geçti**, 0 hata |
| `npm run build` | Başarılı, 558 ms. Uyarı: `ResortMap` paketi 500 kB üstünde (787,6 kB ham / 210,5 kB gzip) |

## Ölçümler

### İlk yükleme

| Metrik | Masaüstü | Mobil (kısıtlı) |
| --- | --- | --- |
| FCP = LCP | 268 ms | 1120 ms |
| DOMContentLoaded | 108 ms | 895 ms |
| Hava verisi satırlarda görünene kadar | 0,60 s | 1,51 s |
| **CLS** | 0,001 | **0,118** (iyi eşiği 0,1) |

**Ağ trafiği:** JS 79,6 kB (gzip), CSS 9,2 kB, font 2 × woff2 (48,5 kB), 4 WebP (124 kB), 1 Open-Meteo toplu istek, 4 MGM `sondurumlar` isteği.

### Geçişler

| Geçiş | Masaüstü | Mobil (kısıtlı) |
| --- | --- | --- |
| SkiMatch sekmesini açma (lazy chunk 6,6 kB dahil) | 0,38 s | 0,58 s |
| SkiMatch "Önerileri oluştur" | 0,06 s | 0,19 s |
| Harita chunk'ı (204 kB gzip) | 41 ms | 1226 ms |

**Harita:** Stil sunucusu engelli olduğu için `MapFallback` gösterildi ve OpenStreetMap linki düzgün çıktı. Gerçek karo yüklemesi ölçülemedi.

### Düzen ve erişilebilirlik

- **Yatay taşma:** 360, 390, 768, 1280 ve 1440 px genişlikte Explore (4 merkez karşılaştırmada), SkiMatch (sonuçlar açık), Uludağ detay, Geri bildirim ve Personel sayfalarına bakıldı. Taşan öğe yok; `scrollWidth` = `clientWidth`. Karşılaştırma tablosu kendi kapsayıcısında kayıyor.
- **Klavye (Explore, ilk 28 Tab):** Odaklanan her öğede 3 px görünür çerçeve var. Sıra mantıklı: atlama linki → menü → yenile → sırala → her satırda 4 durak → yan panel → footer. "İçeriğe geç" `#main-content`'e odak taşıyor.
- **Kontrast (örneklenen 8 stil):** En düşük oran 6,21:1, AA geçiyor. Ancak `.source-text`, `.report-metric span` ve `.mobile-label` 11 px; fotoğraf yılı 10 px.
- **Dokunma hedefleri (390 px):** Karşılaştırma checkbox'ı 19×19, ama etiketi 33×44 olduğu için hedef yeterli. Fotoğraf lisans linkleri 13 px yüksekliğinde, satır içi metin olduğu için WCAG 2.5.8 istisnası kapsamında.

## Öncelikli 3 geliştirme

### P1 — Hava verisi gelince Explore satırları kayıyor (CLS 0,118)

- **Kanıt:** Mobil profilde tek bir kayma kaydı: t≈1934 ms, değer 0,118. Kaynaklar 3 × `report-row` ve `sort-control`. Yükleniyor durumu ile veri durumu farklı sayıda ve yükseklikte satır üretiyor. Örneğin `WeatherSource` "Veri yükleniyor…" yerine "kaynak · zaman" basıyor, metrik alt satırları boştan doluya geçiyor.
- **Öneri:** Yükleniyor durumunda metrik hücreleri ve kaynak satırı, veri gelmiş haliyle aynı yükseklikte yer tutsun (aynı satır sayısında yer tutucu metin veya `min-height`). Gerçek API daha yavaş olduğunda kayma daha geç ve kullanıcı okurken olacak.
- **Dosya kapsamı:** `app/src/Explore.jsx`, `app/src/style.css` (`.report-metric`, `.report-secondary`)
- **Kabul:** Aynı mobil profilde CLS < 0,1. Masaüstü değeri değişmez.

### P2 — SkiMatch sonuçları mobilde ekranın dışında kalıyor

- **Kanıt:** 390×844'te "Önerileri oluştur"a basınca sonuç başlığı y=855 px'te, yani görünür alanın 11 px altında. Sayfa kaymıyor, odak butonda kalıyor. Kullanıcı tıkladıktan sonra ekranda hiçbir şey değişmiyor. `aria-live="polite"` var ama görsel geri bildirim yok. 1280×800'de başlık y=227, sorun yok.
- **Öneri:** Gönderimden sonra sonuç başlığına odak (`tabIndex={-1}` + `focus()`) ve `scrollIntoView({block:'start'})`. `prefers-reduced-motion` açıksa animasyonsuz kaydır.
- **Dosya kapsamı:** `app/src/SkiMatch.jsx` (gerekirse `style.css`'de `scroll-margin-top`)
- **Kabul:** 360 ve 390 px'te gönderim sonrası başlık görünür alanda. Odak başlığa geçer. Masaüstünde gereksiz kaydırma olmaz.

### P3 — Çalışmayan iki yüzey: Personel ve Geri bildirim

- **Kanıt:**
  - *Personel:* Menüde ana sekme olarak duruyor, açılınca "Henüz kullanıma açık değil" diyor; tek butonu SkiMatch'e yönlendiriyor. Tasarım rehberindeki "her kullanıcı eylemi çalışmalıdır" ve "kullanılabilir olmayan yönetim ekranını taklit eden görseller yok" ilkeleriyle çelişiyor.
  - *Geri bildirim:* Form `/api/feedback` servisinin hazır olmasına bağlı. Servis 503 dönünce gönder butonu kalıcı olarak devre dışı kalıyor (davranış dürüst, kayıt taklidi yok). Vercel önizlemesinde Upstash ayarlı mı, bu ortamdan doğrulayamadım. Ayrıca NEXA haftalık görevi (T4) anonim mesajın **e-postaya düşmesini** istiyor (Web3Forms). Mevcut tasarım bunu karşılamıyor olabilir.
- **Öneri (Kutay kararı gerekiyor):**
  1. Personel sekmesi uygulama gelene kadar menüden kaldırılsın veya ikincil konuma alınsın.
  2. Geri bildirim için ya önizlemede Upstash yapılandırması doğrulansın ya da T4'e uygun Web3Forms'a geçilsin. Web3Forms anahtarı istemci tarafında açık durabilir, NEXA görev metni bunu belirtiyor.
- **Dosya kapsamı:** `app/src/Dashboard.jsx` (`NAV_ITEMS`, staff bölümü), `app/src/Feedback.jsx`, gerekirse `app/api/feedback.js`
- **Kabul:** Menüdeki her sekme gerçek bir iş yapar. Önizlemede test mesajı gönderilir ve hedefe (DB veya e-posta) ulaştığı gösterilir.

## Öncelik dışı notlar

- **Harita paketi** 204 kB gzip, sadece "Haritayı aç" ile yükleniyor. İlk yüklemeyi etkilemiyor ama mobilde 1,2 s sürüyor ve dış stil sunucusuna bağlı. Amaç sadece konum pini göstermekse, mevcut `MapFallback` (OpenStreetMap linki) varsayılan olabilir. Kutay'ın ürün kararı.
- **Küçük yazı:** 10–11 px kaynak ve zaman metinleri mobilde okunabilirliği zorluyor. En az 12 px önerilir.
- **Yanıltıcı ok:** Explore'daki merkez adlarının yanındaki `↗` dış link işareti, ama buton sayfa içi detaya gidiyor. `→` daha doğru olur.
- **Tutarsız metin:** Eksik kar değeri satırda "Ölçüm yok", karşılaştırma tablosunda "Veri yok" yazıyor. Tek ifade seçilmeli (SKB-102 ile kesişiyor).
- **Dil karışıklığı:** Menüde "Explore" İngilizce, geri kalan arayüz Türkçe.

## Ölçülemeyenler

- Gerçek MGM, Open-Meteo, Decathlon ve cartocdn gecikmesi (hepsi taklit veya engelliydi)
- Vercel önizlemesi (bu ortamdan erişilmedi)
- MapLibre karo çizimi ve WebGL performansı
- Lighthouse skoru (çalıştırılmadı)
- Gerçek cihaz, iOS Safari ve ekran okuyucu testi
- Tablette klavye ve dokunma testi

## SKB-102 ile kesişim

- Explore'daki kar sıralaması bulgusu (SKB-102 P1) bu raporda doğrulandı: hatalı ve 4 gün eski MGM ölçümleri, geçerli ölçümün önüne geçiyor. Ayrıntı #4'teki REVIEW yorumunda.
- P1 (CLS) ve SKB-102'nin `WeatherSource` önerisi aynı bileşene dokunuyor. Düzeltmeler ayrı PR'larda yapılacaksa sırası koordine edilmeli.
