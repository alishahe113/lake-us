import React, { useState } from 'react';
import { Compass, Filter, Waves, Ruler, ArrowRight, Search, MapPin, Wind, Radio } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { USOverviewMap } from '../map/USOverviewMap';
import { getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeMapsExplorerProps {
  onNavigate: (path: string) => void;
}

export const LakeMapsExplorer: React.FC<LakeMapsExplorerProps> = ({ onNavigate }) => {
  const [selectedState, setSelectedState] = useState<string>('All');
  const [selectedActivity, setSelectedActivity] = useState<string>('All');
  const [minDepth, setMinDepth] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const states = ['All', ...Array.from(new Set(LAKES_DATA.map(l => l.state))).sort()];
  const activities = ['All', 'Boating', 'Fishing', 'Kayaking', 'Camping', 'Swimming', 'Scuba Diving'];

  const filteredLakes = LAKES_DATA.filter(lake => {
    if (selectedState !== 'All' && lake.state !== selectedState) return false;
    if (selectedActivity !== 'All' && !lake.activities.includes(selectedActivity)) return false;
    if (lake.maximumDepth < minDepth) return false;
    if (searchQuery && !lake.name.toLowerCase().includes(searchQuery.toLowerCase()) && !lake.county.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Header */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Compass className="w-4 h-4" />
            <span className="uppercase tracking-wider">Cartographic US Database</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            United States Lake Map Explorer: Interactive GIS Database
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Pan, zoom, and filter across thousands of square miles of United States lake waterways. Discover exact GPS coordinates, bathymetric depths, public boat ramps, and state park recreation.
          </p>

          {/* Filter Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-8 p-4 bg-slate-900/90 border border-slate-800 rounded-2xl">
            {/* Search */}
            <div className="relative">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                Search Map
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Lake or county..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {/* State filter */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                Filter by State
              </label>
              <select
                value={selectedState}
                onChange={e => setSelectedState(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {states.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Activity filter */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                Recreational Activity
              </label>
              <select
                value={selectedActivity}
                onChange={e => setSelectedActivity(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {activities.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            {/* Depth filter */}
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 block">
                Min Maximum Depth ({minDepth} ft)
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
              Lakes Plotted on Map ({filteredLakes.length})
            </h2>
            <span className="text-xs text-slate-400">
              Showing active map pins
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredLakes.map(lake => {
              const cond = getLakeWaterConditions(lake);
              return (
                <a
                  key={lake.slug}
                  href={`/lake/${lake.slug}/`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                  className="p-4 bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-left transition-all group cursor-pointer block"
                >
                  <div className="flex items-start justify-between gap-1">
                    <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {lake.name}
                    </div>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 shrink-0">
                      {cond.currentLevel.toLocaleString(undefined, { maximumFractionDigits: 0 })}'
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center justify-between mt-1">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {lake.state}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Wind className="w-3 h-3 text-sky-400" />
                      {cond.windSpeedMph} mph {cond.windDirectionCardinal}
                    </span>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                    <span className="text-[10px] uppercase font-semibold text-emerald-400 truncate max-w-[130px]">
                      {cond.levelStatus}
                    </span>
                    <span className="text-cyan-400 font-semibold flex items-center gap-0.5 text-xs">
                      View <ArrowRight className="w-3 h-3" />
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
