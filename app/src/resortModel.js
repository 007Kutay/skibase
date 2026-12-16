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

export function parseObservationTime(value) {
  // A source timestamp without an explicit timezone is not reliable for freshness comparisons.
  return typeof value === 'string' && /(?:Z|[+-]\d{2}:?\d{2})$/i.test(value) ? Date.parse(value) : NaN;
}

export function observedSnow(entry, now = Date.now()) {
  const data = entry?.data;
  if (!data || entry.loading || entry.error || data.snowSource !== 'MGM' || data.snowDepth == null) return null;
  const time = parseObservationTime(data.lastUpdated);
  // Require dated, recent readings and reject future timestamps.
  if (!Number.isFinite(time) || now - time > 24 * 60 * 60 * 1000 || time - now > 10 * 60 * 1000) return null;
  return typeof data.snowDepth === 'number' && Number.isFinite(data.snowDepth) && data.snowDepth >= 0 ? data.snowDepth : null;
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
  return { results, snowUsed };
}

export function suggestEquipment({ sport, level }) {
  const beginner = level === 'beginner';
  const advanced = level === 'advanced';
  const main = sport === 'snowboard'
    ? (beginner ? 'Yumuşak flex all-mountain snowboard' : advanced ? 'Sürüş tarzına göre orta/sert flex snowboard' : 'Orta flex all-mountain snowboard')
    : (beginner ? 'Kolay dönüşlü, yumuşak flex pist kayağı' : advanced ? 'Sürüş tarzına ve zemine uygun performans kayağı' : 'Orta flex pist veya all-mountain kayağı');
  return [
    { name: main, detail: 'Boy, kilo, bot numarası ve sürüş tarzına göre uzmanla ölçülendir.' },
    { name: 'Kask ve uygun bot', detail: 'Uyumu mağazada dene; bağlama ayarını yetkili personele yaptır.' },
    { name: 'Gözlük ve katmanlı giysi', detail: 'Cam kategorisini görüş ve ışık koşullarına göre seç.' },
  ];
}
