import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import useResortWeather from './useResortWeather.js';
import Explore from './Explore.jsx';
import resortsData from './resorts.json';
const ResortDetail = lazy(() => import('./ResortDetail.jsx'));
const SkiMatch = lazy(() => import('./SkiMatch.jsx'));
const Feedback = lazy(() => import('./Feedback.jsx'));

const NAV_ITEMS = [
  { id: 'explore', label: 'Merkezler' },
  { id: 'match', label: 'SkiMatch' },
  { id: 'feedback', label: 'Geri bildirim' },
];
// Personel paneli henüz işlevsel değil; rota korunur ama ana menüde yer almaz.
const ROUTES = [...NAV_ITEMS.map(item => item.id), 'staff'];
function PageLoading() { return <p className="page-loading" role="status">Sayfa yükleniyor…</p>; }
function readLocation() {
  const path = window.location.hash.slice(1);
  const resort = resortsData.find(r => path === 'merkez/' + r.id);
  if (resort) return { tab:'detail', resort };
  return { tab: ROUTES.includes(path) ? path : 'explore', resort:resortsData[0] };
}
export default function Dashboard() {
  const [location, setLocation] = useState(readLocation);
  const [visitedMatch, setVisitedMatch] = useState(location.tab === 'match');
  const [visitedFeedback, setVisitedFeedback] = useState(location.tab === 'feedback');
  const mainRef = useRef(null);
  const { entries, refresh, loading } = useResortWeather(resortsData);
  const {tab:activeTab, resort:selectedResort} = location;
  const selectedTab = activeTab === 'detail' ? 'explore' : activeTab;
  useEffect(() => {
    function handleHash() {
      if (window.location.hash === "#main-content") return;
      const next = readLocation();
      if (next.tab === 'match') setVisitedMatch(true);
      if (next.tab === 'feedback') setVisitedFeedback(true);
      setLocation(next);
      window.scrollTo(0, 0);
      mainRef.current?.focus({ preventScroll:true });
    }
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);
  const navigate = useCallback((tab, resort) => {
    const hash = tab === 'detail' ? '#merkez/' + resort.id : tab === 'explore' ? '#explore' : '#' + tab;
    if (window.location.hash !== hash) window.location.hash = hash;
    else window.scrollTo(0,0);
  }, []);
  const openResort = useCallback(resort => navigate('detail', resort), [navigate]);
  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();mainRef.current?.focus();}}>İçeriğe geç</a>
    <header className="masthead">
      <div className="masthead-inner">
        <a className="wordmark" href="#explore" aria-label="SkiBase ana sayfa">ski<span>base</span><b aria-hidden="true">/</b></a>
        <nav className="primary-nav" aria-label="Ana menü">
          {NAV_ITEMS.map(item => <a key={item.id} href={'#'+item.id} aria-current={selectedTab === item.id ? 'page' : undefined}>{item.label}</a>)}
        </nav>
      </div>
    </header>
    <main className="main-content" id="main-content" tabIndex={-1} ref={mainRef}>
      <div hidden={activeTab !== 'explore'}><Explore resorts={resortsData} entries={entries} loading={loading} refresh={refresh} onSelect={openResort} onMatch={() => navigate('match')}/></div>
      {visitedMatch && <div hidden={activeTab !== 'match'}><Suspense fallback={<PageLoading/>}><SkiMatch resorts={resortsData} entries={entries} onSelect={openResort}/></Suspense></div>}
      {visitedFeedback && <div hidden={activeTab !== 'feedback'}><Suspense fallback={<PageLoading/>}><Feedback/></Suspense></div>}
      {activeTab === 'staff' && <section className="narrow-page">
        <header className="page-heading"><h1>Personel paneli</h1><p>Mağaza yönetimi</p></header>
        <div className="plain-section">
        <h2>Henüz kullanıma açık değil</h2>
        <p>Personel girişi, ürün, stok ve kiralama fiyatı yönetimi sonraki aşamada eklenecek.</p>
        <button className="primary-action" onClick={()=>navigate('match')}>Ekipman rehberini aç</button>
        </div>
      </section>}
      {activeTab === 'detail' && <Suspense fallback={<PageLoading/>}><ResortDetail key={selectedResort.id} selectedResort={selectedResort} entry={entries[selectedResort.id]} refresh={refresh} loading={loading} onBack={()=>navigate('explore')} onMatch={()=>navigate('match')}/></Suspense>}
    </main>
    <footer className="site-footer"><div><a href="#explore">SkiBase</a><span>Kayak merkezleri ve ekipman rehberi</span></div><nav className="footer-links" aria-label="Alt menü"><a href="#feedback">Geri bildirim gönder</a><a href="#staff">Personel paneli</a></nav></footer>
  </div>;
}
