import { parseObservationTime } from './resortModel.js';
import { resortPhotos } from './resortPhotos.js';

export const GLASS = 'plain-section';
export const ACTION = 'action-button';
const dateFormatter = new Intl.DateTimeFormat('tr-TR', { dateStyle:'short', timeStyle:'short', timeZone:'Europe/Istanbul' });
export function WeatherSource({ entry }) {
  if (!entry?.data) return <span className="source-text">{entry?.error ? 'Veri alınamadı' : entry?.loading !== false ? 'Veri yükleniyor…' : 'Veri yok'}</span>;
  const {data} = entry;
  const parsed = parseObservationTime(data.lastUpdated);
  const stale = Number.isFinite(parsed) && Date.now() - parsed > 86400000;
  const time = Number.isFinite(parsed) ? dateFormatter.format(parsed) : data.lastUpdated ? data.lastUpdated + ' (saat dilimi belirsiz)' : 'Zaman bilgisi yok';
  return <span className="source-text">{data.dataSource} · {time}{stale ? ' · 24 saatten eski' : ''}{entry.error ? ' · Yenileme başarısız' : entry.loading ? ' · Yenileniyor' : ''}</span>;
}
export function PisteSources({ resort }) {
  return <ul className="link-list">{resort.piste_sources?.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label} ↗</a></li>)}</ul>;
}
export function PhotoCredit({ resort }) {
  const p = resortPhotos[resort.id];
  return <span>{p.description}, {p.year} · <a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> (WebP, küçültüldü)</span>;
}
export function Difficulty({ slopes }) {
  return <div className="difficulty">
    <div className="difficulty-bar" aria-hidden="true">
      <span className="easy" style={{width:slopes.green_blue_percent+'%'}}/>
      <span className="medium" style={{width:slopes.red_percent+'%'}}/>
      <span className="hard" style={{width:slopes.black_percent+'%'}}/>
    </div>
    <div className="difficulty-legend"><span>Mavi/yeşil %{slopes.green_blue_percent}</span><span>Kırmızı %{slopes.red_percent}</span><span>Siyah %{slopes.black_percent}</span></div>
  </div>;
}
export function readMetric(value, unit) { return value == null ? '—' : value + ' ' + unit; }
