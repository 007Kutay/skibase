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
