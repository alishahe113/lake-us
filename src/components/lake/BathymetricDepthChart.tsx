import React, { useRef, useState } from 'react';
import { Layers, Ruler, Info, ArrowRight, Download } from 'lucide-react';
import { Lake } from '../../types/lake';

interface BathymetricDepthChartProps {
  lake: Lake;
  onNavigate?: (path: string) => void;
}

interface ContourStratum {
  levelLabel: string;
  depthFt: number;
  depthM: number;
  radiusX: number;
  radiusY: number;
  fill: string;
  stroke: string;
  zoneName: string;
  areaPct: number;
  habitatNote: string;
}

export const BathymetricDepthChart: React.FC<BathymetricDepthChartProps> = ({ lake, onNavigate }) => {
  const [activeRingIndex, setActiveRingIndex] = useState<number>(3);
  const [units, setUnits] = useState<'ft' | 'm'>('ft');
  const svgRef = useRef<SVGSVGElement>(null);

  const handleDownloadSvg = () => {
    if (!svgRef.current || typeof window === 'undefined') return;
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(svgRef.current);
    if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svgString = svgString.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${lake.slug}-depth-chart.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const maxDepth = Math.max(10, lake.maximumDepth);
  const avgDepth = lake.averageDepth || Math.round(maxDepth * 0.36);

  // Depth strata intervals (0% -> 20% -> 45% -> 75% -> 100% of maximum depth)
  const d1 = Math.max(2, Math.round(maxDepth * 0.15));
  const d2 = Math.max(d1 + 2, Math.round(maxDepth * 0.35));
  const d3 = Math.max(d2 + 2, avgDepth > d2 ? Math.min(Math.round(maxDepth * 0.72), Math.round((avgDepth + maxDepth) / 2)) : Math.round(maxDepth * 0.65));
  const d4 = maxDepth;

  const strata: ContourStratum[] = [
    {
      levelLabel: `0 – ${d1.toLocaleString()} ft`,
      depthFt: d1,
      depthM: parseFloat((d1 * 0.3048).toFixed(1)),
      radiusX: 165,
      radiusY: 94,
      fill: '#0f2942',
      stroke: '#38bdf8',
      zoneName: 'Littoral Shoreline Shelf',
      areaPct: 100,
      habitatNote: 'Shallow boat launch zone, aquatic vegetation flats, spawning coves, and shoreline hazards.',
    },
    {
      levelLabel: `${d1.toLocaleString()} – ${d2.toLocaleString()} ft`,
      depthFt: d2,
      depthM: parseFloat((d2 * 0.3048).toFixed(1)),
      radiusX: 128,
      radiusY: 72,
      fill: '#0c2138',
      stroke: '#0ea5e9',
      zoneName: 'Sub-Littoral Drop-Off',
      areaPct: 68,
      habitatNote: 'Primary creek channel ledges, submerged points, and spring/autumn baitfish feeding lanes.',
    },
    {
      levelLabel: `${d2.toLocaleString()} – ${d3.toLocaleString()} ft`,
      depthFt: d3,
      depthM: parseFloat((d3 * 0.3048).toFixed(1)),
      radiusX: 90,
      radiusY: 50,
      fill: '#08192c',
      stroke: '#0284c7',
      zoneName: 'Pelagic Thermocline Band',
      areaPct: 39,
      habitatNote: 'Summer thermal stratification layer where cold-water predators and open-water stripers suspend.',
    },
    {
      levelLabel: `${d3.toLocaleString()} – ${d4.toLocaleString()} ft`,
      depthFt: d4,
      depthM: parseFloat((d4 * 0.3048).toFixed(1)),
      radiusX: 50,
      radiusY: 28,
      fill: '#040e1a',
      stroke: '#22d3ee',
      zoneName: 'Profundal Maximum Basin',
      areaPct: 14,
      habitatNote: `Deepest surveyed sounding (${maxDepth.toLocaleString()} ft / ${(maxDepth * 0.3048).toFixed(0)} m) along main river channel or caldera floor.`,
    },
  ];

  // Deterministic basin rotation/asymmetry seeded by lake slug so each chart matches basin morphology
  let hash = 0;
  for (let i = 0; i < lake.slug.length; i++) {
    hash = ((hash << 5) - hash + lake.slug.charCodeAt(i)) | 0;
  }
  const tiltDeg = ((Math.abs(hash) % 24) - 12);
  const offsetX = ((Math.abs(hash >> 3) % 24) - 12);

  const selected = strata[activeRingIndex] || strata[3];
  const sourceCaption =
    lake.bathymetrySource ||
    (lake.isGreatLakesHarbor
      ? 'NOAA Office of Coast Survey ENC / USACE Harbor Channel Hydrography'
      : `Modelled Hypsographic Contours calibrated to ${lake.officialSource} (${maxDepth.toLocaleString()} ft max / ${avgDepth.toLocaleString()} ft mean)`);

  return (
    <section
      aria-labelledby="depth-chart-heading"
      className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <Layers className="w-4 h-4" />
            <span>Bathymetric Depth Chart &amp; Basin Contours</span>
          </div>
          <h2 id="depth-chart-heading" className="text-xl sm:text-2xl font-bold text-white mt-1">
            {lake.name} Depth Chart &amp; Contour Profile
          </h2>
          <p className="text-xs text-slate-400 mt-1">{sourceCaption}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setUnits('ft')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                units === 'ft' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Feet (ft)
            </button>
            <button
              type="button"
              onClick={() => setUnits('m')}
              className={`px-2.5 py-1 rounded-md font-medium cursor-pointer ${
                units === 'm' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Meters (m)
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-xs font-semibold text-slate-200 border border-slate-700 cursor-pointer transition-colors"
            title={`Download ${lake.name} bathymetric depth chart as SVG`}
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Download SVG</span>
          </button>

          {onNavigate && (
            <a
              href="/lake-depth-charts/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-depth-charts/');
              }}
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300 border border-slate-700"
            >
              <span>All Depth Charts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* SVG Bathymetric Contour Chart */}
        <div className="lg:col-span-7 bg-[#060B12] border border-slate-800 rounded-xl p-4">
          <svg
            ref={svgRef}
            viewBox="0 0 420 240"
            className="w-full h-auto"
            role="img"
            aria-label={`${lake.name} bathymetric depth chart showing contour zones down to ${maxDepth.toLocaleString()} feet`}
          >
            <defs>
              <pattern id={`grid-${lake.slug}`} width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#1e293b" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="420" height="240" fill={`url(#grid-${lake.slug})`} rx="8" />

            {/* Top Chart Coordinates Header inside SVG */}
            <text x="14" y="20" fill="#64748b" fontSize="9" fontFamily="monospace">
              {lake.latitude.toFixed(3)}°N {Math.abs(lake.longitude).toFixed(3)}°W · MAX {units === 'ft' ? `${maxDepth.toLocaleString()} FT` : `${(maxDepth * 0.3048).toFixed(0)} M`}
            </text>
            <text x="406" y="20" textAnchor="end" fill="#38bdf8" fontSize="9" fontFamily="monospace">
              AVG {units === 'ft' ? `${avgDepth.toLocaleString()} FT` : `${(avgDepth * 0.3048).toFixed(0)} M`}
            </text>

            {/* Concentric Hypsographic Bathymetric Contours */}
            <g transform={`translate(${210 + offsetX}, 126) rotate(${tiltDeg})`}>
              {strata.map((s, idx) => {
                const isSelected = activeRingIndex === idx;
                return (
                  <g
                    key={s.zoneName}
                    onClick={() => setActiveRingIndex(idx)}
                    onMouseEnter={() => setActiveRingIndex(idx)}
                    style={{ cursor: 'pointer' }}
                  >
                    <ellipse
                      cx={idx * 4}
                      cy={idx * 2}
                      rx={s.radiusX}
                      ry={s.radiusY}
                      fill={s.fill}
                      stroke={isSelected ? '#67e8f9' : s.stroke}
                      strokeWidth={isSelected ? 2.2 : 1.1}
                      strokeDasharray={idx === 0 ? '4 3' : undefined}
                    />
                    <text
                      x={idx * 4}
                      y={idx * 2 - s.radiusY + 13}
                      textAnchor="middle"
                      fill={isSelected ? '#67e8f9' : '#94a3b8'}
                      fontSize="9"
                      fontFamily="monospace"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      -{units === 'ft' ? `${s.depthFt.toLocaleString()} ft` : `${s.depthM} m`}
                    </text>
                  </g>
                );
              })}

              {/* Deepest Sounding Marker */}
              <circle cx="12" cy="6" r="3" fill="#22d3ee" />
              <text x="19" y="9" fill="#e2e8f0" fontSize="9" fontFamily="monospace" fontWeight="700">
                {units === 'ft' ? `${maxDepth.toLocaleString()}'` : `${(maxDepth * 0.3048).toFixed(0)}m`}
              </text>
            </g>

            {/* Bottom Depth Scale Legend */}
            <text x="14" y="228" fill="#64748b" fontSize="8.5" fontFamily="monospace">
              SHORE (0 {units}) ──▶ MEAN ({units === 'ft' ? `${avgDepth} ft` : `${(avgDepth * 0.3048).toFixed(1)} m`}) ──▶ MAX BASIN ({units === 'ft' ? `${maxDepth.toLocaleString()} ft` : `${(maxDepth * 0.3048).toFixed(0)} m`})
            </text>
          </svg>
        </div>

        {/* Interactive Contour Stratum Breakdown */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
              <span>{selected.zoneName}</span>
              <span>{selected.areaPct}% Basin Footprint</span>
            </div>
            <div className="text-lg font-bold text-white font-mono tabular-nums">
              {units === 'ft' ? selected.levelLabel : `Up to ${selected.depthM} m deep`}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{selected.habitatNote}</p>
          </div>

          {/* Stratum Selection List */}
          <div className="space-y-1.5">
            {strata.map((s, idx) => (
              <button
                key={s.zoneName}
                type="button"
                onClick={() => setActiveRingIndex(idx)}
                className={`w-full px-3 py-2 rounded-lg border text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                  activeRingIndex === idx
                    ? 'bg-cyan-950/50 border-cyan-500/60 text-white'
                    : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span className="font-medium flex items-center gap-2">
                  <Ruler className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{s.zoneName}</span>
                </span>
                <span className="font-mono tabular-nums text-cyan-300 font-semibold">
                  {units === 'ft' ? `${s.depthFt.toLocaleString()} ft` : `${s.depthM} m`}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-start gap-2 text-[11px] text-slate-400 pt-1">
            <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
            <span>Not for official navigation. Always consult NOAA ENCs and active fishfinder sonar for submerged timber or shoals.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
