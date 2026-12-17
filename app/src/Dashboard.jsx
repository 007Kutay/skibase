import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import useResortWeather from './useResortWeather.js';
import Explore from './Explore.jsx';
import resortsData from './resorts.json';
import { LANGS, useI18n } from './i18n.js';
import { beforeNewYear, newYearSeason, seasonLabel } from './season.js';
const ResortDetail = lazy(() => import('./ResortDetail.jsx'));
const SkiMatch = lazy(() => import('./SkiMatch.jsx'));
const Feedback = lazy(() => import('./Feedback.jsx'));

const NAV_ITEMS = ['explore', 'match', 'feedback'].map(id => ({ id }));
// Sayfa başlıklarına dönem boyunca eklenen süs simgeleri (dekoratif, aria-hidden).
export const SEASON_ICONS = { explore: '❄️', match: '🎿', feedback: '💌', detail: '🏔️' };
// Personel paneli henüz işlevsel değil; rota korunur ama hiçbir menüden bağlantı verilmez.
const ROUTES = [...NAV_ITEMS.map(item => item.id), 'staff'];
function PageLoading() { const { t } = useI18n(); return <p className="page-loading" role="status">{t('page.loading')}</p>; }

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return <div className="lang-switch" role="group" aria-label={t('lang.switch')}>
    {LANGS.map(code => <button key={code} type="button" lang={code} aria-pressed={lang === code} aria-label={t('lang.' + code)} onClick={() => setLang(code)}>{code.toUpperCase()}</button>)}
  </div>;
}

function SeasonBanner({ year, onMatch }) {
  const soon = beforeNewYear();
  const { t } = useI18n();
  const [open, setOpen] = useState(() => { try { return sessionStorage.getItem('skibase-season-closed') !== String(year); } catch { return true; } });
  if (!open) return null;
  const close = () => { setOpen(false); try { sessionStorage.setItem('skibase-season-closed', String(year)); } catch { /* isteğe bağlı */ } };
  return <section className="season-banner" aria-labelledby="season-title">
    <div className="season-snow" aria-hidden="true"><span>❄</span><span>❅</span><span>❆</span><span>❄</span><span>❅</span><span>❆</span><span>❄</span><span>❅</span></div>
    <div className="season-inner">
      <p className="season-emoji" aria-hidden="true">🎄🎿✨</p>
      <div className="season-text">
        <h2 id="season-title">{t(soon ? 'season.titleSoon' : 'season.title', { year })} <span aria-hidden="true">{soon ? '⛄' : '🎉'}</span></h2>
        <p>{t(soon ? 'season.bodySoon' : 'season.body', { year, season: seasonLabel(year) })}</p>
      </div>
      <button type="button" className="season-cta" onClick={onMatch}>{t('season.cta')} <span aria-hidden="true">→</span></button>
      <button type="button" className="season-close" onClick={close} aria-label={t('season.close')}>×</button>
    </div>
  </section>;
}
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
  const { t } = useI18n();
  const seasonYear = newYearSeason();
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
  return <div className={'app-shell' + (seasonYear ? ' is-season' : '')}>
    <a className="skip-link" href="#main-content" onClick={e=>{e.preventDefault();mainRef.current?.focus();}}>{t('a11y.skip')}</a>
    <header className="masthead">
      <div className="masthead-inner">
        <a className="wordmark" href="#explore" aria-label={t('a11y.home')}>ski<span>base</span><b aria-hidden="true">/</b></a>
        <nav className="primary-nav" aria-label={t('nav.main')}>
          {NAV_ITEMS.map(item => <a key={item.id} href={'#'+item.id} aria-current={selectedTab === item.id ? 'page' : undefined}>{t('nav.' + item.id)}</a>)}
        </nav>
        <LanguageSwitch/>
      </div>
    </header>
    {seasonYear && <SeasonBanner year={seasonYear} onMatch={() => navigate('match')}/>}
    <main className="main-content" id="main-content" tabIndex={-1} ref={mainRef}>
      <div hidden={activeTab !== 'explore'}><Explore resorts={resortsData} entries={entries} loading={loading} refresh={refresh} onSelect={openResort} onMatch={() => navigate('match')} seasonIcon={seasonYear && SEASON_ICONS.explore}/></div>
      {visitedMatch && <div hidden={activeTab !== 'match'}><Suspense fallback={<PageLoading/>}><SkiMatch resorts={resortsData} entries={entries} onSelect={openResort} seasonIcon={seasonYear && SEASON_ICONS.match}/></Suspense></div>}
      {visitedFeedback && <div hidden={activeTab !== 'feedback'}><Suspense fallback={<PageLoading/>}><Feedback seasonIcon={seasonYear && SEASON_ICONS.feedback}/></Suspense></div>}
      {activeTab === 'staff' && <section className="narrow-page">
        <header className="page-heading"><h1>{t('staff.title')}</h1><p>{t('staff.subtitle')}</p></header>
        <div className="plain-section">
        <h2>{t('staff.notYet')}</h2>
        <p>{t('staff.body')}</p>
        <button className="primary-action" onClick={()=>navigate('match')}>{t('staff.cta')}</button>
        </div>
      </section>}
      {activeTab === 'detail' && <Suspense fallback={<PageLoading/>}><ResortDetail key={selectedResort.id} selectedResort={selectedResort} entry={entries[selectedResort.id]} refresh={refresh} loading={loading} onBack={()=>navigate('explore')} onMatch={()=>navigate('match')} seasonIcon={seasonYear && SEASON_ICONS.detail}/></Suspense>}
    </main>
    <footer className="site-footer"><div><a href="#explore">SkiBase</a><span>{t('footer.tagline')}</span>{seasonYear && <span className="season-footer"><span aria-hidden="true">🎆</span> {t('season.footer', { year: seasonYear })}</span>}</div><nav className="footer-links" aria-label={t('nav.footer')}><a href="#feedback">{t('footer.feedback')}</a></nav></footer>
  </div>;
}
