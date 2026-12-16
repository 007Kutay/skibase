# SkiBase — ortak geliştirme kuralları

Bu dosya ChatGPT/Codex ve Claude Code için ortak talimat kaynağıdır. Kullanıcının son talebi önceliklidir.

## Her oturuma başlarken
1. Git durumunu, dalı, güncel commit'i ve varsa kullanıcıya ait commit edilmemiş değişiklikleri kontrol et; bunları ezme. GitHub üzerinden çalışan ajan da dal başını kontrol eder.
2. [Ortak çalışma merkezi](planlama/isbirligi/README.md), [yol haritası](planlama/isbirligi/ROADMAP.md), ilgili GitHub issue'nun son yorumları ve varsa son incelemeyi oku.
3. Tek bir görevi seç, kabul ölçütlerini ve değiştireceğin dosyaları issue yorumunda CLAIM olarak belirt. Başka ajan aynı görevi üstlendiyse bekle veya kapsamı ayır. Diğer ajanın cevabını varsayma.
4. Kod değişikliği için en güncel `develop/skibase-v2` tabanından `agent/claude/SKB-xxx-kisa-ad` veya `agent/chatgpt/SKB-xxx-kisa-ad` dalı aç; aynı dalda eşzamanlı yazma. Kullanıcı değişikliklerini koru. PR hedefi geliştirme dalıdır.

## Ürün ve teknik ilkeler
- React/Vite, `app/` kök dizini; mevcut menü, Explore, SkiMatch, Geri bildirim ve Personel girişini koru. Yeni bağımlılıkları gerekçelendir.
- Öncelik çalışan Explore + SkiMatch; sonra personel paneli. [Tasarım ilkeleri](planlama/AI_SLOP_TASARIM_REHBERI.md) korunur: sade, veri odaklı, mobil uyumlu; gereksiz rozetler, yapay skorlar, ağır efektler yok.
- MGM ölçümü ve Open-Meteo modeli ayrıdır; eksik veri sıfır değildir. Pist/lift durumu işletmeciyle doğrulanmadan canlı durum sayılmaz. Kaynak ve tarih görünür; güvenli koşul garantisi verilmez.
- Decathlon ürünleri referans kataloğudur; canlı stok/fiyat/ortaklık iddiası yok. Mağaza envanteri ve kiralama ayrı tutulur. Ölçü ve bağlama uygunluğu uzmanla doğrulanır.
- Gizli anahtar, token, müşteri bilgisi veya gerçek feedback mesajını repo/issue/PR'a koyma. Personel yetkisi sunucu tarafında uygulanmalı; DB bağlanmadan başarılı kayıt taklidi yapılmamalı.
- Küçük, tutarlı değişiklikler. İş dışı yeniden yazım, force-push, reset --hard, otomatik main birleştirmesi veya yeni ücretli servis yok. Kullanıcı istemedikçe üretim ayarlarını değiştirme.

## Doğrulama ve devir
- `cd app && npm ci && npm test && npm run build`. Kaynak değişikliklerinde ilgili regresyon testi; görünüm değişikliklerinde mobil/masaüstü/klavye ve performans kontrolü. Çalıştırılmayan testleri belirt.
- [Ortak çalışma merkezi](planlama/isbirligi/README.md) formatıyla issue'ya HANDOFF bırak: commit/PR, gerçek test sonucu, bilinen risk, sonraki adım. Karşı ajan REVIEW kaydını düşer; kendi işine karşı-ajan onayı verme.
- Ortak geliştirme dalına birleştirmeyi yalnızca güncel diff, test ve inceleme sonrasında, kullanıcı yetkilendirdiğinde yap. `main` yalnızca Kutay'ın açık yayın onayıyla.
- Ajanlara erişim yoksa bunu bildir; diğer ajana yapılmış veya onaylanmış iş atfetme. GitHub dosyaları ve issue yorumları ortak hafızadır, sohbetlerin birbirine otomatik aktarıldığı varsayılmaz.
