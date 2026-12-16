// Existing repository values are reference data, not operator-confirmed live piste information.
export const LEVELS = [
  { id: 'beginner', label: 'Başlangıç', slope: 'green_blue_percent', color: 'Mavi / yeşil' },
  { id: 'intermediate', label: 'Orta', slope: 'red_percent', color: 'Kırmızı' },
  { id: 'advanced', label: 'İleri', slope: 'black_percent', color: 'Siyah' },
];

export const PRIORITIES = [
  { id: 'level', label: 'Seviyeme uygun pistler' },
  { id: 'snow', label: 'Bol kar' },
  { id: 'distance', label: 'Uzun pist ağı' },
];

export function shortName(resort) {
  return resort.name.replace(' Kayak Merkezi', '');
}

const MAX_OBSERVATION_AGE = 24 * 60 * 60 * 1000;
const FUTURE_TOLERANCE = 10 * 60 * 1000;
const EXPLICIT_ZONE = /(?:Z|[+-]\d{2}:?\d{2})$/i;
const dateFormatter = new Intl.DateTimeFormat('tr-TR', {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Istanbul',
});

export function parseObservationTime(value) {
  // A source timestamp without an explicit timezone is not reliable for freshness comparisons.
  if (typeof value !== 'string' || !EXPLICIT_ZONE.test(value)) return NaN;
  const iso = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})$/i.exec(value);
  if (!iso) return NaN;
  const [, y, m, d, h, min, sec = '0'] = iso;
  const year = Number(y), month = Number(m), day = Number(d);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (month < 1 || month > 12 || day < 1 || day > days[month - 1] ||
      Number(h) > 23 || Number(min) > 59 || Number(sec) > 59) return NaN;
  return Date.parse(value);
}

// The UI and recommendation engine share these exact validity boundaries.
export function observationTimeStatus(value, now = Date.now()) {
  if (value == null || value === '') return { status: 'missing', timestamp: null };
  if (typeof value === 'string' && !EXPLICIT_ZONE.test(value)) {
    return { status: Number.isFinite(parseObservationTime(value + 'Z')) ? 'ambiguous' : 'invalid', timestamp: null };
  }
  const timestamp = parseObservationTime(value);
  if (!Number.isFinite(timestamp)) return { status: 'invalid', timestamp: null };
  if (timestamp - now > FUTURE_TOLERANCE) return { status: 'future', timestamp };
  if (now - timestamp > MAX_OBSERVATION_AGE) return { status: 'stale', timestamp };
  return { status: 'fresh', timestamp };
}

const timeLabels = {
  missing: 'Zaman bilgisi yok',
  ambiguous: 'Saat dilimi belirsiz',
  invalid: 'Geçersiz zaman',
  future: 'Gelecek tarihli veri',
  stale: '24 saatten eski',
};

export function weatherSourceText(entry, now = Date.now()) {
  if (!entry?.data) return entry?.error ? 'Veri alınamadı' : entry?.loading !== false ? 'Veri yükleniyor…' : 'Veri yok';
  const { status, timestamp } = observationTimeStatus(entry.data.lastUpdated, now);
  const parts = ['Veri: ' + (entry.data.dataSource || 'Kaynak bilinmiyor')];
  if (timestamp !== null) parts.push(dateFormatter.format(timestamp));
  if (timeLabels[status]) parts.push(timeLabels[status]);
  if (entry.error) parts.push('Yenileme başarısız');
  else if (entry.loading) parts.push('Yenileniyor');
  return parts.join(' · ');
}

// keepWhileLoading: ekranda, yenileme sürerken son geçerli MGM ölçümünü göstermek için.
// Sıralama (observedSnow) bunu kullanmaz; yenilenen veri sonuç gelene kadar karşılaştırmaya girmez.
export function snowReading(entry, now = Date.now(), { keepWhileLoading = false } = {}) {
  const data = entry?.data;
  if (data?.snowDepth == null) return { value: null, label: 'Ölçüm yok' };
  if (typeof data.snowDepth !== 'number' || !Number.isFinite(data.snowDepth) || data.snowDepth < 0)
    return { value: null, label: 'Geçersiz ölçüm' };
  if (data.snowSource !== 'MGM') return { value: null, label: 'Kaynak doğrulanmadı' };
  if (entry.error) return { value: null, label: 'Yenileme başarısız' };
  const { status } = observationTimeStatus(data.lastUpdated, now);
  if (entry.loading) return keepWhileLoading && status === 'fresh'
    ? { value: data.snowDepth, label: 'MGM · yenileniyor' }
    : { value: null, label: 'Yenileniyor' };
  if (status !== 'fresh') return { value: null, label: timeLabels[status] };
  return { value: data.snowDepth, label: 'MGM' };
}

export function observedSnow(entry, now = Date.now()) {
  return snowReading(entry, now).value;
}

export function sortedResorts(resorts, entries = {}, sort = 'default', now = Date.now()) {
  if (sort === 'default') return resorts;
  const metric = resort => {
    const entry = entries[resort.id];
    if (sort === 'snowDepth') return observedSnow(entry, now);
    const raw = entry?.data?.[sort];
    if (raw == null || !['number', 'string'].includes(typeof raw) || (typeof raw === 'string' && !raw.trim())) return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
  };
  return [...resorts].sort((a, b) => {
    if (sort === 'name') return shortName(a).localeCompare(shortName(b), 'tr');
    const av = metric(a), bv = metric(b);
    if (av == null && bv == null) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    return sort === 'snowDepth' ? bv - av : av - bv;
  });
}

export function rankResorts(resorts, profile, entries = {}, now = Date.now()) {
  const level = LEVELS.find(item => item.id === profile.level);
  if (!level || !PRIORITIES.some(item => item.id === profile.priority)) return { results: [], snowUsed: false };
  const snows = resorts.map(resort => observedSnow(entries[resort.id], now));
  // Use snow only if all comparable resorts have recent readings.
  const snowUsed = profile.priority === 'snow' && snows.length > 0 && snows.every(value => value != null);
  const longest = Math.max(1, ...resorts.map(resort => resort.slopes.total_km));
  const deepest = Math.max(1, ...snows.filter(value => value != null));
  const results = resorts.map((resort, i) => {
    const share = resort.slopes[level.slope];
    const levelScore = share / 100;
    const lengthScore = resort.slopes.total_km / longest;
    const score = snowUsed
      ? 0.4 * levelScore + 0.6 * (snows[i] / deepest)
      : profile.priority === 'distance'
        ? 0.4 * levelScore + 0.6 * lengthScore
        : levelScore;
    const reasons = [`${level.color} pist payı: %${share} (referans veri)`];
    if (profile.priority === 'distance') reasons.push(`Pist ağı: ${resort.slopes.total_km} km (referans veri)`);
    if (snowUsed) reasons.push(`MGM kar ölçümü: ${snows[i]} cm`);
    return { resort, score, reasons };
  }).sort((a, b) => b.score - a.score || a.resort.id.localeCompare(b.resort.id));
  const countByScore = new Map();
  results.forEach(({ score }) => countByScore.set(score, (countByScore.get(score) || 0) + 1));
  results.forEach(result => {
    if (countByScore.get(result.score) > 1) result.reasons.push('Aynı puanda başka merkez var');
  });
  return { results, snowUsed };
}

export { suggestEquipment } from './equipmentCatalog.js';
