import React from 'react';
import { Anchor, MapPin, ArrowRight, Waves } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LakeBoatingGuideProps {
  onNavigate: (path: string) => void;
}

export const LakeBoatingGuide: React.FC<LakeBoatingGuideProps> = ({ onNavigate }) => {
  const boatingLakes = LAKES_DATA.filter(l => l.boatRamps.length > 0 || l.marinas.length > 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-blue-400">
            <Anchor className="w-4 h-4" />
            <span className="uppercase tracking-wider">Watercraft Directory & Public Access</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Boating Guide: Public Ramps & Marina Infrastructure
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Find verified public boat launches, marinas, fuel docks, sailing clubs, and houseboating waterways across the United States.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {boatingLakes.map(lake => (
            <div
              key={lake.slug}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/50 transition-all group"
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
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
                    <span>{lake.state} • {lake.shorelineLength.toLocaleString()} mi shoreline</span>
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold text-slate-300">Marinas ({lake.marinas.length}): </span>
                    <span className="text-slate-400">
                      {lake.marinas.slice(0, 3).join(', ')}{lake.marinas.length > 3 ? ` +${lake.marinas.length - 3} more` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-slate-300">Public Boat Launches ({lake.boatRamps.length}): </span>
                    <span className="text-slate-400">
                      {lake.boatRamps.slice(0, 3).join(', ')}{lake.boatRamps.length > 3 ? ` +${lake.boatRamps.length - 3} more` : ''}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={`/lake/${lake.slug}/`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                  className="w-full py-2 px-3 bg-slate-850 hover:bg-blue-600 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Boating Facilities & Map</span>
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
