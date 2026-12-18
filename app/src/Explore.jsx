import { useRef, useState } from 'react';
import { shortName, snowReading, sortedResorts } from './resortModel.js';
import { ACTION, WeatherSource, Difficulty, PhotoCredit, ResortImage, SeasonIcon, readMetric } from './ui.jsx';
import { resortPhotos } from './resortPhotos.js';
import { percent, useI18n } from './i18n.js';

const SORTS = ['default', 'name', 'temperature', 'windSpeed', 'snowDepth'];

export default function Explore({ resorts, entries, onSelect, onMatch, loading, refresh, seasonIcon }) {
  const { lang, t, p } = useI18n();
  const wind = t('unit.wind');
  const [selected,setSelected]=useState([]);
  const [sort,setSort]=useState('default');
  const [query,setQuery]=useState('');
  const norm=v=>v.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
  const visible=sortedResorts(resorts,entries,sort,Date.now()).filter(r=>!query.trim()||norm(shortName(r)+' '+r.city).includes(norm(query.trim())));
  const comparisonRef=useRef(null);
  const now=Date.now();
  const toggle=id=>setSelected(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
  const comparison=resorts.filter(r=>selected.includes(r.id));
  const metrics=[
    [t('m.temperature'), (r,d)=>readMetric(d?.temperature,'°C')],
    [t('m.snow'), (r,d,entry)=>{
      const snow=snowReading(entry,now,{keepWhileLoading:true,lang});
      return snow.value==null?snow.label:readMetric(snow.value,'cm')+' · '+snow.label;
    }],
    [t('m.wind'), (r,d)=>readMetric(d?.windSpeed,wind)],
    [t('m.network'), r=>r.slopes?r.slopes.total_km+' km':'—'],
    [t('m.easy'),r=>r.slopes?percent(lang, r.slopes.green_blue_percent):'—'],
    [t('m.medium'),r=>r.slopes?percent(lang, r.slopes.red_percent):'—'],
    [t('m.hard'),r=>r.slopes?percent(lang, r.slopes.black_percent):'—'],
    [t('m.status'),()=> t('m.notVerified')],
  ];
  return <div className="explore" aria-label={t('explore.label')}>
    <header className="page-heading explore-heading">
      <div><h1>{t('explore.title')}<SeasonIcon icon={seasonIcon}/></h1><p>{t('explore.subtitle')}</p></div>
      <button className={ACTION} onClick={refresh} disabled={loading}>{loading?t('refreshing'):t('refresh')}</button>
    </header>
    <div className="report-layout">
      <section className="report-table" aria-labelledby="report-title">
        <div className="report-toolbar">
          <h2 id="report-title">{t('explore.resorts')} <span className="muted">· {query.trim()?visible.length+' / '+resorts.length:resorts.length}</span></h2>
          <label className="search-control"><span className="visually-hidden">{t('explore.search')}</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('explore.searchPh')}/></label>
          <label className="sort-control">{t('explore.sort')} <select value={sort} onChange={event=>setSort(event.target.value)}>{SORTS.map(id=><option key={id} value={id}>{t('sort.'+id)}</option>)}</select></label>
        </div>
        <div className="report-columns" aria-hidden="true"><span>{t('col.resort')}</span><span>{t('col.weather')}</span><span>{t('col.snow')}</span><span>{t('col.wind')}</span><span>{t('col.compare')}</span></div>
        {visible.length===0&&<p className="muted empty-search">{t('explore.noMatch')}</p>}
        {visible.map((resort,index)=>{
          const entry=entries[resort.id],d=entry?.data;
          const snow=snowReading(entry,now,{keepWhileLoading:true,lang});
          return <article className={'report-row'+(selected.includes(resort.id)?' is-selected':'')} key={resort.id}>
            <div className="report-main">
              <a className="resort-ident" href={'#merkez/'+resort.id}>
                <span className="resort-thumb"><ResortImage resort={resort} width={160} height={100} loading={index<2?'eager':'lazy'}/></span>
                <span className="resort-ident-text"><h3 className="resort-link">{shortName(resort)} <span aria-hidden="true">→</span></h3><span className="resort-city muted">{resort.city}</span></span>
              </a>
              <div className="report-metric"><span className="mobile-label">{t('col.weather')}</span><strong>{readMetric(d?.temperature,'°C')}</strong><span>{p(d?.weatherDescription) || t('noData')}</span></div>
              <div className="report-metric"><span className="mobile-label">{t('col.snow')}</span><strong className={snow.value==null?'missing-value':''}>{readMetric(snow.value,'cm')}</strong><span>{snow.label}</span></div>
              <div className="report-metric"><span className="mobile-label">{t('col.wind')}</span><strong>{readMetric(d?.windSpeed,wind)}</strong><span>{d?.liftWarning?t('windWarning'):''}</span></div>
              <label className="compare-check"><input type="checkbox" checked={selected.includes(resort.id)} onChange={()=>toggle(resort.id)} aria-label={t('compare.aria',{name:shortName(resort)})}/><span>{t('compare.select')}</span></label>
            </div>
            <div className="report-secondary"><WeatherSource entry={entry} now={now}/><span className="report-piste">{resort.slopes?<>{t('piste.network',{km:resort.slopes.total_km})} <span className="muted">{t('reference')}</span></>:<span className="muted">{t('piste.unknown')}</span>}</span><button className="text-link" onClick={()=>onSelect(resort)}>{t('resort.info')}</button></div>
          </article>
        })}
        <div className="report-footnote"><p>{t('photos.note')}</p>
          <details><summary>{t('photos.info')}</summary><ul>{resorts.filter(r=>resortPhotos[r.id]).map(r=><li key={r.id}><PhotoCredit resort={r}/></li>)}</ul></details></div>
      </section>
      <aside className="report-sidebar" aria-label={t('sidebar.label')}>
        <section className="side-section">
          <h2>{t('compare.title')}</h2>
          <p>{t('compare.hint')}</p>
          {comparison.length>0 && <ul className="selection-list" aria-label={t('compare.selected')}>{comparison.map(r=><li key={r.id}><button className="text-link" onClick={()=>toggle(r.id)} aria-label={t('compare.remove',{name:shortName(r)})}>{shortName(r)} <span aria-hidden="true">×</span></button></li>)}</ul>}
          <button className="primary-action wide" disabled={selected.length<2} onClick={()=>comparisonRef.current?.scrollIntoView({block:'start'})}>{t('compare.button',{count:selected.length})}</button>
          {selected.length>0 && <button className="text-link reset-selection" onClick={()=>setSelected([])}>{t('compare.clear')}</button>}
        </section>
        <section className="side-section match-callout">
          <h2>SkiMatch</h2><p>{t('match.callout')}</p>
          <button className="text-link" onClick={onMatch}>{t('match.calloutCta')}</button>
        </section>
        <section className="side-section data-notes">
          <h2>{t('source.title')}</h2><p>{t('source.body')}</p>
          <p>{t('source.snow')}</p>
        </section>
      </aside>
    </div>
    {comparison.length>=2 && <section className="comparison-section" ref={comparisonRef} aria-label={t('compare.section')}>
      <header><h2>{t('compare.section')}</h2><button className="text-link" onClick={()=>setSelected([])}>{t('compare.clear')}</button></header>
      <div className="table-scroll" tabIndex={0} aria-label={t('compare.scroll')}><table><thead><tr><th scope="col">{t('compare.feature')}</th>{comparison.map(r=><th key={r.id} scope="col">{shortName(r)}</th>)}</tr></thead><tbody>
        {metrics.map(([label,read])=><tr key={label}><th scope="row">{label}</th>{comparison.map(r=><td key={r.id}>{read(r,entries[r.id]?.data,entries[r.id])}</td>)}</tr>)}
        <tr><th scope="row">{t('m.distribution')}</th>{comparison.map(r=><td key={r.id}>{r.slopes?<Difficulty slopes={r.slopes}/>:'—'}</td>)}</tr>
        <tr><th scope="row">{t('m.source')}</th>{comparison.map(r=><td key={r.id}><WeatherSource entry={entries[r.id]} now={now}/></td>)}</tr>
      </tbody></table></div>
    </section>}
  </div>;
}
