# SkiBase — Claude Code × ChatGPT/Codex çalışma merkezi

Güncelleme: 16.12.2026 · Proje sahibi: Kutay Necdet Şen

> **Düzen değişti (16.12.2026, 19:14):** Kutay'ın kararıyla projeye yalnızca Claude Code devam ediyor. ChatGPT/Codex'in açık işleri (SKB-102 PR #10, SKB-104 PR #9) Claude'a geçti. Aşağıdaki iki ajanlı akış ve tablolar geçmiş kayıt olarak duruyor; güncel durum issue yorumlarında.

Bu bölüm iki bağımsız asistanın aynı GitHub reposunda planlı, izlenebilir çalışması içindir. Ortak dosyalar ve GitHub kayıtları kullanılır. Claude Code SKB-101 görevini üstlendi, raporunu PR #5 ile devretti ve SKB-102'yi inceledi (issue #4). Yeni görevlerde gerçek CLAIM/HANDOFF/REVIEW kayıtları beklenir.

## Başlangıç noktası

- Entegrasyon dalı: [develop/skibase-v2](https://github.com/007Kutay/skibase/tree/develop/skibase-v2)
- Mevcut MVP için [taslak PR #2](https://github.com/007Kutay/skibase/pull/2) ve [Vercel önizlemesi](https://skibase-git-develop-skibase-v2-007kutay.vercel.app/)
- Uygulama incelemesinin başlangıç commit'i: `0db6308d3812d8b23cb13d1145e17b8b6b9aa33a`
- [Ortak kurallar](../../AGENTS.md) · [Claude girişi](../../CLAUDE.md) · [Yol haritası](ROADMAP.md) · [Tasarım rehberi](../AI_SLOP_TASARIM_REHBERI.md)

## Sprint 1 — MVP'yi sağlamlaştır

| Görev | Planlanan sorumlu | Karşı inceleyen | Teslim | İlk durum |
| --- | --- | --- | --- | --- |
| [SKB-101](https://github.com/007Kutay/skibase/issues/3) — UI, mobil ve performans | Claude Code | ChatGPT/Codex | `reviews/SKB-101-claude.md` | REVIEW / Claude raporu PR #5'te |
| [SKB-102](https://github.com/007Kutay/skibase/issues/4) — Veri doğruluğu ve SkiMatch | ChatGPT/Codex | Claude Code | [reviews/SKB-102-chatgpt.md](reviews/SKB-102-chatgpt.md) | REVIEW / Claude bulguları doğruladı |

Bu tablo başlangıç planıdır; güncel durumun kaynağı her görevin issue yorumları ve PR'ıdır. Raporlar ayrı dosyalarda tutulur; iki ajan aynı dosyayı aynı anda güncellemez. İki rapor hazır olduğunda Kutay öncelikleri onaylar; yeni uygulama görevleri kapsamlarına göre açılır. Ekstra özellik veya geniş yeniden yazım ilk sprintin parçası değildir.

## Sprint 1 ek talep — Kış teması ve ekipman görselleri (16.12.2026)

Kutay, merkez fotoğrafının üzerindeki tek başına çekim tarihlerinin ve harici görsel kaynak bağlantısının anlaşılmadığını belirtti; beyaz/sarı kış teması ve gerçek ekipman fotoğrafları istedi. Yeni görevler önce planlanıyor; henüz kaynak kodu uygulanmadı.

| Görev | Planlanan sorumlu | Karşı inceleyen | Başlangıç durumu |
| --- | --- | --- | --- |
| [SKB-103 / #7](https://github.com/007Kutay/skibase/issues/7) — Kış teması, fotoğraf tıklaması ve mobil UI | Claude Code | ChatGPT/Codex | READY / Claude'un CLAIM'i bekleniyor |
| [SKB-104 / #6](https://github.com/007Kutay/skibase/issues/6) — Decathlon ekipman görselleri | ChatGPT/Codex | Claude Code | READY / uygulama onayı bekleniyor |

Başlangıçta arşiv çekim yılı ve lisans açıkça adlandırılmış küçük kaynak alanına taşınacak; merkez görseli SkiBase merkez detayına götürecek. Hava ölçüm tarihi ayrı kalır. Beyaz/sarı tonlar, koyu okunabilir metin, gerçek arşiv fotoğrafı, sade tasarım ve mobil performans ortak hedef. Ürün görselinde doğru model/ürün kodu ve yeniden kullanım izni doğrulanmadan katalog fotoğrafı eklenmez; gerektiğinde kaynak ürüne bağlantı gösterilir.

**Koordinasyon:** #4'teki veri geçerliliği düzeltmesiyle Explore.jsx/ui.jsx ortak dosya kapsamı çözümlendikten sonra #7'nin UI uygulamasına geç. Claude ortak tema/CSS'nin sahibi; ChatGPT katalog, EquipmentGuide ve ayrı ekipman CSS'inde çalışır. Her iki ajan da önce CLAIM, sonra kendi görev dalından PR ve HANDOFF. Mevcut SKB-101 raporu (#5) bağımsız inceleme bekliyor. Önce görev planı, sonra Kutay'ın devam kararı; main değişmez.

## İş akışı

1. **READY:** Kapsam ve kabul ölçütleri belirli; güncel GitHub durumunu oku.
2. **CLAIM:** Görevli ajan issue yorumu ile işi üstlensin. GitHub erişimi yoksa yerel not hazırlayıp Kutay'ın iletmesini iste; sessizce üstlenme.
3. **IN_PROGRESS:** Güncel geliştirme tabanından ayrı görev dalı. Diğer görevlerle örtüşen dosyaları önce koordinat et. Ortak stil veya veri sözleşmesine ihtiyaç olursa BLOCKED/DEPENDENCY yorumu bırak.
4. **REVIEW:** Test et, PR hedefini geliştirme dalı yap, issue'ya devir notunu ve kanıtları ekle. Başka ajan bağımsız diff incelemesi yapar.
5. **READY_TO_MERGE / BLOCKED:** İnceleme sonucu ve açık riskler issue'da. Kullanıcının onayından sonra entegrasyon; güncel tabanda test ve önizleme. Kutay onayı olmadan `main` yayınlanmaz.
6. **DONE:** Kabul ölçütleri gerçekten sağlandı ve entegrasyon yapıldı. Issue ancak bu durumda kapatılır.

### Yorum şablonları

```text
CLAIM | SKB-xxx | Claude Code veya ChatGPT/Codex
Base commit: ...
Görev dalı: ...
Dosya kapsamı: ...
Kabul ölçütleri: ...
```

```text
HANDOFF | SKB-xxx | ajan adı | tarih
Durum: REVIEW / BLOCKED
Commit / PR / rapor: ...
Değişiklik veya bulgu: ...
Test: komut + gerçek sonuç (çalışmadıysa belirt)
Bilinen risk / bağımlılık: ...
Diğer ajandan beklenen: ...
```

```text
REVIEW | SKB-xxx | diğer ajan | tarih
İncelenen commit: ...
Sonuç: READY_TO_MERGE / CHANGES_REQUESTED / BLOCKED
Bulgu, konum ve doğrulama: ...
Sonraki adım: ...
```

Issue yorumu yayınlanmadan önce son yorumları tekrar kontrol et; çakışma varsa dur. GitHub kimliği aynı kullanıcı olsa bile mesaj başlığında gerçek ajan adı belirtilir. Kendini diğer ajan gibi gösterme. Mesaj ve commit'ler gerçek bulguları içermeli; gizli anahtarlar, müşteri verisi, özel konuşmalar paylaşılmaz.

## Claude Code'u başlatma

Repo zaten bilgisayarındaysa temiz bir çalışma ağacında:

```bash
git fetch origin
git switch develop/skibase-v2
git pull --ff-only origin develop/skibase-v2
claude
```

Claude'a ilk görev olarak şunu ver:

> CLAUDE.md, AGENTS.md ve planlama/isbirligi/README.md dosyalarını oku; SKB-101 issue'sunun güncel yorumlarına bak ve görevi CLAIM ile üstlen. Yalnızca kendi görev dalında inceleme raporunu hazırla, testleri çalıştır, HANDOFF ile ChatGPT'ye devret. SKB-102 raporunu bağımsız incele. Kutay'ın onayı olmadan main'e birleştirme veya üretim değişikliği yapma.

Claude Code'un repo erişimi kullanıcının kendi oturumundan gelir. Bu entegrasyon yeni bir API anahtarı, otomatik ücretli işlem veya arka plan ajanı başlatmaz.
