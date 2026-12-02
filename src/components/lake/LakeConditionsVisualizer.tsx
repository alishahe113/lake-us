import React, { useState, useEffect } from 'react';
import {
  Waves,
  Wind,
  TrendingUp,
  TrendingDown,
  Activity,
  Gauge,
  Thermometer,
  Eye,
  Clock,
  Radio,
  Info,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { Lake } from '../../types/lake';
import { evaluateBoatingSafety, getLakeWaterConditions, DATA_AS_OF_DATE } from '../../utils/waterConditions';

interface LakeConditionsVisualizerProps {
  lake: Lake;
}

export const LakeConditionsVisualizer: React.FC<LakeConditionsVisualizerProps> = ({ lake }) => {
  const conditions = getLakeWaterConditions(lake);

  const [selectedHourIndex, setSelectedHourIndex] = useState<number>(2); // Default ~12 PM
  const [activeTab, setActiveTab] = useState<'gauge' | 'trend'>('gauge');
  const [unitSystem, setUnitSystem] = useState<'imperial' | 'metric'>('imperial');
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(null);
  const [liveUsgsOverride, setLiveUsgsOverride] = useState<{
    levelFt?: number;
    tempF?: number;
    timestamp?: string;
  } | null>(null);

  // Client-side progressive enhancement: fetch real-time USGS NWIS stage & water temp if available
  useEffect(() => {
    setLiveUsgsOverride(null);
    const match = conditions.usgsStationId.match(/^USGS\s+(\d{6,15})$/i);
    if (!match || lake.hasLiveGauge === false) return;
    const siteId = match[1];
    const controller = new AbortController();

    fetch(
      `https://waterservices.usgs.gov/nwis/iv/?format=json&sites=${siteId}&parameterCd=00062,00065,00010&siteStatus=active`,
      { signal: controller.signal }
    )
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        const series = json?.value?.timeSeries;
        if (!Array.isArray(series)) return;
        const patch: { levelFt?: number; tempF?: number; timestamp?: string } = {};
        for (const ts of series) {
          const pCode = ts?.variable?.variableCode?.[0]?.value;
          const pt = ts?.values?.[0]?.value?.[0];
          const num = pt ? parseFloat(pt.value) : NaN;
          if (!Number.isFinite(num) || num < -500) continue;
          if (pCode === '00062' || pCode === '00065') {
            patch.levelFt = parseFloat(num.toFixed(2));
            if (pt.dateTime) {
              patch.timestamp = `${pt.dateTime.slice(0, 10)} ${pt.dateTime.slice(11, 16)} UTC (Live USGS)`;
            }
          } else if (pCode === '00010') {
            patch.tempF = Math.round((num * 9) / 5 + 32);
          }
        }
        if (patch.levelFt !== undefined || patch.tempF !== undefined) {
          setLiveUsgsOverride(patch);
        }
      })
      .catch(() => {
        // Silent graceful fallback to static SSR snapshot
      });

    return () => controller.abort();
  }, [lake.slug, conditions.usgsStationId, lake.hasLiveGauge]);

  const effectiveCurrentLevel = liveUsgsOverride?.levelFt ?? conditions.currentLevel;
  const effectiveLevelDelta = parseFloat((effectiveCurrentLevel - conditions.fullPoolElevation).toFixed(2));
  const effectiveTimestamp = liveUsgsOverride?.timestamp || conditions.readingTimestamp;
  const currentForecast = conditions.hourlyForecast[selectedHourIndex] || conditions.hourlyForecast[0];

  const activeWindMph = currentForecast.windMph;
  const activeGustMph = currentForecast.gustMph;
  const activeWindDeg = currentForecast.windDeg;
  const activeWindDir = currentForecast.windDir;
  const activeWaveFt = currentForecast.waveFt;
  const activeWaterTemp = liveUsgsOverride?.tempF ?? currentForecast.waterTemp;

  // Dynamically recompute safety status & reason for the selected forecast hour
  const dynamicSafety = evaluateBoatingSafety(activeWindMph, activeGustMph);

  const toElev = (feet: number) => {
    if (unitSystem === 'metric') return `${(feet * 0.3048).toFixed(2)} m`;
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

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'Normal Conservation Pool':
      case 'Full Pool':
        return 'text-emerald-400';
      case 'Above Full Pool':
      case 'Flood Storage':
        return 'text-amber-400';
      case 'Below Full Pool':
        return 'text-sky-400';
      case 'Drought Watch':
        return 'text-orange-400';
      default:
        return 'text-cyan-400';
    }
  };

  const getBoatingSafetyStyles = (safety: string) => {
    if (safety.includes('Hazardous')) return 'text-rose-300 bg-rose-950/90 border-rose-700';
    if (safety.includes('Advisory')) return 'text-orange-300 bg-orange-950/90 border-orange-700';
    if (safety.includes('Caution')) return 'text-amber-300 bg-amber-950/90 border-amber-700';
    if (safety.includes('Optimal')) return 'text-emerald-300 bg-emerald-950/90 border-emerald-700';
    return 'text-cyan-300 bg-cyan-950/90 border-cyan-700';
  };

  const chartLevels = conditions.historical7Day.map(d => d.level);
  const minChartLevel = Math.min(...chartLevels) - 0.15;
  const maxChartLevel = Math.max(...chartLevels) + 0.15;
  const chartRange = maxChartLevel - minChartLevel || 1;

  const netFlowCfs = conditions.inflowCfs - conditions.outflowCfs;
  const isGaining = netFlowCfs >= 0;

  return (
    <section className="bg-slate-900/95 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-2xl relative overflow-hidden mb-10">
      {/* Header bar: Explicit Gauge Reference + Timestamp + Unit Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-400">
            <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" />
              <span>{conditions.usgsStationId}</span>
            </span>
            <span className="text-slate-600">·</span>
            <span>Data as of {effectiveTimestamp}</span>
            <span className="text-slate-600">·</span>
            <a
              href={conditions.stationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Official Gauge Source</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
            {lake.hasLiveGauge === false
              ? `${lake.name} Baseline Datum & Wind Forecast`
              : `${lake.name} Water Level Today & Wind Forecast`}
          </h2>
        </div>

        {/* Unit Toggle */}
        <div className="inline-flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setUnitSystem('imperial')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              unitSystem === 'imperial'
                ? 'bg-cyan-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            US (ft / mph)
          </button>
          <button
            type="button"
            onClick={() => setUnitSystem('metric')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              unitSystem === 'metric'
                ? 'bg-cyan-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Metric (m / km/h)
          </button>
        </div>
      </div>

      {/* Main Dual-Panel Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* ================= LEFT COLUMN: WATER LEVEL STATUS (7 cols) ================= */}
        <div className="lg:col-span-7 flex flex-col bg-slate-950/70 border border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-950/80 text-cyan-400 border border-cyan-800/50">
                <Waves className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Elevation & Storage Balance
                </div>
                <div className="text-base font-bold text-white">Water Level vs. Full Pool</div>
              </div>
            </div>

            <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-xs shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('gauge')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'gauge' ? 'bg-slate-800 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Pool Status
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('trend')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  activeTab === 'trend' ? 'bg-slate-800 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                7-Day Chart
              </button>
            </div>
          </div>

          {activeTab === 'gauge' ? (
            <div>
              {/* Primary Water Level Hero Metric */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/90 border border-slate-800 rounded-xl p-4 sm:p-5 mb-5">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Gauge Surface Elevation</div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono tabular-nums">
                    {toElev(effectiveCurrentLevel)}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 font-mono tabular-nums">
                    Full Pool Datum: <span className="text-slate-200 font-medium">{toElev(conditions.fullPoolElevation)}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>Data as of {effectiveTimestamp.split(' ')[0] || DATA_AS_OF_DATE}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={conditions.stationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{conditions.usgsStationId} Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col justify-between sm:items-end">
                  <div className={`text-xs font-semibold flex items-center gap-1.5 ${getStatusTextColor(conditions.levelStatus)}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{conditions.levelStatus}</span>
                  </div>

                  <div className="mt-3 sm:text-right">
                    <div className="text-xs text-slate-400">Departure from Full Pool</div>
                    <div
                      className={`text-lg font-bold font-mono tabular-nums flex items-center gap-1 sm:justify-end ${
                        effectiveLevelDelta >= 0 ? 'text-amber-400' : 'text-cyan-400'
                      }`}
                    >
                      {effectiveLevelDelta >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span>{toDelta(effectiveLevelDelta)}</span>
                      <span className="text-xs font-sans font-normal text-slate-400">
                        ({effectiveLevelDelta >= 0 ? 'above' : 'below'})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hydro-Tank Storage Bar */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 mb-5">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-slate-300">Conservation Pool Fill Level</span>
                  <span className="text-cyan-400 font-bold font-mono tabular-nums">
                    {conditions.capacityPercent}% Full
                  </span>
                </div>

                <div className="relative h-20 bg-slate-950 rounded-lg border border-slate-800 overflow-hidden flex items-end">
                  <div className="absolute inset-0 flex justify-between px-4 py-1 pointer-events-none opacity-20">
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400 font-mono">0%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400 font-mono">25%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400 font-mono">50%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400 font-mono">75%</div>
                    <div className="border-r border-slate-500 h-full text-[9px] text-slate-400 font-mono">100%</div>
                  </div>

                  <div
                    className="w-full bg-gradient-to-t from-blue-900/90 via-cyan-800/80 to-cyan-500/60 relative transition-all duration-700 ease-out"
                    style={{ height: `${Math.min(100, Math.max(20, conditions.capacityPercent))}%` }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-300/90" />
                  </div>

                  <div className="absolute bottom-[90%] left-0 right-0 border-b border-dashed border-emerald-400/70 z-10 flex items-center justify-end pr-2 pointer-events-none">
                    <span className="bg-slate-900/95 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded font-mono tabular-nums border border-emerald-700/50">
                      Full Pool: {toElev(conditions.fullPoolElevation)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 mt-2 font-mono tabular-nums">
                  <span>
                    24h Trend:{' '}
                    <span className={conditions.trend24h >= 0 ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                      {conditions.trend24h > 0 ? '+' : ''}
                      {toDelta(conditions.trend24h)} / 24h
                    </span>
                  </span>
                  {conditions.storageAcreFeet && (
                    <span>
                      Est. Storage: <strong className="text-slate-200">{conditions.storageAcreFeet.toLocaleString()}</strong> acre-ft
                    </span>
                  )}
                </div>
              </div>

              {/* Inflow vs Outflow & Water Quality Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Inflow</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono tabular-nums">
                    {conditions.inflowCfs.toLocaleString()} <span className="text-xs font-normal text-slate-400">cfs</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Tributary flow</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <TrendingDown className="w-3.5 h-3.5 text-amber-400" />
                    <span>Outflow</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono tabular-nums">
                    {conditions.outflowCfs.toLocaleString()} <span className="text-xs font-normal text-slate-400">cfs</span>
                  </div>
                  <div className="text-[10px] text-slate-500">Outlet discharge</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Thermometer className="w-3.5 h-3.5 text-rose-400" />
                    <span>Water Temp</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono tabular-nums">
                    {toTemp(activeWaterTemp)}
                  </div>
                  <div className="text-[10px] text-slate-500">Surface Est. ({currentForecast.hour})</div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-3 rounded-lg">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Eye className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Water Clarity</span>
                  </div>
                  <div className="text-base font-bold text-white font-mono tabular-nums">
                    {toClarity(conditions.claritySecchiFeet)}
                  </div>
                  <div className="text-[10px] text-slate-500">Secchi depth</div>
                </div>
              </div>

              {/* Consistent Hydrologic Balance Readout */}
              <div className="mt-4 flex items-start gap-2.5 p-3 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Hydrologic balance: Net flow is{' '}
                  <strong className={`font-mono tabular-nums ${isGaining ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {isGaining ? `+${netFlowCfs.toLocaleString()} cfs (Net Inflow)` : `${netFlowCfs.toLocaleString()} cfs (Net Release)`}
                  </strong>
                  . Elevation trend is{' '}
                  <strong className="text-white font-mono tabular-nums">
                    {conditions.trend24h > 0
                      ? `rising +${Math.abs(conditions.trend24h).toFixed(2)} ft/day`
                      : conditions.trend24h < 0
                      ? `falling -${Math.abs(conditions.trend24h).toFixed(2)} ft/day`
                      : 'steady (0.00 ft/day)'}
                  </strong>
                  .
                </span>
              </div>
            </div>
          ) : (
            /* ================= 7-DAY HYDROGRAPH ================= */
            <div className="flex-1 flex flex-col justify-between">
              <div className="mb-2 text-xs text-slate-400">
                Hover chart nodes to compare 7-day elevation, inflow, and outflow balance:
              </div>

              <div className="relative bg-slate-900/90 border border-slate-800 p-4 rounded-xl my-2">
                <svg viewBox="0 0 500 180" className="w-full h-44 overflow-visible">
                  <line x1="40" y1="20" x2="480" y2="20" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="65" x2="480" y2="65" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="110" x2="480" y2="110" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />
                  <line x1="40" y1="155" x2="480" y2="155" stroke="#334155" strokeDasharray="3 3" opacity="0.4" />

                  <text x="5" y="24" fill="#94a3b8" fontSize="10" fontFamily="monospace">{toElev(maxChartLevel)}</text>
                  <text x="5" y="158" fill="#94a3b8" fontSize="10" fontFamily="monospace">{toElev(minChartLevel)}</text>

                  <defs>
                    <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <path
                    d={`M 50,155 ${conditions.historical7Day
                      .map((pt, i) => {
                        const x = 50 + i * 70;
                        const normY = (pt.level - minChartLevel) / chartRange;
                        const y = 155 - normY * 135;
                        return `L ${x},${y}`;
                      })
                      .join(' ')} L 470,155 Z`}
                    fill="url(#waterGrad)"
                    opacity="0.3"
                  />

                  <polyline
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={conditions.historical7Day
                      .map((pt, i) => {
                        const x = 50 + i * 70;
                        const normY = (pt.level - minChartLevel) / chartRange;
                        const y = 155 - normY * 135;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />

                  {conditions.historical7Day.map((pt, i) => {
                    const x = 50 + i * 70;
                    const normY = (pt.level - minChartLevel) / chartRange;
                    const y = 155 - normY * 135;
                    const isHovered = hoveredDayIndex === i;

                    return (
                      <g
                        key={i}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredDayIndex(i)}
                        onMouseLeave={() => setHoveredDayIndex(null)}
                      >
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

                <div className="mt-3 p-3 bg-slate-950/80 border border-slate-800 rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums">
                  {hoveredDayIndex !== null ? (
                    <>
                      <span>
                        <span className="text-slate-400">Day: </span>
                        <strong className="text-white">{conditions.historical7Day[hoveredDayIndex].day}</strong>
                      </span>
                      <span>
                        <span className="text-slate-400">Level: </span>
                        <strong className="text-cyan-400">{toElev(conditions.historical7Day[hoveredDayIndex].level)}</strong>
                      </span>
                      <span>
                        <span className="text-slate-400">Inflow: </span>
                        <strong className="text-slate-200">{conditions.historical7Day[hoveredDayIndex].inflow.toLocaleString()} cfs</strong>
                      </span>
                      <span>
                        <span className="text-slate-400">Outflow: </span>
                        <strong className="text-slate-200">{conditions.historical7Day[hoveredDayIndex].outflow.toLocaleString()} cfs</strong>
                      </span>
                    </>
                  ) : (
                    <span className="text-slate-400 font-sans">
                      Hover any chart node to inspect 7-day elevation and discharge balance.
                    </span>
                  )}
                </div>
              </div>

              <div className="text-[11px] text-slate-400 mt-2">
                Source: {conditions.stationSourceName} ({conditions.usgsStationId}) · {conditions.readingTimestamp}
              </div>
            </div>
          )}
        </div>

        {/* ================= RIGHT COLUMN: WIND & BOATING SAFETY (5 cols) ================= */}
        <div className="lg:col-span-5 flex flex-col bg-slate-950/70 border border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-blue-950/80 text-blue-400 border border-blue-800/50">
                <Wind className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Modeled Surface Forecast ({currentForecast.hour})
                </div>
                <div className="text-base font-bold text-white">Wind, Gusts & Safety</div>
              </div>
            </div>

            <div className={`px-2.5 py-1 rounded-md text-[11px] font-bold border shrink-0 flex items-center gap-1.5 ${getBoatingSafetyStyles(dynamicSafety.boatingSafety)}`}>
              {dynamicSafety.boatingSafety.includes('Advisory') || dynamicSafety.boatingSafety.includes('Hazardous') ? (
                <ShieldAlert className="w-3.5 h-3.5" />
              ) : dynamicSafety.boatingSafety.includes('Caution') ? (
                <AlertTriangle className="w-3.5 h-3.5" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              <span>{dynamicSafety.boatingSafety}</span>
            </div>
          </div>

          {/* Safety Reasoning Banner reflecting BOTH sustained wind & peak gusts */}
          <div className="mb-4 p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
            {dynamicSafety.safetyReason}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-4">
            {/* Compass Rose */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col items-center justify-center">
              <div className="text-xs text-slate-400 mb-2 font-medium">
                Surface Wind Vector ({currentForecast.hour})
              </div>

              <div className="relative w-36 h-36 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-slate-700/80 flex items-center justify-center">
                  <span className="absolute top-1 text-[10px] font-bold text-cyan-400 font-mono">N</span>
                  <span className="absolute right-2 text-[10px] font-bold text-slate-400 font-mono">E</span>
                  <span className="absolute bottom-1 text-[10px] font-bold text-slate-400 font-mono">S</span>
                  <span className="absolute left-2 text-[10px] font-bold text-slate-400 font-mono">W</span>
                  <div className="absolute inset-2 border border-slate-800 rounded-full opacity-60" />
                </div>

                <div
                  className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out"
                  style={{ transform: `rotate(${activeWindDeg}deg)` }}
                >
                  <div className="relative flex flex-col items-center -top-5">
                    <div className="w-0 h-0 border-l-[7px] border-l-transparent border-r-[7px] border-r-transparent border-b-[16px] border-b-cyan-400" />
                    <div className="w-1 h-10 bg-cyan-400/80 rounded-b" />
                  </div>
                </div>

                <div className="relative z-10 bg-slate-950/95 border border-slate-700 px-3 py-1.5 rounded-lg text-center pointer-events-none font-mono tabular-nums">
                  <div className="text-[11px] font-bold text-cyan-300">
                    {activeWindDir} {activeWindDeg}°
                  </div>
                  <div className="text-base font-black text-white leading-tight">{toSpeed(activeWindMph)}</div>
                  <div className={`text-[10px] font-semibold ${activeGustMph >= 23 ? 'text-orange-400' : 'text-slate-400'}`}>
                    Gusts: {toSpeed(activeGustMph)}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-400 text-center mt-2">
                Wind from <strong className="text-white">{activeWindDir}</strong> ({activeWindDeg}°) · Est. Wave:{' '}
                <strong className="text-cyan-400 font-mono tabular-nums">{toWave(activeWaveFt)}</strong>
              </div>
            </div>

            {/* Barometer & Wave Condition */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Surface Chop</span>
                <span className="text-cyan-400 font-bold font-mono tabular-nums">{toWave(activeWaveFt)} est.</span>
              </div>
              <div className="text-sm font-semibold text-white mb-3">{dynamicSafety.waveCondition}</div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs">
                <div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Gauge className="w-3 h-3 text-cyan-400" />
                    <span>Barometer</span>
                  </div>
                  <div className="font-bold text-white font-mono tabular-nums">{conditions.barometerInHg} inHg</div>
                </div>

                <div>
                  <div className="text-slate-400 text-[11px] flex items-center gap-1">
                    <Activity className="w-3 h-3 text-amber-400" />
                    <span>Solunar Index</span>
                  </div>
                  <div className="font-bold text-amber-300 truncate">{conditions.solunarRating}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hourly Forecast Timeline Scrubber */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 mt-auto">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
              <span className="flex items-center gap-1.5 font-semibold">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span>Hourly Forecast Scrubber</span>
              </span>
              <span className="text-[11px] text-cyan-400 font-mono tabular-nums">
                {currentForecast.hour} · {toSpeed(currentForecast.windMph)} (G{currentForecast.gustMph})
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {conditions.hourlyForecast.map((fc, idx) => {
                const isSelected = selectedHourIndex === idx;
                const highGust = fc.gustMph >= 23;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedHourIndex(idx)}
                    className={`flex flex-col items-center py-2 px-1 rounded-lg transition-all border text-center cursor-pointer ${
                      isSelected
                        ? 'bg-cyan-600 text-white border-cyan-400'
                        : highGust
                        ? 'bg-orange-950/40 text-orange-200 hover:bg-orange-950/70 border-orange-800/60'
                        : 'bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-900 border-slate-800'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{fc.hour}</span>
                    <span className={`text-[11px] font-mono tabular-nums mt-0.5 ${isSelected ? 'text-white font-bold' : 'text-slate-200'}`}>
                      {toSpeed(fc.windMph).replace(' mph', '').replace(' km/h', '')}
                    </span>
                    <span className="text-[9px] opacity-80">{fc.windDir}</span>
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
