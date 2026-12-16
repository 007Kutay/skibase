# SkiBase — planlı ortak geliştirme

İş sırası MVP önceliğine dayanır. Süreler tahmin değil; her aşama bir öncekinin kabul ölçütlerine bağlı. Roller öneridir, görev üstlenme ve sonuçlar issue'larda doğrulanır.

| Aşama | ChatGPT/Codex | Claude Code | Çıkış ölçütü |
| --- | --- | --- | --- |
| 1. MVP denetimi (Elimizdeki Explore/SkiMatch) | Veri/sıralama/katalog incelemesi (SKB-102) | UI/mobil/performans incelemesi (SKB-101) | Karşılıklı rapor ve öncelikli regresyonlar; onaylı iş listesi. |
| 2. MVP düzeltmeleri | Veri geçerliliği, sıralama ve regresyon testleri | Onaylı erişilebilirlik/performance ve bileşen düzeltmeleri | Uygulama testleri + Vercel preview; kaynaklar gerçek ve hatalar görünür; mevcut tasarım korunur. |
| 3. Ortak veri sözleşmesi | Kaynak/zaman, ürün referansı ve envanter ayrımı, SkiMatch entegrasyon sözleşmesi | Personel CRUD/kiralama veri modeli, güvenlik ve auth tasarım önerisi | İki ajan incelemesi; Kutay veri sağlayıcısı ve yetkilendirme modelini onaylar. |
| 4. Staff Dashboard MVP | SkiMatch ve mağaza envanteri bağlantısı, entegrasyon testleri | Personel UI ve sunucu tarafı yetkilendirilmiş CRUD; stok/kiralama | Yetkisiz erişim başarısız; stok negatif olmaz; fiyat ve kiralama doğrulanır; gerçek kayıt/reload; demo veri açıkça ayrılır. |
| 5. Ürün kalitesi ve yayın | Rakip analizi, kaynak/karşılaştırma, işlevsel test | Mobil/performans ve erişilebilirlik denetimi | Kritik bulgu yok; güncel önizleme onayı; yalnızca Kutay'ın açık yayın talebiyle main. |

## Engeller

- Canlı pist/lift: işletmeciye ait güvenilir, izinli kaynak/servis yoksa durum "Doğrulanmadı" kalır.
- Geri bildirim: Upstash yapılandırılmadıysa form kapalı kalır; kullanıcı onayıyla server-side ortam değişkenleri girilir, token repoya konmaz.
- Decathlon: statik referans katalog, fiyat/stock feed yok. Satıcı ortaklığı/marka izni varsayılmaz.
- Staff Dashboard: henüz uygulama yok; veri sağlayıcısı ve sunucu taraflı auth seçilmeden sahte ürün/stok yönetimi oluşturulmaz.

Her aşamada bir işin sahibi ve başka bir inceleyeni bulunmalı. Görevler ancak dosya kapsamı ayrıldığında eşzamanlı yürütülür; bağımlılık varsa sırayla ilerlenir.
