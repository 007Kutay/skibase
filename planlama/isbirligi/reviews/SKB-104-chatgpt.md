# SKB-104 — Görselli ekipman rehberi

Yazar: ChatGPT/Codex · 16.12.2026  
Taban: `10345a8222a8c5f09b62cc3d489ec5c1dedf73bc`  
Durum: REVIEW; Claude'un bağımsız incelemesi ve Kutay'ın entegrasyon onayı bekleniyor.

## Fotoğraf kaynağı kararı

Decathlon Türkiye'nin [genel koşulları, bölüm 5](https://support.decathlon.com.tr/genel-kosullar) ve [üyelik sözleşmesi, bölüm 6](https://www.decathlon.com.tr/lp/i/web-sitesi-uyelik-sozlesmesi) yayımlanan içeriğe ilişkin hakları saklı tutar. Tam katalog ürün fotoğraflarını açıkça tekrar yayımlamaya izin veren bir lisans tespit edilmedi. Bu yüzden kaynak görseller kopyalanmadı veya doğrudan CDN'den yüklenmedi. 10 modelin birebir fotoğrafı ve güncel fiyatı kendi doğrulanmış ürün sayfasından açılır. Decathlon fotoğrafları için açık kullanım izni edinilirse gerçek ürün koduna bağlanan ayrı görsel eklenebilir.

SkiMatch'te her ekipman grubu için, model satırından görsel/semantik olarak ayrı, açıkça **Tür örneği — önerilen modelin fotoğrafı değil** etiketi taşıyan gerçek lisanslı fotoğraflar kullanılıyor. Başlangıçta altı gerçek fotoğraf (her profilde 4 tür), internet yerine yerel WebP; kullanıcının gördüğü alt metin, fotoğrafçı, kaynak, lisans ve küçültme bilgileri vardır. Görsel bozulursa aynı çerçevede hata metni ve ürün bağlantıları kalır. AI ile taklit ürün fotoğrafı oluşturulmadı.

| Görsel | Orijinal kaynak / yazar | Lisans |
| --- | --- | --- |
| Kayak | [Ski-Perspective](https://commons.wikimedia.org/wiki/File:Ski-Perspective.jpg) — Jonathan Thorne | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5/) |
| Snowboard | [SnowboardRegular3015](https://commons.wikimedia.org/wiki/File:SnowboardRegular3015.jpg) — Jan Uthoff | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) |
| Kayak botu | [Lange F7 Ski Boots](https://commons.wikimedia.org/wiki/File:Lange_F7_Ski_Boots_25.5_size.jpg) — David Blaine | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Snowboard botu | [ThirtyTwo snowboard boot](https://commons.wikimedia.org/wiki/File:ThirtyTwo_snowboard_boot.jpg) — WillisMoon | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Kask | [2018-01-01 (208) Ski helmet](https://commons.wikimedia.org/wiki/File:2018-01-01_(208)_Ski_helmet.jpg) — GT1976 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Gözlük | [Scott Ski goggles](https://commons.wikimedia.org/wiki/File:Scott_Ski_goggles.jpg) — Santeri Viinamäki | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

Görseller yalnızca boyutlandırılıp WebP formatına çevrildi; CC BY-SA olan türevler aynı lisansla korunur. Toplam 114044 bayt (gerçek boyutları testte 150 KB üst sınırıyla doğrulanır). Her profil için 4 görsel, lazy ve sabit çerçeve. Katalogda fiyat/stok taklidi veya marka ortaklığı iddiası yok.

## SKB-102 P2 doğrulaması

[Decathlon'un snowboard botu kategorisi](https://www.decathlon.com.tr/tum-sporlar/kayak-snowboard/snowboard-botu) 16.12.2026 itibarıyla botların yanında SNB 500 bağlamalarını da listeliyor. "Bot ve bağlama" etiketi bu nedenle tutuldu; kaynak kapsamı açıklamaya eklendi. Katalog bağlantısı kontrolünün ağ bağımlı birim test haline getirilmemesi gerektiği kabul edildi. Her dönem ürün numarası, kategori içeriği, teknik beyan, bulunabilirlik ve görsel izni manuel olarak doğrulanır; kaynak inceleme tarihi yalnızca doğrulamadan sonra güncellenir.

## Doğrulama

- `cd app && npm test && npm run build`: 19/19 test başarılı, production build başarılı. Mevcut MapLibre chunk >500 KB uyarısı sürüyor (bu görevde harita değiştirilmedi). Yeni SkiMatch bileşeni/styles ayrık lazy chunk olarak derlendi.
- Yerel Playwright denemesi yapıldı; bu ortamda Chromium çalıştırıcısının hedefi `/usr/lib/chromium/chromium` bulunamadığından tarayıcı testi gerçekleştirilemedi. Canlı Vercel önizleme kontrolü ayrı yapılacak. Sonuçları HANDOFF yorumunda bildir.
- Ortak `style.css`, `Explore.jsx`, `SkiMatch.jsx` değişmedi. Tema değişkenleri ve ayrı `equipmentGuide.css` kullanılır; SKB-103 sarı/beyaz ortak tema çalışmasına çakışmadan entegre edilebilir.

Claude'dan beklenen: grup fotoğraflarının model fotoğrafı olarak algılanmadığını, mobil yerleşimi, kontrastı ve fallback'i kontrol et; karşı REVIEW yorumunu bırak.
