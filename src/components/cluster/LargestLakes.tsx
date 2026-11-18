import React, { useState } from 'react';
import { Waves, ArrowRight, MapPin, Ruler, Mountain, Info, ShieldCheck, ChevronDown, ExternalLink } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LargestLakesProps {
  onNavigate: (path: string) => void;
}

export const LargestLakes: React.FC<LargestLakesProps> = ({ onNavigate }) => {
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});

  const toggleNote = (slug: string) => {
    setExpandedNotes(prev => ({ ...prev, [slug]: !prev[slug] }));
  };

  const sortedByArea = [...LAKES_DATA]
    .filter(l => l.indexable && !l.isGreatLakesHarbor)
    .sort((a, b) => b.surfaceArea - a.surfaceArea);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Header Banner */}
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Waves className="w-4 h-4" />
            <span className="uppercase tracking-wider">US Hydrologic Rankings & Surface Acreage</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Largest Lakes in the United States by Surface Area
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-4xl leading-relaxed">
            Discover the most expansive freshwater inland seas, terminal saline basins, and multi-state reservoirs in the United States, ranked by official surface acreage with transparent accounting for international border waters and multi-state jurisdictions.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        
        {/* Accounting Standards & Methodology Callout */}
        <section aria-labelledby="accounting-standards-title" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-7 shadow-xl space-y-4">
          <div className="flex items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-base sm:text-lg">
              <Info className="w-5 h-5 shrink-0" />
              <h2 id="accounting-standards-title">How Shared Lakes & International Waters Are Counted</h2>
            </div>
            <a
              href="/methodology/"
              onClick={(e) => { e.preventDefault(); onNavigate('/methodology/'); }}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold underline flex items-center gap-1 shrink-0"
            >
              <span>Full Methodology</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="font-bold text-white text-xs uppercase tracking-wider text-cyan-300">
                1. Whole-Lake Basin Accounting
              </div>
              <p className="text-slate-400 text-xs">
                Acreage rankings for Laurentian Great Lakes (Superior, Huron, Erie, Ontario) represent the complete physical hydrologic basin as measured by NOAA and USGS, including Canadian waters. U.S.-only water area is explicitly broken down for each lake.
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="font-bold text-white text-xs uppercase tracking-wider text-emerald-300">
                2. Largest 100% U.S. Lake: Lake Michigan
              </div>
              <p className="text-slate-400 text-xs">
                Lake Michigan spans 14,336,000 acres (22,400 sq mi) and is bordered by Michigan, Wisconsin, Illinois, and Indiana. It is the single largest lake located entirely within United States territory.
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="font-bold text-white text-xs uppercase tracking-wider text-purple-300">
                3. The Michigan–Huron System
              </div>
              <p className="text-slate-400 text-xs">
                Hydrologically, Lake Michigan and Lake Huron are a single continuous body of water connected at the 5-mile-wide, 120-ft-deep Straits of Mackinac with an identical surface elevation (577 ft MSL). Combined, Lake Michigan–Huron covers 29,056,000 acres, making it the world’s largest lake by surface area.
              </p>
            </div>
          </div>
        </section>

        {/* Lake Rankings List */}
        <div className="space-y-4">
          {sortedByArea.map((lake, index) => {
            const rank = index + 1;
            const sqMiles = (lake.surfaceArea / 640).toLocaleString(undefined, { maximumFractionDigits: 1 });
            const isNoteExpanded = !!expandedNotes[lake.slug];
            const hasSharedSplit = lake.usSurfaceArea && lake.usSurfaceArea !== lake.surfaceArea;

            return (
              <div
                key={lake.slug}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 transition-all space-y-4 shadow-md"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-extrabold text-cyan-400 shrink-0 text-base">
                      #{rank}
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`/lake/${lake.slug}/`}
                          onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                          className="text-xl font-bold text-white hover:text-cyan-400 transition-colors cursor-pointer text-left"
                        >
                          {lake.name}
                        </a>
                        <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                          {lake.lakeType}
                        </span>
                        {lake.sharedRegionNote && (
                          <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-medium">
                            Multi-Jurisdiction / Border Water
                          </span>
                        )}
                      </div>

                      {/* Region and Border Labeling */}
                      <p className="text-xs text-slate-300 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="font-medium text-slate-200">
                          {lake.sharedRegionNote || `${lake.county} County, ${lake.state}`}
                        </span>
                      </p>

                      <p className="text-xs text-slate-400 max-w-2xl line-clamp-2 pt-0.5 leading-relaxed">
                        {lake.description}
                      </p>
                    </div>
                  </div>

                  {/* Acreage & Actions */}
                  <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800 shrink-0">
                    <div className="text-right">
                      <div className="text-xs text-slate-400">Total Basin Area</div>
                      <div className="text-lg sm:text-xl font-extrabold text-cyan-300">
                        {lake.surfaceArea.toLocaleString()} <span className="text-xs font-normal text-slate-400">acres</span>
                      </div>
                      <div className="text-[11px] text-slate-400">{sqMiles} sq miles</div>
                      
                      {hasSharedSplit && (
                        <div className="text-[11px] font-semibold text-emerald-400 mt-1">
                          U.S. Waters: {lake.usSurfaceArea?.toLocaleString()} ac ({((lake.usSurfaceArea! / lake.surfaceArea) * 100).toFixed(0)}%)
                        </div>
                      )}
                    </div>

                    <a
                      href={`/lake/${lake.slug}/`}
                      onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                      className="p-3 bg-cyan-600/90 hover:bg-cyan-500 text-white rounded-xl transition-colors cursor-pointer shadow-md inline-flex items-center justify-center shrink-0"
                      title={`View ${lake.name} map & hydrography`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Hydrologic System & Accounting Note Accordion if present */}
                {lake.hydrologicSystemNote && (
                  <div className="pt-2 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => toggleNote(lake.slug)}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{isNoteExpanded ? 'Hide' : 'View'} Jurisdiction & Hydrologic System Details</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isNoteExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {isNoteExpanded && (
                      <div className="mt-2.5 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-1">
                        <div className="font-semibold text-white">Boundary & Drainage Breakdown:</div>
                        <p>{lake.hydrologicSystemNote}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
