import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { ExternalLink, Layers, Navigation, Maximize2, Minimize2 } from 'lucide-react';
import { Lake } from '../../types/lake';

interface LakeMapProps {
  lake: Lake;
  className?: string;
}

export const LakeMap: React.FC<LakeMapProps> = ({ lake, className = 'h-96' }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [mapType, setMapType] = useState<'streets' | 'topo'>('streets');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up existing map instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Determine initial zoom level based on lake surface area
    let initialZoom = 11;
    if (lake.surfaceArea > 1000000) initialZoom = 7;
    else if (lake.surfaceArea > 100000) initialZoom = 9;
    else if (lake.surfaceArea > 30000) initialZoom = 10;
    else if (lake.surfaceArea < 5000) initialZoom = 12;

    const map = L.map(mapContainerRef.current, {
      center: [lake.latitude, lake.longitude],
      zoom: initialZoom,
      zoomControl: false, // We'll add custom control
      scrollWheelZoom: false, // Prevent accidental scroll hijacking
    });

    // Add standard zoom control to bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Tiles
    const tileLayerUrl = mapType === 'topo'
      ? 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const tileAttribution = mapType === 'topo'
      ? 'Map data: &copy; OpenTopoMap (CC-BY-SA)'
      : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    const currentLayer = L.tileLayer(tileLayerUrl, {
      attribution: tileAttribution,
      maxZoom: 17,
    }).addTo(map);

    // Custom Lake Pin Marker Icon
    const customIcon = L.divIcon({
      className: 'custom-lake-marker',
      html: `
        <div style="position: relative; width: 36px; height: 36px;">
          <div style="position: absolute; inset: 0; background: rgba(6, 182, 212, 0.4); border-radius: 9999px; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="position: relative; width: 36px; height: 36px; background: #0284c7; border: 2.5px solid #ffffff; border-radius: 9999px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.4);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12c.6 0 1.2.4 1.6.8l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.4.4 1 .8 1.6.8"/>
              <path d="M2 17c.6 0 1.2.4 1.6.8l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.8.8 2 .8 2.8 0l1.4-1.4c.8-.8 2-.8 2.8 0l1.4 1.4c.4.4 1 .8 1.6.8"/>
            </svg>
          </div>
        </div>
      `,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
      popupAnchor: [0, -20],
    });

    const marker = L.marker([lake.latitude, lake.longitude], { icon: customIcon }).addTo(map);

    const popupContent = `
      <div style="font-family: inherit; min-width: 200px;">
        <h3 style="margin: 0 0 4px; font-size: 15px; font-weight: 700; color: #ffffff;">${lake.name}</h3>
        <p style="margin: 0 0 8px; font-size: 12px; color: #94a3b8;">${lake.county ? `${lake.county} Co., ` : ''}${lake.state}</p>
        <div style="font-size: 11px; color: #cbd5e1; display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 8px;">
          <div><strong style="color:#38bdf8;">Depth:</strong> ${lake.maximumDepth} ft max</div>
          <div><strong style="color:#38bdf8;">Area:</strong> ${lake.surfaceArea.toLocaleString()} ac</div>
          <div><strong style="color:#38bdf8;">Elevation:</strong> ${lake.elevation} ft</div>
          <div><strong style="color:#38bdf8;">Shore:</strong> ${lake.shorelineLength} mi</div>
        </div>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #0284c7; color: #ffffff; padding: 4px 8px; border-radius: 4px; font-size: 11px; text-decoration: none; font-weight: 600;">
          Get Driving Directions ↗
        </a>
      </div>
    `;

    marker.bindPopup(popupContent, { className: 'custom-map-popup' }).openPopup();

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [lake, mapType]);

  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([lake.latitude, lake.longitude], 11, { animate: true });
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 200);
  };

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 ${
        isFullscreen ? 'fixed inset-4 z-50 h-auto' : className
      }`}
    >
      {/* Map Canvas */}
      <div ref={mapContainerRef} className="w-full h-full min-h-[300px]" />

      {/* Floating Map Controls Top-Right */}
      <div className="absolute top-3 right-3 z-[1000] flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md p-1 rounded-xl border border-slate-700 shadow-lg text-xs">
        <button
          type="button"
          onClick={() => setMapType(mapType === 'streets' ? 'topo' : 'streets')}
          className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
            mapType === 'topo' ? 'bg-cyan-600 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
          title="Toggle Topographic Map Layer"
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{mapType === 'topo' ? 'Topo View' : 'Standard'}</span>
        </button>

        <button
          type="button"
          onClick={handleRecenter}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          title="Center on Lake"
        >
          <Navigation className="w-4 h-4 text-cyan-400" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen Map'}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Floating Bottom Bar: Coordinates & Directions */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 shadow-md flex items-center gap-3 text-xs text-slate-300">
        <span className="font-mono text-[11px] text-cyan-300">
          {lake.latitude.toFixed(4)}° N, {Math.abs(lake.longitude).toFixed(4)}° W
        </span>
        <span className="text-slate-600">|</span>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold transition-colors"
        >
          <span>Get Directions</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* SEO & Screen Reader Fallback (Semantic HTML for non-JS / search engine crawlers) */}
      <noscript>
        <div className="p-4 bg-slate-900 text-slate-200 text-sm">
          <p>
            Interactive map for <strong>{lake.name}</strong> located at GPS Coordinates: {lake.latitude}, {lake.longitude} in {lake.county} County, {lake.state}. Elevation: {lake.elevation} ft above sea level.
          </p>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
            className="text-cyan-400 underline"
          >
            Open in Google Maps
          </a>
        </div>
      </noscript>
    </div>
  );
};
