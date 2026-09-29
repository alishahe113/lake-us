import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Lake } from '../../types/lake';

interface USOverviewMapProps {
  lakes: Lake[];
  onSelectLake: (slug: string) => void;
  className?: string;
}

export const USOverviewMap: React.FC<USOverviewMapProps> = ({
  lakes,
  onSelectLake,
  className = 'h-[500px]',
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Centered on contiguous US
    const map = L.map(mapContainerRef.current, {
      center: [39.8283, -98.5795],
      zoom: 4,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 16,
    }).addTo(map);

    lakes.forEach(lake => {
      // Scale marker size slightly by surface area
      const isGiant = lake.surfaceArea > 1000000;
      const size = isGiant ? 32 : 24;
      const bgColor = isGiant ? '#0284c7' : '#0d9488';

      const pinIcon = L.divIcon({
        className: 'us-lake-pin',
        html: `
          <div style="background: ${bgColor}; width: ${size}px; height: ${size}px; border: 2px solid #ffffff; border-radius: 9999px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.4); cursor: pointer;">
            <svg width="${size * 0.5}" height="${size * 0.5}" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12c.6 0 1.2.4 1.6.8l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.4.4 1 .8 1.6.8"/>
            </svg>
          </div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });

      const marker = L.marker([lake.latitude, lake.longitude], { icon: pinIcon }).addTo(map);

      const popupHtml = `
        <div style="min-width: 190px;">
          <h4 style="margin: 0 0 4px; font-size: 15px; font-weight: 700; color: #ffffff;">${lake.name}</h4>
          <p style="margin: 0 0 6px; font-size: 11px; color: #94a3b8;">${lake.state}</p>
          <div style="font-size: 11px; color: #cbd5e1; margin-bottom: 8px;">
            <div><strong>Surface Area:</strong> ${lake.surfaceArea.toLocaleString()} acres</div>
            <div><strong>Max Depth:</strong> ${lake.maximumDepth} ft</div>
            <div><strong>Elevation:</strong> ${lake.elevation} ft</div>
          </div>
          <button id="overview-btn-${lake.slug}" style="background: #0284c7; color: #ffffff; border: none; padding: 5px 12px; border-radius: 6px; font-size: 11px; font-weight: 600; cursor: pointer; width: 100%;">
            Explore ${lake.name} →
          </button>
        </div>
      `;

      marker.bindPopup(popupHtml, { className: 'custom-map-popup' });

      marker.on('popupopen', () => {
        const btn = document.getElementById(`overview-btn-${lake.slug}`);
        if (btn) {
          btn.onclick = () => onSelectLake(lake.slug);
        }
      });
    });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lakes, onSelectLake]);

  return (
    <div className={`relative w-full rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900 ${className}`}>
      <div ref={mapContainerRef} className="w-full h-full min-h-[400px]" />
    </div>
  );
};
