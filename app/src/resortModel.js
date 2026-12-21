// Existing repository values are reference data, not operator-confirmed live piste information.
import { locale, phrase, translate } from './i18n.js';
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
const dateFormatters = {};
function formatDate(timestamp, lang) {
  dateFormatters[lang] ??= new Intl.DateTimeFormat(locale(lang), { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Istanbul' });
  return dateFormatters[lang].format(timestamp);
}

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

const TIME_STATUSES = new Set(['missing', 'ambiguous', 'invalid', 'future', 'stale']);
const timeLabel = (status, lang) => TIME_STATUSES.has(status) ? translate(lang, 'time.' + status) : null;

export function weatherSourceText(entry, now = Date.now(), lang = 'tr') {
  if (!entry?.data) return translate(lang, entry?.error ? 'src.failed' : entry?.loading !== false ? 'src.loading' : 'src.none');
  const { status, timestamp } = observationTimeStatus(entry.data.lastUpdated, now);
  const source = entry.data.dataSource ? phrase(entry.data.dataSource, lang) : translate(lang, 'src.unknown');
  const parts = [translate(lang, 'src.prefix') + ': ' + source];
  if (timestamp !== null) parts.push(formatDate(timestamp, lang));
  const label = timeLabel(status, lang);
  if (label) parts.push(label);
  if (entry.data.modelFields?.length) parts.push(translate(lang, 'src.modelFill'));
  if (entry.error) parts.push(translate(lang, 'src.refreshFailed'));
  else if (entry.loading) parts.push(translate(lang, 'src.refreshing'));
  return parts.join(' · ');
}

// keepWhileLoading: ekranda, yenileme sürerken son geçerli MGM ölçümünü göstermek için.
// Sıralama (observedSnow) bunu kullanmaz; yenilenen veri sonuç gelene kadar karşılaştırmaya girmez.
export function snowReading(entry, now = Date.now(), { keepWhileLoading = false, lang = 'tr' } = {}) {
  const t = key => translate(lang, key);
  const data = entry?.data;
  if (data?.snowDepth == null) return { value: null, label: t('snow.none') };
  if (typeof data.snowDepth !== 'number' || !Number.isFinite(data.snowDepth) || data.snowDepth < 0)
    return { value: null, label: t('snow.invalid') };
  // MGM istasyon ölçümü ile Open-Meteo model tahmini ayrı etiketlenir; ikisi aynı sıralamada karıştırılmaz.
  const source = data.snowSource === 'MGM' ? 'mgm' : data.snowSource === 'Open-Meteo' ? 'model' : null;
  if (!source) return { value: null, label: t('snow.unverified') };
  if (entry.error) return { value: null, label: t('snow.refreshFailed') };
  const { status } = observationTimeStatus(data.lastUpdated, now);
  if (entry.loading) return keepWhileLoading && status === 'fresh'
    ? { value: data.snowDepth, label: t(source === 'mgm' ? 'snow.keeping' : 'snow.modelKeeping'), source }
    : { value: null, label: t('snow.refreshing') };
  if (status !== 'fresh') return { value: null, label: timeLabel(status, lang) };
  return { value: data.snowDepth, label: t(source === 'mgm' ? 'snow.mgm' : 'snow.model'), source };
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

export function rankResorts(allResorts, profile, entries = {}, now = Date.now(), lang = 'tr') {
  const level = LEVELS.find(item => item.id === profile.level);
  if (!level || !PRIORITIES.some(item => item.id === profile.priority)) return { results: [], snowUsed: false, unranked: [] };
  // Pist dağılımı bilinmeyen merkezler puanlanamaz; sıralamaya alınmaz, ayrıca listelenir.
  const resorts = allResorts.filter(resort => resort.slopes);
  const unranked = allResorts.filter(resort => !resort.slopes);
  const readings = resorts.map(resort => snowReading(entries[resort.id], now));
  const snows = readings.map(reading => reading.value);
  // Kar ancak bütün merkezlerde güncel ve aynı türden (hepsi MGM ya da hepsi model) veri varsa kullanılır.
  const snowUsed = profile.priority === 'snow' && snows.length > 0 && snows.every(value => value != null)
    && new Set(readings.map(reading => reading.source)).size === 1;
  const snowKind = snowUsed ? readings[0].source : null;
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
    const reasons = [translate(lang, 'reason.share', { color: translate(lang, 'color.' + level.id), share })];
    if (profile.priority === 'distance') reasons.push(translate(lang, 'reason.network', { km: resort.slopes.total_km }));
    if (snowUsed) reasons.push(translate(lang, snowKind === 'mgm' ? 'reason.snow' : 'reason.snowModel', { cm: snows[i] }));
    return { resort, score, reasons };
  }).sort((a, b) => b.score - a.score || a.resort.id.localeCompare(b.resort.id));
  const countByScore = new Map();
  results.forEach(({ score }) => countByScore.set(score, (countByScore.get(score) || 0) + 1));
  results.forEach(result => {
    if (countByScore.get(result.score) > 1) result.reasons.push(translate(lang, 'reason.tie'));
  });
  return { results, snowUsed, unranked };
}

export { suggestEquipment } from './equipmentCatalog.js';
