import { lazy, Suspense, useState } from 'react';
import { ACTION, PisteSources, WeatherSource, Difficulty, PhotoCredit, ResortImage, SeasonIcon, photoDescription, readMetric } from './ui.jsx';
import { SKIPASS_PRICES, SKIPASS_RESEARCHED_AT } from './skipassPrices.js';
import { RENTAL_ITEMS, RENTAL_PRICES, RESEARCHED_AT, breakEvenDays, rentalEstimate } from './rentalPrices.js';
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
        {r.slopes?<><p className="section-label">{t('detail.network')} · <strong>{r.slopes.total_km} km</strong></p>
        <Difficulty slopes={r.slopes}/></>:<p className="muted">{t('detail.noPiste')}</p>}
        <p className="muted small">{t('detail.reference')}</p>
        <h3>{t('detail.operator')}</h3><PisteSources resort={r}/>
        <h3>{t('detail.location')}</h3>
        <p className="muted small">{t('detail.mapNote')}</p>
        {showMap?<div className="map-panel"><MapErrorBoundary lat={r.lat} lon={r.lon} name={r.name} height="100%"><Suspense fallback={<p role="status">{t('detail.mapLoading')}</p>}><ResortMap lat={r.lat} lon={r.lon} name={r.name} height="100%"/></Suspense></MapErrorBoundary></div>:<button className={ACTION} onClick={()=>setShowMap(true)}>{t('detail.openMap')}</button>}
      </section>
      <section className="plain-section">
        <h2>{t('detail.rental')}</h2>
        <SkipassCard resortId={r.id}/>
        <RentalCalculator resortId={r.id}/>
        <button className="primary-action" onClick={onMatch}>{t('detail.findGear')}</button>
        <div className="retail-reference"><h3>{t('detail.retail')}</h3><p className="muted small">{t('detail.retailNote')}</p><ul className="link-list">{RETAIL_CATEGORIES.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{tp(item.name)}</a></li>)}</ul></div>
      </section>
    </div>
  </div>;
}

function SkipassCard({ resortId }) {
  const { lang, t } = useI18n();
  const data = SKIPASS_PRICES[resortId];
  if (!data) return <section className="skipass-card"><h3>{t('pass.title')}</h3><p className="muted">{t('pass.none')}</p></section>;
  const money=v=>v.toLocaleString(locale(lang));
  const price=data.price.min===data.price.max?money(data.price.min)+' ₺':money(data.price.min)+' – '+money(data.price.max)+' ₺';
  return <section className="skipass-card" aria-labelledby="skipass-title">
    <h3 id="skipass-title">{t('pass.title')}</h3>
    <p className="skipass-price"><strong>{price}</strong> <span>{data.kind==='day'?t('pass.day'):t('pass.rides',{n:data.rides})}</span></p>
    <p className="muted small">{t('pass.season',{season:data.season})} · {lang==='en'?data.noteEn:data.note}</p>
    <p className="muted small">{t('pass.disclaimer',{date:SKIPASS_RESEARCHED_AT})}</p>
    <details className="rent-sources"><summary>{t('rent.sources')}</summary><ul>{data.sources.map(src=><li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.label} ↗</a></li>)}</ul></details>
  </section>;
}

function RentalCalculator({ resortId }) {
  const { lang, t } = useI18n();
  const data = RENTAL_PRICES[resortId];
  const [set,setSet]=useState('skiSet'),[extras,setExtras]=useState(['helmet']),[days,setDays]=useState(3),[buy,setBuy]=useState('');
  if (!data) return <p className="muted">{t('detail.noPrice')}</p>;
  const money=v=>v.toLocaleString(locale(lang));
  const range=p=>p?(p.min===p.max?money(p.min):money(p.min)+'–'+money(p.max))+' ₺':t('rent.notFound');
  const toggle=id=>setExtras(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  const est=rentalEstimate(resortId,{set,extras,days});
  const even=breakEvenDays(Number(buy),rentalEstimate(resortId,{set,extras,days:1}));
  const span=(a,b)=>a===b?money(a)+' ₺':money(a)+' – '+money(b)+' ₺';
  return <section className="rent-calc" aria-labelledby="rent-calc-title">
    <h3 id="rent-calc-title">{t('rent.title')}</h3>
    <p className="muted small">{t('rent.intro',{season:data.season})}</p>
    <fieldset className="rent-group"><legend>{t('rent.main')}</legend>
      {[...RENTAL_ITEMS.filter(i=>i.set).map(i=>i.id),null].map(id=><label key={id??'none'} className="rent-option"><input type="radio" name={'rent-set-'+resortId} checked={set===id} onChange={()=>setSet(id)}/><span>{t(id?'rent.item.'+id:'rent.none')}</span>{id&&<span className="rent-price">{range(data.prices[id])}</span>}</label>)}
    </fieldset>
    <fieldset className="rent-group"><legend>{t('rent.extras')}</legend>
      {RENTAL_ITEMS.filter(i=>!i.set).map(({id})=>{const included=id==='boots'&&set;return <label key={id} className={'rent-option'+(included?' is-included':'')}><input type="checkbox" checked={included?true:extras.includes(id)} disabled={!!included} onChange={()=>toggle(id)}/><span>{t('rent.item.'+id)}{included&&<small> · {t('rent.inSet')}</small>}</span><span className="rent-price">{included?'':range(data.prices[id])}</span></label>})}
    </fieldset>
    <label className="days-control">{t('rent.days')} <strong>{days}</strong><input type="range" min="1" max="30" value={days} onChange={e=>setDays(Number(e.target.value))}/></label>
    {est.items>0?<dl className="rent-buy-result">
      <div><dt>{t('rent.perDay')}</dt><dd>{span(est.dayMin,est.dayMax)}</dd></div>
      <div className="is-best"><dt>{t('rent.total',{days})}</dt><dd>{span(est.totalMin,est.totalMax)}</dd></div>
    </dl>:<p className="muted">{t('rent.pick')}</p>}
    {est.missing.length>0&&<p className="warning-text">{t('rent.missing',{items:est.missing.map(id=>t('rent.item.'+id)).join(', ')})}</p>}
    <label className="buy-control">{t('rent.buyLabel')}<span className="buy-input"><input type="number" inputMode="numeric" min="0" step="100" placeholder={t('rent.buyPlaceholder')} value={buy} onChange={e=>setBuy(e.target.value)}/> ₺</span></label>
    {even&&<p className="rent-buy-verdict">{even.earliest===even.latest?t('rent.breakEvenOne',{day:even.earliest}):t('rent.breakEven',{from:even.earliest,to:even.latest})}</p>}
    <p className="muted small">{lang==='en'?data.noteEn:data.note} {t('rent.disclaimer',{date:RESEARCHED_AT})}</p>
    <details className="rent-sources"><summary>{t('rent.sources')}</summary><ul>{data.sources.map(src=><li key={src.url}><a href={src.url} target="_blank" rel="noopener noreferrer">{src.label} ↗</a></li>)}</ul></details>
  </section>;
}
