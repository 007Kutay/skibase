import { useRef, useState } from 'react';
import { shortName } from './resortModel.js';
import { GLASS, ACTION, WeatherSource } from './ui.jsx';

function measurement(value, unit) {
  return value == null ? '—' : `${value}${unit}`;
}

function Difficulty({ slopes }) {
  return <div>
    <div className="h-2.5 flex rounded-full overflow-hidden bg-black/20" aria-hidden="true">
      <div className="bg-sky-400" style={{ width: `${slopes.green_blue_percent}%` }} />
      <div className="bg-rose-400" style={{ width: `${slopes.red_percent}%` }} />
      <div className="bg-zinc-800 border border-white/30" style={{ width: `${slopes.black_percent}%` }} />
    </div>
    <div className="mt-2 flex flex-wrap justify-between gap-1 text-xs text-white/85">
      <span>Mavi/yeşil %{slopes.green_blue_percent}</span><span>Kırmızı %{slopes.red_percent}</span><span>Siyah %{slopes.black_percent}</span>
    </div>
  </div>;
}

export default function Explore({ resorts, entries, onSelect, onMatch }) {
  const [selected, setSelected] = useState([]);
  const comparisonRef = useRef(null);
  const toggle = id => setSelected(previous => previous.includes(id) ? previous.filter(item => item !== id) : [...previous, id]);
  const comparison = resorts.filter(resort => selected.includes(resort.id));
  const metrics = [
    ['Sıcaklık', (resort, data) => measurement(data?.temperature, ' °C')],
    ['Kar kalınlığı', (resort, data) => data?.snowDepth != null ? `${data.snowDepth} cm` : 'Veri yok'],
    ['Rüzgâr', (resort, data) => measurement(data?.windSpeed, ' km/sa')],
    ['Pist ağı (referans)', resort => `${resort.slopes.total_km} km`],
    ['Mavi/yeşil pist', resort => `%${resort.slopes.green_blue_percent}`],
    ['Kırmızı pist', resort => `%${resort.slopes.red_percent}`],
    ['Siyah pist', resort => `%${resort.slopes.black_percent}`],
    ['Pist / lift durumu', () => 'Doğrulanmadı'],
  ];
  return <div className="max-w-6xl mx-auto space-y-5" aria-label="Explore">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-2xl font-bold tracking-tight">Kayak merkezlerini keşfet</h1><p className="mt-1 text-sm text-white/70">Dört merkezi koşullarına ve pist özelliklerine göre karşılaştır.</p></div>
      {selected.length > 0 && <button className={`${ACTION} ${selected.length >= 2 ? 'primary-action' : ''}`} disabled={selected.length < 2} onClick={() => comparisonRef.current?.scrollIntoView({block:'start'})}>Karşılaştır ({selected.length}/4)</button>}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {resorts.map((resort, index) => {
        const entry = entries[resort.id], data = entry?.data;
        return <article className={`${GLASS} overflow-hidden flex flex-col`} key={resort.id}>
          <div className="resort-cover relative bg-slate-800 overflow-hidden">
            <img src={`/resorts/${resort.id}.webp`} alt="" width="1040" height="580" loading={index < 2 ? 'eager' : 'lazy'} decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/5" />
            <a href={resort.bg_image} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-3 rounded-md bg-black/65 px-2 py-1 text-[10px] text-white/90">Görsel kaynağı ↗</a><div className="absolute bottom-3 left-4"><p className="text-xs text-white/85">{resort.city}</p><h2 className="text-xl font-bold tracking-tight">{shortName(resort)}</h2></div>
          </div>
          <div className="p-3.5 space-y-2.5 flex flex-col flex-1">
            <div className="grid grid-cols-3 gap-2 text-sm weather-metrics"><div><p className="text-xs text-white/65">Sıcaklık</p><p className="font-semibold">{measurement(data?.temperature, ' °C')}</p></div>
              <div><p className="text-xs text-white/65">Kar</p><p className="font-semibold">{data?.snowDepth != null ? `${data.snowDepth} cm` : 'Veri yok'}</p></div>
              <div><p className="text-xs text-white/65">Rüzgâr</p><p className="font-semibold">{measurement(data?.windSpeed, ' km/sa')}</p></div></div>
            <div className="flex flex-wrap justify-between gap-x-2 gap-y-1 text-[11px] text-white/75">
              <span className="font-medium text-white/90">{data?.weatherDescription || 'Koşullar bilinmiyor'}{data?.liftWarning ? ' · Rüzgâr uyarısı' : ''}</span>
              <WeatherSource entry={entry}/>
            </div>
            <div className="pt-2.5 border-t border-white/15"><div className="flex flex-wrap justify-between gap-1 mb-2"><p className="text-sm font-semibold">{resort.slopes.total_km} km <span className="font-normal text-white/65">· Pist ağı</span></p><span className="text-[11px] text-amber-200">Durum doğrulanmadı</span></div><Difficulty slopes={resort.slopes}/></div>
            <div className="flex flex-wrap gap-2 mt-auto pt-2"><button className={`${ACTION} flex-1`} onClick={() => onSelect(resort)}>Merkez detayları</button>
              <button className={`${ACTION} ${selected.includes(resort.id) ? 'bg-sky-700/70 border-sky-300' : ''}`} aria-pressed={selected.includes(resort.id)} onClick={() => toggle(resort.id)}>{selected.includes(resort.id) ? 'Seçildi ✓' : 'Karşılaştır +'}</button></div>
          </div>
        </article>;
      })}
    </div>
    <section ref={comparisonRef} className={`${GLASS} p-4 space-y-3 scroll-mt-24`} aria-label="Merkez karşılaştırması">
      <div className="flex flex-wrap justify-between items-center gap-2"><h2 className="text-lg font-bold">Karşılaştırma ({selected.length}/4)</h2>{selected.length > 0 && <button className={ACTION} onClick={() => setSelected([])}>Seçimi temizle</button>}</div>
      {comparison.length < 2 ? <p className="text-sm text-white/75">Karşılaştırmak için en az iki merkez seç.</p> :
        <div className="overflow-x-auto"><table className="w-full text-sm text-left min-w-max"><thead><tr><th scope="col" className="p-3">Özellik</th>{comparison.map(r => <th key={r.id} scope="col" className="p-3">{shortName(r)}</th>)}</tr></thead>
          <tbody>{metrics.map(([label, value]) => <tr key={label} className="border-t border-white/15"><th scope="row" className="p-3 font-medium text-white/80">{label}</th>{comparison.map(r => <td key={r.id} className="p-3">{value(r, entries[r.id]?.data)}</td>)}</tr>)}
          <tr className="border-t border-white/15"><th scope="row" className="p-3">Kaynak / zaman</th>{comparison.map(r => <td key={r.id} className="p-3 max-w-60 whitespace-normal text-xs"><WeatherSource entry={entries[r.id]}/></td>)}</tr></tbody></table></div>}
    </section>
    <div className={`${GLASS} p-4 flex flex-wrap items-center justify-between gap-3`}><div><h2 className="font-bold">Hangi merkez sana uygun?</h2><p className="text-sm text-white/75">Seviyen ve önceliğinle SkiMatch önerisini oluştur.</p></div><button className={ACTION} onClick={onMatch}>SkiMatch'e geç</button></div>
    <p className="text-xs text-white/65">Pist dağılımları ve uzunlukları referans veridir. Merkez detaylarında işletmeci pist haritası ve durum bağlantıları bulunur. Görseller temsilî olabilir.</p>
  </div>;
}
