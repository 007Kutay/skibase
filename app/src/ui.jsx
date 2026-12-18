import { weatherSourceText } from './resortModel.js';
import { resortPhotos } from './resortPhotos.js';
import { percent, useI18n } from './i18n.js';

export const GLASS = 'plain-section';
export const ACTION = 'action-button';
export function WeatherSource({ entry, now }) {
  const { lang } = useI18n();
  return <span className="source-text">{weatherSourceText(entry, now, lang)}</span>;
}
export function PisteSources({ resort }) {
  const { p } = useI18n();
  return <ul className="link-list">{resort.piste_sources?.map(source=><li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{p(source.label)} ↗</a></li>)}</ul>;
}
export function photoDescription(photo, lang) {
  if (!photo) return '';
  return lang === 'en' ? photo.descriptionEn : photo.description;
}
// Lisanslı arşiv fotoğrafı olmayan merkezlerde sahte görsel yerine sade bir yer tutucu gösterilir.
export function ResortImage({ resort, width, height, loading = 'lazy', alt = '' }) {
  // Yer tutucu, fotoğrafın yerini tutan kutunun boyutunu alır; img gibi CSS'teki img kurallarıyla boyutlanır.
  if (!resortPhotos[resort.id]) return <span className="photo-placeholder" role={alt ? 'img' : undefined} aria-label={alt || undefined}><span aria-hidden="true">🏔️</span></span>;
  return <img src={'/resorts/' + resort.id + '.webp'} alt={alt} loading={loading} decoding="async" width={width} height={height}/>;
}
export function PhotoCredit({ resort }) {
  const { lang, t } = useI18n();
  const photo = resortPhotos[resort.id];
  if (!photo) return null;
  // Çekim yılı arşiv fotoğrafına aittir; hava verisinin zamanı WeatherSource'ta "Veri:" ile ayrı gösterilir.
  return <span>{photoDescription(photo, lang)} · {t('photo.shot')}: {photo.year} · {t('photo.by')}: {photo.author} · {t('photo.license')}: <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> {t('photo.resized')} · <a href={photo.source} target="_blank" rel="noopener noreferrer">{t('photo.source')}</a></span>;
}
export function Difficulty({ slopes }) {
  if (!slopes) return null;
  const { t, lang } = useI18n();
  return <div className="difficulty">
    <div className="difficulty-bar" aria-hidden="true">
      <span className="easy" style={{width:slopes.green_blue_percent+'%'}}/>
      <span className="medium" style={{width:slopes.red_percent+'%'}}/>
      <span className="hard" style={{width:slopes.black_percent+'%'}}/>
    </div>
    <div className="difficulty-legend"><span>{t('diff.easy')} {percent(lang, slopes.green_blue_percent)}</span><span>{t('diff.medium')} {percent(lang, slopes.red_percent)}</span><span>{t('diff.hard')} {percent(lang, slopes.black_percent)}</span></div>
  </div>;
}
export function readMetric(value, unit) { return value == null ? '—' : value + ' ' + unit; }
export function SeasonIcon({ icon }) {
  return icon ? <span className="season-icon" aria-hidden="true"> {icon}</span> : null;
}
