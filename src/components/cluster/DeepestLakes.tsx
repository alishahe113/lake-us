import React from 'react';
import { Ruler, ArrowRight, MapPin, Mountain } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface DeepestLakesProps {
  onNavigate: (path: string) => void;
}

export const DeepestLakes: React.FC<DeepestLakesProps> = ({ onNavigate }) => {
  const sortedByDepth = [...LAKES_DATA]
    .filter(l => l.indexable && !l.isGreatLakesHarbor)
    .sort((a, b) => b.maximumDepth - a.maximumDepth);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-blue-400">
            <Ruler className="w-4 h-4" />
            <span className="uppercase tracking-wider">Bathymetric Rankings</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Deepest Lakes in the United States: Verified Bathymetry
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            From volcanic calderas in Oregon to glacier-carved mountain fjords in Washington and Idaho, discover the deepest bodies of fresh water in the United States.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="space-y-4">
          {sortedByDepth.map((lake, index) => {
            const rank = index + 1;
            const depthMeters = (lake.maximumDepth * 0.3048).toFixed(1);

            return (
              <div
                key={lake.slug}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 sm:p-6 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-extrabold text-blue-400 shrink-0 text-base">
                    #{rank}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`/lake/${lake.slug}/`}
                        onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                        className="text-xl font-bold text-white hover:text-blue-400 transition-colors cursor-pointer text-left"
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
                    <div className="text-xs text-slate-400">Max Depth</div>
                    <div className="text-lg sm:text-xl font-extrabold text-blue-300">
                      {lake.maximumDepth.toLocaleString()} <span className="text-xs font-normal text-slate-400">feet</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{depthMeters} meters</div>
                  </div>

                  <a
                    href={`/lake/${lake.slug}/`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                    className="p-3 bg-blue-600/90 hover:bg-blue-500 text-white rounded-xl transition-colors cursor-pointer shadow-md inline-flex items-center justify-center"
                    title={`View ${lake.name} depth profile & map`}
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
