# SkiBase — AI slop'tan uzak tasarım rehberi

Tarih: 16 Aralık 2026

## Araştırma ve yaklaşım

AI slop, yalnızca bir estetik tarz değildir. Üretimde yeterli özen gösterilmediğinde ortaya çıkan, tekrar eden, düşük değerli veya güvenilmez içeriği ifade eder. Yapay zekâ destekli üretim otomatik olarak slop değildir; içerik doğruluğu, kullanılabilirlik, bağlam, bakım ve insan değerlendirmesi belirleyicidir.

### Okuma listesi

| Kaynak | SkiBase'e uygulanacak ilke |
| --- | --- |
| [Stanford Center for Internet and Society — AI Slop (Silbey & Hartzog, 2026)](https://cyberlaw.stanford.edu/publications/ai-slop/) | Özensiz çıktı ve kullanıcıya yüklenen doğrulama işini azalt. |
| [Columbia IGP — AI Slop and the Information Ecosystem (2026, PDF)](https://igp.sipa.columbia.edu/sites/igp/files/2026-06/AI%20Slop%20and%20the%20Information%20Ecosystem_IGP%20Report.pdf) | Bilginin niteliğini ve kaynak görünürlüğünü koru. |
| [Cambridge Dictionary — Slop, 2025](https://www.cambridge.org/news-and-insights/cambridge-dictionary-tracks-new-ai-words) | Terimin sözlük anlamı: düşük kaliteli çevrimiçi içerik. |
| [Nielsen Norman Group — Aesthetic and Minimalist Design](https://www.nngroup.com/articles/aesthetic-minimalist-design/) | Gereksiz her öğe asıl bilginin görünürlüğünü azaltır. |
| [Nielsen Norman Group — Why Does a Design Look Good?](https://www.nngroup.com/articles/why-does-design-look-good/) | Tutarlı tipografi, hizalama, görsel hiyerarşi ve sınırlı renk paleti. |
| [GOV.UK — Government Design Principles](https://www.gov.uk/guidance/government-design-principles) | Kullanıcı ihtiyacından başla, veriye dayan, sadeleştir ve test et. |
| [W3C — WCAG 2.2 yenilikleri](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/) | Klavye odağı, kavranabilir kontrol alanları, erişilebilirlik. |

## Ürün kararı: dağ koşulları bülteni

- Ana görev dört kayak merkezini karşılaştırmak. Explore'un temel yapısı fotoğraf üzerine metin bindiren gösterişli kartlar değil, hava / kar / rüzgâr sütunları olan yatay rapor satırları. Mobilde satırlar yerel metriklere ayrılır.
- Navigasyon üstte, markanın koyu lacivert rengi korunur. Buz beyazı/açık taş yüzey, koyu mürekkep ve yalnızca eylemlerde kullanılan pas turuncusu saha rehberi karakteri verir. Degrade, neon, cam bulanıklığı, dekoratif rozet ve gereksiz animasyon kullanılmaz.
- Fotoğrafların tümü gerçek bölgeye ait, lisanslı arşiv görselidir. Çekim yılı, yazar, kaynak ve lisans görünür. Arşiv fotoğrafı bugünkü kar durumunu göstermez.
- Kar ölçümü yoksa sıfır değil “Ölçüm yok”; hava tahmini ve istasyon ölçümü birbirinden ayrılır. Pist dağılımı/uzunluğu mevcut doğrulanmamış referans verisi olarak belirtilir; işletmecinin resmi bilgisinin yerine geçmez.
- SkiMatch'in nedenleri açıklanır, kar ölçümü karşılaştırılabilir değilse kar önceliği puanlanmaz. Sahte uyum yüzdesi, sahte AI danışmanı, doğrulanmamış bölge tavsiyesi ve özelliksiz “premium” kartlar yok.
- Personel paneli henüz uygulanmadı; kullanılabilir olmayan yönetim ekranını taklit eden görseller yok. Anonim feedback kayıt servisi veritabanı bağlanmadan başarı göstermez.
- Her kullanıcı eylemi çalışmalıdır; form ve navigasyon semantik kontroller kullanır. Bölümlerin hash adresleri belirli, tarayıcının geri düğmesi kullanılabilir.
- Önceki hız optimizasyonları korunur: yerel WebP, yerel font, toplu Open-Meteo isteği, önbellek, istem üzerine harita ve dinamik bölüm yüklemesi.

## Fotoğraf lisansları

WebP türevleri küçültülmüştür; görünümdeki küçük önizlemeler CSS ile kırpılır. Görsellerin yeniden kullanımında aşağıdaki lisanslar geçerlidir. CC BY-SA türevlerinin lisansı da CC BY-SA 4.0'dır.

| Merkez | Kaynak / fotoğrafçı | Lisans | Çekim |
| --- | --- | --- | --- |
| Uludağ | [Peak of Uludağ in Winter](https://commons.wikimedia.org/wiki/File:Peak_of_Uluda%C4%9F_in_Winter.jpg) — Deryoshii123 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 2018 |
| Erciyes | [KAYAK ERCİYES](https://commons.wikimedia.org/wiki/File:KAYAK_ERC%C4%B0YES_.jpg) — Hmyr2021 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 2018 |
| Palandöken | [Palandöken Mt. Erzurum 01](https://commons.wikimedia.org/wiki/File:Paland%C3%B6ken_Mt._Erzurum_01.jpg) — Zeynel Cebeci | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 2015, sonbahar |
| Kartalkaya | [Kartalkaya](https://commons.wikimedia.org/wiki/File:Kartalkaya.jpg) — Ozge Utan | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | 2011 |

## Her yeni özellik için kontrol listesi

- [ ] Ekranın çözdüğü kullanıcı ihtiyacı tek cümlede açıklanabiliyor.
- [ ] Her metin ve kontrol bilgi veriyor veya gerçek bir eylem sağlıyor.
- [ ] Veri kaynağı, ölçüm/tahmin ayrımı, güncellik ve eksik veri gösterimleri doğrulandı.
- [ ] Arşiv görsellerinin kimliği, lisansı ve tarihi kayıtlı.
- [ ] Mobil, tablet ve masaüstünde yatay taşma yok; klavye ile bütün etkileşimler kullanılabilir.
- [ ] Başarısız yükleme/kayıt gerçek durum olarak gösteriliyor.
- [ ] Performans ölçümleri yapılıyor; yükleme süresi ölçülmeden hız yüzdesi iddia edilmiyor.
- [ ] Gerçek kullanıcı geri bildirimleri inceleniyor, gereksiz öğeler kaldırılıyor.

Bu belge tek başına WCAG uygunluk belgesi ya da saha veri doğrulaması değildir.
