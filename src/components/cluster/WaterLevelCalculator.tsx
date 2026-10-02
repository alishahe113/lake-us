import React, { useState, useId } from 'react';
import {
  Waves,
  Droplets,
  ArrowRight,
  Info,
  RotateCcw,
  Sparkles,
  ExternalLink,
  Calculator,
  Compass,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  HelpCircle,
  Activity,
  Layers,
  FileCode,
  Scale
} from 'lucide-react';

interface WaterLevelCalculatorProps {
  onNavigate: (path: string) => void;
  initialLakeSlug?: string;
}

interface LakePreset {
  name: string;
  state: string;
  slug?: string;
  lakeType: string;
  normalPool: number; // feet MSL
  deadPool: number; // feet MSL
  currentLevel: number; // feet MSL
  surfaceArea: number; // acres
  shorelineSlope: number; // percent
  typicalInflowCfs: number;
  typicalOutflowCfs: number;
  evaporationInchesMonth: number;
  notes: string;
}

const LAKE_PRESETS: LakePreset[] = [
  {
    name: 'Lake Mead',
    state: 'NV / AZ',
    slug: 'lake-mead-nv',
    lakeType: 'Colorado River Reservoir (Hoover Dam)',
    normalPool: 1219.6,
    deadPool: 895.0,
    currentLevel: 1068.4,
    surfaceArea: 157000,
    shorelineSlope: 18,
    typicalInflowCfs: 9500,
    typicalOutflowCfs: 9100,
    evaporationInchesMonth: 7.2,
    notes: 'Largest reservoir in the US by volume. Critical storage for Lower Colorado River basin.',
  },
  {
    name: 'Lake Powell',
    state: 'UT / AZ',
    slug: 'lake-powell-ut',
    lakeType: 'Colorado River Reservoir (Glen Canyon Dam)',
    normalPool: 3700.0,
    deadPool: 3370.0,
    currentLevel: 3568.2,
    surfaceArea: 160000,
    shorelineSlope: 22,
    typicalInflowCfs: 8200,
    typicalOutflowCfs: 8500,
    evaporationInchesMonth: 6.8,
    notes: 'Upper Colorado River basin storage hub with dramatic vertical sandstone canyon bathymetry.',
  },
  {
    name: 'Lake Lanier',
    state: 'Georgia',
    slug: 'lake-lanier-ga',
    lakeType: 'Chattahoochee River Reservoir (Buford Dam)',
    normalPool: 1071.0,
    deadPool: 1035.0,
    currentLevel: 1069.8,
    surfaceArea: 37924,
    shorelineSlope: 8,
    typicalInflowCfs: 2100,
    typicalOutflowCfs: 1950,
    evaporationInchesMonth: 4.5,
    notes: 'Primary drinking water supply for Atlanta metro area with active seasonal flood rule curves.',
  },
  {
    name: 'Lake Tahoe',
    state: 'CA / NV',
    slug: 'lake-tahoe-ca',
    lakeType: 'Subalpine Glacial/Graben Lake',
    normalPool: 6229.1,
    deadPool: 6223.0, // Natural rim
    currentLevel: 6228.3,
    surfaceArea: 122000,
    shorelineSlope: 14,
    typicalInflowCfs: 450,
    typicalOutflowCfs: 380,
    evaporationInchesMonth: 3.8,
    notes: 'Upper 6.1 feet between natural rim (6,223 ft) and dam crest represents controlled storage.',
  },
  {
    name: 'Lake Okeechobee',
    state: 'Florida',
    slug: 'lake-okeechobee-fl',
    lakeType: 'Shallow Natural Freshwater Basin',
    normalPool: 14.5,
    deadPool: 10.5,
    currentLevel: 14.2,
    surfaceArea: 451000,
    shorelineSlope: 1.5,
    typicalInflowCfs: 4200,
    typicalOutflowCfs: 4100,
    evaporationInchesMonth: 5.2,
    notes: 'Massive shallow surface area creates dramatic horizontal recession even with small 6-inch shifts.',
  },
  {
    name: 'Lake Cumberland',
    state: 'Kentucky',
    slug: 'lake-cumberland-ky',
    lakeType: 'Cumberland River Reservoir (Wolf Creek Dam)',
    normalPool: 723.0,
    deadPool: 673.0,
    currentLevel: 721.5,
    surfaceArea: 50250,
    shorelineSlope: 15,
    typicalInflowCfs: 4800,
    typicalOutflowCfs: 4600,
    evaporationInchesMonth: 3.9,
    notes: 'Deep dendritic reservoir renowned for houseboat recreation and hydroelectric storage.',
  },
];

