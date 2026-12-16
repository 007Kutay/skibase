import { Component } from 'react';

export function MapFallback({ lat, lon, name, height = '100%' }) {
  return (
    <div style={{ height }} className="map-fallback">
      <p className="text-sm font-semibold">Konum haritası görüntülenemiyor</p>
      <p className="muted small">Tarayıcı veya harita servisi etkileşimli haritayı yükleyemedi. Merkez konumunu ayrı haritada açabilirsin.</p>
      <a href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=12/${lat}/${lon}`} target="_blank" rel="noopener noreferrer" className="text-link">{name} · OpenStreetMap'te aç ↗</a>
    </div>
  );
}

// A failed lazy chunk or map runtime must never take down the resort detail screen.
export class MapErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (this.state.failed) return <MapFallback {...this.props}/>;
    return this.props.children;
  }
}
