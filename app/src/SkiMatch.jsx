import { useState } from 'react';
import { LEVELS, PRIORITIES, rankResorts, shortName, suggestEquipment } from './resortModel.js';
import { WeatherSource } from './ui.jsx';
const SPORTS=[{id:'ski',label:'Kayak'},{id:'snowboard',label:'Snowboard'}];
function Choices({label,name,options,value,change}){
  return <fieldset className="choice-field"><legend>{label}</legend>
    <div className="choice-list">{options.map(option=><label key={option.id}><input type="radio" name={name} value={option.id} checked={value===option.id} onChange={()=>change(option.id)}/>{option.label}</label>)}</div>
  </fieldset>;
}
export default function SkiMatch({resorts,entries,onSelect}){
  const [profile,setProfile]=useState({level:'intermediate',sport:'snowboard',priority:'level'}),[submitted,setSubmitted]=useState(null);
  const update=key=>value=>setProfile(prev=>({...prev,[key]:value}));
  const match=submitted&&rankResorts(resorts,submitted,entries);
  const changed=submitted&&Object.keys(profile).some(key=>profile[key]!==submitted[key]);
  return <div className="match-page">
    <header className="page-heading"><h1>SkiMatch</h1><p>Seviyene uygun merkez ve ekipman önerileri.</p></header>
    <div className="match-layout">
      <form className="match-form plain-section" onSubmit={event=>{event.preventDefault();setSubmitted({...profile});}}>
        <h2>Kayak profilin</h2>
        <Choices label="Seviye" name="level" options={LEVELS} value={profile.level} change={update('level')}/>
        <Choices label="Spor" name="sport" options={SPORTS} value={profile.sport} change={update('sport')}/>
        <Choices label="Öncelik" name="priority" options={PRIORITIES} value={profile.priority} change={update('priority')}/>
        <button type="submit" className="primary-action wide">Önerileri oluştur</button>
      </form>
      <div className="match-result" aria-live="polite">
        {changed&&<p className="warning-text">Tercihlerin değişti. Önerileri yeniden oluştur.</p>}
        {match ? <>
          <h2>Merkez önerileri</h2>
          <p className="muted small">{submitted.priority==='snow'&&!match.snowUsed?'Dört merkez için karşılaştırılabilir güncel kar ölçümü yok. Sıralama yalnızca seviyeye göre yapıldı.':'Sıralama, referans pist dağılımı ve seçtiğin önceliğe dayanır.'} Spor türü ekipman seçimini belirler.</p>
          <ol className="match-list">{match.results.map(({resort,reasons})=><li key={resort.id}>
            <img src={'/resorts/'+resort.id+'.webp'} alt="" loading="lazy" width="100" height="70"/>
            <div><h3>{shortName(resort)} <span>{resort.city}</span></h3><p>{reasons.join(' · ')}</p><WeatherSource entry={entries[resort.id]}/></div>
            <button className="text-link" onClick={()=>onSelect(resort)}>Detay →</button>
          </li>)}</ol>
          <section className="equipment-list"><h2>Ekipman önerileri</h2><p className="muted small">Genel rehberdir; stok veya marka garantisi değildir.</p>
          <dl>{suggestEquipment(submitted).map(item=><div key={item.name}><dt>{item.name}</dt><dd>{item.detail}</dd></div>)}</dl></section>
          <p className="warning-text">Bu öneriler açık pist veya güvenli kayak koşulu garantisi değildir.</p>
        </>:<section className="match-explanation"><h2>Öneriler nasıl hazırlanıyor?</h2><p>Merkezler, seviyene uygun pistlerin referans payına göre sıralanır. Önceliğin uzun pist ağıysa toplam uzunluk da hesaba katılır. Kar önceliğinde yalnızca dört merkezin de güncel, karşılaştırılabilir ölçümü varsa kar verisi kullanılır.</p><p>Ekipman önerileri spor ve deneyim seviyene göre oluşturulur.</p></section>}
      </div>
    </div>
  </div>;
}
