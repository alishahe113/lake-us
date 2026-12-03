import React, { useMemo, useState } from 'react';
import { Layers, Ruler, ArrowRight, Search, MapPin, ShieldCheck, Compass } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LakeDepthChartsHubProps {
  onNavigate: (path: string) => void;
}

export const LakeDepthChartsHub: React.FC<LakeDepthChartsHubProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [stateFilter, setStateFilter] = useState('ALL');
  const [minDepthFilter, setMinDepthFilter] = useState<number>(0);

  const indexableLakes = useMemo(
    () =>
      [...LAKES_DATA]
        .filter(l => l.indexable && !l.isGreatLakesHarbor)
        .sort((a, b) => b.maximumDepth - a.maximumDepth),
    []
  );

  const stateOptions = useMemo(() => {
    const map = new Map<string, string>();
    indexableLakes.forEach(l => map.set(l.stateCode, l.state.split(',')[0].trim()));
    return Array.from(map.entries()).sort((a, b) => a[1].localeCompare(b[1]));
  }, [indexableLakes]);

  const filteredLakes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return indexableLakes.filter(lake => {
      if (stateFilter !== 'ALL' && lake.stateCode !== stateFilter) return false;
      if (lake.maximumDepth < minDepthFilter) return false;
      if (!q) return true;
      return (
        lake.name.toLowerCase().includes(q) ||
        lake.state.toLowerCase().includes(q) ||
        (lake.county && lake.county.toLowerCase().includes(q))
      );
    });
  }, [indexableLakes, searchQuery, stateFilter, minDepthFilter]);

  const featuredDeep = filteredLakes.slice(0, 6);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Layers className="w-4 h-4" />
            <span className="uppercase tracking-wider">US Bathymetry &amp; Contour Directory</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Depth Charts &amp; Bathymetric Profiles
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Browse downloadable SVG bathymetric depth charts, maximum and mean sounding tables, and submerged contour profiles for {indexableLakes.length.toLocaleString()} surveyed U.S. lakes and reservoirs.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <a
              href="/guides/how-to-read-a-lake-depth-map/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/guides/how-to-read-a-lake-depth-map/');
              }}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <span>How to Read a Lake Depth Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/deepest-lakes/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/deepest-lakes/');
              }}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold transition-colors"
            >
              Deepest Lakes Ranking
            </a>
            <a
              href="/methodology/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/methodology/');
              }}
              className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Bathymetric Datum Sources</span>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {/* Filter Controls */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search lake, reservoir, or county..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={stateFilter}
              onChange={e => setStateFilter(e.target.value)}
              aria-label="Filter depth charts by state"
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All 50 US States ({indexableLakes.length} lakes)</option>
              {stateOptions.map(([code, name]) => (
                <option key={code} value={code}>
                  {name} ({code})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={minDepthFilter}
              onChange={e => setMinDepthFilter(Number(e.target.value))}
              aria-label="Filter by minimum maximum depth"
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value={0}>Any Max Depth</option>
              <option value={50}>50+ ft Deep</option>
              <option value={100}>100+ ft Deep</option>
              <option value={300}>300+ ft Deep</option>
              <option value={800}>800+ ft Deep (Abyssal)</option>
            </select>
          </div>
        </div>

        {/* Highlighted Basin Contour Previews */}
        {featuredDeep.length > 0 && (
          <section aria-labelledby="featured-charts-heading" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="featured-charts-heading" className="text-xl font-bold text-white flex items-center gap-2">
                <Compass className="w-5 h-5 text-cyan-400" />
                <span>Featured Deep-Water Contour Charts</span>
              </h2>
              <span className="text-xs text-slate-400 font-mono">Showing {filteredLakes.length} surveyed basins</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredDeep.map(lake => {
                const avg = lake.averageDepth || Math.round(lake.maximumDepth * 0.36);
                return (
                  <a
                    key={lake.slug}
                    href={`/lake/${lake.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake/${lake.slug}/`);
                    }}
                    className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-4 transition-all block"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-bold text-white group-hover:text-cyan-300 transition-colors">{lake.name}</h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          <span>{lake.state}</span>
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-300 tabular-nums">
                        {lake.maximumDepth.toLocaleString()} ft max
                      </span>
                    </div>

                    <div className="bg-[#060B12] border border-slate-800 rounded-xl p-3 mb-3">
                      <svg viewBox="0 0 240 100" className="w-full h-24" aria-hidden="true">
                        <ellipse cx="120" cy="50" rx="102" ry="42" fill="#0f2942" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 2" />
                        <ellipse cx="122" cy="51" rx="76" ry="31" fill="#0c2138" stroke="#0ea5e9" strokeWidth="1" />
                        <ellipse cx="124" cy="52" rx="50" ry="20" fill="#08192c" stroke="#0284c7" strokeWidth="1" />
                        <ellipse cx="126" cy="53" rx="25" ry="10" fill="#040e1a" stroke="#22d3ee" strokeWidth="1.3" />
                        <text x="126" y="56" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="monospace" fontWeight="700">
                          {lake.maximumDepth.toLocaleString()}'
                        </text>
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                      <span>Mean: {avg.toLocaleString()} ft</span>
                      <span className="text-cyan-400 font-sans font-semibold inline-flex items-center gap-1">
                        <span>Open Depth Chart</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Complete Searchable Depth Table */}
        <section aria-labelledby="all-depth-charts-table">
          <h2 id="all-depth-charts-table" className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Ruler className="w-5 h-5 text-blue-400" />
            <span>Surveyed US Lakes Sounding Index ({filteredLakes.length})</span>
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">Lake</th>
                  <th className="py-3 px-4 font-semibold">State</th>
                  <th className="py-3 px-4 font-semibold text-right">Max Depth</th>
                  <th className="py-3 px-4 font-semibold text-right">Mean Depth</th>
                  <th className="py-3 px-4 font-semibold text-right">Surface Acres</th>
                  <th className="py-3 px-4 font-semibold text-right">Chart</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredLakes.slice(0, 120).map(lake => (
                  <tr key={lake.slug} className="hover:bg-slate-900/80 transition-colors">
                    <td className="py-3 px-4 font-semibold text-white">
                      <a
                        href={`/lake/${lake.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lake.slug}/`);
                        }}
                        className="hover:text-cyan-300"
                      >
                        {lake.name}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{lake.stateCode}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-cyan-300 font-bold">
                      {lake.maximumDepth.toLocaleString()} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300">
                      {(lake.averageDepth || Math.round(lake.maximumDepth * 0.36)).toLocaleString()} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400">
                      {lake.surfaceArea.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <a
                        href={`/lake/${lake.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lake.slug}/`);
                        }}
                        className="text-cyan-400 hover:underline font-medium"
                      >
                        Depth Chart →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredLakes.length > 120 && (
            <p className="text-xs text-slate-400 mt-3">
              Showing top 120 matching lakes sorted by maximum depth. Filter by state or search name above to locate any of the {indexableLakes.length} lakes.
            </p>
          )}
        </section>
      </div>
    </div>
  );
};
