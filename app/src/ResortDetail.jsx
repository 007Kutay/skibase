import { lazy, Suspense, useState } from 'react';
import { ACTION, PisteSources, WeatherSource, Difficulty, PhotoCredit, SeasonIcon, photoDescription, readMetric } from './ui.jsx';
import { locale, percent, useI18n } from './i18n.js';
import { resortPhotos } from './resortPhotos.js';
import { RETAIL_CATEGORIES } from './equipmentCatalog.js';
import { shortName, snowReading } from './resortModel.js';
import { MapErrorBoundary } from './MapFallback.jsx';
const ResortMap=lazy(()=>import('./ResortMap.jsx'));

export default function ResortDetail({selectedResort:r, entry, refresh, loading, onBack, onMatch, seasonIcon}) {
  const { lang, t, p:tp } = useI18n();
  const [showMap,setShowMap]=useState(false),d=entry?.data,p=resortPhotos[r.id];
  const now=Date.now(),snow=snowReading(entry,now,{keepWhileLoading:true,lang});
  return <div className="detail-page">
    <button className="text-link back-link" onClick={onBack}>{t('detail.back')}</button>
    <header className="page-heading explore-heading"><div><h1>{shortName(r)}<SeasonIcon icon={seasonIcon}/></h1><p>{r.city} · {t('detail.kind')}</p></div><button className={ACTION} onClick={refresh} disabled={loading}>{loading?t('refreshingShort'):t('refresh')}</button></header>
    <div className="detail-lead">
      <section className="detail-conditions" aria-labelledby="condition-title">
        <h2 id="condition-title">{t('detail.conditions')}</h2>
        <div className="current-temp"><strong>{readMetric(d?.temperature,'°C')}</strong><span>{tp(d?.weatherDescription) || t('detail.noCondition')}</span></div>
        <p className="source-line"><WeatherSource entry={entry} now={now}/></p>
        <dl className="detail-metrics">
          <div><dt>{t('m.snow')}</dt><dd>{snow.value==null?snow.label:readMetric(snow.value,'cm')}</dd></div>
          <div><dt>{t('m.wind')}</dt><dd>{readMetric(d?.windSpeed,t('unit.wind'))}</dd></div>
          <div><dt>{t('detail.humidity')}</dt><dd>{d?.humidity==null?'—':percent(lang, d.humidity)}</dd></div>
        </dl>
        {d?.liftWarning && <p className="warning-text">{t('detail.windWarning')}</p>}
        <h3>{t('detail.forecast')}</h3><p className="source-text">{d?.forecastSource||t('detail.noForecastSource')} · {t('detail.minMax')}</p>
        {d?.forecast?.length ? <table className="forecast-table"><tbody>{d.forecast.slice(0,5).map((f,i)=><tr key={i}><th scope="row">{tp(f.dayName)}</th><td>{tp(f.description)||'—'}</td><td>{f.minTemp??'—'}° / {f.maxTemp??'—'}°</td></tr>)}</tbody></table> : <p className="muted">{t('detail.noForecast')}</p>}
      </section>
      <figure className="detail-photo"><img src={'/resorts/'+r.id+'.webp'} alt={photoDescription(p, lang)} width="800" height="500" decoding="async"/><figcaption><strong>{t('detail.archive')}</strong> {t('detail.archiveNote')}<br/><PhotoCredit resort={r}/></figcaption></figure>
    </div>
    <div className="detail-lower">
      <section className="plain-section detail-trails">
        <h2>{t('detail.trails')}</h2>
        <p className="warning-text">{t('detail.trailsWarning')}</p>
        <p className="section-label">{t('detail.network')} · <strong>{r.slopes.total_km} km</strong></p>
        <Difficulty slopes={r.slopes}/>
        <p className="muted small">{t('detail.reference')}</p>
        <h3>{t('detail.operator')}</h3><PisteSources resort={r}/>
        <h3>{t('detail.location')}</h3>
        <p className="muted small">{t('detail.mapNote')}</p>
        {showMap?<div className="map-panel"><MapErrorBoundary lat={r.lat} lon={r.lon} name={r.name} height="100%"><Suspense fallback={<p role="status">{t('detail.mapLoading')}</p>}><ResortMap lat={r.lat} lon={r.lon} name={r.name} height="100%"/></Suspense></MapErrorBoundary></div>:<button className={ACTION} onClick={()=>setShowMap(true)}>{t('detail.openMap')}</button>}
      </section>
      <section className="plain-section">
        <h2>{t('detail.rental')}</h2><p className="muted">{t('detail.rentalNote')}</p>
        <dl className="rental-list">{r.rentals?.map(item=><div key={item.item}><dt>{tp(item.item)}<span>{tp(item.desc)}</span></dt><dd>{item.price_day==null?t('detail.noPrice'):item.price_day.toLocaleString(locale(lang))+' '+t('detail.perDay')}</dd></div>)}</dl>
        <button className="primary-action" onClick={onMatch}>{t('detail.findGear')}</button>
        <div className="retail-reference"><h3>{t('detail.retail')}</h3><p className="muted small">{t('detail.retailNote')}</p><ul className="link-list">{RETAIL_CATEGORIES.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{tp(item.name)}</a></li>)}</ul></div>
      </section>
    </div>
  </div>;
}
