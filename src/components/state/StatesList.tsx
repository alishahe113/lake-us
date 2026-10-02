import React, { useState } from 'react';
import { MapPin, Search, ArrowRight, Compass, Waves } from 'lucide-react';
import { US_STATES } from '../../data/states';
import { LAKES_DATA } from '../../data/lakes';

interface StatesListProps {
  onNavigate: (path: string) => void;
}

export const StatesList: React.FC<StatesListProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const regions = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West', 'Pacific'] as const;

  const filteredStates = US_STATES.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.region.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Header */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-emerald-400">
            <Compass className="w-4 h-4" />
            <span className="uppercase tracking-wider">United States Hydrologic Directory</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Lakes by State: All 50 US States Directory
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Browse verified lake maps, depth charts, public boat ramps, and fishing locations across all 50 United States. Select a state below to explore regional lakes and hydrology.
          </p>

          {/* Search box */}
          <div className="mt-6 max-w-md relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search states (e.g. California, Georgia, Texas)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* Main Grid Grouped by Region */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {searchTerm ? (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">
              Search Results ({filteredStates.length})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredStates.map(state => {
                return (
                  <a
                    key={state.slug}
                    href={`/lakes/${state.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${state.slug}/`); }}
                    className="p-4 bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-left transition-all hover:shadow-lg group cursor-pointer block"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-white group-hover:text-cyan-400 text-base">
                        {state.name}
                      </span>
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                        {state.code}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 flex items-center justify-between mt-2">
                      <span>{state.region} Region</span>
                      <span className="text-cyan-400 group-hover:underline flex items-center gap-1">
                        View Lakes <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        ) : (
          regions.map(region => {
            const statesInRegion = US_STATES.filter(s => s.region === region);
            return (
              <section key={region} aria-labelledby={`region-${region}`}>
                <h2 id={`region-${region}`} className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span>{region} Region</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {statesInRegion.map(state => {
                    return (
                      <a
                        key={state.slug}
                        href={`/lakes/${state.slug}/`}
                        onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${state.slug}/`); }}
                        className="p-4 bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 rounded-xl text-left transition-all hover:shadow-lg group cursor-pointer block"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-white group-hover:text-cyan-400 text-base">
                            {state.name}
                          </span>
                          <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                            {state.code}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2 mt-1">
                          {state.description}
                        </p>
                        <div className="text-xs text-slate-400 flex items-center justify-between mt-3 pt-2 border-t border-slate-800">
                          <span>{state.lakeCountEstimate.toLocaleString()}+ water bodies</span>
                          <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1 font-semibold">
                            Explore <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </section>
            );
          })
        )}

        {/* Master Lake Directory - Internal Linking Engine */}
        <section aria-labelledby="all-lakes-directory" className="pt-8 border-t border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
            <Waves className="w-4 h-4" />
            <span>Complete US Lake Index</span>
          </div>
          <h2 id="all-lakes-directory" className="text-2xl font-bold text-white mb-4">
            Cataloged United States Lakes & Reservoirs
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-3xl mb-6">
            Direct access to all verified lakes, bathymetric maps, elevations, surface acreage, and recreational facilities across the nation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
            {LAKES_DATA.map(lake => (
              <a
                key={lake.slug}
                href={`/lake/${lake.slug}/`}
                onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                className="p-3 bg-slate-900/60 hover:bg-slate-850 border border-slate-800 hover:border-cyan-500/50 rounded-xl transition-all flex items-center justify-between group cursor-pointer block"
              >
                <div>
                  <div className="font-semibold text-white group-hover:text-cyan-300">
                    {lake.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {lake.state} • {lake.surfaceArea.toLocaleString()} ac
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
