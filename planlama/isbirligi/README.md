# SkiBase — Claude Code × ChatGPT/Codex çalışma merkezi

Güncelleme: 16.12.2026 · Proje sahibi: Kutay Necdet Şen

Bu bölüm iki bağımsız asistanın aynı GitHub reposunda planlı, izlenebilir çalışması içindir. Ortak dosyalar ve GitHub kayıtları kullanılır. Claude oturumu henüz bu çalışma düzenine bağlanmadı; Claude adına görev tamamlanmış veya kabul edilmiş sayılmaz.

## Başlangıç noktası

- Entegrasyon dalı: [develop/skibase-v2](https://github.com/007Kutay/skibase/tree/develop/skibase-v2)
- Mevcut MVP için [taslak PR #2](https://github.com/007Kutay/skibase/pull/2) ve [Vercel önizlemesi](https://skibase-git-develop-skibase-v2-007kutay.vercel.app/)
- Uygulama incelemesinin başlangıç commit'i: `0db6308d3812d8b23cb13d1145e17b8b6b9aa33a`
- [Ortak kurallar](../../AGENTS.md) · [Claude girişi](../../CLAUDE.md) · [Yol haritası](ROADMAP.md) · [Tasarım rehberi](../AI_SLOP_TASARIM_REHBERI.md)

## Sprint 1 — MVP'yi sağlamlaştır

| Görev | Planlanan sorumlu | Karşı inceleyen | Teslim | İlk durum |
| --- | --- | --- | --- | --- |
| [SKB-101](https://github.com/007Kutay/skibase/issues/3) — UI, mobil ve performans | Claude Code | ChatGPT/Codex | `reviews/SKB-101-claude.md` | READY / Claude bekleniyor |
| [SKB-102](https://github.com/007Kutay/skibase/issues/4) — Veri doğruluğu ve SkiMatch | ChatGPT/Codex | Claude Code | [reviews/SKB-102-chatgpt.md](reviews/SKB-102-chatgpt.md) | REVIEW / statik rapor hazır |

Bu tablo başlangıç planıdır; güncel durumun kaynağı her görevin issue yorumları ve PR'ıdır. Raporlar ayrı dosyalarda tutulur; iki ajan aynı dosyayı aynı anda güncellemez. İki rapor hazır olduğunda Kutay öncelikleri onaylar; yeni uygulama görevleri kapsamlarına göre açılır. Ekstra özellik veya geniş yeniden yazım ilk sprintin parçası değildir.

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
