// Anonim geri bildirim Web3Forms üzerinden proje sahibinin e-postasına gider (NEXA T4).
// Web3Forms erişim anahtarı herkese açık olacak şekilde tasarlanmıştır ve istemci kodunda durabilir;
// başka hiçbir gizli anahtar bu dosyaya konmaz. Anahtar web3forms.com'da e-posta girilerek alınır.
export const WEB3FORMS_ACCESS_KEY = '59470454-10fe-4af3-a629-a9fa713597a7';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const CATEGORIES = ['Performans', 'Tasarım ve kullanım', 'Hatalı veri', 'Yeni özellik', 'Diğer'];

export function feedbackAvailable(key = WEB3FORMS_ACCESS_KEY) {
  return typeof key === 'string' && /^[0-9a-f-]{36}$/i.test(key.trim());
}

// Yalnızca kategori, puan ve mesaj gönderilir: ad, e-posta, IP veya cihaz bilgisi eklenmez.
export function buildFeedbackPayload({ category, rating, message }, key = WEB3FORMS_ACCESS_KEY) {
  const text = typeof message === 'string' ? message.trim() : '';
  if (!CATEGORIES.includes(category) || text.length < 10 || text.length > 800) return null;
  if (rating != null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) return null;
  return {
    access_key: key.trim(),
    subject: `SkiBase anonim geri bildirim · ${category}`,
    from_name: 'SkiBase',
    Konu: category,
    Puan: rating == null ? 'Belirtilmedi' : `${rating}/5`,
    message: text,
  };
}

export async function sendFeedback(payload, request = fetch) {
  const response = await request(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });
  let result = null;
  try { result = await response.json(); } catch { /* geçersiz yanıt aşağıda başarısız sayılır */ }
  return { ok: response.ok && result?.success === true, status: response.status };
}
