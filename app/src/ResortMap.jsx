import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapFallback } from './MapFallback.jsx';
import { useI18n } from './i18n.js';

export default function ResortMap({ lat, lon, name, height = '190px' }) {
  const { t } = useI18n();
  const containerRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    let map;
    let disposed = false;
    let timeout;
    const fail = () => { if (!disposed) setFailed(true); };
    try {
      setFailed(false);
      map = new maplibregl.Map({
        container: containerRef.current,
        style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
        center: [lon, lat],
        zoom: 11,
        attributionControl: true,
      });
      // Give the remote style a bounded load time. Rendering failures stay local.
      timeout = setTimeout(fail, 15000);
      map.once('load', () => clearTimeout(timeout));
      map.on('webglcontextlost', fail);
      map.on('error', () => {
        if (!map.isStyleLoaded()) fail();
      });
      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      new maplibregl.Marker({ color: '#38bdf8' }).setLngLat([lon, lat]).addTo(map);
    } catch {
      fail();
    }

    return () => {
      disposed = true;
      clearTimeout(timeout);
      try { map?.remove(); } catch { /* Teardown must not propagate to the app. */ }
    };
  }, [lat, lon]);

  return (
    <>
      <div
        ref={containerRef}
        role="region"
        aria-label={t('map.region', { name })}
        className="w-full rounded-2xl overflow-hidden border border-white/20"
        style={{ height, display: failed ? 'none' : undefined }}
      />
      {failed && <MapFallback lat={lat} lon={lon} name={name} height={height}/>}
    </>
  );
}
