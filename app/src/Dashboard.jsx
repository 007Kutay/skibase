import React, { lazy, Suspense, useCallback, useRef, useState } from 'react';
import useResortWeather from './useResortWeather.js';
import Explore from './Explore.jsx';
import { ACTION, GLASS } from './ui.jsx';
import resortsData from './resorts.json';
const ResortDetail = lazy(() => import('./ResortDetail.jsx'));
const SkiMatch = lazy(() => import('./SkiMatch.jsx'));
const Feedback = lazy(() => import('./Feedback.jsx'));

const ELEVATION_LABELS = {
  uludag:     '1,870m – 2,543m',
  erciyes:    '2,200m – 3,917m',
  palandoken: '2,200m – 3,176m',
  kartalkaya: '2,052m – 2,200m',
};

const NAV_ITEMS = [
  { id: 'explore', label: 'Explore',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M3 20l6-12 4 7 3-5 5 10zM15 4h.01" /> },
  { id: 'match', label: 'SkiMatch',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /> },
  { id: 'staff', label: 'Staff Dashboard', mobileLabel: 'Staff',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16v13H4zM9 7V4h6v3M4 13h16" /> },
  { id: 'feedback', label: 'Geri Bildirim', mobileLabel: 'Feedback',
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v12H9l-5 4V4zM8 8h8M8 12h6" /> },
];

const METRIC_BOX = 'metric-surface';

function PageLoading() { return <div className="surface-card p-5 text-sm text-white/75" role="status">Sayfa yükleniyor…</div>; }

export default function Dashboard() {
  const [selectedResort, setSelectedResort] = useState(resortsData[0]);
  const [activeTab, setActiveTab] = useState('explore');
  const [visitedMatch, setVisitedMatch] = useState(false);
  const [visitedFeedback, setVisitedFeedback] = useState(false);
  const mainRef = useRef(null);
  const navigate = useCallback(tab => {
    if (tab === 'match') setVisitedMatch(true);
    if (tab === 'feedback') setVisitedFeedback(true);
    setActiveTab(tab);
    mainRef.current?.scrollTo({ top: 0 });
    if (window.innerWidth < 1024) window.scrollTo({top: 0});
  }, []);
  const { entries, refresh, loading } = useResortWeather(resortsData);
  const entry = entries[selectedResort.id];
  const weatherData = entry?.data;
  const error = entry?.error;
  const detailView = activeTab === 'detail';
  const selectedTab = detailView ? 'explore' : activeTab;
  const openResort = useCallback(resort => { setSelectedResort(resort); navigate('detail'); }, [navigate]);
  const pageTitle = detailView ? selectedResort.name : NAV_ITEMS.find(item => item.id === activeTab)?.label;

  const shortName  = selectedResort.name.replace(' Kayak Merkezi', '');

  function SidebarItem({ item }) {
    const isActive = selectedTab === item.id;
    return (
      <button
        onClick={() => navigate(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors focus:outline-none ${
          isActive
            ? 'bg-white/15 text-white font-bold border border-white/20'
            : 'text-white/70 hover:bg-white/10 hover:text-white/90'
        }`}
      >
        <div className="relative shrink-0">
          {item.filled ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">{item.icon}</svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{item.icon}</svg>
          )}
          {item.dot && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-black/30"></span>}
        </div>
        <span>{item.label}</span>
        {isActive && <span className="ml-auto w-1.5 h-5 rounded-full bg-sky-400"></span>}
      </button>
    );
  }

  return (
    <div className="font-sans min-h-screen lg:h-screen lg:overflow-hidden lg:flex text-white">

      {/* Static lightweight background – no fullscreen painting or backdrop blur. */}
      <div className="app-ambient" aria-hidden="true" />

      {/* ══════════════════════════════════════════
          DESKTOP LEFT SIDEBAR
      ══════════════════════════════════════════ */}
      <aside className="hidden lg:flex flex-col w-56 xl:w-60 shrink-0 h-screen sticky top-0 relative z-10"
             style={{ background: '#0d1b2e', borderRight: '1px solid rgba(255,255,255,0.10)' }}>

        {/* Logo */}
        <div className="p-5 shrink-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center shadow shadow-sky-500/40 text-white shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-extrabold tracking-tight text-white drop-shadow">SKIBASE</span>
                
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">KAYAK MERKEZLERİ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto no-scrollbar">
          {NAV_ITEMS.map(item => <SidebarItem key={item.id} item={item} />)}
        </nav>

        {/* Live status widget */}
        <div className="p-4 shrink-0" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div className={`${METRIC_BOX} p-3.5`}>
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-1.5">Aktif İstasyon</div>
            <div className="text-sm font-extrabold text-white truncate">{shortName}</div>
            <div className="text-xs text-white/50 mt-0.5">
              {weatherData ? (
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0"></span>
                  {weatherData.temperature == null ? '—' : `${weatherData.temperature}°C`} · {weatherData.dataSource}{error ? ' · Eski veri' : ''}
                </span>
              ) : (
                <span>{error || 'Veri yükleniyor…'}</span>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* ══════════════════════════════════════════
          CONTENT AREA
      ══════════════════════════════════════════ */}
      <div className="flex flex-col flex-1 min-w-0 lg:overflow-hidden relative z-10">

        {/* ── STICKY HEADER ── */}
        <div className="sticky top-0 z-30 border-b border-white/10"
             style={{ background: '#0e1b2d' }}>
          <div className="px-4 lg:px-6 pt-3 pb-2">

            {/* Mobile logo + action buttons */}
            <header className="lg:hidden flex justify-between items-center mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center shadow text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-extrabold tracking-tight text-white drop-shadow">SKIBASE</span>
                    
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5 pl-9">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">KAYAK MERKEZLERİ & EKİPMAN</span>
                </div>
              </div>
              {activeTab === 'feedback' || activeTab === 'staff' ? null : <button className={ACTION} onClick={refresh} disabled={loading} aria-label="Hava durumunu yenile">{loading ? '…' : 'Yenile'}</button>}
            </header>

            {/* Desktop page title + action buttons */}
            <div className="hidden lg:flex justify-between items-center mb-3">
              <div className="text-xl font-bold text-white tracking-tight">{pageTitle}</div>
              {activeTab === 'feedback' || activeTab === 'staff' ? null : <button className={ACTION} onClick={refresh} disabled={loading}>{loading ? 'Yenileniyor…' : 'Verileri yenile'}</button>}
            </div>

            {/* Resort selector chips */}
            {detailView && <button className="text-sm text-sky-200 mb-2" onClick={() => navigate('explore')}>← Merkezlere dön</button>}
            {detailView && <nav className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" aria-label="Kayak Merkezleri">
              {resortsData.map((resort) => {
                const isActive = selectedResort.id === resort.id;
                const name = resort.name.replace(' Kayak Merkezi', '');
                const elev = ELEVATION_LABELS[resort.id] || '';
                return (
                  <button
                    key={resort.id}
                    onClick={() => setSelectedResort(resort)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-lg shadow-black/20'
                        : 'bg-white/10 text-white/80 border border-white/20  hover:bg-white/20'
                    }`}
                  >
                    <span>{name}</span>
                    <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full ${
                      isActive ? 'text-slate-500 bg-slate-100' : 'text-white/50'
                    }`}>{elev}</span>
                  </button>
                );
              })}
            </nav>}
          </div>
        </div>

        {/* ── SCROLLABLE CARDS ── */}
        <main ref={mainRef} className="flex-1 overflow-y-auto px-4 lg:px-6 pt-4 pb-28 lg:pb-6">
          <div hidden={activeTab !== 'explore'}><Explore resorts={resortsData} entries={entries} onSelect={openResort} onMatch={() => navigate('match')}/></div>
          {visitedMatch && <div hidden={activeTab !== 'match'}><Suspense fallback={<PageLoading/>}><SkiMatch resorts={resortsData} entries={entries} onSelect={openResort}/></Suspense></div>}
          {visitedFeedback && <div hidden={activeTab !== 'feedback'}><Suspense fallback={<PageLoading/>}><Feedback/></Suspense></div>}
          {activeTab === 'staff' && <section className={`${GLASS} p-5 max-w-3xl mx-auto space-y-3`}>
            <h1 className="text-xl font-bold">Staff Dashboard</h1>
            <p className="text-sm text-white/80">Mağaza yönetimi sonraki aşamada devreye alınacak. Personel girişi, ürün, stok ve fiyat yönetimi henüz aktif değil.</p>
            <button className={ACTION} onClick={() => navigate('match')}>Ekipman danışmanlığını aç</button>
          </section>}
          {detailView && <Suspense fallback={<PageLoading/>}><ResortDetail key={selectedResort.id} selectedResort={selectedResort} entry={entry}/></Suspense>}
        </main>
      </div>

      {/* ══════════════════════════════════════════
          MOBILE BOTTOM TAB BAR
      ══════════════════════════════════════════ */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0  border-t border-white/10 px-4 pt-2 flex justify-around items-center z-40"
        style={{ background: '#0e1b2d', paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            aria-current={selectedTab === item.id ? 'page' : undefined}
            aria-label={item.label}
            className={`flex flex-col items-center transition-transform active:scale-95 focus:outline-none ${
              selectedTab === item.id ? 'text-sky-400' : 'text-white/65 hover:text-white/90'
            }`}
          >
            <div className="relative">
              {item.filled ? (
                <svg className="w-5 h-5 mb-0.5" fill="currentColor" viewBox="0 0 20 20">{item.icon}</svg>
              ) : (
                <svg className="w-5 h-5 mb-0.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">{item.icon}</svg>
              )}
              {item.dot && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400"></span>}
            </div>
            <span className={`text-[10px] ${selectedTab === item.id ? 'font-bold' : 'font-semibold'}`}>{item.mobileLabel || item.label}</span>
          </button>
        ))}
      </nav>

    </div>
  );
}
