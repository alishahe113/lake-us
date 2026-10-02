import React, { useState } from 'react';
import { Fish, MapPin, ArrowRight, Search, ShieldCheck } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';

interface LakeFishingGuideProps {
  onNavigate: (path: string) => void;
}

export const LakeFishingGuide: React.FC<LakeFishingGuideProps> = ({ onNavigate }) => {
  const [selectedSpecies, setSelectedSpecies] = useState<string>('All');

  const allSpecies = Array.from(
    new Set(LAKES_DATA.flatMap(l => l.fishSpecies))
  ).sort();

  const filteredLakes = LAKES_DATA.filter(l => {
    if (selectedSpecies !== 'All' && !l.fishSpecies.includes(selectedSpecies)) return false;
    return l.activities.includes('Fishing') || l.fishSpecies.length > 0;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Fish className="w-4 h-4" />
            <span className="uppercase tracking-wider">Angling Directory & Species Maps</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            US Lake Fishing Guide: Top Lakes by Game Fish Species
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
            Locate premier freshwater fisheries across the United States. Filter lakes by trophy striped bass, walleye, largemouth bass, trout, and crappie populations with public boat ramp access.
          </p>

          <div className="mt-6 max-w-sm">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
              Filter by Target Species
            </label>
            <select
              value={selectedSpecies}
              onChange={e => setSelectedSpecies(e.target.value)}
              className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-semibold focus:outline-none focus:border-cyan-500 cursor-pointer"
            >
              <option value="All">All Game Fish Species ({allSpecies.length})</option>
              {allSpecies.map(sp => (
                <option key={sp} value={sp}>{sp}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Found {filteredLakes.length} lakes {selectedSpecies !== 'All' ? `with ${selectedSpecies}` : 'with game fisheries'}</span>
          <span>Verified State Wildlife & DNR Data</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLakes.map(lake => (
            <div
              key={lake.slug}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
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
                      <span>{lake.county} Co., {lake.state}</span>
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {lake.surfaceArea.toLocaleString()} ac
                  </span>
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                    Verified Resident Fish Species:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {lake.fishSpecies.map(sp => (
                      <span
                        key={sp}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium border ${
                          selectedSpecies === sp
                            ? 'bg-cyan-600 text-white border-cyan-400'
                            : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-slate-400 pt-2 border-t border-slate-800">
                  <span>Public Boat Ramps: <strong>{lake.boatRamps.length}</strong></span>
                  <span className="mx-2">•</span>
                  <span>Marinas: <strong>{lake.marinas.length}</strong></span>
                </div>
              </div>

              <div className="mt-5">
                <a
                  href={`/lake/${lake.slug}/`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${lake.slug}/`); }}
                  className="w-full py-2 px-3 bg-slate-850 hover:bg-cyan-600 text-slate-200 hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Fishing Maps & Ramp Locations</span>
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
