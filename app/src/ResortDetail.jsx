import { lazy, Suspense, useState } from 'react';
import { ACTION, PisteSources, WeatherSource, Difficulty, PhotoCredit, ResortImage, SeasonIcon, photoDescription, readMetric } from './ui.jsx';
import { priceVsAverage, rentOrBuy, rentalPrice, SAMPLE_NOTE_DATE } from './rentalSamples.js';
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
          <div><dt>{t('m.snow')}</dt><dd>{snow.value==null?snow.label:<>{readMetric(snow.value,'cm')} <span className="metric-note">{snow.label}</span></>}</dd></div>
          <div><dt>{t('m.wind')}</dt><dd>{readMetric(d?.windSpeed,t('unit.wind'))}</dd></div>
          <div><dt>{t('detail.humidity')}</dt><dd>{d?.humidity==null?'—':percent(lang, d.humidity)}</dd></div>
        </dl>
        {d?.liftWarning && <p className="warning-text">{t('detail.windWarning')}</p>}
        <h3>{t('detail.forecast')}</h3><p className="source-text">{d?.forecastSource||t('detail.noForecastSource')} · {t('detail.minMax')}</p>
        {d?.forecast?.length ? <table className="forecast-table"><tbody>{d.forecast.slice(0,5).map((f,i)=><tr key={i}><th scope="row">{tp(f.dayName)}</th><td>{tp(f.description)||'—'}{f.snowfall>0&&<span className="snowfall"> · ❄ {f.snowfall.toLocaleString(locale(lang),{maximumFractionDigits:1})} cm</span>}</td><td>{f.minTemp??'—'}° / {f.maxTemp??'—'}°</td></tr>)}</tbody></table> : <p className="muted">{t('detail.noForecast')}</p>}
      </section>
      <figure className="detail-photo"><ResortImage resort={r} width={800} height={500} loading="eager" alt={p?photoDescription(p, lang):t('detail.noPhoto')}/><figcaption>{p?<><strong>{t('detail.archive')}</strong> {t('detail.archiveNote')}<br/><PhotoCredit resort={r}/></>:t('detail.noPhoto')}</figcaption></figure>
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
        <h2>{t('detail.rental')}</h2><p className="muted">{t('rent.sampleNote',{date:SAMPLE_NOTE_DATE})}</p>
        <dl className="rental-list">{r.rentals?.map(item=>{const price=rentalPrice(r.id,item);return <div key={item.item}><dt>{tp(item.item)}<span>{tp(item.desc)}</span></dt><dd>{price.value==null?t('detail.noPrice'):<>{price.value.toLocaleString(locale(lang))} {t('detail.perDay')}{price.sample&&<span className="sample-tag">{t('rent.sample')}</span>}</>}</dd></div>})}</dl>
        <RentOrBuy resortId={r.id}/>
        <button className="primary-action" onClick={onMatch}>{t('detail.findGear')}</button>
        <div className="retail-reference"><h3>{t('detail.retail')}</h3><p className="muted small">{t('detail.retailNote')}</p><ul className="link-list">{RETAIL_CATEGORIES.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{tp(item.name)}</a></li>)}</ul></div>
      </section>
    </div>
  </div>;
}

function RentOrBuy({ resortId }) {
  const { lang, t } = useI18n();
  const [sport,setSport]=useState('ski'),[days,setDays]=useState(5);
  const result=rentOrBuy({resortId,sport,days}),money=v=>v.toLocaleString(locale(lang))+' ₺',diff=priceVsAverage(resortId);
  return <section className="rent-buy" aria-labelledby="rent-buy-title">
    <h3 id="rent-buy-title">{t('rent.title')} <span className="sample-tag">{t('rent.sample')}</span></h3>
    <div className="rent-buy-controls">
      <div className="segmented" role="group" aria-label={t('match.sport')}>{['ski','snowboard'].map(id=><button key={id} type="button" aria-pressed={sport===id} onClick={()=>setSport(id)}>{t('sport.'+id)}</button>)}</div>
      <label className="days-control">{t('rent.days')} <strong>{days}</strong><input type="range" min="1" max="40" value={days} onChange={e=>setDays(Number(e.target.value))}/></label>
    </div>
    <dl className="rent-buy-result">
      <div className={result.cheaper==='rent'?'is-best':''}><dt>{t('rent.rentTotal',{days})}</dt><dd>{money(result.rentTotal)}</dd></div>
      <div className={result.cheaper==='buy'?'is-best':''}><dt>{t('rent.buyTotal')}</dt><dd>{money(result.buyTotal)}</dd></div>
    </dl>
    <p className="rent-buy-verdict">{t(result.cheaper==='rent'?'rent.verdictRent':'rent.verdictBuy',{breakEven:result.breakEven})}</p>
    <p className="muted small">{t(diff>3?'rent.levelHigh':diff<-3?'rent.levelLow':'rent.levelAvg',{diff:Math.abs(diff)})} {t('rent.howto')}</p>
  </section>;
}
