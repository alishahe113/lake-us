import React, { useState } from 'react';
import {
  Waves,
  Wind,
  Compass,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Gauge,
  Thermometer,
  Eye,
  Clock,
  Radio,
  Sliders,
  Sparkles,
  Info
} from 'lucide-react';
import { Lake } from '../../types/lake';
import { getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeConditionsVisualizerProps {
  lake: Lake;
}

export const LakeConditionsVisualizer: React.FC<LakeConditionsVisualizerProps> = ({ lake }) => {
  const conditions = getLakeWaterConditions(lake);
  
  // Interactive state
  const [selectedHourIndex, setSelectedHourIndex] = useState<number>(2); // Default ~12 PM
  const [activeTab, setActiveTab] = useState<'gauge' | 'trend'>('gauge');
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(null);

  // Active hourly forecast data point
  const currentForecast = conditions.hourlyForecast[selectedHourIndex] || conditions.hourlyForecast[0];

  // Effective wind and wave based on selected hour
  const activeWindMph = currentForecast.windMph;
  const activeGustMph = currentForecast.gustMph;
  const activeWindDeg = currentForecast.windDeg;
  const activeWindDir = currentForecast.windDir;
  const activeWaveFt = currentForecast.waveFt;
  const activeWaterTemp = currentForecast.waterTemp;

  // Unit conversion helpers
  const toElev = (feet: number) => {
    if (unitSystem === 'metric') return `${(feet * 0.3048).toFixed(1)} m`;
    return `${feet.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ft`;
  };

  const toDelta = (feet: number) => {
    const sign = feet > 0 ? '+' : '';
    if (unitSystem === 'metric') return `${sign}${(feet * 0.3048).toFixed(2)} m`;
    return `${sign}${feet.toFixed(2)} ft`;
  };

  const toSpeed = (mph: number) => {
    if (unitSystem === 'metric') return `${Math.round(mph * 1.60934)} km/h`;
    return `${mph} mph`;
  };

  const toWave = (feet: number) => {
    if (unitSystem === 'metric') return `${(feet * 0.3048).toFixed(1)} m`;
    return `${feet.toFixed(1)} ft`;
  };

  const toTemp = (fahrenheit: number) => {
    if (unitSystem === 'metric') return `${Math.round((fahrenheit - 32) * (5 / 9))}°C`;
    return `${fahrenheit}°F`;
  };

  const toClarity = (feet: number) => {
    if (unitSystem === 'metric') return `${(feet * 0.3048).toFixed(1)} m`;
    return `${feet.toFixed(1)} ft`;
  };

  // Status badge styling
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Normal Conservation Pool':
      case 'Full Pool':
        return 'text-emerald-400 bg-emerald-950/80 border-emerald-700/60';
      case 'Above Full Pool':
      case 'Flood Storage':
        return 'text-amber-400 bg-amber-950/80 border-amber-700/60';
      case 'Below Full Pool':
        return 'text-sky-400 bg-sky-950/80 border-sky-700/60';
      case 'Drought Watch':
        return 'text-orange-400 bg-orange-950/80 border-orange-700/60';
      default:
        return 'text-cyan-400 bg-cyan-950/80 border-cyan-700/60';
    }
  };

  const getBoatingSafetyColor = (safety: string) => {
    if (safety.includes('Optimal')) return 'text-emerald-400 bg-emerald-950/80 border-emerald-700';
    if (safety.includes('Good')) return 'text-cyan-400 bg-cyan-950/80 border-cyan-700';
    if (safety.includes('Caution')) return 'text-amber-400 bg-amber-950/80 border-amber-700';
    return 'text-rose-400 bg-rose-950/80 border-rose-700';
  };

  // Chart data calculations
  const chartLevels = conditions.historical7Day.map(d => d.level);
  const minChartLevel = Math.min(...chartLevels) - 0.2;
  const maxChartLevel = Math.max(...chartLevels) + 0.2;
  const chartRange = maxChartLevel - minChartLevel || 1;

  // Flow balance calculation
  const netFlowCfs = conditions.inflowCfs - conditions.outflowCfs;
  const isGaining = netFlowCfs >= 0;

  return (
    <section className="bg-slate-900/95 border border-cyan-900/40 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden backdrop-blur-md mb-12">
      {/* Ambient background glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar: Live Telemetry Indicator + Unit Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 relative z-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase text-emerald-400 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" />
              Live Hydrographic & Conditions Telemetry
            </span>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              Station: {conditions.usgsStationId}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {lake.name} Live Water Level Status & Wind Conditions
          </h2>
        </div>

        {/* Controls: Unit Toggle */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setUnitSystem('imperial')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                unitSystem === 'imperial'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              US Imperial (ft / mph)
            </button>
            <button
              onClick={() => setUnitSystem('metric')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                unitSystem === 'metric'
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Metric (m / km/h)
            </button>
          </div>
        </div>
      </div>

      {/* Main Dual-Cockpit Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 relative z-10">
        
        {/* ================= LEFT COLUMN: WATER LEVEL STATUS (7 cols) ================= */}
        <div className="lg:col-span-7 flex flex-col bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 sm:p-6">
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-950/80 text-cyan-400 border border-cyan-800/50">
                <Waves className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Reservoir Hydrography</div>
                <div className="text-base font-bold text-white">Water Level Status & Capacity</div>
              </div>
            </div>

            {/* Toggle view tabs */}
            <div className="flex bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('gauge')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  activeTab === 'gauge' ? 'bg-slate-800 text-cyan-300 font-semibold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Hydro-Gauge
              </button>
              <button
                onClick={() => setActiveTab('trend')}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  activeTab === 'trend' ? 'bg-slate-800 text-cyan-300 font-semibold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                7-Day Trend
              </button>
            </div>
          </div>

          {activeTab === 'gauge' ? (
            <div>
              {/* Primary Water Level Hero Metric */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 sm:p-5 mb-5">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Current Water Elevation</div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {toElev(conditions.currentLevel)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Normal Full Pool: <span className="text-slate-200 font-medium">{toElev(conditions.fullPoolElevation)}</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between sm:items-end">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(conditions.levelStatus)}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {conditions.levelStatus}
                  </span>

                  <div className="mt-3 sm:text-right">
                    <div className="text-xs text-slate-400">Difference from Full Pool</div>
                    <div className={`text-lg font-bold flex items-center gap-1 sm:justify-end ${conditions.levelDelta >= 0 ? 'text-amber-400' : 'text-cyan-400'}`}>
                      {conditions.levelDelta >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span>{toDelta(conditions.levelDelta)}</span>
                      <span className="text-xs font-normal text-slate-400">
                        ({conditions.levelDelta >= 0 ? 'above' : 'below'})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Reservoir Hydro-Tank Graphic */}
              <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 mb-5">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-slate-300">Reservoir Waterline & Storage Capacity</span>
                  <span className="text-cyan-400 font-bold font-mono">{conditions.capacityPercent}% of Conservation Pool</span>
                </div>

                {/* Simulated Hydro-Tank Cross Section */}
                <div className="relative h-20 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-end">
                  {/* Grid tick marks */}
                  <div className="absolute inset-0 flex justify-between px-4 py-1 pointer-events-none opacity-20">
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400">0%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400">25%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400">50%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400">75%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400">100% Full</div>
                  </div>

                  {/* Dynamic Water body fill */}
                  <div
                    className="w-full bg-gradient-to-t from-blue-900/90 via-cyan-800/80 to-cyan-500/60 relative transition-all duration-700 ease-out"
                    style={{ height: `${Math.min(100, Math.max(20, conditions.capacityPercent))}%` }}
                  >
                    {/* Animated water surface line */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse" />
                    
                    {/* Floating water particles / highlight */}
                    <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
                  </div>

                  {/* Full Pool Reference Line Marker */}
                  <div className="absolute bottom-[92%] left-0 right-0 border-b-2 border-dashed border-emerald-400/70 z-10 flex items-center justify-end pr-2 pointer-events-none">
                    <span className="bg-slate-900/90 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded font-mono border border-emerald-700/50">
                      Full Pool: {toElev(conditions.fullPoolElevation)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                  <span>24h Change: <span className={conditions.trend24h >= 0 ? 'text-emerald-400 font-semibold' : 'text-sky-400 font-semibold'}>{conditions.trend24h > 0 ? '+' : ''}{toElev(conditions.trend24h)} / 24h</span></span>
                  {conditions.storageAcreFeet && (
                    <span>Est. Volume: <strong className="text-slate-200">{conditions.storageAcreFeet.toLocaleString()}</strong> acre-ft</span>
                  )}
                </div>
              </div>

              {/* Inflow vs Outflow & Water Quality Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Inflow Rate</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono">
                    {conditions.inflowCfs.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-slate-400">cfs</span>
                  </div>
                  <div className="text-[10px] text-slate-500">River tributaries</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingDown className="w-3.5 h-3.5 text-amber-400" />
                    <span>Dam Outflow</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono">
                    {conditions.outflowCfs.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-slate-400">cfs</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Hydro & spillway</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                    <span>Water Temp</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono">
                    {toTemp(activeWaterTemp)}
                  </div>
                  <div className="text-[10px] text-slate-500">Surface layer</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-xl">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Eye className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Water Clarity</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono">
                    {toClarity(conditions.claritySecchiFeet)}
                  </div>
                  <div className="text-[10px] text-slate-500">Secchi disc depth</div>
                </div>
              </div>

              {/* Net Storage Gain/Loss notification pill */}
              <div className="mt-4 flex items-center gap-2 p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60 text-xs text-slate-300">
                <Info className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>
                  Hydrologic balance: Current net flow is{' '}
                  <strong className={isGaining ? 'text-emerald-400' : 'text-amber-400'}>
                    {isGaining ? `+${netFlowCfs.toLocaleString()} cfs (Gaining volume)` : `${netFlowCfs.toLocaleString()} cfs (Releasing volume)`}
                  </strong>
                  . Water level is {conditions.trend24h >= 0 ? 'rising' : 'falling'} at {Math.abs(conditions.trend24h)} ft per day.
                </span>
              </div>
            </div>
          ) : (
            /* ================= 7-DAY INTERACTIVE HYDROGRAPH ================= */
            <div className="flex-1 flex flex-col justify-between">
              <div className="mb-2 text-xs text-slate-400">
                Hover over data points to inspect past 7 days of daily water elevations and flow balance:
              </div>

              {/* SVG Hydrograph Chart */}
              <div className="relative bg-slate-900/90 border border-slate-800 p-4 rounded-2xl my-2">
                <svg viewBox="0 0 500 180" className="w-full h-44 overflow-visible">
                  {/* Grid lines */}
                  <line x1="40" y1="20" x2="480" y2="20" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="65" x2="480" y2="65" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="155" x2="480" y2="155" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />

                  {/* Y Axis Labels */}
                  <text x="5" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">{toElev(maxChartLevel)}</text>
                  <text x="5" y="158" fill="#94a3b8" fontSize="10" fontFamily="monospace">{toElev(minChartLevel)}</text>

                  {/* Area fill */}
                  <path
                    d={`M 40,155 ${conditions.historical7Day.map((pt, i) => {
                      const x = 50 + (i * 70);
                      const normY = (pt.level - minChartLevel) / chartRange;
                      const y = 155 - normY * 135;
                      return `L ${x},${y}`;
                    }).join(' ')} L 470,155 Z`}
                    fill="url(#waterGrad)"
                    opacity="0.25"
                  />

                  {/* Defs for gradient */}
                  <defs>
                    <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Line */}
                  <polyline
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={conditions.historical7Day.map((pt, i) => {
                      const x = 50 + (i * 70);
                      const normY = (pt.level - minChartLevel) / chartRange;
                      const y = 155 - normY * 135;
                      return `${x},${y}`;
                    }).join(' ')}
                  />

                  {/* Points */}
                  {conditions.historical7Day.map((pt, i) => {
                    const x = 50 + (i * 70);
                    const normY = (pt.level - minChartLevel) / chartRange;
                    const y = 155 - normY * 135;
                    const isHovered = hoveredDayIndex === i;

                    return (
                      <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredDayIndex(i)} onMouseLeave={() => setHoveredDayIndex(null)}>
                        <circle
                          cx={x}
                          cy={y}
                          r={isHovered ? 6 : 4}
                          fill={isHovered ? '#38bdf8' : '#0f172a'}
                          stroke="#22d3ee"
                          strokeWidth={isHovered ? 3 : 2}
                        />
                        <text
                          x={x}
                          y="172"
                          textAnchor="middle"
                          fill={isHovered ? '#38bdf8' : '#94a3b8'}
                          fontSize="9"
                          fontWeight={isHovered ? 'bold' : 'normal'}
                        >
                          {pt.day.replace(' Days Ago', 'd').replace('Yesterday', 'Yest').replace('Today', 'Now')}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Hover inspection box */}
                <div className="mt-3 p-3 bg-slate-950/80 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                  {hoveredDayIndex !== null ? (
                    <>
                      <div>
                        <span className="text-slate-400">Timestamp: </span>
                        <strong className="text-white">{conditions.historical7Day[hoveredDayIndex].day}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Elevation: </span>
                        <strong className="text-cyan-400">{toElev(conditions.historical7Day[hoveredDayIndex].level)}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Inflow: </span>
                        <strong className="text-slate-200">{conditions.historical7Day[hoveredDayIndex].inflow.toLocaleString()} cfs</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Outflow: </span>
                        <strong className="text-slate-200">{conditions.historical7Day[hoveredDayIndex].outflow.toLocaleString()} cfs</strong>
                      </div>
                    </>
                  ) : (
                    <div className="text-slate-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400" />
                      <span>Hover any chart node to see historical elevation, inflow tributaries, and dam discharge.</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-[11px] text-slate-500 text-center mt-2">
                Hydrologic data source: USGS Water-Data for the Nation & USACE District Reservoir Control Center.
              </div>
            </div>
          )}
        </div>

        {/* ================= RIGHT COLUMN: LIVE WIND & SURFACE CONDITIONS (5 cols) ================= */}
        <div className="lg:col-span-5 flex flex-col bg-slate-950/70 border border-slate-800/80 rounded-2xl p-5 sm:p-6">
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-950/80 text-blue-400 border border-blue-800/50">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Atmospheric & Surface</div>
                <div className="text-base font-bold text-white">Live Wind & Wave Simulator</div>
              </div>
            </div>

            {/* Boating safety badge */}
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${getBoatingSafetyColor(conditions.boatingSafety)}`}>
              {conditions.boatingSafety.split('/')[0]}
            </span>
          </div>

          {/* Interactive Wind Compass Rose & Wave Visualizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-4">
            
            {/* The 360 Nautical Compass Rose */}
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="text-xs text-slate-400 mb-2 font-medium">Nautical Wind Compass Rose</div>
              
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Outer Azimuth Dial */}
                <div className="absolute inset-0 rounded-full border-2 border-slate-700/80 flex items-center justify-center shadow-inner">
                  {/* Cardinal Ticks */}
                  <span className="absolute top-1 text-[11px] font-bold text-cyan-400">N</span>
                  <span className="absolute right-2 text-[11px] font-bold text-slate-400">E</span>
                  <span className="absolute bottom-1 text-[11px] font-bold text-slate-400">S</span>
                  <span className="absolute left-2 text-[11px] font-bold text-slate-400">W</span>

                  {/* Sub-cardinal marks */}
                  <div className="absolute inset-2 border border-slate-800 rounded-full opacity-60" />
                </div>

                {/* Rotating Wind Needle */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${activeWindDeg}deg)` }}
                >
                  {/* Arrow Pointing in direction wind is blowing toward */}
                  <div className="relative flex flex-col items-center -top-6">
                    <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[18px] border-b-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    <div className="w-1.5 h-12 bg-cyan-400/80 rounded-b" />
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-200 border-2 border-slate-900" />
                  </div>
                </div>

                {/* Center Digital Readout */}
                <div className="relative z-10 bg-slate-950/90 border border-slate-700 px-3 py-1.5 rounded-xl text-center shadow-lg pointer-events-none">
                  <div className="text-xs font-bold text-cyan-300 font-mono">
                    {activeWindDir} {activeWindDeg}°
                  </div>
                  <div className="text-lg font-black text-white leading-none">
                    {toSpeed(activeWindMph)}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Gusts: {toSpeed(activeGustMph)}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-400 text-center mt-2">
                Blowing from <strong className="text-white">{activeWindDir}</strong> ({activeWindDeg}°) at {toSpeed(activeWindMph)}
              </div>
            </div>

            {/* Dynamic Wave Simulation Card */}
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Surface Wave Conditions</span>
                  <span className="text-cyan-400 font-bold">{toWave(activeWaveFt)} wave height</span>
                </div>
                <div className="text-sm font-semibold text-white mb-2">
                  {conditions.waveCondition}
                </div>

                {/* Animated Wave SVG */}
                <div className="relative h-16 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
                  <svg
                    viewBox="0 0 400 60"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={
                        activeWindMph <= 6
                          ? "M 0,35 Q 100,32 200,35 T 400,35 L 400,60 L 0,60 Z"
                          : activeWindMph <= 13
                          ? "M 0,32 Q 50,24 100,32 T 200,32 T 300,32 T 400,32 L 400,60 L 0,60 Z"
                          : "M 0,30 Q 35,14 70,30 T 140,30 T 210,30 T 280,30 T 350,30 T 400,30 L 400,60 L 0,60 Z"
                      }
                      fill="url(#waveGrad)"
                      className="transition-all duration-500"
                    />
                    <defs>
                      <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0284c7" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#082f49" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Surface chop tag */}
                  <div className="absolute inset-x-0 bottom-2 text-center text-[10px] text-cyan-200/90 font-mono tracking-wide">
                    {activeWindMph <= 6 ? 'Smooth Glass Surface' : activeWindMph <= 13 ? 'Moderate Surface Ripple' : 'Whitecap Chop & Swell'}
                  </div>
                </div>
              </div>

              {/* Barometer & Solunar Fishing Index */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-800 text-xs">
                <div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Gauge className="w-3 h-3 text-cyan-400" />
                    <span>Barometer</span>
                  </div>
                  <div className="font-bold text-white font-mono">{conditions.barometerInHg} inHg</div>
                  <div className="text-[10px] text-emerald-400">Steady pressure</div>
                </div>

                <div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Activity className="w-3 h-3 text-amber-400" />
                    <span>Solunar Bite</span>
                  </div>
                  <div className="font-bold text-amber-300 truncate">{conditions.solunarRating}</div>
                  <div className="text-[10px] text-slate-400">High game fish bite</div>
                </div>
              </div>
            </div>

          </div>

          {/* Interactive 24-Hour Forecast Timeline Scrubber */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 mt-auto">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
              <span className="flex items-center gap-1.5 font-semibold">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Hourly Forecast Timeline Scrubber:
              </span>
              <span className="text-[11px] text-cyan-400 font-mono">
                {currentForecast.hour} • {toSpeed(currentForecast.windMph)} {currentForecast.windDir}
              </span>
            </div>

            {/* Hour Selector Buttons */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {conditions.hourlyForecast.map((fc, idx) => {
                const isSelected = selectedHourIndex === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedHourIndex(idx)}
                    className={`flex flex-col items-center py-2 px-1 rounded-xl transition-all border text-center cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-600/90 text-white border-cyan-400 shadow-md scale-105 z-10'
                        : 'bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-900 border-slate-800'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{fc.hour}</span>
                    <span className={`text-[11px] font-mono mt-0.5 ${isSelected ? 'text-white font-bold' : 'text-slate-300'}`}>
                      {toSpeed(fc.windMph).replace(' mph', '').replace(' km/h', '')}
                    </span>
                    <span className="text-[9px] opacity-75">{fc.windDir}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
