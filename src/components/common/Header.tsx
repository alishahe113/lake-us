import React, { useState } from 'react';
import {
  Compass,
  Search,
  MapPin,
  Waves,
  Scale,
  Menu,
  X,
  FileCode,
  ChevronDown,
  Fish,
  Anchor,
  Tent,
  Calculator
} from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  onOpenSitemap: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  onOpenSitemap,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [guidesDropdownOpen, setGuidesDropdownOpen] = useState(false);

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    setGuidesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNav('/')}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 p-0.5 shadow-lg shadow-cyan-950/50 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Waves className="w-5 h-5 text-cyan-400 group-hover:text-emerald-400 transition-colors" />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  Lake Maps
                </span>
                <span className="block text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                  US Lake Database
                </span>
              </div>
            </button>
          </div>

          {/* Search Trigger */}
          <div className="hidden md:flex flex-1 max-w-md mx-2">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full flex items-center justify-between px-3.5 py-1.5 text-sm bg-slate-900/80 hover:bg-slate-850 text-slate-400 hover:text-slate-200 border border-slate-700/80 rounded-lg shadow-inner transition-colors group cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-cyan-400 group-hover:text-cyan-300" />
                <span>Search 30,000+ US lakes, states, counties...</span>
              </span>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-slate-800 border border-slate-700 rounded shadow-xs">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-300">
            <button
              onClick={() => handleNav('/lake-maps/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5 cursor-pointer ${
                currentPath === '/lake-maps/' ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Map Explorer</span>
            </button>

            <button
              onClick={() => handleNav('/lakes/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5 cursor-pointer ${
                currentPath.startsWith('/lakes') ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Browse by State</span>
            </button>

            <button
              onClick={() => handleNav('/largest-lakes/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer ${
                currentPath === '/largest-lakes/' ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              Largest Lakes
            </button>

            <button
              onClick={() => handleNav('/deepest-lakes/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer ${
                currentPath === '/deepest-lakes/' ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              Deepest
            </button>

            {/* Guides Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setGuidesDropdownOpen(!guidesDropdownOpen)}
                className="px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Recreation</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {guidesDropdownOpen && (
                <div className="absolute top-full right-0 mt-1 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-xl py-1.5 z-50">
                  <button
                    onClick={() => handleNav('/lake-fishing/')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <Fish className="w-4 h-4 text-cyan-400" />
                    <span>Fishing Guide</span>
                  </button>
                  <button
                    onClick={() => handleNav('/lake-boating/')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <Anchor className="w-4 h-4 text-cyan-400" />
                    <span>Boating & Marinas</span>
                  </button>
                  <button
                    onClick={() => handleNav('/lake-camping/')}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2 cursor-pointer"
                  >
                    <Tent className="w-4 h-4 text-emerald-400" />
                    <span>Lakeside Camping</span>
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNav('/water-level-calculator/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5 cursor-pointer ${
                currentPath === '/water-level-calculator/' ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              <Calculator className="w-4 h-4 text-cyan-400" />
              <span>Water Calculator</span>
            </button>

            <button
              onClick={() => handleNav('/lake-comparisons/')}
              className={`px-3 py-1.5 rounded-md hover:text-white hover:bg-slate-800/60 transition-colors flex items-center gap-1.5 cursor-pointer ${
                currentPath === '/lake-comparisons/' ? 'text-cyan-400 bg-slate-850' : ''
              }`}
            >
              <Scale className="w-4 h-4 text-amber-400" />
              <span>Compare</span>
            </button>
          </nav>

          {/* Right Tools */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSitemap}
              title="Inspect Programmatic XML Sitemaps & Robots.txt"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg shadow-sm transition-colors cursor-pointer"
            >
              <FileCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>XML Sitemap</span>
            </button>

            {/* Mobile Search Button */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="md:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
              aria-label="Search lakes"
            >
              <Search className="w-5 h-5 text-cyan-400" />
            </button>

            {/* Mobile menu hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 pt-3 pb-6 space-y-2">
          <button
            onClick={() => handleNav('/lake-maps/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Interactive Map Explorer</span>
          </button>
          <button
            onClick={() => handleNav('/lakes/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Browse Lakes by 50 States</span>
          </button>
          <button
            onClick={() => handleNav('/largest-lakes/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium"
          >
            Largest US Lakes
          </button>
          <button
            onClick={() => handleNav('/deepest-lakes/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium"
          >
            Deepest US Lakes
          </button>
          <button
            onClick={() => handleNav('/water-level-calculator/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Calculator className="w-4 h-4 text-cyan-400" />
            <span>Water Level & Volume Calculator</span>
          </button>
          <button
            onClick={() => handleNav('/lake-comparisons/')}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Scale className="w-4 h-4 text-amber-400" />
            <span>Side-by-Side Comparison Tool</span>
          </button>
          <div className="pt-2 border-t border-slate-800/80">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold px-3 block mb-1">Recreation</span>
            <button
              onClick={() => handleNav('/lake-fishing/')}
              className="w-full text-left py-1.5 px-3 rounded-lg text-slate-300 hover:bg-slate-800 flex items-center gap-2 text-sm"
            >
              <Fish className="w-4 h-4 text-cyan-400" />
              <span>Fishing Guide</span>
            </button>
            <button
              onClick={() => handleNav('/lake-boating/')}
              className="w-full text-left py-1.5 px-3 rounded-lg text-slate-300 hover:bg-slate-800 flex items-center gap-2 text-sm"
            >
              <Anchor className="w-4 h-4 text-cyan-400" />
              <span>Boating & Ramps</span>
            </button>
            <button
              onClick={() => handleNav('/lake-camping/')}
              className="w-full text-left py-1.5 px-3 rounded-lg text-slate-300 hover:bg-slate-800 flex items-center gap-2 text-sm"
            >
              <Tent className="w-4 h-4 text-emerald-400" />
              <span>Lakeside Camping</span>
            </button>
          </div>
          <div className="pt-3 border-t border-slate-800/80">
            <button
              onClick={() => { onOpenSitemap(); setMobileMenuOpen(false); }}
              className="w-full py-2 text-center text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 rounded-lg flex items-center justify-center gap-1.5"
            >
              <FileCode className="w-3.5 h-3.5 text-cyan-400" />
              <span>XML Sitemap</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
