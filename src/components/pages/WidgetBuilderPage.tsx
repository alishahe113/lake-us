import React, { useState } from 'react';
import { Code2, Copy, Check, ExternalLink, Wind, Waves, ShieldAlert } from 'lucide-react';
import { LAKES_DATA, LAKES_BY_SLUG } from '../../data/lakes';
import { getLakeWaterConditions } from '../../utils/waterConditions';
import { BASE_CANONICAL_DOMAIN } from '../../utils/canonical';
import { Lake } from '../../types/lake';

interface WidgetBuilderPageProps {
  onNavigate: (path: string) => void;
}

export const WidgetBuilderPage: React.FC<WidgetBuilderPageProps> = ({ onNavigate }) => {
  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const [selectedSlug, setSelectedSlug] = useState<string>('lake-lanier-ga');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [copied, setCopied] = useState(false);

  const selectedLake = LAKES_BY_SLUG.get(selectedSlug) || indexableLakes[0];
  const widgetSrc = `${BASE_CANONICAL_DOMAIN}/widget/${selectedLake.slug}/?theme=${theme}`;
  const lakeHref = `${BASE_CANONICAL_DOMAIN}/lake/${selectedLake.slug}/`;

  const embedCode = `<iframe src="${widgetSrc}" title="${selectedLake.name} Water Level & Wind Conditions" width="100%" height="230" style="border:0;border-radius:12px;max-width:420px;overflow:hidden;" loading="lazy"></iframe>\n<p style="font-size:11px;margin-top:4px;font-family:sans-serif;"><a href="${lakeHref}" target="_blank" rel="noopener">${selectedLake.name} Water Level &amp; Wind Forecast</a> by Lake Maps</p>`;

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-10 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <Code2 className="w-4 h-4" />
            <span>Marinas, Yacht Clubs & Outfitters Embed</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Embed Live Lake Conditions on Your Website
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Add a lightweight water level, wind gust, and small-craft safety badge for any U.S. lake or Great Lakes harbor to your marina, guide service, or sailing club homepage—free, fast, and self-contained.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Configuration Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
          <h2 className="text-lg font-bold text-white">1. Configure Your Lake Widget</h2>

          <div>
            <label htmlFor="widget-lake-select" className="text-xs font-semibold text-slate-300 block mb-1.5">
              Select Water Body or Great Lakes Harbor
            </label>
            <select
              id="widget-lake-select"
              value={selectedLake.slug}
              onChange={e => setSelectedSlug(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              {indexableLakes.map(l => (
                <option key={l.slug} value={l.slug}>
                  {l.name} ({l.stateCode})
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-300 block mb-1.5">Surface Theme</span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  theme === 'dark' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                Obsidian Dark
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  theme === 'light' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                Lab Light
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-slate-300">2. Copy HTML Embed Snippet</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Embed HTML' : 'Copy Code'}</span>
              </button>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-200 overflow-x-auto whitespace-pre-wrap break-all">
              {embedCode}
            </pre>
          </div>
        </div>

        {/* Live Widget Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">Live Preview</h2>
            <a
              href={`/lake/${selectedLake.slug}/`}
              onClick={e => {
                e.preventDefault();
                onNavigate(`/lake/${selectedLake.slug}/`);
              }}
              className="text-xs text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Open Full {selectedLake.name} Page</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <EmbeddableWidgetCard lake={selectedLake} theme={theme} onNavigate={onNavigate} />

          <p className="text-xs text-slate-400 leading-relaxed">
            This standalone embed route (<code className="font-mono text-slate-300">/widget/{selectedLake.slug}/</code>) is intentionally marked <code className="font-mono text-slate-300">noindex</code> while providing visitors one-click access to the full bathymetry, boat ramp, and hourly forecast page.
          </p>
        </div>
      </div>
    </div>
  );
};

interface EmbeddableWidgetProps {
  lake: Lake;
  theme?: 'dark' | 'light';
  onNavigate?: (path: string) => void;
}

export const EmbeddableWidgetCard: React.FC<EmbeddableWidgetProps> = ({
  lake,
  theme = 'dark',
  onNavigate,
}) => {
  const cond = getLakeWaterConditions(lake);
  const isLight = theme === 'light';
  const advisoryHigh = cond.boatingSafety.includes('Advisory') || cond.boatingSafety.includes('Hazardous');

  return (
    <div
      className={`rounded-xl border p-4 max-w-[420px] ${
        isLight
          ? 'bg-white border-slate-200 text-slate-900'
          : 'bg-slate-900 border-slate-800 text-slate-100'
      }`}
    >
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-700/30">
        <div>
          <a
            href={`/lake/${lake.slug}/`}
            onClick={e => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate(`/lake/${lake.slug}/`);
              }
            }}
            className={`font-bold text-sm hover:underline block ${isLight ? 'text-slate-900' : 'text-white'}`}
          >
            {lake.name} ({lake.stateCode})
          </a>
          <span className={`text-[11px] font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            {cond.usgsStationId} · {cond.readingTimestamp}
          </span>
        </div>
        <span
          className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
            advisoryHigh
              ? isLight
                ? 'text-amber-700'
                : 'text-amber-400'
              : isLight
                ? 'text-emerald-700'
                : 'text-emerald-400'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>{cond.boatingSafety}</span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 py-3 font-mono tabular-nums">
        <div>
          <span className={`text-[11px] font-sans block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Water Level
          </span>
          <span className={`text-base font-bold ${isLight ? 'text-sky-700' : 'text-cyan-300'}`}>
            {cond.currentLevel.toFixed(1)} ft
          </span>
          <span className={`text-[10px] block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            {cond.levelDelta >= 0 ? '+' : ''}
            {cond.levelDelta.toFixed(1)} vs pool
          </span>
        </div>
        <div>
          <span className={`text-[11px] font-sans block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Wind / Gusts
          </span>
          <span className="text-base font-bold flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-cyan-500" />
            {cond.windSpeedMph}/{cond.windGustMph}
          </span>
          <span className={`text-[10px] block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            mph {cond.windDirectionCardinal}
          </span>
        </div>
        <div>
          <span className={`text-[11px] font-sans block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            Water Temp
          </span>
          <span className="text-base font-bold flex items-center gap-1">
            <Waves className="w-3.5 h-3.5 text-emerald-500" />
            {cond.waterTemperature}°F
          </span>
          <span className={`text-[10px] block ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
            {cond.waveCondition.split(' ')[0]}
          </span>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-700/30 flex items-center justify-between text-[11px]">
        <span className={isLight ? 'text-slate-500' : 'text-slate-400'}>Data via Lake Maps</span>
        <a
          href={`${BASE_CANONICAL_DOMAIN}/lake/${lake.slug}/`}
          target="_blank"
          rel="noopener"
          className={`font-semibold inline-flex items-center gap-1 hover:underline ${
            isLight ? 'text-sky-700' : 'text-cyan-400'
          }`}
        >
          <span>Full Forecast & Ramps</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};

export const EmbeddableWidgetView: React.FC<{ lake: Lake }> = ({ lake }) => {
  const isLight =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('theme') === 'light';

  return (
    <div className={`p-2 min-h-screen flex items-center justify-center ${isLight ? 'bg-transparent' : 'bg-[#07090E]'}`}>
      <EmbeddableWidgetCard lake={lake} theme={isLight ? 'light' : 'dark'} />
    </div>
  );
};
