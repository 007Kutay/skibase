import { lazy, Suspense, useState } from 'react';
import { ACTION, PisteSources, WeatherSource, Difficulty, PhotoCredit, readMetric } from './ui.jsx';
import { resortPhotos } from './resortPhotos.js';
import { RETAIL_CATEGORIES } from './equipmentCatalog.js';
import { shortName, snowReading } from './resortModel.js';
import { MapErrorBoundary } from './MapFallback.jsx';
const ResortMap=lazy(()=>import('./ResortMap.jsx'));

export default function ResortDetail({selectedResort:r, entry, refresh, loading, onBack, onMatch}) {
  const [showMap,setShowMap]=useState(false),d=entry?.data,p=resortPhotos[r.id];
  const now=Date.now(),snow=snowReading(entry,now,{keepWhileLoading:true});
  return <div className="detail-page">
    <button className="text-link back-link" onClick={onBack}>← Tüm merkezler</button>
    <header className="page-heading explore-heading"><div><h1>{shortName(r)}</h1><p>{r.city} · Kayak merkezi</p></div><button className={ACTION} onClick={refresh} disabled={loading}>{loading?'Yenileniyor…':'Verileri yenile'}</button></header>
    <div className="detail-lead">
      <section className="detail-conditions" aria-labelledby="condition-title">
        <h2 id="condition-title">Hava koşulları</h2>
        <div className="current-temp"><strong>{readMetric(d?.temperature,'°C')}</strong><span>{d?.weatherDescription || 'Koşul bilgisi yok'}</span></div>
        <p className="source-line"><WeatherSource entry={entry} now={now}/></p>
        <dl className="detail-metrics">
          <div><dt>Kar kalınlığı</dt><dd>{snow.value==null?snow.label:readMetric(snow.value,'cm')}</dd></div>
          <div><dt>Rüzgâr</dt><dd>{readMetric(d?.windSpeed,'km/sa')}</dd></div>
          <div><dt>Nem</dt><dd>{d?.humidity==null?'—':d.humidity+'%'}</dd></div>
        </dl>
        {d?.liftWarning && <p className="warning-text">Rüzgâr uyarısı: işletmenin güncel lift duyurularını kontrol et.</p>}
        <h3>5 günlük tahmin</h3><p className="source-text">{d?.forecastSource||'Tahmin kaynağı yok'} · Min. / maks. °C</p>
        {d?.forecast?.length ? <table className="forecast-table"><tbody>{d.forecast.slice(0,5).map((f,i)=><tr key={i}><th scope="row">{f.dayName}</th><td>{f.description||'—'}</td><td>{f.minTemp??'—'}° / {f.maxTemp??'—'}°</td></tr>)}</tbody></table> : <p className="muted">Tahmin verisi bulunamadı.</p>}
      </section>
      <figure className="detail-photo"><img src={'/resorts/'+r.id+'.webp'} alt={p.description} width="800" height="500" decoding="async"/><figcaption><strong>Arşiv fotoğrafı.</strong> Bugünkü kar durumunu göstermez.<br/><PhotoCredit resort={r}/></figcaption></figure>
    </div>
    <div className="detail-lower">
      <section className="plain-section detail-trails">
        <h2>Pistler ve liftler</h2>
        <p className="warning-text">Açık/kapalı durumu doğrulanmadı. Yola çıkmadan önce işletmecinin duyurularına bak.</p>
        <p className="section-label">Referans pist ağı · <strong>{r.slopes.total_km} km</strong></p>
        <Difficulty slopes={r.slopes}/>
        <p className="muted small">Pist uzunluğu ve zorluk oranları SkiBase’in mevcut referans verisidir; işletmeci tarafından güncel olarak doğrulanmamıştır.</p>
        <h3>İşletmeci bağlantıları</h3><PisteSources resort={r}/>
        <h3>Merkez konumu</h3>
        <p className="muted small">Konum haritası, pist haritası değildir.</p>
        {showMap?<div className="map-panel"><MapErrorBoundary lat={r.lat} lon={r.lon} name={r.name} height="100%"><Suspense fallback={<p role="status">Harita yükleniyor…</p>}><ResortMap lat={r.lat} lon={r.lon} name={r.name} height="100%"/></Suspense></MapErrorBoundary></div>:<button className={ACTION} onClick={()=>setShowMap(true)}>Haritayı aç</button>}
      </section>
      <section className="plain-section">
        <h2>Ekipman ve kiralama</h2><p className="muted">Fiyat veya stok bilgisi henüz doğrulanmadı.</p>
        <dl className="rental-list">{r.rentals?.map(item=><div key={item.item}><dt>{item.item}<span>{item.desc}</span></dt><dd>{item.price_day==null?'Fiyat yok':item.price_day.toLocaleString('tr-TR')+' ₺/gün'}</dd></div>)}</dl>
        <button className="primary-action" onClick={onMatch}>Seviyene uygun ekipmanı bul →</button>
        <div className="retail-reference"><h3>Satın alma referansı</h3><p className="muted small">Decathlon Türkiye katalog bağlantıları. Bunlar kayak merkezinin kiralama fiyatı veya stoğu değildir.</p><ul className="link-list">{RETAIL_CATEGORIES.map(item=><li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.name}</a></li>)}</ul></div>
      </section>
    </div>
  </div>;
}
