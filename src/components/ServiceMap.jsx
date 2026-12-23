import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

const LOCATIONS = [
  ['Honolulu, Hawaii', 21.31, -157.86],
  ['Orange County', 33.631232, -117.736161],
  ['San Diego', 32.71666, -117.1666],
  ['Los Angeles', 34.05, -118.25],
  ['San Francisco', 37.783333, -122.41666],
  ['Las Vegas', 36.18333, -115.1333],
];

/** Map of service locations, drawn with OpenStreetMap (no API key needed). */
export default function ServiceMap() {
  const container = useRef(null);

  useEffect(() => {
    let map;
    let cancelled = false;
    import('leaflet').then(({ default: L }) => {
      if (cancelled) return;
      map = L.map(container.current, { scrollWheelZoom: false }).setView([21.5, -132], 4);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      for (const [name, lat, lng] of LOCATIONS) {
        L.circleMarker([lat, lng], {
          radius: 8,
          color: '#fff',
          weight: 2,
          fillColor: '#2e83e1',
          fillOpacity: 1,
        })
          .bindTooltip(name)
          .addTo(map);
      }
    });
    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div id="map" ref={container}></div>;
}
