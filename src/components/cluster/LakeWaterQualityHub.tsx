import React, { useState, useMemo } from 'react';
import { Sparkles, ShieldAlert, Search, Eye, ArrowRight } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { DATA_AS_OF_DATE, getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeWaterQualityHubProps {
  onNavigate: (path: string) => void;
}

export const LakeWaterQualityHub: React.FC<LakeWaterQualityHubProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [trophicFilter, setTrophicFilter] = useState<'all' | 'ultra' | 'clear' | 'productive'>('all');

  const waterQualityRows = useMemo(() => {
    return LAKES_DATA.filter(l => l.indexable)
      .map(lake => ({
        lake,
        cond: getLakeWaterConditions(lake),
      }))
      .sort((a, b) => b.cond.claritySecchiFeet - a.cond.claritySecchiFeet);
  }, []);

  const filtered = useMemo(() => {
    return waterQualityRows.filter(({ lake, cond }) => {
      const q = search.trim().toLowerCase();
      if (q && !lake.name.toLowerCase().includes(q) && !lake.state.toLowerCase().includes(q)) {
        return false;
      }
      const s = cond.claritySecchiFeet;
      if (trophicFilter === 'ultra' && s < 25) return false;
      if (trophicFilter === 'clear' && (s < 10 || s >= 25)) return false;
      if (trophicFilter === 'productive' && s >= 10) return false;
      return true;
    });
  }, [waterQualityRows, search, trophicFilter]);

  const classifyTrophic = (secchiFt: number) => {
    if (secchiFt >= 25) return { label: 'Ultra-Oligotrophic (Alpine Clear)', cls: 'text-cyan-300' };
    if (secchiFt >= 10) return { label: 'Oligotrophic–Mesotrophic (Clear)', cls: 'text-emerald-400' };
    return { label: 'Eutrophic (Nutrient-Rich / Algae Watch)', cls: 'text-amber-300' };
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Water Clarity &amp; Trophic Status · {DATA_AS_OF_DATE}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Water Clarity, Secchi Depth &amp; Swim Safety Advisories
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Compare lake water visibility using Secchi disk transparency rankings, classify oligotrophic clear-water basins vs. nutrient-rich fishing reservoirs, and check how to verify state harmful algal bloom (HAB) advisories before swimming.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search lake or state..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Clarity Tiers' },
                { id: 'ultra', label: '≥25 ft (Ultra-Clear)' },
                { id: 'clear', label: '10–24 ft (Clear)' },
                { id: 'productive', label: '<10 ft (Eutrophic)' },
              ].map(btn => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTrophicFilter(btn.id as 'all' | 'ultra' | 'clear' | 'productive')}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    trophicFilter === btn.id
                      ? 'bg-emerald-500 text-slate-950 border-emerald-500'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* HAB / Swim Check */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
            <ShieldAlert className="w-4 h-4" />
            <span>Harmful Algal Bloom (HAB) &amp; Cyanobacteria Verification Protocol</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Shallow, warm-water eutrophic reservoirs (&lt;10 ft Secchi clarity) produce exceptional largemouth bass and crappie fisheries, but experience elevated summer cyanobacteria bloom risk during stagnant heatwaves. Avoid bright green surface scums, keep dogs out of discolored cove water, and confirm local county health notices on linked state agency pages.
          </p>
        </div>

        {/* Clarity Table */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Secchi Clarity Rankings ({filtered.length} Lakes)</span>
            </h2>
            <span className="text-xs font-mono text-slate-400">Sorted by Vertical Visibility</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono uppercase">
                  <th className="py-3 px-4">Lake</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-4 text-right">Secchi Clarity</th>
                  <th className="py-3 px-4">Trophic Classification</th>
                  <th className="py-3 px-4 text-right">Max Depth</th>
                  <th className="py-3 px-4 text-right">Surface Temp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.slice(0, 150).map(({ lake, cond }) => {
                  const trophic = classifyTrophic(cond.claritySecchiFeet);
                  return (
                    <tr key={lake.slug} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-3 px-4 font-semibold text-white">
                        <a
                          href={`/lake/${lake.slug}/`}
                          onClick={e => {
                            e.preventDefault();
                            onNavigate(`/lake/${lake.slug}/`);
                          }}
                          className="text-cyan-300 hover:text-cyan-200 hover:underline"
                        >
                          {lake.name}
                        </a>
                      </td>
                      <td className="py-3 px-4 text-slate-300">{lake.state}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-white">
                        {cond.claritySecchiFeet.toFixed(1)} ft
                      </td>
                      <td className={`py-3 px-4 font-medium ${trophic.cls}`}>{trophic.label}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300">
                        {lake.maximumDepth.toLocaleString()} ft
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400">
                        {cond.waterTemperature}°F
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="/lake-water-temperature/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/lake-water-temperature/');
            }}
            className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Lake Water Temperatures</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <span className="text-slate-600">·</span>
          <a
            href="/lake-depth-charts/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/lake-depth-charts/');
            }}
            className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Bathymetric Depth Charts</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
