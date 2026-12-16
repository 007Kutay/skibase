import { useRef, useState } from 'react';
import { shortName } from './resortModel.js';
import { resortPhotos } from './resortPhotos.js';
import { ACTION, WeatherSource, Difficulty, PhotoCredit, readMetric } from './ui.jsx';

const sorts = [{id:'default', label:'Varsayılan'}, {id:'name', label:'Merkez adı'}, {id:'temperature', label:'En düşük sıcaklık'}, {id:'windSpeed', label:'En düşük rüzgâr'}, {id:'snowDepth', label:'En fazla ölçülen kar'}];

function sortedResorts(resorts, entries, sort) {
  if(sort === 'default') return resorts;
  return [...resorts].sort((a,b)=>{
    if(sort === 'name') return shortName(a).localeCompare(shortName(b),'tr');
    const av=entries[a.id]?.data?.[sort], bv=entries[b.id]?.data?.[sort];
    if(av == null && bv == null) return 0;
    if(av == null) return 1;
    if(bv == null) return -1;
    return sort === 'snowDepth' ? bv-av : av-bv;
  });
}
export default function Explore({ resorts, entries, onSelect, onMatch, loading, refresh }) {
  const [selected,setSelected]=useState([]);
  const [sort,setSort]=useState('default');
  const comparisonRef=useRef(null);
  const toggle=id=>setSelected(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  const comparison=resorts.filter(r=>selected.includes(r.id));
  const metrics=[
    ['Sıcaklık', (r,d)=>readMetric(d?.temperature,'°C')],
    ['Kar kalınlığı', (r,d)=>d?.snowDepth==null?'Veri yok':readMetric(d.snowDepth,'cm')],
    ['Rüzgâr', (r,d)=>readMetric(d?.windSpeed,'km/sa')],
    ['Pist ağı (referans)', r=>r.slopes.total_km+' km'],
    ['Mavi/yeşil pist (referans)',r=>'%'+r.slopes.green_blue_percent],
    ['Kırmızı pist (referans)',r=>'%'+r.slopes.red_percent],
    ['Siyah pist (referans)',r=>'%'+r.slopes.black_percent],
    ['Pist / lift durumu',()=> 'Doğrulanmadı'],
  ];
  return <div className="explore" aria-label="Explore">
    <header className="page-heading explore-heading">
      <div><h1>Dağ koşulları</h1><p>Türkiye’deki kayak merkezlerinin hava ve pist bilgileri.</p></div>
      <button className={ACTION} onClick={refresh} disabled={loading}>{loading?'Veriler yenileniyor…':'Verileri yenile'}</button>
    </header>
    <div className="report-layout">
      <section className="report-table" aria-labelledby="report-title">
        <div className="report-toolbar">
          <h2 id="report-title">Kayak merkezleri <span className="muted">· {resorts.length}</span></h2>
          <label className="sort-control">Sırala <select value={sort} onChange={event=>setSort(event.target.value)}>{sorts.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
        </div>
        <div className="report-columns" aria-hidden="true"><span>Merkez / arşiv fotoğrafı</span><span>Hava</span><span>Kar</span><span>Rüzgâr</span><span>Karşılaştır</span></div>
        {sortedResorts(resorts,entries,sort).map((resort,index)=>{
          const entry=entries[resort.id],d=entry?.data,p=resortPhotos[resort.id];
          return <article className={'report-row'+(selected.includes(resort.id)?' is-selected':'')} key={resort.id}>
            <div className="report-main">
              <div className="resort-ident">
                <a className="resort-thumb" href={p.source} target="_blank" rel="noopener noreferrer" aria-label={shortName(resort)+' fotoğraf kaynağı; '+p.year}>
                  <img src={'/resorts/'+resort.id+'.webp'} alt={p.description} loading={index<2?'eager':'lazy'} decoding="async" width="160" height="100"/>
                  <span>{p.year}</span>
                </a>
                <div><h3><button className="resort-link" onClick={()=>onSelect(resort)}>{shortName(resort)} <span aria-hidden="true">↗</span></button></h3><p className="muted">{resort.city}</p></div>
              </div>
              <div className="report-metric"><span className="mobile-label">Hava</span><strong>{readMetric(d?.temperature,'°C')}</strong><span>{d?.weatherDescription || 'Veri yok'}</span></div>
              <div className="report-metric"><span className="mobile-label">Kar</span><strong className={d?.snowDepth==null?'missing-value':''}>{d?.snowDepth==null?'—':readMetric(d.snowDepth,'cm')}</strong><span>{d?.snowDepth==null?'Ölçüm yok':d.snowSource||'Kaynak yok'}</span></div>
              <div className="report-metric"><span className="mobile-label">Rüzgâr</span><strong>{readMetric(d?.windSpeed,'km/sa')}</strong><span>{d?.liftWarning?'Rüzgâr uyarısı':''}</span></div>
              <label className="compare-check"><input type="checkbox" checked={selected.includes(resort.id)} onChange={()=>toggle(resort.id)} aria-label={shortName(resort)+' karşılaştır'}/><span>Seç</span></label>
            </div>
            <div className="report-secondary"><WeatherSource entry={entry}/><span className="report-piste">{resort.slopes.total_km} km pist ağı <span className="muted">(referans)</span></span><button className="text-link" onClick={()=>onSelect(resort)}>Pist ve merkez bilgisi →</button></div>
          </article>
        })}
        <div className="report-footnote"><p>Fotoğraflar arşivden alınmıştır; bugünkü koşulları göstermez. Pist ve lift durumu doğrulanmış değildir.</p>
          <details><summary>Fotoğraf kaynakları ve lisanslar</summary><ul>{resorts.map(r=><li key={r.id}><PhotoCredit resort={r}/></li>)}</ul></details></div>
      </section>
      <aside className="report-sidebar" aria-label="Karar desteği">
        <section className="side-section">
          <h2>Karşılaştırma</h2>
          <p>İki veya daha fazla merkezi seç.</p>
          {comparison.length>0 && <ul className="selection-list" aria-label="Seçili merkezler">{comparison.map(r=><li key={r.id}><button className="text-link" onClick={()=>toggle(r.id)} aria-label={shortName(r)+' seçimden çıkar'}>{shortName(r)} <span aria-hidden="true">×</span></button></li>)}</ul>}
          <button className="primary-action wide" disabled={selected.length<2} onClick={()=>comparisonRef.current?.scrollIntoView({block:'start'})}>Karşılaştır ({selected.length})</button>
          {selected.length>0 && <button className="text-link reset-selection" onClick={()=>setSelected([])}>Seçimi temizle</button>}
        </section>
        <section className="side-section match-callout">
          <h2>SkiMatch</h2><p>Seviyene ve sürüş tarzına uygun merkezleri ve ekipmanları bul.</p>
          <button className="text-link" onClick={onMatch}>Tercihlerini belirle →</button>
        </section>
        <section className="side-section data-notes">
          <h2>Veri kaynağı</h2><p>Open-Meteo model tahmini; istasyon ölçümü erişilebilir olduğunda MGM. Kaynak ve zaman her satırda gösterilir.</p>
          <p>Kar ölçümü gelmediğinde sıfır yerine “ölçüm yok” gösterilir.</p>
        </section>
      </aside>
    </div>
    {comparison.length>=2 && <section className="comparison-section" ref={comparisonRef} aria-label="Merkez karşılaştırması">
      <header><h2>Merkez karşılaştırması</h2><button className="text-link" onClick={()=>setSelected([])}>Seçimi temizle</button></header>
      <div className="table-scroll" tabIndex={0} aria-label="Yatay kaydırılabilir karşılaştırma tablosu"><table><thead><tr><th scope="col">Özellik</th>{comparison.map(r=><th key={r.id} scope="col">{shortName(r)}</th>)}</tr></thead><tbody>
        {metrics.map(([label,read])=><tr key={label}><th scope="row">{label}</th>{comparison.map(r=><td key={r.id}>{read(r,entries[r.id]?.data)}</td>)}</tr>)}
        <tr><th scope="row">Pist dağılımı (referans)</th>{comparison.map(r=><td key={r.id}><Difficulty slopes={r.slopes}/></td>)}</tr>
        <tr><th scope="row">Kaynak / zaman</th>{comparison.map(r=><td key={r.id}><WeatherSource entry={entries[r.id]}/></td>)}</tr>
      </tbody></table></div>
    </section>}
  </div>;
}
