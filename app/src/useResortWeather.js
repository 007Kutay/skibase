import { useCallback, useEffect, useState } from 'react';
import { loadResortWeather } from './weatherService.js';

const REFRESH_INTERVAL = 10 * 60 * 1000;
const CACHE_KEY = 'skibase-weather-v3';
const MAX_CACHE_AGE = 60 * 60 * 1000;
let active = null;
let cache = {};
try {
  const stored = JSON.parse(sessionStorage.getItem(CACHE_KEY) || '{}');
  const now = Date.now();
  cache = Object.fromEntries(Object.entries(stored).filter(([, entry]) =>
    entry?.data && Number.isFinite(entry.fetchedAt) && now - entry.fetchedAt >= 0 && now - entry.fetchedAt < MAX_CACHE_AGE));
} catch { /* Storage may be unavailable in private browsing. */ }

function saveCache() {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch { /* optional */ }
}

function fresh(resorts) {
  return resorts.every(r => cache[r.id]?.data && Date.now() - cache[r.id].fetchedAt < REFRESH_INTERVAL);
}

// Singleton per tab: React StrictMode, route switches and repeated clicks share
// the same request. Subscribers receive progressive results independently.
function getRun(resorts) {
  if (active) return active;
  const run = { listeners: new Set(), updates: {}, promise: null };
  active = run;
  const publish = (id, result) => {
    const entry = result.success
      ? { data: result.data, loading: false, error: null, fetchedAt: Date.now() }
      : { ...cache[id], loading: false, error: result.error };
    if (result.success) {
      cache = { ...cache, [id]: entry };
      saveCache();
    }
    run.updates[id] = entry;
    for (const listener of run.listeners) listener(id, entry);
  };
  const previous = Object.fromEntries(resorts.map(r => [r.id, cache[r.id]?.data]));
  run.promise = loadResortWeather(resorts, publish, previous).catch(() => {
    resorts.forEach(r => {
      if (!run.updates[r.id]) publish(r.id, { success: false, error: 'Hava durumu verisi alınamadı.' });
    });
  }).finally(() => { if (active === run) active = null; });
  return run;
}

export default function useResortWeather(resorts) {
  const [entries, setEntries] = useState(() => ({ ...cache }));
  const [refreshing, setRefreshing] = useState(false);
  const [requested, setRequested] = useState(0);
  const refresh = useCallback(() => setRequested(n => n + 1), []);

  useEffect(() => {
    if (requested === 0 && fresh(resorts)) {
      const remaining = Math.max(0, Math.min(...resorts.map(r => REFRESH_INTERVAL - (Date.now() - cache[r.id].fetchedAt))));
      const timer = setTimeout(refresh, remaining);
      return () => clearTimeout(timer);
    }
    let mounted = true;
    setRefreshing(true);
    setEntries(previous => Object.fromEntries(resorts.map(r => [
      r.id, { ...previous[r.id], loading: true, error: null },
    ])));
    const run = getRun(resorts);
    const listener = (id, entry) => setEntries(previous => ({ ...previous, [id]: entry }));
    run.listeners.add(listener);
    Object.entries(run.updates).forEach(([id, entry]) => listener(id, entry));
    let timer;
    run.promise.finally(() => {
      if (!mounted) return;
      setRefreshing(false);
      timer = setTimeout(refresh, REFRESH_INTERVAL);
    });
    return () => {
      mounted = false;
      clearTimeout(timer);
      run.listeners.delete(listener);
    };
  }, [resorts, refresh, requested]);

  return { entries, refresh, loading: refreshing || resorts.some(r => !entries[r.id] || entries[r.id].loading) };
}
