import { useCallback, useEffect, useRef, useState } from 'react';
import { getWeatherData } from './weatherService.js';

const REFRESH_INTERVAL = 10 * 60 * 1000;

// Every screen reads one snapshot, keyed by resort. A failed refresh never
// substitutes data from another resort or silently presents old values as live.
export default function useResortWeather(resorts) {
  const [entries, setEntries] = useState({});
  const running = useRef(false);
  const generation = useRef(0);
  const refresh = useCallback(async () => {
    if (running.current) return;
    running.current = true;
    const token = ++generation.current;
    setEntries(previous => Object.fromEntries(resorts.map(resort => [
      resort.id, { ...previous[resort.id], loading: true, error: null },
    ])));
    try {
      await Promise.all(resorts.map(async resort => {
        let result;
        try {
          result = await getWeatherData(resort.lat, resort.lon, resort.elevation, resort.mgm_ist_no);
        } catch {
          result = { success: false, error: 'Veri alınamadı.' };
        }
        if (token !== generation.current) return;
        setEntries(previous => ({
          ...previous,
          [resort.id]: result.success
            ? { data: result.data, loading: false, error: null, fetchedAt: Date.now() }
            : { ...previous[resort.id], loading: false, error: result.error || 'Veri alınamadı.' },
        }));
      }));
    } finally {
      if (token === generation.current) running.current = false;
    }
  }, [resorts]);

  useEffect(() => {
    refresh();
    const interval = setInterval(refresh, REFRESH_INTERVAL);
    return () => {
      clearInterval(interval);
      generation.current++;
      running.current = false;
    };
  }, [refresh]);

  return { entries, refresh, loading: resorts.some(resort => !entries[resort.id] || entries[resort.id].loading) };
}
