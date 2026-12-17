// Yılbaşı dönemi: 15 Aralık – 15 Ocak (İstanbul saatiyle). Dönem dışında tema kendiliğinden kapanır.
// Dönemdeyse karşılanan yılı (ör. 2027), değilse null döner.
export function newYearSeason(now = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: 'numeric', day: 'numeric' })
    .formatToParts(new Date(now));
  const get = type => Number(parts.find(part => part.type === type)?.value);
  const year = get('year'), month = get('month'), day = get('day');
  if (month === 12 && day >= 15) return year + 1;
  if (month === 1 && day <= 15) return year;
  return null;
}

// Aralık'ta yeni yıl henüz gelmedi: "Mutlu yıllar" yerine "yeni yıl yaklaşıyor" denir.
export function beforeNewYear(now = Date.now()) {
  const month = Number(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', month: 'numeric' }).format(new Date(now)));
  return month === 12;
}

// Kayak sezonu yıl dönümüne yayılır: 2027 yılbaşı dönemi → "2026/27".
export function seasonLabel(year) {
  return `${year - 1}/${String(year).slice(2)}`;
}
