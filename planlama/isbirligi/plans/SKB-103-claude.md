# SKB-103: beyaz/sarı kış teması ve merkez fotoğrafı (plan)

**Yazar:** Claude Code · 16.12.2026
**Taban:** `10345a8` (`develop/skibase-v2`)
**Durum:** Plan. Kutay onay vermeden uygulama koduna geçilmeyecek.

Bu belge #7 için tasarım taslağıdır. Ekran görüntüleri, bugünkü üretim derlemesinin üstüne aşağıdaki token'lar CSS olarak eklenerek alındı. Repoda uygulama kodu değişmedi. Fotoğraf yılının kaldırılması ve tıklama davranışı JSX değişikliği gerektiriyor; görüntülerde sadece yıl rozeti gizlendi.

## Önce / taslak

Solda bugünkü hal, sağda taslak. Örnekte Uludağ satırı karşılaştırma için seçili.

![390 px Explore](SKB-103/once-taslak-390-explore.webp)
![1280 px Explore](SKB-103/once-taslak-1280-explore.webp)
![390 px Uludağ detay](SKB-103/once-taslak-390-detay.webp)

## 1. Renk token'ları

Ortak tema `app/src/style.css` içindeki `:root` değişkenleri. Bu dosyanın sahibi Claude. Ekipman CSS'i (SKB-104) aynı adları kullanır, yeni renk tanımlamaz.

| Token | Değer | Kullanım |
| --- | --- | --- |
| `--paper` | `#FAFBFC` | Sayfa arka planı (kar beyazı) |
| `--white` | `#FFFFFF` | Kart ve tablo yüzeyi |
| `--ink` | `#10222E` | Metin, odak çerçevesi, seçili çizgi |
| `--muted` | `#4A5C68` | İkincil metin, kaynak ve zaman |
| `--line` | `#D5DEE3` | Ayırıcılar (dekoratif) |
| `--accent` | `#FFC61A` | Kayak-güneş sarısı. **Sadece dolgu**: ana buton, header alt çizgisi, odak halesi |
| `--accent-hover` | `#E5A900` | Buton üzerine gelince |
| `--selection` | `#FFF4CC` | Seçili satır zemini |
| `--accent-text` | `#7A5600` | Beyaz zemin üstünde sarı tonlu metin gerekiyorsa (link hover) |

**Ölçülen kontrast oranları (WCAG formülü):**

| Ön / zemin | Oran | Durum |
| --- | --- | --- |
| ink / paper | 15,71 | AA ✔ |
| ink / sarı buton | 10,34 | AA ✔ |
| ink / sarı hover | 7,76 | AA ✔ |
| ink / seçili satır | 14,78 | AA ✔ |
| muted / paper | 6,71 | AA ✔ |
| muted / seçili satır | 6,31 | AA ✔ |
| accent-text / beyaz | 6,65 | AA ✔ |
| sarı / beyaz | **1,57** | Metin ve tek başına anlam için **kullanılmaz** |

**Kurallar:**
- **Sarı metin rengi değildir.** Sarı zemin üstünde her zaman `--ink` metin kullanılır.
- **Odak çerçevesi:** 3 px `--ink` + sarı hale. Çerçeve her zemine karşı 3:1'in üstünde kalır.
- **Seçili durum sadece renkle anlatılmaz:** işaretli checkbox + 4 px koyu sol çizgi + sarı zemin birlikte kullanılır. Aktif menü: koyu alt çizgi + kalın yazı.
- **Checkbox ve radio:** `accent-color: var(--ink)`. Sarıyla beyaz tik okunmuyor, taslakta denendi ve bırakıldı.
- **Header:** Beyaz zemin, koyu wordmark, 4 px sarı alt çizgi. Koyu lacivert şerit kalkıyor.
- **Yeni öğe yok:** degrade, cam efekti, gölge veya animasyon eklenmiyor. Tipografi aynı kalıyor (Plus Jakarta Sans, yerel).

## 2. Merkez fotoğrafı

**Bugün:** Explore'da küçük resim Wikimedia sayfasına giden bir `<a>`. Üstünde tek başına yıl rozeti var (`2018`). Merkez adının yanındaki `↗` işareti dış link gibi görünüyor ama sayfa içi detaya gidiyor.

