import { parseObservationTime } from './resortModel.js';

export const GLASS = 'surface-card';
export const ACTION = 'action-button';

const dateFormatter = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Istanbul' });

export function WeatherSource({ entry }) {
  if (!entry?.data) return <span className="text-white/70">{entry?.error || (entry?.loading !== false ? 'Veri yükleniyor…' : 'Veri yok')}</span>;
  const { data } = entry;
  const parsed = parseObservationTime(data.lastUpdated);
  const stale = Number.isFinite(parsed) && Date.now() - parsed > 24 * 60 * 60 * 1000;
  const time = Number.isFinite(parsed)
    ? dateFormatter.format(parsed)
    : data.lastUpdated ? `${data.lastUpdated} (saat dilimi belirsiz)` : 'Zaman bilgisi yok';
  return <span className="text-white/75">{data.dataSource} · {time}{stale ? ' · 24 saatten eski' : ''}{entry.error ? ' · Son alınan veri, yenileme başarısız' : entry.loading ? ' · Yenileniyor' : ''}</span>;
}

export function PisteSources({ resort }) {
  return <ul className="space-y-1 text-xs">{resort.piste_sources?.map(source => (
    <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sky-200 hover:text-white underline underline-offset-2">{source.label} ↗</a></li>
  ))}</ul>;
}

