import React, { useState } from 'react';
import { BookOpen, Calculator, Wind, Waves, Compass, ArrowRight } from 'lucide-react';

interface GlossaryPageProps {
  onNavigate: (path: string) => void;
}

const BEAUFORT_ROWS = [
  { force: '0 – 1', knots: '0 – 3 kt', mph: '0 – 3.5 mph', wave: 'Flat calm', craft: 'Optimal for all craft including SUP & beginners' },
  { force: '2', knots: '4 – 6 kt', mph: '4 – 7 mph', wave: '< 0.5 ft ripples', craft: 'Optimal for kayaks, canoes, and calm trolling' },
  { force: '3', knots: '7 – 10 kt', mph: '8 – 12 mph', wave: '0.5 – 1.2 ft', craft: 'Light chop; ideal sailing, good powerboating' },
  { force: '4', knots: '11 – 16 kt', mph: '13 – 18 mph', wave: '1.2 – 2.5 ft', craft: 'Scattered whitecaps; caution for small craft' },
  { force: '5', knots: '17 – 21 kt', mph: '19 – 24 mph', wave: '2.5 – 4.0 ft', craft: 'Small Craft Advisory; rough chop on exposed water' },
  { force: '6+', knots: '22+ kt', mph: '25+ mph', wave: '4.0+ ft', craft: 'Hazardous / Stay Ashore' },
];

