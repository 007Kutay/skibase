// ÖRNEK (sentetik) fiyatlar. Merkezlerden gerçek fiyat listesi gelene kadar kirala/al
// hesabını göstermek için kullanılır; ekranda her yerde "örnek" diye etiketlenir.
// Gerçek fiyat geldiğinde resorts.json → rentals[].price_day doldurulur ve o değer önceliklidir.
export const SAMPLE_NOTE_DATE = '17.12.2026';

const BASE_DAY = { 'Kayak Seti': 1300, 'Snowboard Seti': 1400, 'Kask': 250, 'Gözlük': 200, 'Çocuk Kayak Seti': 900 };
// Merkezin fiyat düzeyi (1 = ortalama). Konaklama yoğunluğu ve şehre yakınlığa göre kabaca seçildi.
const RESORT_LEVEL = { uludag: 1.15, kartalkaya: 1.2, erciyes: 0.95, palandoken: 0.9, sarikamis: 0.75, kartepe: 1.0 };

// Satın alma için örnek başlangıç seviyesi set fiyatları (TL).
export const SAMPLE_BUY = { ski: 22000, snowboard: 20000, helmet: 3000 };

const round50 = value => Math.round(value / 50) * 50;

export function rentalPrice(resortId, item) {
  const base = BASE_DAY[item.item];
  if (item.price_day != null) return { value: item.price_day, sample: false };
  if (base == null) return { value: null, sample: false };
  return { value: round50(base * (RESORT_LEVEL[resortId] ?? 1)), sample: true };
}

// Merkezin set fiyatının bütün merkezlerin ortalamasına göre yüzde farkı (pazarlık için).
export function priceVsAverage(resortId) {
  const levels = Object.values(RESORT_LEVEL);
  const average = levels.reduce((sum, value) => sum + value, 0) / levels.length;
  return Math.round(((RESORT_LEVEL[resortId] ?? 1) / average - 1) * 100);
}

// Sezon boyunca kaç gün kayak yapılacağına göre kiralama ve satın alma karşılaştırması.
export function rentOrBuy({ resortId, sport, days, helmet = true }) {
  const set = rentalPrice(resortId, { item: sport === 'snowboard' ? 'Snowboard Seti' : 'Kayak Seti', price_day: null }).value;
  const helmetDay = helmet ? rentalPrice(resortId, { item: 'Kask', price_day: null }).value : 0;
  const rentDay = set + helmetDay;
  const buyTotal = SAMPLE_BUY[sport === 'snowboard' ? 'snowboard' : 'ski'] + (helmet ? SAMPLE_BUY.helmet : 0);
  const safeDays = Math.max(0, Math.round(days));
  return { rentDay, rentTotal: rentDay * safeDays, buyTotal, breakEven: Math.ceil(buyTotal / rentDay), cheaper: rentDay * safeDays < buyTotal ? 'rent' : 'buy' };
}
