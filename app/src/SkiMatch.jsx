import { useState } from 'react';
import { LEVELS, PRIORITIES, rankResorts, shortName, suggestEquipment } from './resortModel.js';
import { ACTION, GLASS, WeatherSource } from './Explore.jsx';

const SPORTS = [{ id: 'ski', label: 'Kayak' }, { id: 'snowboard', label: 'Snowboard' }];

function Choices({ label, name, options, value, change }) {
  return <fieldset className="space-y-2"><legend className="text-sm font-semibold mb-2">{label}</legend>
    <div className="flex flex-wrap gap-2">{options.map(option => <label key={option.id} className={`flex items-center gap-2 ${ACTION} ${value === option.id ? 'border-sky-300 bg-sky-700/60' : ''}`}>
      <input type="radio" name={name} value={option.id} checked={value === option.id} onChange={() => change(option.id)} className="accent-sky-400" />{option.label}
    </label>)}</div>
  </fieldset>;
}

export default function SkiMatch({ resorts, entries, onSelect }) {
  const [profile, setProfile] = useState({ level: 'intermediate', sport: 'snowboard', priority: 'level' });
  const [submitted, setSubmitted] = useState(null);
  const update = key => value => setProfile(previous => ({ ...previous, [key]: value }));
  const match = submitted && rankResorts(resorts, submitted, entries);
  const changed = submitted && Object.keys(profile).some(key => profile[key] !== submitted[key]);
  return <div className="max-w-5xl mx-auto space-y-5">
    <div><h1 className="text-2xl font-bold">SkiMatch</h1><p className="text-sm mt-1 text-white/75">Seviyene ve önceliğine göre kayak merkezlerini sırala.</p></div>
    <form className={`${GLASS} p-5 space-y-5`} onSubmit={event => { event.preventDefault(); setSubmitted({ ...profile }); }}>
      <Choices label="Kayak seviyen" name="level" options={LEVELS} value={profile.level} change={update('level')}/>
      <Choices label="Spor türün" name="sport" options={SPORTS} value={profile.sport} change={update('sport')}/>
      <Choices label="En önemli önceliğin" name="priority" options={PRIORITIES} value={profile.priority} change={update('priority')}/>
      <button type="submit" className="w-full sm:w-auto rounded-xl bg-sky-500 text-slate-950 px-5 py-3 font-bold hover:bg-sky-300 focus-visible:ring-2 focus-visible:ring-white">Önerileri oluştur</button>
    </form>
    {changed && <p className="text-sm text-amber-200" role="status">Tercihlerin değişti. Sonuçları güncellemek için önerileri yeniden oluştur.</p>}
    {match && <div className="space-y-4">
      <div role="status"><h2 className="text-xl font-bold">Sana uygun merkezler</h2>
        <p className="mt-1 text-sm text-white/75">{submitted.priority === 'snow' && !match.snowUsed ? 'Dört merkez için karşılaştırılabilir, son 24 saate ait kar ölçümü bulunamadı. Sıralama yalnızca seviye uyumuna göre yapıldı.' : 'Sıralama pist zorluk dağılımı ve seçtiğin önceliğe dayanır.'} Spor türü ekipman önerisini belirler; merkeze özel spor altyapısı doğrulanmadığı için merkez puanına eklenmez.</p></div>
      {match.results.map(({ resort, reasons }, index) => <article key={resort.id} className={`${GLASS} p-4 flex flex-wrap items-center gap-4`}>
        <div className="w-12 h-12 rounded-xl bg-sky-400/15 text-sky-200 flex items-center justify-center font-bold text-xl">{index + 1}</div>
        <div className="flex-1 min-w-[180px]"><h3 className="text-lg font-bold">{shortName(resort)} <span className="text-sm text-white/65 font-normal">· {resort.city}</span></h3>
          <ul className="list-disc list-inside text-sm mt-1 text-white/85">{reasons.map(reason => <li key={reason}>{reason}</li>)}</ul>
          <p className="mt-1 text-xs"><WeatherSource entry={entries[resort.id]}/></p></div>
        <button className={ACTION} onClick={() => onSelect(resort)}>Detayları gör</button>
      </article>)}
      <section className={`${GLASS} p-5 space-y-3`}><h2 className="text-lg font-bold">Ekipman önerileri</h2><p className="text-sm text-white/70">Genel ekipman türleridir; stok veya marka garantisi değildir.</p>
        {suggestEquipment(submitted).map(item => <div key={item.name} className="border-t border-white/15 pt-3"><h3 className="font-semibold">{item.name}</h3><p className="text-sm text-white/75">{item.detail}</p></div>)}</section>
      <p className="text-xs text-amber-200">Bu öneri açık pist, lift veya güvenli kayak koşulu garantisi değildir. İşletmenin güncel duyurularını kontrol et.</p>
    </div>}
  </div>;
}
