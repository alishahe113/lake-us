import React, { useMemo } from 'react';
import { Snowflake, ShieldAlert, ArrowRight, Calendar } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { DATA_AS_OF_DATE, getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeIceDatesHubProps {
  onNavigate: (path: string) => void;
}

const ICE_SEASON_BY_REGION = [
  {
    region: 'Northern Minnesota & North Dakota',
    stateSlugs: ['minnesota', 'north-dakota'],
    typicalIceOn: 'Late November – Mid December',
    typicalIceOut: 'Mid April – Early May',
    midWinterPeak: '24 – 36+ inches (clear blue ice)',
    keyBasins: 'Red Lake, Lake of the Woods, Leech Lake, Devils Lake',
  },
  {
    region: 'Wisconsin & Michigan Upper Peninsula',
    stateSlugs: ['wisconsin', 'michigan'],
    typicalIceOn: 'Early December – Late December',
    typicalIceOut: 'Late March – Mid April',
    midWinterPeak: '16 – 28 inches',
    keyBasins: 'Lake Winnebago, Green Bay Shores, Gogebic, Portage Lake',
  },
  {
    region: 'Maine, Vermont & New Hampshire',
    stateSlugs: ['maine', 'vermont', 'new-hampshire'],
    typicalIceOn: 'Mid December – Early January',
    typicalIceOut: 'Mid April – Early May',
    midWinterPeak: '14 – 24 inches',
    keyBasins: 'Moosehead Lake, Lake Winnipesaukee, Sebago Lake, Lake Champlain Bays',
  },
  {
    region: 'Upstate New York & Adirondacks',
    stateSlugs: ['new-york'],
    typicalIceOn: 'Late December – Mid January',
    typicalIceOut: 'Late March – Mid April',
    midWinterPeak: '10 – 20 inches (Finger Lakes rarely freeze)',
    keyBasins: 'Oneida Lake, Lake George, Saranac Chain, Chautauqua Lake',
  },
  {
    region: 'Northern Rockies (MT, ID, WY, CO High Country)',
    stateSlugs: ['montana', 'idaho', 'wyoming', 'colorado'],
    typicalIceOn: 'Late November – Late December',
    typicalIceOut: 'Late April – Late May',
    midWinterPeak: '14 – 30 inches',
    keyBasins: 'Canyon Ferry, Georgetown Lake, Cascade Reservoir, Granby Reservoir',
  },
  {
    region: 'Interior Alaska',
    stateSlugs: ['alaska'],
    typicalIceOn: 'Mid October – Mid November',
    typicalIceOut: 'Mid May – Early June',
    midWinterPeak: '36 – 48+ inches',
    keyBasins: 'Iliamna Lake, Kenai Lake, Harding Lake, Big Lake',
  },
];

export const LakeIceDatesHub: React.FC<LakeIceDatesHubProps> = ({ onNavigate }) => {
  const coldLakes = useMemo(() => {
    return LAKES_DATA.filter(l => l.indexable && l.latitude >= 41)
      .map(lake => ({
        lake,
        cond: getLakeWaterConditions(lake),
      }))
      .sort((a, b) => a.cond.waterTemperature - b.cond.waterTemperature)
      .slice(0, 30);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Snowflake className="w-4 h-4" />
            <span>Northern Ice Climatology · Verified {DATA_AS_OF_DATE}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Ice-On &amp; Ice-Out Dates by Region
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            Historical freeze-up (ice-on) and spring breakup (ice-out) windows across northern US lakes, paired with minimum clear-ice load thicknesses and current sub-45°F gauge tracking.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Safety thresholds */}
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Minimum Clear New Ice Thickness Standards</span>
            </h2>
            <a
              href="/guides/ice-thickness-safety-chart/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/guides/ice-thickness-safety-chart/');
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1"
            >
              <span>Full Ice Thickness Chart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-mono font-bold text-rose-400">Under 4 in</div>
              <div className="text-slate-300 mt-1">Stay Off Ice</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-mono font-bold text-cyan-300">4 inches</div>
              <div className="text-slate-300 mt-1">Foot Travel / Ice Fishing</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-mono font-bold text-emerald-400">5–7 inches</div>
              <div className="text-slate-300 mt-1">Snowmobile or ATV</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="font-mono font-bold text-amber-300">12–15 inches</div>
              <div className="text-slate-300 mt-1">Medium Truck (Double if White Ice)</div>
            </div>
          </div>
        </div>

        {/* Regional Ice-On / Ice-Out Table */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Typical Regional Ice-On &amp; Ice-Off Windows</span>
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono uppercase">
                  <th className="py-3 px-4">Region</th>
                  <th className="py-3 px-4">Typical Ice-On</th>
                  <th className="py-3 px-4">Typical Ice-Out</th>
                  <th className="py-3 px-4">Mid-Winter Thickness</th>
                  <th className="py-3 px-4">Notable Ice Basins</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {ICE_SEASON_BY_REGION.map(row => (
                  <tr key={row.region} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-white">{row.region}</td>
                    <td className="py-3.5 px-4 text-cyan-300 font-medium">{row.typicalIceOn}</td>
                    <td className="py-3.5 px-4 text-emerald-400 font-medium">{row.typicalIceOut}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">{row.midWinterPeak}</td>
                    <td className="py-3.5 px-4 text-slate-400">{row.keyBasins}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Coldest Profiled Lakes */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Coldest Northern Lakes Tracked ({DATA_AS_OF_DATE})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {coldLakes.slice(0, 12).map(({ lake, cond }) => (
              <a
                key={lake.slug}
                href={`/lake/${lake.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/lake/${lake.slug}/`);
                }}
                className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/60 flex items-center justify-between transition-colors"
              >
                <div>
                  <div className="font-bold text-white">{lake.name}</div>
                  <div className="text-slate-400">{lake.state} · Lat {lake.latitude.toFixed(2)}°</div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-cyan-300 font-bold">{cond.waterTemperature}°F</div>
                  <div className="text-[11px] text-slate-400">{lake.maximumDepth} ft max</div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
