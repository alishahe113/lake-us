import React, { useState, useMemo } from 'react';
import { TrendingDown, AlertTriangle, ArrowRight, Search, Calculator } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { DATA_AS_OF_DATE, getLakeWaterConditions } from '../../utils/waterConditions';

interface LowWaterLakesTrackerProps {
  onNavigate: (path: string) => void;
}

export const LowWaterLakesTracker: React.FC<LowWaterLakesTrackerProps> = ({ onNavigate }) => {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'drought' | 'drawdown'>('all');

  const lowWaterLakes = useMemo(() => {
    return LAKES_DATA.filter(l => l.indexable)
      .map(lake => ({
        lake,
        cond: getLakeWaterConditions(lake),
      }))
      .filter(({ cond }) => cond.levelDelta <= -1.0 || cond.capacityPercent < 88)
      .sort((a, b) => a.cond.levelDelta - b.cond.levelDelta);
  }, []);

  const filtered = useMemo(() => {
    return lowWaterLakes.filter(({ lake, cond }) => {
      const q = search.trim().toLowerCase();
      if (q && !lake.name.toLowerCase().includes(q) && !lake.state.toLowerCase().includes(q)) {
        return false;
      }
      if (severityFilter === 'drought' && cond.levelDelta > -3.5) return false;
      if (severityFilter === 'drawdown' && (cond.levelDelta <= -3.5 || cond.levelDelta > -1.0)) return false;
      return true;
    });
  }, [lowWaterLakes, search, severityFilter]);

  const droughtCount = lowWaterLakes.filter(x => x.cond.levelDelta <= -3.5).length;

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
            <TrendingDown className="w-4 h-4" />
            <span>National Drought &amp; Drawdown Tracker · {DATA_AS_OF_DATE}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lakes with Low Water Levels &amp; Ramp Impact Tracker
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Monitor reservoirs and natural lakes currently trading more than 1.0 foot below normal conservation pool or 88% capacity. Review pool departures, 24-hour flow balances, and boat ramp launch viability.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 font-mono tabular-nums">
            <span>Below-Pool Lakes: <strong className="text-white">{lowWaterLakes.length}</strong></span>
            <span>·</span>
            <span>Drought Watch (≤ -3.5 ft): <strong className="text-amber-400">{droughtCount}</strong></span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search low-water lake or state..."
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `All Below Pool (${lowWaterLakes.length})` },
                { id: 'drought', label: `Severe Deficit ≤ -3.5 ft (${droughtCount})` },
                { id: 'drawdown', label: 'Moderate Drawdown (-1 to -3.5 ft)' },
              ].map(btn => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSeverityFilter(btn.id as 'all' | 'drought' | 'drawdown')}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    severityFilter === btn.id
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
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
        {/* Highlighted Western Deficit Guides */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/guides/lake-mead-water-level-today/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/guides/lake-mead-water-level-today/');
            }}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/60 transition-colors space-y-2 block"
          >
            <div className="text-xs font-mono text-amber-400">Colorado River Deficit</div>
            <div className="text-base font-bold text-white">Lake Mead Water Level Today</div>
            <p className="text-xs text-slate-400">
              Review dead pool (895 ft), spillway datum (1,229 ft), and open launch ramps at Hemenway &amp; Echo Bay.
            </p>
          </a>

          <a
            href="/guides/lake-powell-water-level-today/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/guides/lake-powell-water-level-today/');
            }}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/60 transition-colors space-y-2 block"
          >
            <div className="text-xs font-mono text-amber-400">Glen Canyon Dam</div>
            <div className="text-base font-bold text-white">Lake Powell Ramp &amp; Cut Status</div>
            <p className="text-xs text-slate-400">
              Minimum elevation thresholds for Wahweap Main, Stateline Auxiliary, Bullfrog Spur, and Castle Rock Cut.
            </p>
          </a>

          <a
            href="/water-level-calculator/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/water-level-calculator/');
            }}
            className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition-colors space-y-2 block"
          >
            <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              <span>Interactive Storage Tool</span>
            </div>
            <div className="text-base font-bold text-white">Water Level &amp; Refill Calculator</div>
            <p className="text-xs text-slate-400">
              Convert vertical level departure into acre-feet storage deficit and horizontal shoreline exposure.
            </p>
          </a>
        </div>

        {/* Low Water Table */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Below-Pool &amp; Drawdown Registry ({filtered.length} Lakes)</span>
            </h2>
            <span className="text-xs font-mono text-slate-400">Gauge Baseline: {DATA_AS_OF_DATE}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono uppercase">
                  <th className="py-3 px-4">Lake / Reservoir</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-4 text-right">Current Level</th>
                  <th className="py-3 px-4 text-right">Full Pool</th>
                  <th className="py-3 px-4 text-right">Departure</th>
                  <th className="py-3 px-4 text-right">% Full</th>
                  <th className="py-3 px-4">Ramp Guidance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map(({ lake, cond }) => (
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
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-white font-semibold">
                      {cond.currentLevel.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400">
                      {cond.fullPoolElevation.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ft
                    </td>
                    <td className={`py-3 px-4 text-right font-mono tabular-nums font-bold ${cond.levelDelta <= -3.5 ? 'text-rose-400' : 'text-amber-400'}`}>
                      {cond.levelDelta.toFixed(2)} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-200">
                      {cond.capacityPercent.toFixed(1)}%
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      {cond.levelDelta <= -10
                        ? 'Verify low-water concrete extensions before launch'
                        : 'Check shallow cove & winter drawdown markers'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="/guides/texas-lake-levels/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/guides/texas-lake-levels/');
            }}
            className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Texas Reservoir % Full Report</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <span className="text-slate-600">·</span>
          <a
            href="/guides/california-reservoir-levels/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/guides/california-reservoir-levels/');
            }}
            className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>California Reservoirs Report</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
