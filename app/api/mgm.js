// MGM servisine sunucu tarafı aracı. Tarayıcı MGM'yi doğrudan çağıramaz (CORS), bu yüzden
// istek buradan geçer. vercel.json: /api-mgm/:path* → /api/mgm?path=:path*
// Yalnızca MGM'nin herkese açık birkaç web servisine izin verilir.
const ALLOWED = new Set(['web/sondurumlar', 'web/tahminler/gunluk', 'web/merkezler', 'web/istasyonlar/ilAdDetay']);

export default async function handler(req, res) {
  const raw = Array.isArray(req.query.path) ? req.query.path.join('/') : String(req.query.path || '');
  const path = raw.replace(/^\/+|\/+$/g, '');
  if (!ALLOWED.has(path)) return res.status(404).json({ error: 'unknown MGM path' });

  const { path: _path, ...queryParams } = req.query;
  const qs = new URLSearchParams(queryParams).toString();
  const mgmUrl = `https://servis.mgm.gov.tr/${path}${qs ? '?' + qs : ''}`;

  try {
    const response = await fetch(mgmUrl, {
      headers: { Accept: 'application/json', Referer: 'https://www.mgm.gov.tr/', Origin: 'https://www.mgm.gov.tr' },
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return res.status(response.status).json({ error: 'MGM ' + response.status });
    const data = await response.json();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    return res.json(data);
  } catch (err) {
    // Hatanın nedeni (ör. sertifika zinciri) ayıklama için döndürülür; gizli bilgi içermez.
    return res.status(502).json({ error: err.message, cause: err.cause?.code || err.cause?.message || null });
  }
}
