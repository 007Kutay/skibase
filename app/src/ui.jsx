import { weatherSourceText } from './resortModel.js';
import { resortPhotos } from './resortPhotos.js';

export const GLASS = 'plain-section';
export const ACTION = 'action-button';
export function WeatherSource({ entry, now }) {
  return <span className="source-text">{weatherSourceText(entry, now)}</span>;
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
