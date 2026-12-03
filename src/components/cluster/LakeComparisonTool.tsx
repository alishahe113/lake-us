import React, { useState, useEffect } from 'react';
import { Scale, Waves, Ruler, Mountain, Compass, ArrowRight, Wind, Radio } from 'lucide-react';
import { LAKES_DATA, LAKES_BY_SLUG } from '../../data/lakes';
import { COMPARISON_PAIRS } from '../../data/guidesMeta';
import { Lake } from '../../types/lake';
import { getLakeWaterConditions } from '../../utils/waterConditions';

interface LakeComparisonToolProps {
  onNavigate: (path: string) => void;
  initialPairSlug?: string;
}

export const LakeComparisonTool: React.FC<LakeComparisonToolProps> = ({
  onNavigate,
  initialPairSlug,
}) => {
  const matchedPair = initialPairSlug
    ? COMPARISON_PAIRS.find(p => p.slug === initialPairSlug)
    : undefined;

  const [lake1Slug, setLake1Slug] = useState<string>(matchedPair?.lake1Slug || 'lake-tahoe-ca');
  const [lake2Slug, setLake2Slug] = useState<string>(matchedPair?.lake2Slug || 'crater-lake-or');
  const [lake3Slug, setLake3Slug] = useState<string>(matchedPair ? '' : 'lake-lanier-ga');

  useEffect(() => {
    if (matchedPair) {
      setLake1Slug(matchedPair.lake1Slug);
      setLake2Slug(matchedPair.lake2Slug);
      setLake3Slug('');
    } else if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const a = params.get('a');
      const b = params.get('b');
      if (a && LAKES_BY_SLUG.has(a)) setLake1Slug(a);
      if (b && LAKES_BY_SLUG.has(b)) setLake2Slug(b);
    }
  }, [initialPairSlug]);

  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const lake1 = LAKES_BY_SLUG.get(lake1Slug) || indexableLakes[0];
  const lake2 = LAKES_BY_SLUG.get(lake2Slug) || indexableLakes[1];
  const lake3 = lake3Slug ? LAKES_BY_SLUG.get(lake3Slug) : undefined;

  const comparedLakes = [lake1, lake2, lake3].filter((l): l is Lake => Boolean(l));

  const maxArea = Math.max(...comparedLakes.map(l => l.surfaceArea));
  const maxDepth = Math.max(...comparedLakes.map(l => l.maximumDepth));
  const maxElevation = Math.max(...comparedLakes.map(l => l.elevation));
  const maxShoreline = Math.max(...comparedLakes.map(l => l.shorelineLength));

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      {/* Header */}
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-mono text-amber-400">
            <Scale className="w-4 h-4" />
            <span className="uppercase tracking-wider">Comparative Hydrography</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {matchedPair ? matchedPair.title : 'US Lake Comparison Tool: Side-by-Side Analysis'}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            {matchedPair
              ? matchedPair.description
              : 'Directly compare surface area, bathymetric depths, water elevations, full pool departures, and live wind advisories side-by-side.'}
          </p>

          {/* Dedicated High-Intent Preset Comparison Links */}
          <div className="flex flex-wrap items-center gap-2 mt-5 text-xs">
            <span className="text-slate-400 font-medium">Featured Matchups:</span>
            {COMPARISON_PAIRS.map(pair => (
              <a
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/compare/${pair.slug}/`);
                }}
                className={`px-3 py-1.5 rounded-lg border transition-colors font-semibold ${
                  matchedPair?.slug === pair.slug
                    ? 'bg-cyan-500 text-slate-950 border-cyan-500'
                    : 'bg-slate-900 border-slate-800 text-cyan-300 hover:border-slate-700'
                }`}
              >
                {pair.shortLabel || pair.title}
              </a>
            ))}
          </div>

          {/* Selectors Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 p-4 bg-slate-900/90 border border-slate-800 rounded-2xl">
            <div>
              <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                Lake 1
              </label>
              <select
                value={lake1Slug}
                onChange={e => setLake1Slug(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {indexableLakes.map(l => (
                  <option key={l.slug} value={l.slug}>
                    {l.name} ({l.stateCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                Lake 2
              </label>
              <select
                value={lake2Slug}
                onChange={e => setLake2Slug(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                {indexableLakes.map(l => (
                  <option key={l.slug} value={l.slug}>
                    {l.name} ({l.stateCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
                Lake 3 (Optional)
              </label>
              <select
                value={lake3Slug}
                onChange={e => setLake3Slug(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500 cursor-pointer"
              >
                <option value="">None (Compare 2 Lakes)</option>
                {indexableLakes.map(l => (
                  <option key={l.slug} value={l.slug}>
                    {l.name} ({l.stateCode})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-10">
        {/* Lake Header Cards */}
        <div
          className={`grid grid-cols-1 ${
            comparedLakes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          } gap-6`}
        >
          {comparedLakes.map((lake, i) => (
            <div key={lake.slug} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="text-xs font-mono font-bold text-slate-400 mb-1">LAKE #{i + 1}</div>
              <h2 className="text-2xl font-bold text-white mb-1">{lake.name}</h2>
              <div className="text-xs text-cyan-400 mb-4">
                {lake.county ? `${lake.county} Co., ` : ''}
                {lake.state}
              </div>
              <div className="text-xs text-slate-300 mb-4 line-clamp-3">{lake.description}</div>
              <a
                href={`/lake/${lake.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/lake/${lake.slug}/`);
                }}
                className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>{lake.name} Telemetry &amp; Map</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Visual Metric Comparison Rows */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-8">
          {/* Surface Area */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-cyan-400 mb-3">
              <Waves className="w-4 h-4" />
              <span>Surface Area (Acres)</span>
            </div>
            <div className="space-y-3">
              {comparedLakes.map(lake => {
                const percent = Math.max(5, (lake.surfaceArea / maxArea) * 100);
                return (
                  <div key={lake.slug} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-white">{lake.name}</span>
                      <span className="font-mono tabular-nums text-cyan-300">
                        {lake.surfaceArea.toLocaleString()} acres
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Maximum Depth */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-blue-400 mb-3">
              <Ruler className="w-4 h-4" />
              <span>Maximum Depth (Feet)</span>
            </div>
            <div className="space-y-3">
              {comparedLakes.map(lake => {
                const percent = Math.max(5, (lake.maximumDepth / maxDepth) * 100);
                return (
                  <div key={lake.slug} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-white">{lake.name}</span>
                      <span className="font-mono tabular-nums text-blue-300">
                        {lake.maximumDepth.toLocaleString()} ft
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-blue-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Elevation */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-400 mb-3">
              <Mountain className="w-4 h-4" />
              <span>Full Pool Elevation (Feet MSL)</span>
            </div>
            <div className="space-y-3">
              {comparedLakes.map(lake => {
                const percent = Math.max(5, (lake.elevation / maxElevation) * 100);
                return (
                  <div key={lake.slug} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-white">{lake.name}</span>
                      <span className="font-mono tabular-nums text-emerald-300">
                        {lake.elevation.toLocaleString()} ft MSL
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shoreline */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-amber-400 mb-3">
              <Compass className="w-4 h-4" />
              <span>Shoreline Length (Miles)</span>
            </div>
            <div className="space-y-3">
              {comparedLakes.map(lake => {
                const percent = Math.max(5, (lake.shorelineLength / maxShoreline) * 100);
                return (
                  <div key={lake.slug} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-white">{lake.name}</span>
                      <span className="font-mono tabular-nums text-amber-300">
                        {lake.shorelineLength.toLocaleString()} miles
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Water Level & Pool Status Comparison */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-teal-400 mb-3">
              <Radio className="w-4 h-4 text-emerald-400" />
              <span>Water Level &amp; Pool Status Comparison</span>
            </div>
            <div
              className={`grid grid-cols-1 ${
                comparedLakes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              } gap-3`}
            >
              {comparedLakes.map(lake => {
                const cond = getLakeWaterConditions(lake);
                return (
                  <div key={lake.slug} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl">
                    <div className="text-xs font-bold text-white truncate">{lake.name}</div>
                    <div className="text-lg font-black text-cyan-400 font-mono tabular-nums mt-1">
                      {cond.currentLevel.toLocaleString(undefined, { minimumFractionDigits: 2 })} ft
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1 font-mono tabular-nums">
                      <span>Full Pool: {cond.fullPoolElevation.toLocaleString()} ft</span>
                      <span className={cond.levelDelta >= 0 ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                        {cond.levelDelta > 0 ? '+' : ''}
                        {cond.levelDelta.toFixed(2)} ft
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-mono text-slate-300">
                      {cond.levelStatus} · {cond.usgsStationId}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live Wind & Boating Safety Comparison */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-blue-400 mb-3">
              <Wind className="w-4 h-4 text-sky-400" />
              <span>Wind, Peak Gusts &amp; Small-Craft Safety</span>
            </div>
            <div
              className={`grid grid-cols-1 ${
                comparedLakes.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
              } gap-3`}
            >
              {comparedLakes.map(lake => {
                const cond = getLakeWaterConditions(lake);
                const advisoryHigh =
                  cond.boatingSafety.includes('Advisory') || cond.boatingSafety.includes('Hazardous');
                return (
                  <div key={lake.slug} className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl">
                    <div className="text-xs font-bold text-white truncate">{lake.name}</div>
                    <div className="text-lg font-black text-white font-mono tabular-nums mt-1">
                      {cond.windSpeedMph} <span className="text-xs font-sans font-normal text-slate-400">mph</span>{' '}
                      {cond.windDirectionCardinal}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5 font-mono tabular-nums">
                      Gusts: <strong className="text-slate-200">{cond.windGustMph} mph</strong> · Water:{' '}
                      <strong className="text-slate-200">{cond.waterTemperature}°F</strong>
                    </div>
                    <div
                      className={`text-xs mt-1.5 font-semibold ${
                        advisoryHigh ? 'text-amber-300' : 'text-emerald-300'
                      }`}
                    >
                      {cond.boatingSafety} ({cond.waveCondition})
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* All 10 Dedicated Comparison Directory Pages */}
        <section aria-labelledby="compare-directory-heading" className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 id="compare-directory-heading" className="text-lg font-bold text-white">
            All Head-to-Head Lake Comparison Reports ({COMPARISON_PAIRS.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {COMPARISON_PAIRS.map(pair => (
              <a
                key={pair.slug}
                href={`/compare/${pair.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/compare/${pair.slug}/`);
                }}
                className="p-4 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-colors flex items-center justify-between gap-3"
              >
                <div>
                  <div className="font-bold text-white">{pair.title}</div>
                  <div className="text-slate-400 mt-1 line-clamp-1">{pair.description}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