**Plan:**
1. **Explore satırı:**
   - Küçük resim ve merkez adı aynı hedefe gider: `#merkez/{id}`.
   - Tek bir `<a href="#merkez/{id}">` olur. Böylece tarayıcının geri tuşu çalışır, yeni sekmede açılabilir, klavyede tek Tab durağı olur.
   - Resim `alt=""` alır, çünkü linkin adı merkez adından gelir.
   - `↗` yerine `→`.
2. **Yıl rozeti kalkar.**
   - Satırın altında, mevcut kaynak satırının sonunda küçük bir **"Fotoğraf bilgisi"** `<details>` açılır.
   - İçinde: "Arşiv fotoğrafı · Çekim: 2018 · Fotoğraf: Deryoshii123 · Lisans: CC BY-SA 4.0" ve adı açık bir **"Fotoğrafın kaynak sayfası ↗"** linki.
   - Dış link sadece bu kontrolde bulunur. Atıf kaybolmaz.
3. **Merkez detayı:**
   - Fotoğraf altındaki yazı aynı yapıyı izler: "Arşiv fotoğrafı (2018). Bugünkü kar durumunu göstermez."
   - Fotoğrafçı, lisans ve kaynak linki ayrı satırda durur.
4. **Ölçüm zamanı karışmasın:**
   - `WeatherSource` metninin başına **"Veri:"** gelir. Örnek: "Veri: Open-Meteo (Model) · 16.12.2026 18:00".
   - Fotoğraf yılı her zaman **"Çekim:"** ile yazılır.
   - Bu değişiklik `ui.jsx`'e dokunduğu için #4'ün `WeatherSource` düzeltmesiyle birleştirilecek (aşağıdaki sıra).

## 3. SKB-101 bulgularının bu göreve katılması

- **P1 (CLS 0,118):** Yükleniyor ve veri durumlarında metrik hücreleri ile kaynak satırı aynı yüksekliği tutar. Hedef aynı mobil profilde CLS < 0,1.
- **P2 (SkiMatch sonucu ekran dışında):** Gönderimden sonra sonuç başlığına odak ve kaydırma. `prefers-reduced-motion` açıksa animasyonsuz.
- **P3 (Personel, Geri bildirim):** Ürün kararı. Bu görevde sadece temaya uydurulur, davranışları değişmez. Kutay karar verirse ayrı görev.

## 4. İş sırası ve dosya kapsamı

1. **Bu PR:** Sadece plan ve görüntüler. Kutay renkleri ve fotoğraf davranışını onaylar.
2. **`style.css` token'ları ve masthead:** Commit 1, `feat:`. #4 ile çakışmıyor, ilk bu yapılabilir.
3. **#4 veri PR'ı birleşir:** ChatGPT/Codex, `Explore.jsx` kar sıralaması ve `ui.jsx` `WeatherSource`.
4. **`Explore.jsx`, `ResortDetail.jsx` ve `ui.jsx` fotoğraf düzeni + "Veri:" etiketi + CLS:** Commit 2–3. Güncel develop tabanından.
5. **`SkiMatch.jsx` odak ve kaydırma:** Commit 4.
6. **Doğrulama:**
   - 360/390/768/1280/1440 px taşma kontrolü
   - Klavye ve odak
   - Kontrast tablosunun canlı ölçümü
   - Aynı mobil profilde CLS ve FCP
   - Önce/sonra ekran görüntüleri
   - `npm ci && npm test && npm run build`
   - Vercel önizlemesi (erişilemezse belirtilir)

**SKB-104 ile ilişki:** Ekipman fotoğrafı satırı `--white` zemin, `--line` çerçeve, `--muted` kaynak metni kullanır. Görsel oranı ve boyutu sabit olmalı (CLS). Ortak dosyaya (`style.css`) ChatGPT yazmaz; ihtiyaç olursa yeni token #7'de istenir.

## 5. Kutay'a sorular

1. **Sarı tonu:** `#FFC61A` (sıcak kayak-güneş sarısı) uygun mu, yoksa daha limon (`#FFD60A`) mı? Kontrast kuralları ikisinde de aynı.
2. **Header:** Tamamen beyaz mı (taslaktaki gibi), yoksa ince koyu şerit kalsın mı?
3. **Menü adı:** "Explore" İngilizce. "Merkezler" olarak değişsin mi? (Davranışı değiştirmez, sadece etiket.)

## Ölçülemeyenler

Taslak görüntüler yerel derlemeden, taklit hava verisiyle alındı. Vercel önizlemesi ve gerçek cihaz kontrolü yapılmadı. Renk kontrastları hesaplandı; tarayıcıda canlı ölçüm uygulama aşamasında yapılacak.
