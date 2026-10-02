import React from 'react';
import { Waves, ArrowRight, MapPin, Ruler, Mountain } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LargestLakesProps {
  onNavigate: (path: string) => void;
}

export const LargestLakes: React.FC<LargestLakesProps> = ({ onNavigate }) => {
  const sortedByArea = [...LAKES_DATA].sort((a, b) => b.surfaceArea - a.surfaceArea);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Waves className="w-4 h-4" />
            <span className="uppercase tracking-wider">US Hydrologic Rankings</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Largest Lakes in the United States by Surface Area
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Discover the most expansive freshwater seas, terminal saline basins, and multi-state reservoirs in the United States, ranked by official surface acreage.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="space-y-4">
          {sortedByArea.map((lake, index) => {
            const rank = index + 1;
            const sqMiles = (lake.surfaceArea / 640).toFixed(1);

            return (
              <div
                key={lake.slug}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-extrabold text-cyan-400 shrink-0 text-base">
                    #{rank}
                  </div>
                  <div className="space-y-1">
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
                    </div>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-500" />
                      <span>{lake.county} County, {lake.state}</span>
                    </p>
                    <p className="text-xs text-slate-300 max-w-2xl line-clamp-2 pt-1 leading-relaxed">
                      {lake.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800 shrink-0">
                  <div className="text-right">
                    <div className="text-xs text-slate-400">Surface Area</div>
                    <div className="text-lg sm:text-xl font-extrabold text-cyan-300">
                      {lake.surfaceArea.toLocaleString()} <span className="text-xs font-normal text-slate-400">acres</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{sqMiles} sq miles</div>
                  </div>

                  <a
                    href={`/lake/${lake.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                    className="p-3 bg-cyan-600/90 hover:bg-cyan-500 text-white rounded-xl transition-colors cursor-pointer shadow-md inline-flex items-center justify-center"
                    title={`View ${lake.name} map & hydrography`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
