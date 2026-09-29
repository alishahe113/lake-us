import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { StateData, Lake } from '../../types/lake';

interface StateMapProps {
  state: StateData;
  lakes: Lake[];
  onSelectLake: (slug: string) => void;
  className?: string;
}

export const StateMap: React.FC<StateMapProps> = ({
  state,
  lakes,
  onSelectLake,
  className = 'h-96',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: state.centerCoordinates,
      zoom: state.zoomLevel,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 17,
    }).addTo(map);

    const bounds = L.latLngBounds([]);

    lakes.forEach(lake => {
      bounds.extend([lake.latitude, lake.longitude]);

      const pinIcon = L.divIcon({
        className: 'state-lake-pin',
        html: `
          <div style="background: #0284c7; width: 28px; height: 28px; border: 2px solid #ffffff; border-radius: 9999px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.3); cursor: pointer;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12c.6 0 1.2.4 1.6.8l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.4.4 1 .8 1.6.8"/>
            </svg>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -16],
      });

      const marker = L.marker([lake.latitude, lake.longitude], { icon: pinIcon }).addTo(map);

      const popupHtml = `
        <div style="min-width: 180px;">
          <h4 style="margin: 0 0 4px; font-size: 14px; font-weight: 700; color: #ffffff;">${lake.name}</h4>
          <p style="margin: 0 0 6px; font-size: 11px; color: #94a3b8;">${lake.county ? `${lake.county} Co.` : state.name}</p>
          <div style="font-size: 11px; color: #cbd5e1; margin-bottom: 8px;">
            <div><strong>Area:</strong> ${lake.surfaceArea.toLocaleString()} acres</div>
            <div><strong>Max Depth:</strong> ${lake.maximumDepth} ft</div>
          </div>
          <button id="btn-${lake.slug}" style="background: #0284c7; color: #ffffff; border: none; padding: 4px 10px; border-radius: 4px; font-size: 11px; font-weight: 600; cursor: pointer; width: 100%;">
            View Lake Map & Details →
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml, { className: 'custom-map-popup' });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`btn-${lake.slug}`);
        if (btn) {
          btn.onclick = () => onSelectLake(lake.slug);
        }
      });
    });

    if (lakes.length > 1) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 10 });
    }

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [state, lakes, onSelectLake]);

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden border border-slate-700 shadow-xl bg-slate-900 ${className}`}>
      <div ref={mapContainerRef} className="w-full h-full min-h-[320px]" />
    </div>
  );
};
