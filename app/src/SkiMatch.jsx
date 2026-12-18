import { useEffect, useRef, useState } from 'react';
import { LEVELS, PRIORITIES, rankResorts, shortName } from './resortModel.js';
import { SeasonIcon, WeatherSource, ResortImage } from './ui.jsx';
import { useI18n } from './i18n.js';
import EquipmentGuide from './EquipmentGuide.jsx';
const SPORTS=[{id:'ski'},{id:'snowboard'}];
function Choices({label,name,options,value,change,prefix}){
  const { t } = useI18n();
  return <fieldset className="choice-field"><legend>{label}</legend>
    <div className="choice-list">{options.map(option=><label key={option.id}><input type="radio" name={name} value={option.id} checked={value===option.id} onChange={()=>change(option.id)}/>{t(prefix+'.'+option.id)}</label>)}</div>
  </fieldset>;
}
export default function SkiMatch({resorts,entries,onSelect,seasonIcon}){
  const { lang, t } = useI18n();
  const [profile,setProfile]=useState({level:'intermediate',sport:'snowboard',priority:'level'}),[submitted,setSubmitted]=useState(null);
  const resultsRef=useRef(null);
  const update=key=>value=>setProfile(prev=>({...prev,[key]:value}));
  // Mobilde sonuçlar formun altında kalıyor; gönderimden sonra başlığa odaklan ve görünür değilse kaydır.
  useEffect(()=>{
    const heading=resultsRef.current;
    if(!submitted||!heading) return;
    heading.focus({preventScroll:true});
    const {top,bottom}=heading.getBoundingClientRect();
    if(top<0||bottom>window.innerHeight){
      const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      heading.scrollIntoView({block:'start',behavior:reduce?'auto':'smooth'});
    }
  },[submitted]);
  const match=submitted&&rankResorts(resorts,submitted,entries,Date.now(),lang);
  const changed=submitted&&Object.keys(profile).some(key=>profile[key]!==submitted[key]);
  return <div className="match-page">
    <header className="page-heading"><h1>SkiMatch<SeasonIcon icon={seasonIcon}/></h1><p>{t('match.subtitle')}</p></header>
    <div className="match-layout">
      <form className="match-form plain-section" onSubmit={event=>{event.preventDefault();setSubmitted({...profile});}}>
        <h2>{t(profile.sport==='snowboard'?'match.profileBoard':'match.profile')}</h2>
        <Choices label={t('match.level')} name="level" prefix="level" options={LEVELS} value={profile.level} change={update('level')}/>
        <Choices label={t('match.sport')} name="sport" prefix="sport" options={SPORTS} value={profile.sport} change={update('sport')}/>
        <Choices label={t('match.priority')} name="priority" prefix="priority" options={PRIORITIES} value={profile.priority} change={update('priority')}/>
        <button type="submit" className="primary-action wide">{t('match.submit')}</button>
      </form>
      <div className="match-result" aria-live="polite">
        {changed&&<p className="warning-text">{t('match.changed')}</p>}
        {match ? <>
          <h2 ref={resultsRef} tabIndex={-1} className="results-heading">{t('match.results')}</h2>
          <p className="muted small">{submitted.priority==='snow'&&!match.snowUsed?t('match.noSnow'):t('match.basis')} {t('match.sportNote')}</p>
          <ol className="match-list">{match.results.map(({resort,reasons})=><li key={resort.id}>
            <ResortImage resort={resort} width={100} height={70}/>
            <div><h3>{shortName(resort)} <span>{resort.city}</span></h3><p>{reasons.join(' · ')}</p><WeatherSource entry={entries[resort.id]}/></div>
            <button className="text-link" onClick={()=>onSelect(resort)}>{t('match.detail')}</button>
          </li>)}</ol>
          {match.unranked.length>0&&<p className="muted small unranked-note">{t('match.unranked',{count:match.unranked.length,names:match.unranked.map(shortName).join(', ')})}</p>}
          <EquipmentGuide profile={submitted}/>
          <p className="warning-text">{t('match.disclaimer')}</p>
        </>:<section className="match-explanation"><h2>{t('match.howTitle')}</h2><p>{t('match.how1')}</p><p>{t('match.how2')}</p></section>}
      </div>
    </div>
  </div>;
}
