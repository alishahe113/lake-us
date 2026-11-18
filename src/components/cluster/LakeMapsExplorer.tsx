import React, { useState } from 'react';
import { Compass, ArrowRight, Search, MapPin, Wind, LocateFixed } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { US_STATES } from '../../data/states';
import { USOverviewMap } from '../map/USOverviewMap';
import { getLakeWaterConditions, calculateDistanceMiles } from '../../utils/waterConditions';

interface LakeMapsExplorerProps {
  onNavigate: (path: string) => void;
}

const REGIONS = ['All', 'Northeast', 'Southeast', 'Midwest', 'Southwest', 'West', 'Pacific'] as const;
const WATER_TYPES = ['All', 'Reservoir', 'Natural Lake', 'Great Lakes & Harbors', 'Big Water'] as const;

export const LakeMapsExplorer: React.FC<LakeMapsExplorerProps> = ({ onNavigate }) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedWaterType, setSelectedWaterType] = useState<string>('All');
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedActivity, setSelectedActivity] = useState<string>('All');
  const [minDepth, setMinDepth] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [geoMessage, setGeoMessage] = useState<string>('');

  const stateRegionMap = new Map(US_STATES.map(s => [s.name, s.region]));
  const indexableLakes = LAKES_DATA.filter(l => l.indexable);

  const states = ['All', ...Array.from(new Set(indexableLakes.map(l => l.state))).sort()];
  const activities = ['All', 'Boating', 'Sailing', 'Fishing', 'Kayaking', 'Camping', 'Swimming'];

  const handleFindNearMe = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoMessage('Browser geolocation is unavailable in this environment.');
      return;
    }
    setGeoMessage('Locating nearest gauged lakes...');
    navigator.geolocation.getCurrentPosition(
      pos => {
        setUserCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude });
        setGeoMessage('Sorted by straight-line distance from your coordinates.');
      },
      () => {
        setGeoMessage('Location access declined; showing default directory order.');
      },
      { timeout: 8000 }
    );
  };

  const filteredWithDistance = indexableLakes
    .filter(lake => {
      if (selectedRegion !== 'All') {
        const primaryState = lake.state.split(',')[0].trim();
        const region = stateRegionMap.get(primaryState);
        if (region !== selectedRegion) return false;
      }
      if (selectedWaterType === 'Reservoir' && lake.lakeType !== 'Reservoir') return false;
      if (
        selectedWaterType === 'Natural Lake' &&
        (lake.lakeType === 'Reservoir' || lake.isGreatLakesHarbor)
      ) {
        return false;
      }
      if (
        selectedWaterType === 'Great Lakes & Harbors' &&
        !lake.isGreatLakesHarbor &&
        !['lake-superior-mi', 'lake-michigan-il', 'lake-erie-oh', 'lake-huron-mi', 'lake-ontario-ny'].includes(lake.slug)
      ) {
        return false;
      }
      if (selectedWaterType === 'Big Water' && !lake.isBigWater && lake.surfaceArea < 25000) return false;
      if (selectedState !== 'All' && lake.state !== selectedState) return false;
      if (selectedActivity !== 'All' && !lake.activities.includes(selectedActivity)) return false;
      if (lake.maximumDepth < minDepth) return false;
      if (
        searchQuery &&
        !lake.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !lake.county.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .map(lake => ({
      lake,
      distanceMiles: userCoords
        ? calculateDistanceMiles(userCoords.lat, userCoords.lon, lake.latitude, lake.longitude)
        : null,
    }));

  if (userCoords) {
    filteredWithDistance.sort((a, b) => (a.distanceMiles ?? 99999) - (b.distanceMiles ?? 99999));
  }

  const filteredLakes = filteredWithDistance.map(item => item.lake);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      {/* Header */}
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>National Gauge &amp; Reservoir Explorer</span>
            </div>
            <button
              type="button"
              onClick={handleFindNearMe}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              <span>Find Lake Levels Near Me</span>
            </button>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            United States Lake &amp; Reservoir Levels Map
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Filter profiled reservoirs, natural basins, Big Water sailing lakes, and Great Lakes city harbors by US region, water type, wind exposure, and maximum depth.
          </p>

          {geoMessage && (
            <div className="mt-3 text-xs font-mono text-cyan-300">{geoMessage}</div>
          )}

          {/* Water Type & Region Quick Buttons */}
          <div className="flex flex-wrap items-center gap-2 mt-6">
            {WATER_TYPES.map(wt => (
              <button
                key={wt}
                type="button"
                onClick={() => setSelectedWaterType(wt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedWaterType === wt
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {wt}
              </button>
            ))}
          </div>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 p-4 bg-slate-900/90 border border-slate-800 rounded-2xl">
            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1 block">
                Search Map
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Lake, harbor or county..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1 block">
                US Region
              </label>
              <select
                value={selectedRegion}
                onChange={e => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {REGIONS.map(r => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1 block">
                State
              </label>
              <select
                value={selectedState}
                onChange={e => setSelectedState(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {states.map(s => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1 block">
                Activity
              </label>
              <select
                value={selectedActivity}
                onChange={e => setSelectedActivity(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {activities.map(a => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1 block">
                Min Max Depth ({minDepth} ft)
              </label>
              <input
                type="range"
                min="0"
                max="500"
                step="25"
                value={minDepth}
                onChange={e => setMinDepth(Number(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer mt-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Map Explorer Canvas */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl">
          <USOverviewMap
            lakes={filteredLakes}
            onSelectLake={slug => onNavigate(`/lake/${slug}/`)}
            className="h-[520px] sm:h-[600px]"
          />
        </div>

        {/* Quick Lake Cards below map */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">
              Matching Lakes &amp; Harbors ({filteredWithDistance.length})
            </h2>
            <span className="text-xs font-mono text-slate-400">
              {userCoords ? 'Ordered nearest first' : 'Showing profiled gauge stations'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredWithDistance.map(({ lake, distanceMiles }) => {
              const cond = getLakeWaterConditions(lake);
              return (
                <a
                  key={lake.slug}
                  href={`/lake/${lake.slug}/`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(`/lake/${lake.slug}/`);
                  }}
                  className="p-4 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-left transition-all group cursor-pointer block"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {lake.name}
                    </div>
                    <span className="text-xs font-mono tabular-nums text-cyan-300 shrink-0">
                      {cond.currentLevel.toLocaleString(undefined, { maximumFractionDigits: 0 })}&apos;
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center justify-between mt-1">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                      {distanceMiles !== null ? `${distanceMiles} mi · ${lake.stateCode}` : lake.state}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-slate-300 flex items-center gap-1 shrink-0">
                      <Wind className="w-3 h-3 text-sky-400" />
                      {cond.windSpeedMph}/{cond.windGustMph} mph
                    </span>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                    <span className="text-[11px] font-medium text-emerald-400 truncate max-w-[140px]">
                      {cond.boatingSafety}
                    </span>
                    <span className="text-cyan-400 font-semibold flex items-center gap-0.5 text-xs">
                      Details <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