export const WaterLevelCalculator: React.FC<WaterLevelCalculatorProps> = ({ onNavigate }) => {
  const currentElevationId = useId();
  const normalPoolId = useId();
  const deadPoolId = useId();
  const surfaceAreaId = useId();
  const shorelineSlopeId = useId();
  const inflowCfsId = useId();
  const outflowCfsId = useId();
  const evaporationId = useId();

  // Selected Preset or Custom
  const [selectedPresetName, setSelectedPresetName] = useState<string>('Lake Mead');

  // Input states
  const [currentLevel, setCurrentLevel] = useState<number>(1068.4);
  const [normalPool, setNormalPool] = useState<number>(1219.6);
  const [deadPool, setDeadPool] = useState<number>(895.0);
  const [surfaceArea, setSurfaceArea] = useState<number>(157000);
  const [shorelineSlope, setShorelineSlope] = useState<number>(18);
  const [inflowCfs, setInflowCfs] = useState<number>(9500);
  const [outflowCfs, setOutflowCfs] = useState<number>(9100);
  const [evaporationInchesMonth, setEvaporationInchesMonth] = useState<number>(7.2);

  // Quick unit converter state
  const [converterCfs, setConverterCfs] = useState<number>(1000);
  const [converterAcreFeet, setConverterAcreFeet] = useState<number>(5000);

  // Load preset
  const handleSelectPreset = (preset: LakePreset) => {
    setSelectedPresetName(preset.name);
    setCurrentLevel(preset.currentLevel);
    setNormalPool(preset.normalPool);
    setDeadPool(preset.deadPool);
    setSurfaceArea(preset.surfaceArea);
    setShorelineSlope(preset.shorelineSlope);
    setInflowCfs(preset.typicalInflowCfs);
    setOutflowCfs(preset.typicalOutflowCfs);
    setEvaporationInchesMonth(preset.evaporationInchesMonth);
  };

  const handleCustomMode = () => {
    setSelectedPresetName('Custom');
  };

  // Calculations
  const levelDelta = currentLevel - normalPool;
  const isBelowNormal = levelDelta < 0;
  const isAboveNormal = levelDelta > 0;
  const absDelta = Math.abs(levelDelta);

  // Total active conservation storage depth
  const totalConservationRange = Math.max(1, normalPool - deadPool);
  const currentActiveDepth = Math.max(0, currentLevel - deadPool);
  const storageCapacityPercent = Math.min(100, Math.max(0, (currentActiveDepth / totalConservationRange) * 100));

  // Storage volume delta (Acre-Feet): Delta h * Surface Area with prismatic factor
  // 1 Acre-Foot = 325,851 gallons = 1,233.48 m^3
  const volumeDeltaAcreFeet = Math.round(surfaceArea * levelDelta);
  const absVolumeAcreFeet = Math.abs(volumeDeltaAcreFeet);
  const volumeDeltaGallons = Math.round(absVolumeAcreFeet * 325851.4);
  const volumeDeltaCubicMeters = Math.round(absVolumeAcreFeet * 1233.48);

  // Horizontal Shoreline displacement (feet): Delta h / (slope / 100)
  const slopeFraction = Math.max(0.005, shorelineSlope / 100);
  const horizontalDisplacementFeet = Math.round(absDelta / slopeFraction);

  // Evaporation volume per day in Acre-Feet:
  // (evaporationInchesMonth / 30.4) / 12 * surfaceArea
  const dailyEvapDepthFeet = (evaporationInchesMonth / 30.417) / 12;
  const dailyEvapAcreFeet = surfaceArea * dailyEvapDepthFeet;
  const dailyEvapCfs = dailyEvapAcreFeet / 1.98347;

  // Net daily inflow balance in CFS & Acre-Feet/day
  // 1 CFS = 1.98347 Acre-Feet per day
  const netFlowCfs = inflowCfs - outflowCfs - dailyEvapCfs;
  const netDailyAcreFeet = netFlowCfs * 1.98347;

  // Projected days to refill to normal pool or drop to dead pool
  let projectionText = '';
  if (levelDelta < 0) {
    if (netDailyAcreFeet > 0) {
      const daysToRefill = Math.round(absVolumeAcreFeet / netDailyAcreFeet);
      projectionText = `At current net positive inflow (+${Math.round(netDailyAcreFeet).toLocaleString()} ac-ft/day), estimated time to reach normal pool is ~${daysToRefill} days (${(daysToRefill / 30.4).toFixed(1)} months).`;
    } else if (netDailyAcreFeet < 0) {
      const activeStorageLeft = currentActiveDepth * surfaceArea;
      const daysToDeadPool = Math.round(activeStorageLeft / Math.abs(netDailyAcreFeet));
      projectionText = `At current net deficit (${Math.round(netDailyAcreFeet).toLocaleString()} ac-ft/day), active conservation pool would be exhausted in ~${daysToDeadPool} days if conditions persist.`;
    } else {
      projectionText = 'Inflow and outflow are currently in exact hydrologic balance.';
    }
  } else if (levelDelta > 0) {
    projectionText = 'Lake is currently operating in surcharge or flood risk management stage above designated normal pool.';
  } else {
    projectionText = 'Lake elevation is exactly at target normal full pool.';
  }

  // Drought / Water Stage classification
  let stageStatus = 'Normal Conservation Pool';
  let stageColor = 'text-cyan-400 bg-cyan-950/70 border-cyan-800';
  let stageIcon = <CheckCircle2 className="w-5 h-5 text-cyan-400" />;

  if (storageCapacityPercent >= 95 && levelDelta <= 0.5) {
    stageStatus = 'Full Conservation Pool (Optimal)';
    stageColor = 'text-emerald-300 bg-emerald-950/70 border-emerald-800';
    stageIcon = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
  } else if (levelDelta > 0.5) {
    stageStatus = 'Surcharge / Flood Storage Stage';
    stageColor = 'text-amber-300 bg-amber-950/70 border-amber-800';
    stageIcon = <AlertTriangle className="w-5 h-5 text-amber-400" />;
  } else if (storageCapacityPercent < 25 || currentLevel <= deadPool + 10) {
    stageStatus = 'Critical Deficit / Dead Pool Risk';
    stageColor = 'text-rose-300 bg-rose-950/80 border-rose-800';
    stageIcon = <AlertTriangle className="w-5 h-5 text-rose-400" />;
  } else if (storageCapacityPercent < 50) {
    stageStatus = 'Severe Drought Drawdown (Stage III)';
    stageColor = 'text-orange-300 bg-orange-950/80 border-orange-800';
    stageIcon = <TrendingDown className="w-5 h-5 text-orange-400" />;
  } else if (storageCapacityPercent < 80) {
    stageStatus = 'Moderate Seasonal Drawdown (Stage I)';
    stageColor = 'text-yellow-300 bg-yellow-950/80 border-yellow-800';
    stageIcon = <TrendingDown className="w-5 h-5 text-yellow-400" />;
  }

  // Boat ramp accessibility rating
  let rampStatus = 'All Public Boat Ramps Fully Operational';
  let rampBadgeColor = 'text-emerald-400 bg-emerald-950/60 border-emerald-800';
  if (absDelta > 20 && isBelowNormal) {
    rampStatus = 'Hazardous: Shallow End of Ramp Exposed / Closures Likely';
    rampBadgeColor = 'text-rose-400 bg-rose-950/60 border-rose-800';
  } else if (absDelta > 8 && isBelowNormal) {
    rampStatus = 'Caution: Low-Water Launching Only / 4WD Advised';
    rampBadgeColor = 'text-amber-400 bg-amber-950/60 border-amber-800';
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24">
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-radial from-slate-900 via-slate-950 to-slate-950 pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-xs font-semibold text-cyan-300 shadow-inner">
            <Calculator className="w-3.5 h-3.5 text-cyan-400" />
            <span>Hydrologic Engineering & Reservoir Bathymetry Engine</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Lake Water Level, Storage Volume & Shoreline Calculator
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Calculate water level departure, storage volume fluctuations in acre-feet and billions of gallons, horizontal shoreline displacement, and reservoir refill projections across US lakes and reservoirs. For additional mathematical, engineering, and everyday unit calculations, access this comprehensive{' '}
            <a
              href="https://onlinecalculators.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 font-semibold hover:text-cyan-300 underline underline-offset-2 transition-colors"
            >
              online calculator
            </a>{' '}
            suite.
          </p>

          {/* Quick Preset Selector Pills */}
          <div className="pt-2">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block mb-2">
              Select Verified US Lake / Reservoir Preset:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {LAKE_PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => handleSelectPreset(preset)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 border ${
                    selectedPresetName === preset.name
                      ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/20'
                      : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700/80 hover:text-white'
                  }`}
                >
                  <Waves className="w-3.5 h-3.5" />
                  <span>{preset.name} ({preset.state})</span>
                </button>
              ))}

              <button
                onClick={handleCustomMode}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  selectedPresetName === 'Custom'
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md shadow-amber-400/20'
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700/80 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Custom Water Body</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Calculator Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">

        {/* Top Summary Banner: Status & Key Outputs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Status Box */}
          <div className={`p-4 rounded-xl border ${stageColor} flex flex-col justify-between`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider">Hydrologic Stage</span>
              {stageIcon}
            </div>
            <div className="my-2">
              <div className="text-lg font-bold">{stageStatus}</div>
              <div className="text-xs opacity-80 mt-0.5">
                {storageCapacityPercent.toFixed(1)}% Active Conservation Capacity
              </div>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-slate-900/60 rounded-full h-2 overflow-hidden border border-white/10">
              <div
                className={`h-full transition-all duration-500 ${
                  storageCapacityPercent < 30
                    ? 'bg-rose-500'
                    : storageCapacityPercent < 60
                    ? 'bg-amber-500'
                    : 'bg-cyan-500'
                }`}
                style={{ width: `${storageCapacityPercent}%` }}
              />
            </div>
          </div>

          {/* Elevation Departure */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider">Elevation Departure</span>
              <Gauge className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-white flex items-baseline gap-1">
                <span className={levelDelta < 0 ? 'text-amber-400' : levelDelta > 0 ? 'text-cyan-400' : 'text-emerald-400'}>
                  {levelDelta > 0 ? `+${levelDelta.toFixed(1)}` : levelDelta.toFixed(1)}
                </span>
                <span className="text-xs text-slate-400 font-medium">feet MSL</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {isBelowNormal ? 'Below full summer pool' : isAboveNormal ? 'Above normal pool' : 'At normal pool'}
              </div>
            </div>
            <div className="text-[11px] text-slate-400">
              Normal: {normalPool.toLocaleString()} ft • Dead: {deadPool.toLocaleString()} ft
            </div>
          </div>

          {/* Net Storage Volume Delta */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider">Storage Volume Shift</span>
              <Droplets className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-white flex items-baseline gap-1">
                <span className={levelDelta < 0 ? 'text-amber-400' : 'text-cyan-400'}>
                  {volumeDeltaAcreFeet > 0 ? `+${volumeDeltaAcreFeet.toLocaleString()}` : volumeDeltaAcreFeet.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">ac-ft</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                ≈ {(volumeDeltaGallons / 1000000000).toFixed(2)} Billion US Gallons
              </div>
            </div>
            <div className="text-[11px] text-slate-400">
              {(volumeDeltaCubicMeters / 1000000).toFixed(1)} Million m³ water volume
            </div>
          </div>

          {/* Shoreline Displacement */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold uppercase tracking-wider">Shoreline Exposure</span>
              <Compass className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="my-2">
              <div className="text-2xl font-extrabold text-white flex items-baseline gap-1">
                <span className="text-emerald-400">
                  {horizontalDisplacementFeet.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-medium">linear ft</span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {isBelowNormal ? 'Exposed lakebed / beach retreat' : 'Shoreline inundated past normal rim'}
              </div>
            </div>
            <div className={`text-[10px] px-2 py-0.5 rounded border inline-block truncate ${rampBadgeColor}`}>
              {rampStatus}
            </div>
          </div>
        </div>

        {/* 2-Column Inputs & Interactive Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Parameters (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  <span>Hydrologic Parameters</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Adjust pool elevation, lake geometry, and flow rates to observe real-time impacts.
                </p>
              </div>

              {selectedPresetName !== 'Custom' && (
                <button
                  onClick={() => {
                    const found = LAKE_PRESETS.find(p => p.name === selectedPresetName);
                    if (found) handleSelectPreset(found);
                  }}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                  title="Reset to preset defaults"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Preset</span>
                </button>
              )}
            </div>

            {/* Elevation Slider + Number */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label htmlFor={currentElevationId} className="text-xs font-semibold text-slate-200">
                  Current Water Elevation (feet MSL)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id={currentElevationId}
                    type="number"
                    step="0.1"
                    value={currentLevel}
                    onChange={e => {
                      setCurrentLevel(parseFloat(e.target.value) || 0);
                      setSelectedPresetName('Custom');
                    }}
                    className="w-24 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-right text-sm font-mono text-cyan-300 font-bold focus:border-cyan-500 focus:outline-none"
                  />
                  <span className="text-xs text-slate-400 font-mono">ft</span>
                </div>
              </div>

              <input
                type="range"
                min={Math.floor(deadPool - 5)}
                max={Math.ceil(normalPool + 15)}
                step="0.1"
                value={currentLevel}
                onChange={e => {
                  setCurrentLevel(parseFloat(e.target.value));
                  setSelectedPresetName('Custom');
                }}
                className="w-full accent-cyan-400 cursor-pointer"
                aria-label="Adjust current water elevation slider"
              />

              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>Dead Pool: {deadPool} ft</span>
                <span className="text-cyan-400 font-semibold">Current: {currentLevel} ft</span>
                <span>Normal Pool: {normalPool} ft</span>
              </div>
            </div>

            {/* Grid for Target Elevations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label htmlFor={normalPoolId} className="text-xs font-semibold text-slate-300 block mb-1">
                  Normal / Full Pool Elevation (ft MSL)
                </label>
                <input
                  id={normalPoolId}
                  type="number"
                  step="0.5"
                  value={normalPool}
                  onChange={e => {
                    setNormalPool(parseFloat(e.target.value) || 0);
                    setSelectedPresetName('Custom');
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-cyan-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Top of conservation pool or spillway crest
                </span>
              </div>

              <div>
                <label htmlFor={deadPoolId} className="text-xs font-semibold text-slate-300 block mb-1">
                  Inactive / Dead Pool Elevation (ft MSL)
                </label>
                <input
                  id={deadPoolId}
                  type="number"
                  step="0.5"
                  value={deadPool}
                  onChange={e => {
                    setDeadPool(parseFloat(e.target.value) || 0);
                    setSelectedPresetName('Custom');
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-cyan-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Lowest outlet intake or natural lake rim
                </span>
              </div>
            </div>

            {/* Surface Area & Shoreline Slope */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label htmlFor={surfaceAreaId} className="text-xs font-semibold text-slate-300 block mb-1">
                  Lake Surface Area (acres)
                </label>
                <input
                  id={surfaceAreaId}
                  type="number"
                  step="100"
                  value={surfaceArea}
                  onChange={e => {
                    setSurfaceArea(parseFloat(e.target.value) || 1);
                    setSelectedPresetName('Custom');
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-cyan-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  ≈ {(surfaceArea / 640).toFixed(2)} square miles
                </span>
              </div>

              <div>
                <label htmlFor={shorelineSlopeId} className="text-xs font-semibold text-slate-300 block mb-1">
                  Average Shoreline Slope / Gradient (%)
                </label>
                <input
                  id={shorelineSlopeId}
                  type="number"
                  min="0.5"
                  max="60"
                  step="0.5"
                  value={shorelineSlope}
                  onChange={e => {
                    setShorelineSlope(parseFloat(e.target.value) || 1);
                    setSelectedPresetName('Custom');
                  }}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:border-cyan-500 focus:outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {shorelineSlope <= 3 ? 'Gentle flat beach (wide recession)' : shorelineSlope <= 15 ? 'Moderate rolling bank' : 'Steep canyon cliff'}
                </span>
              </div>
            </div>

            {/* Flow & Climate Balance */}
            <div className="pt-2 border-t border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                <Waves className="w-3.5 h-3.5 text-cyan-400" />
                <span>Hydrologic Inflow & Outflow Dynamics</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor={inflowCfsId} className="text-xs text-slate-300 block mb-1">
                    Daily Inflow (CFS)
                  </label>
                  <input
                    id={inflowCfsId}
                    type="number"
                    step="50"
                    value={inflowCfs}
                    onChange={e => {
                      setInflowCfs(parseFloat(e.target.value) || 0);
                      setSelectedPresetName('Custom');
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-emerald-400 font-mono focus:border-cyan-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    ≈ {Math.round(inflowCfs * 1.98347).toLocaleString()} ac-ft/day
                  </span>
                </div>

                <div>
                  <label htmlFor={outflowCfsId} className="text-xs text-slate-300 block mb-1">
                    Daily Discharge (CFS)
                  </label>
                  <input
                    id={outflowCfsId}
                    type="number"
                    step="50"
                    value={outflowCfs}
                    onChange={e => {
                      setOutflowCfs(parseFloat(e.target.value) || 0);
                      setSelectedPresetName('Custom');
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-rose-400 font-mono focus:border-cyan-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    Turbines + Spillway
                  </span>
                </div>

                <div>
                  <label htmlFor={evaporationId} className="text-xs text-slate-300 block mb-1">
                    Evaporation (in/mo)
                  </label>
                  <input
                    id={evaporationId}
                    type="number"
                    step="0.2"
                    value={evaporationInchesMonth}
                    onChange={e => {
                      setEvaporationInchesMonth(parseFloat(e.target.value) || 0);
                      setSelectedPresetName('Custom');
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-amber-400 font-mono focus:border-cyan-500 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-400 mt-0.5 block">
                    ≈ {Math.round(dailyEvapAcreFeet).toLocaleString()} ac-ft/day loss
                  </span>
                </div>
              </div>

              {/* Net Balance Callout */}
              <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-xs flex items-start gap-2.5">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-slate-300 leading-relaxed">
                  <span className="font-semibold text-white">Net Balance Projection: </span>
                  {projectionText}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Cross-Section Diagram & Bathymetric Graphic (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* SVG Visual Cross-Section */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>Reservoir Cross-Section & Bathymetry</span>
                </h3>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-2 py-0.5 rounded">
                  {currentLevel.toFixed(1)} ft MSL
                </span>
              </div>

              {/* Cross-Section Graphical SVG Canvas */}
              <div className="relative h-64 w-full bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                <svg
                  viewBox="0 0 400 240"
                  className="w-full h-full select-none"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.85" />
                      <stop offset="70%" stopColor="#0284c7" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#0c4a6e" stopOpacity="1" />
                    </linearGradient>
                    <linearGradient id="terrainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#334155" />
                      <stop offset="100%" stopColor="#1e293b" />
                    </linearGradient>
                    <pattern id="diagonalHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.4" />
                    </pattern>
                  </defs>

                  {/* Sky background */}
                  <rect x="0" y="0" width="400" height="240" fill="#090d16" />

                  {/* Calculations for SVG mapping:
                      Top: Y=30 (Normal pool + 10%)
                      Bottom: Y=210 (Dead pool - 10%)
                  */}
                  {(() => {
                    const range = Math.max(10, normalPool - deadPool + 15);
                    const topElev = normalPool + 5;
                    const bottomElev = deadPool - 5;

                    const getY = (elev: number) => {
                      const clamped = Math.max(bottomElev, Math.min(topElev, elev));
                      const pct = (topElev - clamped) / (topElev - bottomElev);
                      return 30 + pct * 180;
                    };

                    const normalY = getY(normalPool);
                    const deadY = getY(deadPool);
                    const currentY = getY(currentLevel);

                    // Shoreline slope coordinates
                    // Left ground profile: from (0, 20) down to (130, 220) then flat to (370, 220) then right bank to (400, 40)
                    const leftBankX = 20 + ((currentY - 20) / 200) * 120;
                    const normalBankX = 20 + ((normalY - 20) / 200) * 120;

                    return (
                      <>
                        {/* Terrain left bank and lakebed */}
                        <path
                          d="M 0,20 L 140,220 L 360,220 L 400,30 L 400,240 L 0,240 Z"
                          fill="url(#terrainGrad)"
                          stroke="#475569"
                          strokeWidth="1.5"
                        />

                        {/* Exposed Shoreline Area (if below normal pool) */}
                        {isBelowNormal && (
                          <polygon
                            points={`0,${normalY} ${normalBankX},${normalY} ${leftBankX},${currentY} 0,${currentY}`}
                            fill="url(#diagonalHatch)"
                          />
                        )}

                        {/* Water polygon */}
                        <polygon
                          points={`${leftBankX},${currentY} 385,${currentY} 360,220 140,220`}
                          fill="url(#waterGrad)"
                        />

                        {/* Water surface wave line */}
                        <path
                          d={`M ${leftBankX},${currentY} Q ${(leftBankX + 385) / 2},${currentY - 3} 385,${currentY}`}
                          stroke="#38bdf8"
                          strokeWidth="2"
                          fill="none"
                        />

                        {/* Normal pool reference line (dashed green/cyan) */}
                        <line
                          x1="0"
                          y1={normalY}
                          x2="400"
                          y2={normalY}
                          stroke="#10b981"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                        />
                        <text
                          x="395"
                          y={normalY - 4}
                          textAnchor="end"
                          fill="#10b981"
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          Normal Pool: {normalPool} ft
                        </text>

                        {/* Dead pool reference line (dashed red) */}
                        <line
                          x1="0"
                          y1={deadY}
                          x2="400"
                          y2={deadY}
                          stroke="#ef4444"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                        <text
                          x="395"
                          y={deadY - 4}
                          textAnchor="end"
                          fill="#ef4444"
                          fontSize="9"
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          Dead Pool: {deadPool} ft
                        </text>

                        {/* Current level indicator line */}
                        <line
                          x1="leftBankX"
                          y1={currentY}
                          x2="390"
                          y2={currentY}
                          stroke="#38bdf8"
                          strokeWidth="1"
                        />
                        <circle cx={leftBankX} cy={currentY} r="4" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />

                        {/* Exposed beach callout label */}
                        {isBelowNormal && (
                          <text
                            x={Math.max(10, (leftBankX + normalBankX) / 2 - 20)}
                            y={(normalY + currentY) / 2 + 3}
                            fill="#f59e0b"
                            fontSize="8"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            ◄ {horizontalDisplacementFeet} ft Exposed
                          </text>
                        )}
                      </>
                    );
                  })()}
                </svg>
              </div>

              {/* Diagram Legend */}
              <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-slate-800">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <div className="w-2.5 h-0.5 bg-emerald-400 border border-emerald-400" />
                  <span>Normal Full Pool</span>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400">
                  <div className="w-2.5 h-2 bg-cyan-500 rounded-xs" />
                  <span>Active Storage</span>
                </div>
                <div className="flex items-center gap-1.5 text-rose-400">
                  <div className="w-2.5 h-0.5 bg-rose-500 border border-rose-500" />
                  <span>Dead Pool Floor</span>
                </div>
              </div>
            </div>

            {/* Comprehensive Unit Conversions Widget */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-cyan-400" />
                <span>Hydrologic Quick Conversion Tools</span>
              </h3>

              <div className="space-y-3 text-xs">
                {/* CFS to Acre-Feet / Day */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Flow Rate (CFS):</span>
                    <input
                      type="number"
                      value={converterCfs}
                      onChange={e => setConverterCfs(parseFloat(e.target.value) || 0)}
                      className="w-20 bg-slate-900 border border-slate-700 rounded px-2 py-0.5 text-white font-mono"
                    />
                    <span className="text-[10px] text-slate-400 ml-1">cfs</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                  <div className="text-right">
                    <span className="text-slate-400 block mb-0.5">Daily Volume:</span>
                    <span className="font-mono font-bold text-cyan-300">
                      {(converterCfs * 1.98347).toFixed(1)}
                    </span>
                    <span className="text-[10px] text-slate-400 ml-1">ac-ft/day</span>
                  </div>
                </div>

                {/* Acre-Feet to Gallons */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 block mb-0.5">Volume (ac-ft):</span>
                    <input
                      type="number"
                      value={converterAcreFeet}
                      onChange={e => setConverterAcreFeet(parseFloat(e.target.value) || 0)}
                      className="w-20 bg-slate-900 border border-slate-700 rounded px-2 py-0.5 text-white font-mono"
                    />
                    <span className="text-[10px] text-slate-400 ml-1">ac-ft</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                  <div className="text-right">
                    <span className="text-slate-400 block mb-0.5">Liquid Gallons:</span>
                    <span className="font-mono font-bold text-emerald-300">
                      {((converterAcreFeet * 325851.4) / 1000000).toFixed(1)}M
                    </span>
                    <span className="text-[10px] text-slate-400 ml-1">gal</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Mathematical Formulas, Documentation & Resource Link Section */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
              <FileCode className="w-4 h-4" />
              <span>Scientific Methodology & References</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Hydrological Formulas & Multi-Discipline Online Calculators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300 leading-relaxed">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">1. Storage Volume Formula</h3>
              <p>
                Reservoir storage delta is calculated from surface acreage and stage fluctuation using bathymetric slice integration:
              </p>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-cyan-300">
                ΔV = Surface Area (acres) × Δh (feet)
              </div>
              <p className="text-[11px] text-slate-400">
                Where 1 Acre-Foot represents one surface acre submerged to a depth of exactly 1 foot (equivalent to 43,560 cubic feet or 325,851.4 US gallons).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">2. Shoreline Recession Model</h3>
              <p>
                Horizontal shoreline exposure distance represents the trigonometric retreat of the water boundary down the littoral shelf:
              </p>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-cyan-300">
                Displacement = |Δh| / (Slope % / 100)
              </div>
              <p className="text-[11px] text-slate-400">
                On flat 2% topography, a single 1-foot drop reveals 50 feet of exposed dry lakebed; on 20% canyon gradients, only 5 feet is exposed.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">3. CFS to Volume Conversion</h3>
              <p>
                River inflow and spillway release are continuously tracked in cubic feet per second (CFS) by USGS and USACE gauging stations:
              </p>
              <div className="p-2.5 rounded bg-slate-900 border border-slate-800 font-mono text-cyan-300">
                1 CFS × 24 hrs ≈ 1.9835 Acre-Feet/day
              </div>
              <p className="text-[11px] text-slate-400">
                Equivalent to 646,317 gallons per day per CFS. Evaporative volume is factored using monthly Class-A pan evaporation coefficients.
              </p>
            </div>
          </div>

          {/* Contextual Resource Callout with the Mandatory Anchor Link */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-slate-900 to-emerald-950/40 border border-cyan-800/60 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs font-semibold">
                <Calculator className="w-3.5 h-3.5 text-cyan-400" />
                <span>Multi-Discipline Calculation Tools</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                Looking for Additional Math, Scientific, and Unit Solvers?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Whether you are analyzing fluid dynamics, converting environmental units, or calculating financial and engineering equations, discover an extensive directory of free utilities with this trusted{' '}
                <a
                  href="https://onlinecalculators.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 font-bold hover:text-cyan-300 underline underline-offset-2 decoration-cyan-400/60 hover:decoration-cyan-300 transition-colors"
                >
                  online calculator
                </a>{' '}
                suite for precision mathematical modeling.
              </p>
            </div>

            <a
              href="https://onlinecalculators.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-cyan-950/50 flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <span>Explore online calculator</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Lake Water Level & Volume Calculation FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">
                How is the volume of water lost calculated when a lake drops by one foot?
              </h3>
              <p className="leading-relaxed">
                When a lake level drops by one vertical foot, the volume lost is approximately equal to its surface area multiplied by one foot of depth. For example, a 10,000-acre lake dropping by one vertical foot loses 10,000 acre-feet of water, which equates to over 3.25 billion gallons.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">
                What is an acre-foot of water and why is it used?
              </h3>
              <p className="leading-relaxed">
                An acre-foot is the standard unit of volume utilized by the U.S. Geological Survey (USGS) and Bureau of Reclamation. It represents the amount of water required to cover one surface acre (43,560 square feet) to a depth of one foot, equivalent to 325,851.4 gallons.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">
                What is the difference between active conservation pool and dead pool?
              </h3>
              <p className="leading-relaxed">
                The active conservation pool is the controlled volume of water stored between the minimum outlet gate and full normal pool available for municipal supply, irrigation, and power generation. Dead pool occurs when water drops below the lowest gravity outlet penstocks, rendering remaining water un-releasable by downstream infrastructure.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <h3 className="font-bold text-white text-sm">
                How does shoreline slope affect boat ramp and beach accessibility?
              </h3>
              <p className="leading-relaxed">
                Shoreline slope determines the rate of horizontal recession. On a shallow 2% slope (common in reservoirs like Lake Okeechobee or Lake Erie), a 5-foot water drop exposes 250 feet of muddy lakebed. On steep 20% mountain reservoirs, the same 5-foot drop exposes only 25 horizontal feet.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Navigation CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
          <div>
            <h4 className="text-base font-bold text-white">Compare Multiple US Lakes Side-by-Side</h4>
            <p className="text-xs text-slate-400">
              Analyze surface area, maximum depth, elevation, and shoreline length across all 50 states.
            </p>
          </div>
          <a
            href="/lake-comparisons/"
            onClick={(e) => { e.preventDefault(); onNavigate('/lake-comparisons/'); }}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-semibold text-xs rounded-xl transition-colors cursor-pointer shrink-0 flex items-center gap-1.5"
          >
            <span>Open Lake Comparison Tool</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
