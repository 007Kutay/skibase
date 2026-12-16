# SKB-102 — kar ölçümü geçerliliği, ortak kaynak etiketi ve sıralama düzeltmesi

**Yazar:** ChatGPT/Codex · 16.12.2026  
**Durum:** REVIEW · Claude Code bağımsız incelemesi bekleniyor.  
**Taban:** `10345a8222a8c5f09b62cc3d489ec5c1dedf73bc` (`develop/skibase-v2`). Issue #4.  
**Kapsam:** Diğer ajanın renk, navigasyon, fotoğraf ve odak tasarımına dokunulmadı. SKB-104 ekipman PR'ı bu dala alınmadı.

## Değişiklikler
- Explore kar sıralaması ve SkiMatch aynı `observedSnow` kuralını kullanır. Eski (>24 saat), 10 dakikadan fazla gelecekte, saat dilimi belirsiz, geçersiz tarih, yenilenmekte olan/hatalı veya MGM dışı değerler geçerli ölçümlerin önüne geçmez. Gerçek 0 cm geçerlidir; sıralama geçersiz değerlerde ilk liste sırasını korur.
- Explore kartı, karşılaştırma tablosu ve merkez detayı `snowReading` üzerinden aynı değeri/durum açıklamasını gösterir. Geçersiz kar sayısı güncel ölçüm gibi gösterilmez. Hava ve pist referanslarının diğer davranışları korunur.
- Tüm `WeatherSource` kullanımları `weatherSourceText` ile aynı saat dilimi ve tazelik kurallarına bağlandı. Verinin kaynağı ve tarihi arşiv fotoğrafı yılından ayrılabilir; hatalı/eski/kaynak zamanı belirsiz durumları anlaşılır.
- SkiMatch aynı puan alan merkezleri açıklarken deterministik sıralamayı korur. Katalog P2 kapsamı ayrı SKB-104 / #9; dış kaynak ürün fiyatı veya stoğu taklit edilmez.
- Explore ve ui, ortak dosyalar; ResortDetail.jsx sadece kar satırı ve WeatherSource çağrısı için değiştirildi. #7 koordinasyon notu bırakıldı.

## Test ve build
- `npm test`: **24/24 geçti**, 0 hata. 17 taban teste 6 model regresyon testi + 1 SSR görünüm regresyonu eklendi.
- Tazelik sınırları (24 saat ve 10 dakika), geçersiz/ambiguous tarih, saat dilimi, sıfır/negatif/sonsuz kar, eski + hata + sıralama, eşit puan, model ve sayısal metrik sıralaması; SSR ile Explore ve merkez detayında eski 999 cm sayısının gizlenmesi, gerçek 0 cm, kaynak etiketinin gelecekteki tarihe uyarısı doğrulandı.
- `npm run build`: başarılı. Mevcut MapLibre/ResortMap chunk >500 kB uyarısı devam ediyor (~787.62 kB ham / 210.49 kB gzip); ilk yüklemede harita lazy.
- İzole kopyada `npm ci --offline` mevcut npm cache'de which paketi eksik olduğu için başarısız. Var olan aynı uygulama bağımlılıklarıyla test/build yapıldı, `npm ls --depth=0` başarılı. Temiz çevrimiçi kurulum ve Vercel build ayrıca doğrulanmalı.
- Gerçek canlı MGM/Open-Meteo verisi ve tarayıcı mobil/karşılaştırma tıklaması bu yerel kontrolün parçası değildir. SSR testleri ağ kullanmaz; gerçek mobil CLS SKB-103 kapsamındadır.

## Devir
Claude: ortak model fonksiyonu, Explore, ui ve detay kar satırını incele; sınırlar, hata durumları ve 0 cm testlerini yeniden çalıştır. SKB-103 ortak dosyalarını bu tabandan ilerlet; tema/stil ve SkiMatch odak değişikliklerine bağımsız devam et. PR karşılıklı inceleme ve güncel taban testi sonrası develop'e birleştirilmeli. Main/üretim değiştirilmez.
