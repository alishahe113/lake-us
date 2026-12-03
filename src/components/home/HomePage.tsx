import React, { useState } from 'react';
import {
  Search,
  Compass,
  Ruler,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Fish,
  Anchor,
  Tent,
  HelpCircle,
  TrendingUp,
  Calculator,
  BookOpen,
  Code2
} from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { US_STATES } from '../../data/states';
import { USOverviewMap } from '../map/USOverviewMap';
import { getLakeWaterConditions } from '../../utils/waterConditions';
import { LakeImage } from '../common/LakeImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSearch }) => {
  const [inlineSearch, setInlineSearch] = useState('');

  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const largestLakes = [...indexableLakes]
    .filter(l => !l.isGreatLakesHarbor)
    .sort((a, b) => b.surfaceArea - a.surfaceArea)
    .slice(0, 4);
  const largestSlugs = new Set(largestLakes.map(l => l.slug));

  // Keep popular lakes strictly disjoint from largestLakes (e.g., no duplicate Lake Michigan/Superior)
  const popularLakes = indexableLakes
    .filter(l => l.featured && !l.isGreatLakesHarbor && !largestSlugs.has(l.slug))
    .slice(0, 6);

  const harborSample = indexableLakes.filter(l => l.isGreatLakesHarbor).slice(0, 6);

  const searchResults = inlineSearch.trim()
    ? indexableLakes
        .filter(
          l =>
            l.name.toLowerCase().includes(inlineSearch.toLowerCase()) ||
            l.state.toLowerCase().includes(inlineSearch.toLowerCase()) ||
            l.county.toLowerCase().includes(inlineSearch.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const homeFaqs = [
    {
      question: 'What is Lake Maps?',
      answer:
        'Lake Maps (https://lake-maps.us/) is a US hydrographic directory and interactive mapping platform covering major freshwater reservoirs, natural basins, Big Water lakes, and Great Lakes harbor sectors with documented gauges, bathymetric depths, wind gust advisories, and public boat ramps.',
    },
    {
      question: 'Where does the data on Lake Maps come from?',
      answer:
        'Metrics are sourced directly from U.S. Geological Survey (USGS NWIS gauges & NHD), the U.S. Army Corps of Engineers (USACE Civil Works districts), NOAA Great Lakes Environmental Research Laboratory (GLERL/CO-OPS), the Bureau of Reclamation (USBR), and state wildlife agencies. Every profile carries its station identifier, timestamp, and outbound agency link.',
    },
    {
      question: 'What is the deepest lake in the United States?',
      answer:
        'Crater Lake in Oregon is the deepest lake in the United States, reaching an official maximum depth of 1,949 feet (594 meters). It is followed by Lake Tahoe (1,645 feet) in California/Nevada, and Lake Chelan (1,486 feet) in Washington.',
    },
    {
      question: 'What is the largest lake in the United States?',
      answer:
        'By total whole-basin area, Lake Superior is the largest lake in North America at 20.29 million acres (31,700 sq mi), with 13.18 million acres in U.S. territory and 7.10 million acres in Ontario, Canada. Lake Michigan is the largest lake located 100% within U.S. borders at 14.34 million acres (22,400 sq mi).',
    },
  ];

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-radial from-slate-900 via-[#07090E] to-[#07090E] pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
            US Lake Water Levels · Marine Wind · Bathymetry
          </div>

          {/* Mandatory Primary H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Lake Maps: Explore Lakes Across the United States
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Inspect current water levels vs. full pool, gust-aware boating safety status, bathymetric depths, surface acreage, and public boat ramps across all 50 states.
          </p>

          {/* Large Lake Search Box */}
          <div className="max-w-2xl mx-auto relative pt-4">
            <div className="relative flex items-center shadow-2xl rounded-2xl bg-slate-900/90 border border-slate-700/80 p-2 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
              <Search className="w-5 h-5 text-cyan-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search lake or harbor name, state, or county (e.g. Lake Tahoe, Chicago, Hall County)..."
                value={inlineSearch}
                onChange={e => setInlineSearch(e.target.value)}
                className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onOpenSearch}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-colors shrink-0 shadow-md cursor-pointer"
              >
                <span>Full Search</span>
              </button>
            </div>

            {/* Instant search autocomplete dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50 text-left">
                {searchResults.map(lake => (
                  <a
                    key={lake.slug}
                    href={`/lake/${lake.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake/${lake.slug}/`);
                    }}
                    className="w-full px-4 py-3 hover:bg-slate-800 flex items-center justify-between border-b border-slate-800/80 last:border-b-0 text-left transition-colors cursor-pointer block"
                  >
                    <div>
                      <div className="font-bold text-white text-sm">{lake.name}</div>
                      <div className="text-xs text-slate-400">
                        {lake.county ? `${lake.county} Co., ` : ''}
                        {lake.state} · {lake.lakeType}
                      </div>
                    </div>
                    <div className="text-right text-xs text-cyan-400 font-mono tabular-nums font-medium">
                      <div>{lake.surfaceArea.toLocaleString()} ac</div>
                      <div className="text-slate-400">{lake.maximumDepth.toLocaleString()} ft max</div>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* Quick popular links */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4 text-xs text-slate-400">
              <span className="font-medium text-slate-400">Popular:</span>
              <a
                href="/lake/lake-tahoe-ca/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lake/lake-tahoe-ca/');
                }}
                className="hover:text-cyan-300 text-slate-200 underline decoration-slate-700 underline-offset-4 cursor-pointer"
              >
                Lake Tahoe
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/lake/lake-lanier-ga/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lake/lake-lanier-ga/');
                }}
                className="hover:text-cyan-300 text-slate-200 underline decoration-slate-700 underline-offset-4 cursor-pointer"
              >
                Lake Lanier
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/lake/crater-lake-or/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lake/crater-lake-or/');
                }}
                className="hover:text-cyan-300 text-slate-200 underline decoration-slate-700 underline-offset-4 cursor-pointer"
              >
                Crater Lake
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/lake/lake-mead-nv/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lake/lake-mead-nv/');
                }}
                className="hover:text-cyan-300 text-slate-200 underline decoration-slate-700 underline-offset-4 cursor-pointer"
              >
                Lake Mead
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="/lake/lake-superior-mi/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lake/lake-superior-mi/');
                }}
                className="hover:text-cyan-300 text-slate-200 underline decoration-slate-700 underline-offset-4 cursor-pointer"
              >
                Lake Superior
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-16">
        {/* Editorial Introduction: What the Database Covers */}
        <section aria-labelledby="database-scope-title" className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Database Scope & Gauge Coverage</span>
            </div>
            <h2 id="database-scope-title" className="text-xl sm:text-2xl font-bold text-white">
              US Lake Levels, Marine Wind Forecasts & Bathymetric Reference
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Lake Maps indexes profiled lakes, reservoirs, Big Water estuaries, and localized Great Lakes harbor sectors across all 50 states where gauge telemetry, bathymetric surveys, or documented public ramps exist. Every lake profile pairs physical geometry with wind gust thresholds and direct agency links.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Physical Hydrography</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Maximum depth soundings, conservation pool surface acreages, normal full pool elevations, storage in acre-feet, and 24-hour flow vs. level trend tracking.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Boat Ramps & Safety</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Gust-aware small-craft safety classifications, public launch ramp directories with Google Maps routing links, marina details, and aquatic invasive species (AIS) guidance.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-blue-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>Harbor & Guide Depth</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Localized Great Lakes city sector forecasts (Chicago, Cleveland, Put-in-Bay, Door County, Traverse City), reservoir pool guides, and hydrology explainers.
                </p>
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-400 flex flex-wrap items-center gap-3">
              <span>Primary sources:</span>
              <span className="text-slate-300">USGS NWIS</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-300">U.S. Army Corps of Engineers</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-300">NOAA GLERL & CO-OPS</span>
              <span aria-hidden="true">·</span>
              <a
                href="/methodology/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/methodology/');
                }}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Read Data Verification Methodology →
              </a>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive US Lake Map (distinct H2 vs H1) */}
        <section aria-labelledby="us-map-title">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-1">
                <Compass className="w-4 h-4" />
                <span>Interactive National GIS Map</span>
              </div>
              <h2 id="us-map-title" className="text-2xl sm:text-3xl font-bold text-white">
                National Lake Gauge & Map Explorer
              </h2>
            </div>
            <a
              href="/lake-maps/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-maps/');
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Filter by Region, Water Type or Near Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl">
            <USOverviewMap
              lakes={indexableLakes}
              onSelectLake={slug => onNavigate(`/lake/${slug}/`)}
              className="h-[440px] sm:h-[500px]"
            />
          </div>
        </section>

        {/* Section 2: Popular Lakes in the US (Disjoint from Largest Lakes) */}
        <section aria-labelledby="popular-lakes-title">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>Featured Destinations</span>
              </div>
              <h2 id="popular-lakes-title" className="text-2xl sm:text-3xl font-bold text-white">
                Popular US Lakes & Reservoirs
              </h2>
            </div>
            <a
              href="/lakes/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lakes/');
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Browse 50 States</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularLakes.map(lake => {
              const cond = getLakeWaterConditions(lake);
              return (
                <div
                  key={lake.slug}
                  className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-slate-950">
                      <LakeImage
                        src={lake.image}
                        alt={lake.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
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
                            className="hover:underline"
                          >
                            {lake.name}
                          </a>
                        </h3>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          <span>
                            {lake.county ? `${lake.county} Co., ` : ''}
                            {lake.state}
                          </span>
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center text-xs font-mono tabular-nums">
                        <div>
                          <div className="text-slate-400 text-[10px] font-sans uppercase">Surface Area</div>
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
                      className="w-full py-2.5 px-3 bg-slate-800/80 hover:bg-cyan-600 text-slate-100 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>{lake.name} Water Level &amp; Map</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Browse by State Grid */}
        <section aria-labelledby="browse-states-title" className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 id="browse-states-title" className="text-2xl font-bold text-white">
                Browse Lakes by State
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Lake level tables, wind conditions, and interactive maps across all 50 US states
              </p>
            </div>
            <a
              href="/lakes/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lakes/');
              }}
              className="text-xs text-cyan-400 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Explore All 50 States</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-2 text-xs">
            {US_STATES.map(state => (
              <a
                key={state.slug}
                href={`/lakes/${state.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/lakes/${state.slug}/`);
                }}
                className="p-2.5 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-left transition-colors flex items-center justify-between cursor-pointer group block"
              >
                <span className="truncate group-hover:text-cyan-300">{state.name}</span>
                <span className="text-[10px] font-mono text-slate-400 group-hover:text-cyan-400">{state.code}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Section 4: Largest Lakes Quick Ranking */}
        <section aria-labelledby="largest-title">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-1">
                <Ruler className="w-4 h-4" />
                <span>Surface Acreage Leaders</span>
              </div>
              <h2 id="largest-title" className="text-2xl sm:text-3xl font-bold text-white">
                Largest Lakes in the United States
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Whole-lake basin acreages shown. International border lakes include Canadian waters. Lake Michigan is the largest lake located 100% within U.S. territory.
              </p>
            </div>
            <a
              href="/largest-lakes/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/largest-lakes/');
              }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer shrink-0"
            >
              <span>Full Rankings &amp; Shared Notes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {largestLakes.map((lake, idx) => (
              <div
                key={lake.slug}
                className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-cyan-400">#{idx + 1}</span>
                    <span
                      className="text-[11px] text-slate-400 truncate max-w-[160px]"
                      title={lake.sharedRegionNote || lake.state}
                    >
                      {lake.sharedRegionNote
                        ? lake.sharedRegionNote.includes('(')
                          ? lake.sharedRegionNote.split('(')[0].trim()
                          : lake.sharedRegionNote
                        : lake.state}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">{lake.name}</h3>
                  <div className="text-lg font-extrabold text-cyan-300 mb-1 font-mono tabular-nums">
                    {lake.surfaceArea.toLocaleString()}{' '}
                    <span className="text-xs font-sans font-normal text-slate-400">acres</span>
                  </div>
                  {lake.usSurfaceArea && lake.usSurfaceArea !== lake.surfaceArea ? (
                    <div className="text-[11px] text-cyan-400/90 font-medium mb-2 font-mono tabular-nums">
                      U.S. Waters: {lake.usSurfaceArea.toLocaleString()} ac ({((lake.usSurfaceArea / lake.surfaceArea) * 100).toFixed(0)}%)
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 mb-2">100% United States Waters</div>
                  )}
                  <p className="text-xs text-slate-400 line-clamp-2">{lake.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800">
                  <a
                    href={`/lake/${lake.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake/${lake.slug}/`);
                    }}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>{lake.name} Depth &amp; Map</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4B: Great Lakes Harbor Sectors & Marine Guides */}
        <section aria-labelledby="harbors-guides-title" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 id="harbors-guides-title" className="text-lg font-bold text-white">
                Great Lakes Harbor Forecasts
              </h2>
              <a
                href="/guides/lake-michigan-wind-forecast-by-city/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/guides/lake-michigan-wind-forecast-by-city/');
                }}
                className="text-xs text-cyan-400 hover:underline font-semibold"
              >
                City Wind Guide →
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Jump directly to city-specific marine wind and nearshore forecast profiles across Lakes Michigan, Erie, and Ontario:
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {harborSample.map(h => {
                const hc = getLakeWaterConditions(h);
                return (
                  <a
                    key={h.slug}
                    href={`/lake/${h.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake/${h.slug}/`);
                    }}
                    className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-500/60 transition-colors block"
                  >
                    <div className="font-bold text-white truncate">{h.name.replace(/^Lake [A-Za-z]+ – /, '')}</div>
                    <div className="text-[11px] font-mono text-cyan-300 mt-0.5 tabular-nums">
                      {hc.windSpeedMph}/{hc.windGustMph} mph {hc.windDirectionCardinal}
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Water Level Guides, Glossary &amp; Hubs</h2>
                <a
                  href="/guides/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/guides/');
                  }}
                  className="text-xs text-cyan-400 hover:underline font-semibold"
                >
                  All 22 Guides →
                </a>
              </div>
              <div className="space-y-2 text-xs">
                <a
                  href="/lake-depth-charts/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lake-depth-charts/');
                  }}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-cyan-500/60 text-cyan-300 hover:text-cyan-200 font-semibold"
                >
                  <span>Lake Depth Charts &amp; Bathymetric Contour Profiles</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="/lakes-near-me/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lakes-near-me/');
                  }}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-cyan-300"
                >
                  <span>Lakes Near Me &amp; 20 US Metro City Distance Finders</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="/lakes-low-water-levels/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lakes-low-water-levels/');
                  }}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-cyan-300"
                >
                  <span>Low Water Levels &amp; Reservoir Drawdown Tracker</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href="/lake-water-temperature/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lake-water-temperature/');
                  }}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-cyan-300"
                >
                  <span>US Lake Water Temperature Map, Clarity &amp; Ice Dates</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
              <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                <a
                  href="/lake-water-quality/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lake-water-quality/');
                  }}
                  className="text-cyan-400 hover:underline"
                >
                  Water Clarity
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href="/lake-ice-on-ice-off-dates/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/lake-ice-on-ice-off-dates/');
                  }}
                  className="text-cyan-400 hover:underline"
                >
                  Ice-On / Ice-Off Dates
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href="/glossary/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/glossary/');
                  }}
                  className="text-cyan-400 hover:underline"
                >
                  Hydrology Glossary
                </a>
                <span className="text-slate-600">·</span>
                <a
                  href="/compare/"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate('/compare/');
                  }}
                  className="text-cyan-400 hover:underline"
                >
                  10 Comparisons
                </a>
              </div>
            </div>

            <a
              href="/lake-conditions-widget/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-conditions-widget/');
              }}
              className="flex items-center justify-between p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/60 hover:border-cyan-500 text-xs text-cyan-200 transition-colors"
            >
              <span className="flex items-center gap-2 font-semibold">
                <Code2 className="w-4 h-4 text-cyan-400" />
                Embed Live Lake Conditions on Your Marina or Club Site
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Section 5: Water Recreation & Hydrologic Calculators */}
        <section aria-labelledby="recreation-title">
          <h2 id="recreation-title" className="text-2xl font-bold text-white mb-6">
            Lake Recreation &amp; Hydrologic Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="/water-level-calculator/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/water-level-calculator/');
              }}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/60 transition-all cursor-pointer group block"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center mb-4">
                <Calculator className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-400 mb-2">
                Water Level Calculator
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Calculate reservoir volume departure in acre-feet, gallons, and horizontal shoreline displacement.
              </p>
              <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
                Open Calculator →
              </span>
            </a>

            <a
              href="/lake-fishing/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-fishing/');
              }}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/60 transition-all cursor-pointer group block"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center mb-4">
                <Fish className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-400 mb-2">
                Freshwater Fishing
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Explore lakes by game fish species including striped bass, largemouth bass, walleye, salmon, and crappie.
              </p>
              <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
                Explore Fishing Lakes →
              </span>
            </a>

            <a
              href="/lake-boating/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-boating/');
              }}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/60 transition-all cursor-pointer group block"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-950 border border-blue-800 text-blue-400 flex items-center justify-center mb-4">
                <Anchor className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-blue-400 mb-2">
                Boating &amp; Marinas
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Public boat ramps, full-service marinas, wind gust advisories, and inland wake rules.
              </p>
              <span className="text-xs text-blue-400 font-semibold flex items-center gap-1">
                View Boating Ramps →
              </span>
            </a>

            <a
              href="/lake-camping/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-camping/');
              }}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/60 transition-all cursor-pointer group block"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center mb-4">
                <Tent className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-emerald-400 mb-2">
                Lakeside Camping &amp; Parks
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                State parks, national recreation areas, shoreline tent sites, and RV campgrounds across America.
              </p>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                Find Camping Lakes →
              </span>
            </a>
          </div>
        </section>

        {/* Section 6: Homepage Frequently Asked Questions */}
        <section aria-labelledby="home-faq-title" className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>US Lakes Knowledge Base</span>
          </div>

          <h2 id="home-faq-title" className="text-2xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {homeFaqs.map(faq => (
              <details
                key={faq.question}
                open
                className="border border-slate-800 rounded-xl bg-slate-900/90 overflow-hidden group"
              >
                <summary className="list-none w-full py-4 px-5 font-semibold text-white flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors cursor-pointer text-sm sm:text-base select-none">
                  <span>{faq.question}</span>
                  <span className="text-cyan-400 text-lg font-mono group-open:hidden">+</span>
                  <span className="text-cyan-400 text-lg font-mono hidden group-open:inline">−</span>
                </summary>
                <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
                  {faq.answer}
                  {faq.question.includes('Where does the data') && (
                    <div className="mt-2.5">
                      <a
                        href="/methodology/"
                        onClick={e => {
                          e.preventDefault();
                          onNavigate('/methodology/');
                        }}
                        className="inline-flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline"
                      >
                        Read full Data Verification Methodology →
                      </a>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

