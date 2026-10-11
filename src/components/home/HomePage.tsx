import React, { useState } from 'react';
import {
  Search,
  Compass,
  Waves,
  Ruler,
  MapPin,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Fish,
  Anchor,
  Tent,
  HelpCircle,
  TrendingUp,
  Sparkles,
  Calculator,
  Info,
  BookOpen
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

  // Keep popular lakes unique from largest lakes to prevent duplicate blurbs
  const popularLakes = LAKES_DATA.filter(l => l.featured && l.slug !== 'lake-superior-mi').slice(0, 6);
  const largestLakes = [...LAKES_DATA].sort((a, b) => b.surfaceArea - a.surfaceArea).slice(0, 4);

  const searchResults = inlineSearch.trim()
    ? LAKES_DATA.filter(l =>
        l.name.toLowerCase().includes(inlineSearch.toLowerCase()) ||
        l.state.toLowerCase().includes(inlineSearch.toLowerCase()) ||
        l.county.toLowerCase().includes(inlineSearch.toLowerCase())
      ).slice(0, 5)
    : [];

  const homeFaqs = [
    {
      question: 'What is Lake Maps?',
      answer: 'Lake Maps (https://lake-maps.us/) is an authoritative, verified database and interactive cartographic platform covering freshwater lakes, glacial basins, and reservoirs across all 50 United States. We provide accurate coordinates, bathymetric depths, surface acreage, boat ramps, and public access points.'
    },
    {
      question: 'Where does the data on Lake Maps come from?',
      answer: 'All factual lake statistics are cross-referenced with official governmental sources, primarily the U.S. Geological Survey (USGS National Hydrography Dataset & NWIS gauges), the U.S. Army Corps of Engineers (USACE), NOAA Great Lakes Environmental Research Laboratory, and state fish and wildlife departments. Every record maintains verified source links and an audit timestamp. Review our Data Verification Methodology for full ingestion and QA documentation.'
    },
    {
      question: 'What is the deepest lake in the United States?',
      answer: 'Crater Lake in Oregon is the deepest lake in the United States, reaching an official depth of 1,949 feet (594 meters). It is followed by Lake Tahoe (1,645 feet) in California/Nevada, and Lake Chelan (1,486 feet) in Washington.'
    },
    {
      question: 'What is the largest lake in the United States?',
      answer: 'Lake Superior is the largest lake in the United States and the largest freshwater lake in the world by surface area, covering 31,700 square miles (over 20 million acres total; 13.18 million acres in U.S. waters). Lake Michigan is the largest lake located entirely within U.S. territory, covering 14.34 million acres (22,400 sq mi).'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-radial from-slate-900 via-slate-950 to-slate-950 pt-12 pb-20 sm:pt-16 sm:pb-24">
        
        {/* Glow ambient background accents */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-xs font-semibold text-cyan-300 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Authoritative US Lake Database & Interactive Cartography</span>
          </div>

          {/* Mandatory Primary H1 */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none">
            Lake Maps: Explore Lakes Across the United States
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Discover verified water level status, live wind conditions, bathymetric depths, surface areas, boat ramps, game fisheries, and interactive satellite maps across all 50 states.
          </p>

          {/* Large Lake Search Box */}
          <div className="max-w-2xl mx-auto relative pt-4">
            <div className="relative flex items-center shadow-2xl rounded-2xl bg-slate-900/90 border border-slate-700/80 p-2 focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
              <Search className="w-5 h-5 text-cyan-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search lake name, state, county, or city (e.g. Lake Tahoe, Georgia, Hall County)..."
                value={inlineSearch}
                onChange={e => setInlineSearch(e.target.value)}
                className="w-full bg-transparent px-3 py-2 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onOpenSearch}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-colors shrink-0 shadow-md cursor-pointer"
              >
                <span>Directory</span>
              </button>
            </div>

            {/* Instant search autocomplete dropdown */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50 text-left">
                {searchResults.map(lake => (
                  <a
                    key={lake.slug}
                    href={`/lake/${lake.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                    className="w-full px-4 py-3 hover:bg-slate-800 flex items-center justify-between border-b border-slate-800/80 last:border-b-0 text-left transition-colors cursor-pointer block"
                  >
                    <div>
                      <div className="font-bold text-white text-sm">{lake.name}</div>
                      <div className="text-xs text-slate-400">{lake.county} Co., {lake.state} • {lake.lakeType}</div>
                    </div>
                    <div className="text-right text-xs text-cyan-400 font-medium">
                      <div>{lake.surfaceArea.toLocaleString()} ac</div>
                      <div className="text-slate-400">{lake.maximumDepth} ft max</div>
                    </div>
                  </a>
                ))}
              </div>
            )}

            {/* Quick popular tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-400">
              <span className="font-medium text-slate-400">Popular:</span>
              <a
                href="/lake/lake-tahoe-ca/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake/lake-tahoe-ca/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                Lake Tahoe
              </a>
              <a
                href="/lake/lake-lanier-ga/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake/lake-lanier-ga/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                Lake Lanier
              </a>
              <a
                href="/lake/crater-lake-or/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake/crater-lake-or/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                Crater Lake
              </a>
              <a
                href="/lake/lake-mead-nv/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake/lake-mead-nv/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
              >
                Lake Mead
              </a>
              <a
                href="/lake/lake-superior-mi/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake/lake-superior-mi/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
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
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Database Scope & Scientific Coverage</span>
            </div>
            <h2 id="database-scope-title" className="text-xl sm:text-2xl font-bold text-white">
              The Authoritative United States Lake, Reservoir & Bathymetric Database
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Lake Maps catalogs over <strong>30,000 public freshwater lakes, alpine glacial tarns, recreational reservoirs, and terminal saline sinks</strong> across all 50 states. Built for anglers, boaters, hydrologists, and outdoor travelers, our directory unifies fragmented federal, state, and regional datasets into a verified, single-source-of-truth platform.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-white flex items-center gap-1.5 text-cyan-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Physical Hydrography</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Official maximum depth soundings, mean operating depths, conservation pool surface acreages, water storage in acre-feet, and normal pool elevations above sea level.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-white flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Public Water Access</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Documented public boat launch ramps, marina slip facilities, fuel availability, lakeside campgrounds, state parks, and navigation ordinances.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                <div className="font-semibold text-white flex items-center gap-1.5 text-purple-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Fisheries & Ecology</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Verified game fish assemblages (bass, walleye, trout, salmon, crappie), thermal stratification guidelines, and state wildlife department stocking records.
                </p>
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-400 flex flex-wrap items-center gap-3">
              <span className="text-slate-400">Source groundings:</span>
              <span className="text-slate-300">USGS National Hydrography Dataset (NHD)</span>
              <span>•</span>
              <span className="text-slate-300">U.S. Army Corps of Engineers (USACE)</span>
              <span>•</span>
              <span className="text-slate-300">NOAA GLERL</span>
              <span>•</span>
              <a
                href="/methodology/"
                onClick={(e) => { e.preventDefault(); onNavigate('/methodology/'); }}
                className="text-cyan-400 hover:underline font-semibold"
              >
                Read Data Verification Methodology →
              </a>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive US Lake Map */}
        <section aria-labelledby="us-map-title">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
                <Compass className="w-4 h-4" />
                <span>Interactive National GIS Map</span>
              </div>
              <h2 id="us-map-title" className="text-2xl sm:text-3xl font-bold text-white">
                Explore Lakes Across the United States
              </h2>
            </div>
            <a
              href="/lake-maps/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lake-maps/'); }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Open Fullscreen Map Explorer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-2 shadow-2xl">
            <USOverviewMap
              lakes={LAKES_DATA}
              onSelectLake={slug => onNavigate(`/lake/${slug}/`)}
              className="h-[440px] sm:h-[500px]"
            />
          </div>
        </section>

        {/* Section 2: Popular Lakes in the US */}
        <section aria-labelledby="popular-lakes-title">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                <TrendingUp className="w-4 h-4" />
                <span>Featured Destinations</span>
              </div>
              <h2 id="popular-lakes-title" className="text-2xl sm:text-3xl font-bold text-white">
                Popular US Lakes
              </h2>
            </div>
            <a
              href="/lakes/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View All Lakes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularLakes.map(lake => (
              <div
                key={lake.slug}
                className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <LakeImage
                      src={lake.image}
                      alt={lake.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-semibold text-cyan-300 border border-slate-700/80">
                      {lake.lakeType}
                    </div>
                    <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-semibold text-emerald-400 border border-emerald-700/80 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{getLakeWaterConditions(lake).levelStatus}</span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {lake.name}
                      </h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        <span>{lake.county} Co., {lake.state}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-800 text-center text-xs">
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase">Surface Area</div>
                        <div className="font-bold text-slate-200">{lake.surfaceArea.toLocaleString()} ac</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase">Max Depth</div>
                        <div className="font-bold text-slate-200">{lake.maximumDepth} ft</div>
                      </div>
                      <div>
                        <div className="text-slate-400 text-[10px] uppercase">Elevation</div>
                        <div className="font-bold text-slate-200">{lake.elevation.toLocaleString()} ft</div>
                      </div>
                    </div>

                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                      {lake.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <a
                    href={`/lake/${lake.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                    className="w-full py-2.5 px-3 bg-slate-850 hover:bg-cyan-600 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>View Map & Lake Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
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
                Detailed lake directories and interactive maps for all 50 US States
              </p>
            </div>
            <a
              href="/lakes/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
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
                onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${state.slug}/`); }}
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
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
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
              onClick={(e) => { e.preventDefault(); onNavigate('/largest-lakes/'); }}
              className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>View Full Rankings & Shared Notes</span>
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
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      #{idx + 1}
                    </span>
                    <span className="text-[11px] text-slate-400 truncate max-w-[150px]" title={lake.sharedRegionNote || lake.state}>
                      {lake.sharedRegionNote ? (lake.sharedRegionNote.includes('(') ? lake.sharedRegionNote.split('(')[0].trim() : lake.sharedRegionNote) : lake.state}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1">
                    {lake.name}
                  </h3>
                  <div className="text-lg font-extrabold text-cyan-300 mb-1">
                    {lake.surfaceArea.toLocaleString()}{' '}
                    <span className="text-xs font-normal text-slate-400">acres</span>
                  </div>
                  {lake.usSurfaceArea && lake.usSurfaceArea !== lake.surfaceArea ? (
                    <div className="text-[11px] text-cyan-400/90 font-medium mb-2">
                      U.S. Waters: {lake.usSurfaceArea.toLocaleString()} ac ({((lake.usSurfaceArea / lake.surfaceArea) * 100).toFixed(0)}%)
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-400 mb-2">
                      100% United States Waters
                    </div>
                  )}
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {lake.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800">
                  <a
                    href={`/lake/${lake.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>View Map & Depth</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Water Recreation & Hydrologic Calculators */}
        <section aria-labelledby="recreation-title">
          <h2 id="recreation-title" className="text-2xl font-bold text-white mb-6">
            Lake Recreation & Hydrologic Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a
              href="/water-level-calculator/"
              onClick={(e) => { e.preventDefault(); onNavigate('/water-level-calculator/'); }}
              className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-cyan-800/60 hover:border-cyan-400 transition-all cursor-pointer group shadow-lg shadow-cyan-950/30 block"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 mb-2">
                Water Level Calculator
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Calculate reservoir water volume departure in acre-feet, billions of gallons, and horizontal beach displacement.
              </p>
              <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
                Open Water Calculator →
              </span>
            </a>

            <a
              href="/lake-fishing/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lake-fishing/'); }}
              className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all cursor-pointer group block"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Fish className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 mb-2">
                Freshwater Fishing
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Explore lakes with verified game fish populations including striped bass, largemouth bass, walleye, salmon, and crappie.
              </p>
              <span className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
                Explore Fishing Lakes →
              </span>
            </a>

            <a
              href="/lake-boating/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lake-boating/'); }}
              className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group block"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 mb-2">
                Boating & Marinas
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Public boat ramps, full-service marinas, fuel docks, houseboating hubs, and wake regulations.
              </p>
              <span className="text-xs text-blue-400 font-semibold flex items-center gap-1">
                View Boating Ramps →
              </span>
            </a>

            <a
              href="/lake-camping/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lake-camping/'); }}
              className="bg-gradient-to-br from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group block"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Tent className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 mb-2">
                Lakeside Camping & Parks
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                State parks, national recreation areas, shoreline tent sites, and RV campgrounds along lakes across America.
              </p>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                Find Camping Lakes →
              </span>
            </a>
          </div>
        </section>

        {/* Section 6: Homepage Frequently Asked Questions */}
        <section aria-labelledby="home-faq-title" className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl">
          <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>US Lakes Knowledge Base</span>
          </div>

          <h2 id="home-faq-title" className="text-2xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {homeFaqs.map((faq) => (
              <details
                key={faq.question}
                open
                className="border border-slate-800 rounded-xl bg-slate-900/90 overflow-hidden group"
              >
                <summary className="list-none w-full py-4 px-5 font-semibold text-white flex items-center justify-between gap-4 hover:bg-slate-850 transition-colors cursor-pointer text-sm sm:text-base select-none">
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
                        onClick={(e) => { e.preventDefault(); onNavigate('/methodology/'); }}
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
