'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import { pub } from '@/content/contact';

// A keyless OpenStreetMap map via Leaflet, with a burgundy pin on the pub.
// Leaflet is imported inside the effect so nothing touches `window` during SSR.
export default function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import('leaflet').Map | undefined;
    let cancelled = false;

    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !ref.current || ref.current.dataset.ready) return;
      ref.current.dataset.ready = '1';

      const { lat, lng } = pub.geo;
      map = L.map(ref.current, {
        center: [lat, lng],
        zoom: 15,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      // Burgundy pin as a divIcon — no marker image assets needed.
      const icon = L.divIcon({
        className: '',
        html: `<svg width="34" height="46" viewBox="0 0 34 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M17 0C7.6 0 0 7.5 0 16.8 0 29 17 46 17 46s17-17 17-29.2C34 7.5 26.4 0 17 0z" fill="#6E1A26"/>
          <circle cx="17" cy="16.5" r="6.5" fill="#D9B26A"/>
        </svg>`,
        iconSize: [34, 46],
        iconAnchor: [17, 46],
        popupAnchor: [0, -42],
      });

      L.marker([lat, lng], { icon, title: pub.name })
        .addTo(map)
        .bindPopup(`<strong>${pub.name}</strong><br>Upper Green, Ickleford`);
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Map showing ${pub.name} on Upper Green, Ickleford`}
      className="min-h-[420px] w-full flex-[1_1_520px] overflow-hidden rounded-md bg-[#E4DBC8]"
    />
  );
}
