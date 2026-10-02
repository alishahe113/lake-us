import React from 'react';
import { Tent, MapPin, ArrowRight, Trees } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LakeCampingGuideProps {
  onNavigate: (path: string) => void;
}

export const LakeCampingGuide: React.FC<LakeCampingGuideProps> = ({ onNavigate }) => {
  const campingLakes = LAKES_DATA.filter(l => l.activities.includes('Camping') || l.parks.length > 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-emerald-400">
            <Tent className="w-4 h-4" />
            <span className="uppercase tracking-wider">Lakeside Parks & Wilderness Campgrounds</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Camping Guide: Lakeside State Parks & Campgrounds
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Discover the finest waterfront tent sites, RV campgrounds, island wilderness camping, and state park recreation areas on lakes across the United States.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campingLakes.map(lake => (
            <div
              key={lake.slug}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/50 transition-all group"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    <a
                      href={`/lake/${lake.slug}/`}
                      onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                      className="hover:underline cursor-pointer"
                    >
                      {lake.name}
                    </a>
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{lake.state} • Elevation: {lake.elevation.toLocaleString()} ft</span>
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-slate-300">Parks & Campgrounds: </span>
                    <span className="text-slate-400">
                      {lake.parks.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Recreation: </span>
                    <span className="text-slate-400">
                      {lake.activities.join(', ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={`/lake/${lake.slug}/`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                  className="w-full py-2 px-3 bg-slate-850 hover:bg-emerald-600 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Campgrounds & Lake Map</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
