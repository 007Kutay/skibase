import { useState } from 'react';
import { parseObservationTime, shortName } from './resortModel.js';

export const GLASS = 'bg-slate-950/45 backdrop-blur-xl border border-white/20 rounded-2xl shadow-lg';
export const ACTION = 'rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-sky-300 disabled:opacity-50 disabled:cursor-not-allowed';

export function WeatherSource({ entry }) {
  if (!entry?.data) return <span className="text-white/70">{entry?.error || (entry?.loading !== false ? 'Veri yükleniyor…' : 'Veri yok')}</span>;
  const { data } = entry;
  const parsed = parseObservationTime(data.lastUpdated);
  const stale = Number.isFinite(parsed) && Date.now() - parsed > 24 * 60 * 60 * 1000;
  const time = Number.isFinite(parsed)
    ? new Intl.DateTimeFormat('tr-TR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Europe/Istanbul' }).format(parsed)
    : data.lastUpdated ? `${data.lastUpdated} (saat dilimi belirsiz)` : 'Zaman bilgisi yok';
  return <span className="text-white/75">{data.dataSource} · {time}{stale ? ' · 24 saatten eski' : ''}{entry.error ? ' · Son alınan veri, yenileme başarısız' : entry.loading ? ' · Yenileniyor' : ''}</span>;
}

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

export function PisteSources({ resort }) {
  return <ul className="space-y-1 text-xs">{resort.piste_sources?.map(source => (
    <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sky-200 hover:text-white underline underline-offset-2">{source.label} ↗</a></li>
  ))}</ul>;
}

export default function Explore({ resorts, entries, onSelect, onMatch }) {
  const [selected, setSelected] = useState([]);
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
  return <div className="max-w-6xl mx-auto space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-2xl font-bold">Kayak merkezlerini keşfet</h1><p className="mt-1 text-sm text-white/75">Dört merkezi koşulları ve pist özellikleriyle karşılaştır.</p></div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {resorts.map(resort => {
        const entry = entries[resort.id], data = entry?.data;
        return <article className={`${GLASS} overflow-hidden flex flex-col`} key={resort.id}>
          <div className="relative h-36 bg-slate-800 bg-cover bg-center" style={{ backgroundImage: `url(${resort.bg_image})` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/5" />
            <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 text-xs">Referans görsel</span><div className="absolute bottom-3 left-4"><p className="text-xs text-white/85">{resort.city}</p><h2 className="text-xl font-bold">{shortName(resort)}</h2></div>
          </div>
          <div className="p-4 space-y-3 flex flex-col flex-1">
            <div className="grid grid-cols-3 gap-2 text-sm"><div><p className="text-xs text-white/65">Sıcaklık</p><p className="font-semibold">{measurement(data?.temperature, ' °C')}</p></div>
              <div><p className="text-xs text-white/65">Kar</p><p className="font-semibold">{data?.snowDepth != null ? `${data.snowDepth} cm` : 'Veri yok'}</p></div>
              <div><p className="text-xs text-white/65">Rüzgâr</p><p className="font-semibold">{measurement(data?.windSpeed, ' km/sa')}</p></div></div>
            <p className="text-xs text-white/80">{data?.weatherDescription || 'Koşullar bilinmiyor'}{data?.liftWarning ? ' · Yüksek rüzgâr uyarısı' : ''}</p>
            <p className="text-xs"><WeatherSource entry={entry}/></p>
            <div className="pt-3 border-t border-white/15"><p className="mb-2 text-sm font-semibold">{resort.slopes.total_km} km pist · Referans veri</p><Difficulty slopes={resort.slopes}/></div>
            <p className="text-xs text-amber-200">Pist / lift açık-kapalı bilgisi SkiBase içinde doğrulanmadı.</p><PisteSources resort={resort}/>
            <div className="flex flex-wrap gap-2 mt-auto pt-2"><button className={`${ACTION} flex-1`} onClick={() => onSelect(resort)}>Merkez detayları</button>
              <button className={`${ACTION} ${selected.includes(resort.id) ? 'bg-sky-700/70 border-sky-300' : ''}`} aria-pressed={selected.includes(resort.id)} onClick={() => toggle(resort.id)}>{selected.includes(resort.id) ? 'Seçildi ✓' : 'Karşılaştır +'}</button></div>
          </div>
        </article>;
      })}
    </div>
    <section className={`${GLASS} p-4 space-y-3`} aria-label="Merkez karşılaştırması">
      <div className="flex flex-wrap justify-between items-center gap-2"><h2 className="text-lg font-bold">Karşılaştırma ({selected.length}/4)</h2>{selected.length > 0 && <button className={ACTION} onClick={() => setSelected([])}>Seçimi temizle</button>}</div>
      {comparison.length < 2 ? <p className="text-sm text-white/75">Karşılaştırmak için en az iki merkez seç.</p> :
        <div className="overflow-x-auto"><table className="w-full text-sm text-left min-w-max"><thead><tr><th scope="col" className="p-3">Özellik</th>{comparison.map(r => <th key={r.id} scope="col" className="p-3">{shortName(r)}</th>)}</tr></thead>
          <tbody>{metrics.map(([label, value]) => <tr key={label} className="border-t border-white/15"><th scope="row" className="p-3 font-medium text-white/80">{label}</th>{comparison.map(r => <td key={r.id} className="p-3">{value(r, entries[r.id]?.data)}</td>)}</tr>)}
          <tr className="border-t border-white/15"><th scope="row" className="p-3">Kaynak / zaman</th>{comparison.map(r => <td key={r.id} className="p-3 max-w-60 whitespace-normal text-xs"><WeatherSource entry={entries[r.id]}/></td>)}</tr></tbody></table></div>}
    </section>
    <div className={`${GLASS} p-4 flex flex-wrap items-center justify-between gap-3`}><div><h2 className="font-bold">Hangi merkez sana uygun?</h2><p className="text-sm text-white/75">Seviyen ve önceliğinle SkiMatch önerisini oluştur.</p></div><button className={ACTION} onClick={onMatch}>SkiMatch'e geç</button></div>
    <p className="text-xs text-white/65">Pist dağılımları ve uzunlukları SkiBase'in mevcut referans verileridir; işletme tarafından doğrulanmış güncel pist bilgisi değildir.</p>
  </div>;
}
