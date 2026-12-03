import React, { useState } from 'react';
import {
  MapPin,
  Compass,
  ArrowRight,
  Filter,
  Search,
  Activity,
  Waves,
  Ruler,
  ExternalLink,
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { StateData, Lake } from '../../types/lake';
import { StateMap } from '../map/StateMap';
import { LakeImage } from '../common/LakeImage';
import { getLakeWaterConditions } from '../../utils/waterConditions';
import { STATE_GUIDES } from '../../data/stateGuides';

interface StateDetailProps {
  state: StateData;
  lakes: Lake[];
  onNavigate: (path: string) => void;
}

export const StateDetail: React.FC<StateDetailProps> = ({ state, lakes, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<'area' | 'depth' | 'name'>('area');

  const filteredLakes = lakes
    .filter(
      l =>
        l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.county.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === 'area') return b.surfaceArea - a.surfaceArea;
      if (sortOption === 'depth') return b.maximumDepth - a.maximumDepth;
      return a.name.localeCompare(b.name);
    });

  const topLargest = [...lakes].sort((a, b) => b.surfaceArea - a.surfaceArea).slice(0, 5);
  const topDeepest = [...lakes].sort((a, b) => b.maximumDepth - a.maximumDepth).slice(0, 5);
  const largestLake = topLargest[0] || null;
  const deepestLake = topDeepest[0] || null;
  const stateGuide = STATE_GUIDES[state.code];

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      {/* State Hero */}
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono text-cyan-400">
            <span className="uppercase tracking-wider">{state.region} Region</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">State Capital: {state.capital}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {state.name} Lake Levels, Depths &amp; Interactive Maps
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {state.description} Compare current water levels, % full pool capacity, wind gust safety status, bathymetry, and public boat ramps across {state.name}.
          </p>

          {/* Quick State Water Summary Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
              <div className="text-xs text-slate-400 mb-1">Profiled Gauged Lakes</div>
              <div className="text-xl font-bold text-white font-mono tabular-nums">{lakes.length}</div>
              <div className="text-[11px] text-cyan-400">
                ~{state.lakeCountEstimate.toLocaleString()} NHD named basins
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
              <div className="text-xs text-slate-400 mb-1">State Capital</div>
              <div className="text-xl font-bold text-white">{state.capital}</div>
              <div className="text-[11px] text-slate-400 font-mono">{state.code}</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
              <div className="text-xs text-slate-400 mb-1">Largest Profiled Basin</div>
              <div className="text-xl font-bold text-white truncate" title={largestLake?.name || 'N/A'}>
                {largestLake?.name || 'In Survey'}
              </div>
              <div className="text-[11px] text-cyan-400 font-mono tabular-nums">
                {largestLake ? `${largestLake.surfaceArea.toLocaleString()} acres` : 'USGS Data'}
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
              <div className="text-xs text-slate-400 mb-1">Deepest Profiled Basin</div>
              <div className="text-xl font-bold text-white truncate" title={deepestLake?.name || 'N/A'}>
                {deepestLake?.name || 'In Survey'}
              </div>
              <div className="text-[11px] text-cyan-400 font-mono tabular-nums">
                {deepestLake ? `${deepestLake.maximumDepth.toLocaleString()} ft max` : 'USGS Data'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main State Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* State Water Level & Wind Summary Table */}
        {lakes.length > 0 && (
          <section aria-labelledby="state-levels-table-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="state-levels-table-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                <span>{state.name} Lake Levels &amp; Wind Summary</span>
              </h2>
              <span className="text-xs font-mono text-slate-400">
                Elevation in ft MSL · Wind &amp; Gusts in mph
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Lake / Harbor</th>
                    <th className="py-3 px-4 font-semibold">Water Level</th>
                    <th className="py-3 px-4 font-semibold">vs Full Pool</th>
                    <th className="py-3 px-4 font-semibold">% Full</th>
                    <th className="py-3 px-4 font-semibold">Wind &amp; Gusts</th>
                    <th className="py-3 px-4 font-semibold">Boating Safety</th>
                    <th className="py-3 px-4 font-semibold">Gauge ID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200 font-mono tabular-nums">
                  {filteredLakes.map(lake => {
                    const cond = getLakeWaterConditions(lake);
                    const advisoryHigh =
                      cond.boatingSafety.includes('Advisory') || cond.boatingSafety.includes('Hazardous');
                    return (
                      <tr key={lake.slug} className="hover:bg-slate-800/40">
                        <td className="py-2.5 px-4 font-sans font-semibold text-white">
                          <a
                            href={`/lake/${lake.slug}/`}
                            onClick={e => {
                              e.preventDefault();
                              onNavigate(`/lake/${lake.slug}/`);
                            }}
                            className="text-cyan-300 hover:underline"
                          >
                            {lake.name}
                          </a>
                        </td>
                        <td className="py-2.5 px-4">{cond.currentLevel.toFixed(1)} ft</td>
                        <td className={`py-2.5 px-4 ${cond.levelDelta >= 0 ? 'text-emerald-300' : 'text-amber-300'}`}>
                          {cond.levelDelta >= 0 ? '+' : ''}
                          {cond.levelDelta.toFixed(1)} ft
                        </td>
                        <td className="py-2.5 px-4">{cond.capacityPercent.toFixed(1)}%</td>
                        <td className="py-2.5 px-4">
                          {cond.windSpeedMph}/{cond.windGustMph} mph {cond.windDirectionCardinal}
                        </td>
                        <td
                          className={`py-2.5 px-4 font-sans text-xs font-semibold ${
                            advisoryHigh ? 'text-amber-300' : 'text-emerald-300'
                          }`}
                        >
                          {cond.boatingSafety}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-400">{cond.usgsStationId}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Top Largest & Top Deepest Lakes in State */}
        {lakes.length > 0 && (
          <section aria-labelledby="state-rankings-heading" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 id="state-rankings-heading" className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Waves className="w-5 h-5 text-cyan-400" />
                  <span>Largest Lakes in {state.name}</span>
                </h2>
                <span className="text-xs font-mono text-slate-400">By Surface Acres</span>
              </div>
              <ol className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                {topLargest.map((lk, idx) => (
                  <li key={lk.slug} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono font-bold text-cyan-400 w-5">#{idx + 1}</span>
                      <a
                        href={`/lake/${lk.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lk.slug}/`);
                        }}
                        className="font-semibold text-white hover:text-cyan-300 truncate"
                      >
                        {lk.name}
                      </a>
                    </div>
                    <span className="font-mono tabular-nums text-slate-300 shrink-0">
                      {lk.surfaceArea.toLocaleString()} ac
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-blue-400" />
                  <span>Deepest Lakes in {state.name}</span>
                </h2>
                <span className="text-xs font-mono text-slate-400">By Max Sounding</span>
              </div>
              <ol className="divide-y divide-slate-800/80 text-xs sm:text-sm">
                {topDeepest.map((lk, idx) => (
                  <li key={lk.slug} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono font-bold text-blue-400 w-5">#{idx + 1}</span>
                      <a
                        href={`/lake/${lk.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lk.slug}/`);
                        }}
                        className="font-semibold text-white hover:text-blue-300 truncate"
                      >
                        {lk.name}
                      </a>
                    </div>
                    <span className="font-mono tabular-nums text-slate-300 shrink-0">
                      {lk.maximumDepth.toLocaleString()} ft
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Interactive State Lake Map */}
        <section aria-labelledby="state-map-heading">
          <div className="flex items-center justify-between mb-4">
            <h2 id="state-map-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <Compass className="w-6 h-6 text-cyan-400" />
              <span>Interactive Lake Map of {state.name}</span>
            </h2>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Click pin to inspect gauge readings &amp; map
            </span>
          </div>

          <StateMap
            state={state}
            lakes={lakes}
            onSelectLake={slug => onNavigate(`/lake/${slug}/`)}
            className="h-[400px] sm:h-[460px]"
          />
        </section>

        {/* Lake Directory & Search */}
        <section aria-labelledby="directory-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 id="directory-heading" className="text-xl sm:text-2xl font-bold text-white">
                {state.name} Lake Directory
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Showing {filteredLakes.length} profiled water bod{filteredLakes.length === 1 ? 'y' : 'ies'} in {state.name}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter lakes or county..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="pl-9 pr-3 py-1.5 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-xs">
                <Filter className="w-3.5 h-3.5 text-cyan-400" />
                <select
                  value={sortOption}
                  onChange={e => setSortOption(e.target.value as 'area' | 'depth' | 'name')}
                  aria-label="Sort lakes by"
                  className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="area" className="bg-slate-900 text-slate-200">
                    Largest First
                  </option>
                  <option value="depth" className="bg-slate-900 text-slate-200">
                    Deepest First
                  </option>
                  <option value="name" className="bg-slate-900 text-slate-200">
                    Alphabetical
                  </option>
                </select>
              </div>
            </div>
          </div>

          {filteredLakes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLakes.map(lake => {
                const cond = getLakeWaterConditions(lake);
                return (
                  <div
                    key={lake.slug}
                    className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-slate-950">
                        <LakeImage
                          src={lake.image}
                          alt={lake.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
                          <span className="text-cyan-300 font-semibold">{lake.lakeType}</span>
                          <span className="text-emerald-300 font-semibold">{cond.levelStatus}</span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                            <a
                              href={`/lake/${lake.slug}/`}
                              onClick={e => {
                                e.preventDefault();
                                onNavigate(`/lake/${lake.slug}/`);
                              }}
                              className="hover:underline cursor-pointer"
                            >
                              {lake.name}
                            </a>
                          </h3>
                          <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" />
                            <span>
                              {lake.county ? `${lake.county} County, ` : ''}
                              {state.code}
                            </span>
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800/80 text-center text-xs font-mono tabular-nums">
                          <div>
                            <div className="text-slate-400 text-[10px] font-sans uppercase">Area</div>
                            <div className="font-bold text-slate-200">{lake.surfaceArea.toLocaleString()} ac</div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px] font-sans uppercase">Max Depth</div>
                            <div className="font-bold text-slate-200">{lake.maximumDepth.toLocaleString()} ft</div>
                          </div>
                          <div>
                            <div className="text-slate-400 text-[10px] font-sans uppercase">Elevation</div>
                            <div className="font-bold text-slate-200">{lake.elevation.toLocaleString()} ft</div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{lake.description}</p>
                      </div>
                    </div>

                    <div className="p-5 pt-0">
                      <a
                        href={`/lake/${lake.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lake.slug}/`);
                        }}
                        className="w-full py-2 px-3 bg-slate-800/80 hover:bg-cyan-600 text-slate-100 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>{lake.name} Water Level &amp; Map</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-slate-900/50 border border-slate-800 rounded-2xl">
              <p className="text-slate-400 text-sm">No lakes matched "{searchTerm}".</p>
              <button
                onClick={() => setSearchTerm('')}
                className="mt-3 text-xs text-cyan-400 underline cursor-pointer"
              >
                Clear search filter
              </button>
            </div>
          )}
        </section>

        {/* State Watershed Overview, Monitoring Agencies & AIS Boating Rules */}
        {stateGuide && (
          <section aria-labelledby="state-watershed-heading" className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  Regional Hydrology &amp; State Authority Sources
                </div>
                <h2 id="state-watershed-heading" className="text-xl sm:text-2xl font-bold text-white mt-1">
                  {state.name} Watershed Overview &amp; Boating Rules
                </h2>
              </div>
              {stateGuide.relatedGuideSlug && (
                <a
                  href={`/guides/${stateGuide.relatedGuideSlug}/`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(`/guides/${stateGuide.relatedGuideSlug}/`);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Read {state.name} Water &amp; Boating Guide</span>
                </a>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <div className="lg:col-span-2 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5">Major River Basins &amp; Level Operations</h3>
                  <p>{stateGuide.watershedOverview}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Boating Laws &amp; Aquatic Invasive Species (AIS)</span>
                  </h3>
                  <p>{stateGuide.boatingAndAisRules}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1.5">Public Ramp Access &amp; Fisheries</h3>
                  <p>{stateGuide.fishingAndAccessNotes}</p>
                </div>
              </div>

              <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-3 h-fit">
                <div className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Official {state.code} Data Sources
                </div>
                <ul className="space-y-3 text-xs">
                  {stateGuide.primaryAgencies.map(ag => (
                    <li key={ag.name} className="border-b border-slate-800/80 pb-2.5 last:border-b-0 last:pb-0">
                      <a
                        href={ag.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-white hover:text-cyan-300 inline-flex items-center gap-1"
                      >
                        <span>{ag.name}</span>
                        <ExternalLink className="w-3 h-3 text-cyan-400 shrink-0" />
                      </a>
                      <div className="text-slate-400 mt-0.5">{ag.role}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* State Lake FAQ (Rendered Open in Initial SSR HTML) */}
        <section aria-labelledby="state-faq-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="state-faq-heading" className="text-xl sm:text-2xl font-bold text-white">
              Frequently Asked Questions about Lakes in {state.name}
            </h2>
            <span className="text-xs font-mono text-slate-400">
              {(stateGuide?.faqs.length || 2)} answers
            </span>
          </div>
          <div className="space-y-3">
            {(stateGuide?.faqs || [
              {
                question: `What is the largest lake in ${state.name}?`,
                answer: largestLake
                  ? `${largestLake.name} is the largest lake in ${state.name} documented in our directory, spanning roughly ${largestLake.surfaceArea.toLocaleString()} acres.`
                  : `${state.name} contains numerous natural and impoundment basins monitored by state wildlife agencies.`,
              },
              {
                question: `How many lakes does ${state.name} have?`,
                answer: `Hydrological surveys catalog approximately ${state.lakeCountEstimate.toLocaleString()} named lakes, reservoirs, and ponds across ${state.name}; Lake Maps publishes full bathymetry and gauge pages for profiled waters with agency data.`,
              },
            ]).map(faq => (
              <details
                key={faq.question}
                open
                className="border border-slate-800 rounded-xl bg-slate-900/70 overflow-hidden group"
              >
                <summary className="list-none py-3.5 px-4 font-semibold text-white flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors cursor-pointer select-none text-sm sm:text-base">
                  <span>{faq.question}</span>
                  <span className="text-cyan-400 text-lg font-mono group-open:hidden">+</span>
                  <span className="text-cyan-400 text-lg font-mono hidden group-open:inline">−</span>
                </summary>
                <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

