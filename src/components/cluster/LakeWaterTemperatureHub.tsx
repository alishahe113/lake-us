import React, { useState, useMemo } from 'react';
import { Thermometer, Search, ArrowRight, Droplets, ShieldAlert } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { US_STATES } from '../../data/states';
import { DATA_AS_OF_DATE, getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeWaterTemperatureHubProps {
  onNavigate: (path: string) => void;
}

type TempBand = 'all' | 'cold' | 'brisk' | 'cool' | 'warm';

export const LakeWaterTemperatureHub: React.FC<LakeWaterTemperatureHubProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('all');
  const [band, setBand] = useState<TempBand>('all');

  const lakeTemps = useMemo(() => {
    return LAKES_DATA.filter(l => l.indexable)
      .map(lake => ({
        lake,
        cond: getLakeWaterConditions(lake),
      }))
      .sort((a, b) => b.cond.waterTemperature - a.cond.waterTemperature);
  }, []);

  const filtered = useMemo(() => {
    return lakeTemps.filter(({ lake, cond }) => {
      const q = search.trim().toLowerCase();
      if (q && !lake.name.toLowerCase().includes(q) && !lake.state.toLowerCase().includes(q)) {
        return false;
      }
      if (stateFilter !== 'all' && lake.stateCode !== stateFilter) return false;
      const t = cond.waterTemperature;
      if (band === 'cold' && t >= 45) return false;
      if (band === 'brisk' && (t < 45 || t >= 60)) return false;
      if (band === 'cool' && (t < 60 || t >= 70)) return false;
      if (band === 'warm' && t < 70) return false;
      return true;
    });
  }, [lakeTemps, search, stateFilter, band]);

  const warmCount = lakeTemps.filter(x => x.cond.waterTemperature >= 70).length;
  const coldCount = lakeTemps.filter(x => x.cond.waterTemperature < 45).length;

  const getSwimGuidance = (tempF: number): { label: string; cls: string } => {
    if (tempF >= 72) return { label: 'Comfortable Swimming', cls: 'text-emerald-400' };
    if (tempF >= 62) return { label: 'Cool Swim / Light Wetsuit', cls: 'text-cyan-400' };
    if (tempF >= 50) return { label: 'Cold-Water Wetsuit Required', cls: 'text-amber-400' };
    return { label: 'Cold-Shock Risk (< 50°F)', cls: 'text-rose-400' };
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Thermometer className="w-4 h-4" />
            <span>National Surface Thermal Telemetry · As of {DATA_AS_OF_DATE}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Water Temperature Map &amp; Gauge Index
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Compare seasonal surface water temperatures (°F) across {lakeTemps.length} lakes and Great Lakes harbors nationwide, paired with cold-shock wetsuit thresholds, thermocline fishing zones, and gauge elevation.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 font-mono tabular-nums">
            <span>Profiled Lakes: <strong className="text-white">{lakeTemps.length}</strong></span>
            <span>·</span>
            <span>Warm Swim (≥70°F): <strong className="text-emerald-400">{warmCount}</strong></span>
            <span>·</span>
            <span>Cold / Sub-45°F: <strong className="text-cyan-300">{coldCount}</strong></span>
          </div>

          {/* Search & Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Filter by lake or state..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <select
              value={stateFilter}
              onChange={e => setStateFilter(e.target.value)}
              className="px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All 50 US States</option>
              {US_STATES.map(s => (
                <option key={s.code} value={s.code}>{s.name}</option>
              ))}
            </select>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Temps' },
                  { id: 'cold', label: '<45°F' },
                  { id: 'brisk', label: '45–59°F' },
                  { id: 'cool', label: '60–69°F' },
                  { id: 'warm', label: '70°F+' },
                ] as const
              ).map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBand(opt.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    band === opt.id
                      ? 'bg-cyan-500 text-slate-950 border-cyan-500'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* Cold-Water Safety Advisory */}
        <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
              <ShieldAlert className="w-4 h-4" />
              <span>Cold-Water Immersion Rule (Below 60°F)</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">
              Surface temperatures below 60°F trigger involuntary cold-shock gasp reflexes within seconds of capsize. Boaters paddling northern or winter reservoirs should wear USCG-approved PFDs and thermal drysuits or wetsuits.
            </p>
          </div>
          <a
            href="/guides/ice-thickness-safety-chart/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/guides/ice-thickness-safety-chart/');
            }}
            className="text-xs font-semibold text-cyan-400 hover:underline shrink-0 flex items-center gap-1"
          >
            <span>Winter &amp; Ice Safety Chart</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Temperature Data Table */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Droplets className="w-4 h-4 text-cyan-400" />
              <span>Surface Water Temperatures ({filtered.length} Lakes Shown)</span>
            </h2>
            <span className="text-xs font-mono text-slate-400">Updated {DATA_AS_OF_DATE}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono uppercase">
                  <th className="py-3 px-4">Lake</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-4 text-right">Surface Temp</th>
                  <th className="py-3 px-4">Swim / Wetsuit Band</th>
                  <th className="py-3 px-4 text-right">Water Level</th>
                  <th className="py-3 px-4 text-right">Secchi Clarity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.slice(0, 150).map(({ lake, cond }) => {
                  const guidance = getSwimGuidance(cond.waterTemperature);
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
                        {cond.waterTemperature}°F
                      </td>
                      <td className={`py-3 px-4 font-medium ${guidance.cls}`}>{guidance.label}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300">
                        {cond.currentLevel.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ft
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400">
                        {cond.claritySecchiFeet.toFixed(1)} ft
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cross-links */}
        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="/lake-water-quality/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/lake-water-quality/');
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 text-cyan-300 font-semibold"
          >
            Water Clarity &amp; Algae Advisories →
          </a>
          <a
            href="/lake-ice-on-ice-off-dates/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/lake-ice-on-ice-off-dates/');
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 text-slate-200 font-semibold"
          >
            Ice-On &amp; Ice-Off Dates →
          </a>
        </div>
      </div>
    </div>
  );
};
