import React, { useState, useEffect, useRef } from 'react';
import { Search, X, MapPin, ArrowRight, Waves, Fish } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { US_STATES } from '../../data/states';

interface LakeSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const LakeSearchModal: React.FC<LakeSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open if closed
          const btn = document.querySelector('button[aria-label="Search lakes"]') as HTMLButtonElement | null;
          btn?.click();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();

  const matchingLakes = trimmed
    ? LAKES_DATA.filter(l =>
        l.name.toLowerCase().includes(trimmed) ||
        l.county.toLowerCase().includes(trimmed) ||
        l.state.toLowerCase().includes(trimmed) ||
        l.fishSpecies.some(s => s.toLowerCase().includes(trimmed))
      ).slice(0, 8)
    : [];

  const matchingStates = trimmed
    ? US_STATES.filter(s =>
        s.name.toLowerCase().includes(trimmed) ||
        s.code.toLowerCase().includes(trimmed)
      ).slice(0, 4)
    : [];

  const handleSelect = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md">
      <div
        className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-slate-800">
          <Search className="w-5 h-5 text-cyan-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by lake name, state, county, or fish species..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {trimmed ? (
            <>
              {/* Matching States */}
              {matchingStates.length > 0 && (
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
                    States ({matchingStates.length})
                  </div>
                  <div className="space-y-1">
                    {matchingStates.map(state => (
                      <button
                        key={state.slug}
                        onClick={() => handleSelect(`/lakes/${state.slug}/`)}
                        className="w-full px-3 py-2 rounded-xl hover:bg-slate-800 text-left flex items-center justify-between text-xs sm:text-sm text-slate-200 hover:text-white transition-colors cursor-pointer group"
                      >
                        <span className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-emerald-400" />
                          <span className="font-semibold">{state.name}</span>
                          <span className="text-xs text-slate-400">({state.region} Region)</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Lakes */}
              {matchingLakes.length > 0 ? (
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
                    Lakes ({matchingLakes.length})
                  </div>
                  <div className="space-y-1">
                    {matchingLakes.map(lake => (
                      <button
                        key={lake.slug}
                        onClick={() => handleSelect(`/lake/${lake.slug}/`)}
                        className="w-full px-3 py-2.5 rounded-xl hover:bg-slate-800 text-left flex items-center justify-between text-xs sm:text-sm text-slate-200 hover:text-white transition-colors cursor-pointer group"
                      >
                        <div>
                          <div className="font-bold text-white group-hover:text-cyan-300">
                            {lake.name}
                          </div>
                          <div className="text-xs text-slate-400">
                            {lake.county ? `${lake.county} Co., ` : ''}{lake.state} • {lake.surfaceArea.toLocaleString()} acres
                          </div>
                        </div>
                        <div className="text-right text-xs">
                          <span className="text-cyan-400 font-mono">{lake.maximumDepth} ft max</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 ml-2 inline-block" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : matchingStates.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs sm:text-sm">
                  No lakes found matching "{query}". Try searching by state or another term.
                </div>
              ) : null}
            </>
          ) : (
            <div className="space-y-4 py-2">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
                Suggested Lakes
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {LAKES_DATA.slice(0, 6).map(lake => (
                  <button
                    key={lake.slug}
                    onClick={() => handleSelect(`/lake/${lake.slug}/`)}
                    className="p-3 bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 rounded-xl text-left transition-colors cursor-pointer group"
                  >
                    <div className="font-semibold text-white group-hover:text-cyan-300 text-xs sm:text-sm">
                      {lake.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {lake.state} • {lake.surfaceArea.toLocaleString()} ac
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Press <kbd className="px-1 py-0.5 bg-slate-800 rounded text-slate-300 font-mono">ESC</kbd> to close</span>
          <span>Lake Maps Live Registry</span>
        </div>
      </div>
    </div>
  );
};
