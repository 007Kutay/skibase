// This module runs only on the server. Never expose the database token via VITE_*.
const CATEGORIES = new Set(['Performans', 'Tasarım ve kullanım', 'Hatalı veri', 'Yeni özellik', 'Diğer']);
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
const SCRIPT = `
if redis.call('EXISTS', KEYS[3]) == 1 then return 2 end
local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], 60) end
if count > 40 then return 0 end
redis.call('LPUSH', KEYS[2], ARGV[1])
redis.call('LTRIM', KEYS[2], 0, 999)
redis.call('SET', KEYS[3], '1', 'EX', 86400)
return 1
`;

export function validateFeedback(input) {
  if (typeof input !== 'object' || !input || Array.isArray(input)) return null;
  const { category, rating, message, requestId, website } = input;
  if (typeof requestId !== 'string' || !UUID.test(requestId) || !CATEGORIES.has(category)) return null;
  if (rating != null && (!Number.isInteger(rating) || rating < 1 || rating > 5)) return null;
  if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 800 || (website != null && website !== '')) return null;
  // Explicit allow-list: no contact, IP, user agent, fingerprint or user ID.
  return { id: requestId, category, rating: rating ?? null, message: message.trim() };
}

export function feedbackConfig(env = process.env) {
  const url = env.UPSTASH_REDIS_REST_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    if (new URL(url).protocol !== 'https:') return null;
    return { url: url.replace(/\/+$/, ''), token };
  } catch { return null; }
}

export async function storeFeedback(record, config, request = fetch, now = Date.now()) {
  const stored = JSON.stringify({ ...record, createdAt: new Date(now).toISOString() });
  const rate = `skibase:feedback:rate:${Math.floor(now / 60000)}`;
  const response = await request(config.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${config.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(['EVAL', SCRIPT, '3', rate, 'skibase:feedback:messages', `skibase:feedback:receipt:${record.id}`, stored]),
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error('Storage unavailable');
  const result = await response.json();
  if (result.error || ![0, 1, 2].includes(result.result)) throw new Error('Storage unavailable');
  return result.result === 0 ? 'rate-limited' : 'saved';
}

export function createFeedbackHandler({ env = process.env, request = fetch, now = Date.now } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    const config = feedbackConfig(env);
    if (req.method === 'GET') {
      // Configuration readiness only; no messages or credentials are returned.
      return res.status(200).json({ available: Boolean(config) });
    }
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'GET, POST');
      return res.status(405).json({ saved: false });
    }
    if (!config) return res.status(503).json({ saved: false });
    if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).json({ saved: false });
    if (req.headers.origin) {
      try {
        if (new URL(req.headers.origin).host !== req.headers.host) return res.status(403).json({ saved: false });
      } catch { return res.status(403).json({ saved: false }); }
    }
    if (!String(req.headers['content-type'] || '').startsWith('application/json')) return res.status(415).json({ saved: false });
    let input;
    try {
      const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
      if (!raw || Buffer.byteLength(raw) > 6000) return res.status(400).json({ saved: false });
      input = JSON.parse(raw);
    } catch { return res.status(400).json({ saved: false }); }
    const record = validateFeedback(input);
    if (!record) return res.status(400).json({ saved: false });
    try {
      const result = await storeFeedback(record, config, request, now());
      if (result === 'rate-limited') return res.status(429).json({ saved: false });
      return res.status(201).json({ saved: true });
    } catch {
      return res.status(503).json({ saved: false });
    }
  };
}