export const GlossaryPage: React.FC<GlossaryPageProps> = ({ onNavigate }) => {
  // Interactive Knots / MPH Converter
  const [knots, setKnots] = useState<string>('15');
  const mphFromKnots = Number.isFinite(parseFloat(knots)) ? (parseFloat(knots) * 1.15078).toFixed(1) : '0.0';
  const kphFromKnots = Number.isFinite(parseFloat(knots)) ? (parseFloat(knots) * 1.852).toFixed(1) : '0.0';

  // Interactive Acre-Feet to Gallons Converter
  const [acreFeet, setAcreFeet] = useState<string>('1000');
  const parsedAf = Number.isFinite(parseFloat(acreFeet)) ? parseFloat(acreFeet) : 0;
  const gallons = Math.round(parsedAf * 325851.43);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-10 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <BookOpen className="w-4 h-4" />
            <span>Hydrology & Marine Navigation Reference</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Lake Hydrology & Marine Weather Glossary
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Clear technical definitions and interactive converters for reservoir operators, inland sailors, and boaters reading USGS, USACE, and NOAA Great Lakes gauges.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Interactive Converters Row */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
              <Wind className="w-4 h-4" />
              <span>Knots to MPH Marine Wind Converter</span>
            </div>
            <p className="text-xs text-slate-400">
              Marine forecasts (NOAA GLERL) report knots, while inland weather feeds show statute mph. 1 knot = 1.15078 mph.
            </p>
            <div className="grid grid-cols-3 gap-3 items-end">
              <div>
                <label htmlFor="knots-input" className="text-xs text-slate-400 block mb-1">
                  Knots (kt)
                </label>
                <input
                  id="knots-input"
                  type="number"
                  min="0"
                  max="120"
                  value={knots}
                  onChange={e => setKnots(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono tabular-nums text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-[11px] text-slate-400 block">Statute MPH</span>
                <span className="text-lg font-mono tabular-nums font-bold text-cyan-300">{mphFromKnots}</span>
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-[11px] text-slate-400 block">km/h</span>
                <span className="text-lg font-mono tabular-nums font-bold text-slate-200">{kphFromKnots}</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <Calculator className="w-4 h-4" />
              <span>Acre-Feet to U.S. Gallons Converter</span>
            </div>
            <p className="text-xs text-slate-400">
              One acre-foot covers 1 acre to a depth of 1 foot — equal to exactly 43,560 cubic feet or ~325,851 gallons.
            </p>
            <div className="grid grid-cols-2 gap-3 items-end">
              <div>
                <label htmlFor="af-input" className="text-xs text-slate-400 block mb-1">
                  Volume (Acre-Feet)
                </label>
                <input
                  id="af-input"
                  type="number"
                  min="0"
                  step="100"
                  value={acreFeet}
                  onChange={e => setAcreFeet(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono tabular-nums text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-lg">
                <span className="text-[11px] text-slate-400 block">Equivalent Gallons</span>
                <span className="text-base font-mono tabular-nums font-bold text-emerald-300 truncate block">
                  {gallons.toLocaleString()} gal
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Glossary Term Definitions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">Full Pool vs. Conservation Pool</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong>Conservation Pool</strong> is the normal authorized storage zone allocated to water supply, hydropower, and lake recreation (e.g., 1,071.0 ft MSL on Lake Lanier in summer). <strong>Flood Control Pool</strong> sits above conservation pool—between normal full pool and the top-of-dam spillway gates—to temporarily detain storm runoff.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">Acre-Feet Explained</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Reservoir volumes are tracked in <strong>acre-feet (ac-ft)</strong>: the volume needed to submerge 1 acre (43,560 sq ft) under 1 foot of water. Because 1 cubic foot per second (cfs) equals 1.9835 acre-feet over 24 hours, hydrologists can immediately convert gauge inflows into surface elevation rise.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">What Is a Seiche?</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              A <strong>seiche</strong> is an oscillating standing wave across an enclosed or semi-enclosed lake basin—most dramatic on shallow elongated lakes like Lake Erie. After strong steady winds pile water at one shore and suddenly die or shift, the lake sloshes back and forth like water in a bathtub for hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">Wind Setup on Lakes</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong>Wind setup</strong> (storm surge on lakes) happens when sustained wind pushes surface water leeward faster than return bottom currents can balance it. On broad shallow lakes (Erie, Pontchartrain, Okeechobee), leeward gauges can rise 2 to 6 feet higher than windward shores during gales.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">How to Read USGS Gauge Data</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every USGS National Water Information System (NWIS) station carries an 8-digit site code (such as <code className="font-mono text-cyan-300">02334430</code> below Buford Dam). Primary parameters include <strong>Gage height (ft)</strong>, <strong>Elevation above NGVD29 / NAVD88 datum (ft MSL)</strong>, and <strong>Discharge (cfs)</strong>. Never compare elevations without matching vertical datums.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-2">
            <h2 className="text-lg font-bold text-white">Fetch & Effective Wave Growth</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong>Fetch</strong> is the unobstructed over-water distance wind travels in one direction. Ten miles of open fetch in 18 mph wind builds nearly double the wave height of a half-mile sheltered cove at the exact same wind speed.
            </p>
          </div>
        </section>

        {/* Beaufort Scale Table */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>Beaufort Wind Scale for Small Watercraft</span>
            </h2>
            <a
              href="/guides/safe-wind-speeds-boating/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/guides/safe-wind-speeds-boating/');
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Read Full Safe Wind Speeds Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">Beaufort</th>
                  <th className="py-3 px-4 font-semibold">Knots</th>
                  <th className="py-3 px-4 font-semibold">Statute MPH</th>
                  <th className="py-3 px-4 font-semibold">Inland Wave</th>
                  <th className="py-3 px-4 font-semibold">Small-Boat Assessment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200 font-mono tabular-nums">
                {BEAUFORT_ROWS.map(row => (
                  <tr key={row.force} className="hover:bg-slate-800/40">
                    <td className="py-2.5 px-4 font-bold text-cyan-300">Force {row.force}</td>
                    <td className="py-2.5 px-4">{row.knots}</td>
                    <td className="py-2.5 px-4">{row.mph}</td>
                    <td className="py-2.5 px-4">{row.wave}</td>
                    <td className="py-2.5 px-4 font-sans text-slate-300">{row.craft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Waves className="w-4 h-4 text-cyan-400" />
              <span>Model Acre-Feet & Shoreline Displacement Live</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Test how vertical feet changes translate into gallons and beach width across U.S. lakes.
            </p>
          </div>
          <a
            href="/water-level-calculator/"
            onClick={e => {
              e.preventDefault();
              onNavigate('/water-level-calculator/');
            }}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-semibold shrink-0 transition-colors"
          >
            Open Water Level Calculator
          </a>
        </section>
      </div>
    </div>
  );
};
