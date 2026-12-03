import React, { useState } from 'react';
import {
  Compass,
  Search,
  MapPin,
  Waves,
  Scale,
  Menu,
  X,
  ChevronDown,
  Fish,
  Anchor,
  Tent,
  Calculator,
  BookOpen,
  Code2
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
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const handleNav = (path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    onNavigate(path);
    setMobileMenuOpen(false);
    setResourcesOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#07090E]/95 backdrop-blur-md border-b border-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={e => handleNav('/', e)}
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Waves className="w-5 h-5 text-cyan-400 shrink-0" />
            <span>Lake Maps</span>
          </a>

          {/* Zone 2: Concise Single-Line Navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
            <a
              href="/lake-maps/"
              onClick={e => handleNav('/lake-maps/', e)}
              className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
                currentPath === '/lake-maps/' ? 'text-cyan-400' : ''
              }`}
            >
              Lake Levels
            </a>

            <a
              href="/lakes/"
              onClick={e => handleNav('/lakes/', e)}
              className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
                currentPath.startsWith('/lakes') ? 'text-cyan-400' : ''
              }`}
            >
              50 States
            </a>

            <a
              href="/guides/"
              onClick={e => handleNav('/guides/', e)}
              className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
                currentPath.startsWith('/guides') ? 'text-cyan-400' : ''
              }`}
            >
              Guides
            </a>

            <a
              href="/lake-comparisons/"
              onClick={e => handleNav('/lake-comparisons/', e)}
              className={`whitespace-nowrap shrink-0 hover:text-white transition-colors cursor-pointer ${
                currentPath.startsWith('/lake-comparisons') || currentPath.startsWith('/compare')
                  ? 'text-cyan-400'
                  : ''
              }`}
            >
              Compare
            </a>

            {/* Tools & Recreation Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setResourcesOpen(!resourcesOpen)}
                className="whitespace-nowrap shrink-0 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {resourcesOpen && (
                <div className="absolute top-full right-0 mt-2 w-60 bg-slate-900 border border-slate-800 rounded-xl shadow-xl py-1.5 z-50">
                  <a
                    href="/lake-depth-charts/"
                    onClick={e => handleNav('/lake-depth-charts/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-cyan-300 hover:text-white hover:bg-slate-800 block font-semibold"
                  >
                    Lake Depth Charts &amp; Contours
                  </a>
                  <a
                    href="/lakes-near-me/"
                    onClick={e => handleNav('/lakes-near-me/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Lakes Near Me Finder
                  </a>
                  <a
                    href="/lakes-low-water-levels/"
                    onClick={e => handleNav('/lakes-low-water-levels/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Low Water Levels Tracker
                  </a>
                  <a
                    href="/lake-water-temperature/"
                    onClick={e => handleNav('/lake-water-temperature/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Water Temperature Map
                  </a>
                  <a
                    href="/lake-water-quality/"
                    onClick={e => handleNav('/lake-water-quality/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Water Clarity &amp; Quality
                  </a>
                  <a
                    href="/lake-ice-on-ice-off-dates/"
                    onClick={e => handleNav('/lake-ice-on-ice-off-dates/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Ice-On &amp; Ice-Out Dates
                  </a>
                  <div className="my-1 border-t border-slate-800" />
                  <a
                    href="/largest-lakes/"
                    onClick={e => handleNav('/largest-lakes/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Largest US Lakes
                  </a>
                  <a
                    href="/deepest-lakes/"
                    onClick={e => handleNav('/deepest-lakes/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 block"
                  >
                    Deepest US Lakes
                  </a>
                  <a
                    href="/glossary/"
                    onClick={e => handleNav('/glossary/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Hydrology Glossary</span>
                  </a>
                  <a
                    href="/water-level-calculator/"
                    onClick={e => handleNav('/water-level-calculator/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Calculator className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Water Level Calculator</span>
                  </a>
                  <a
                    href="/lake-conditions-widget/"
                    onClick={e => handleNav('/lake-conditions-widget/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Embed Conditions Widget</span>
                  </a>
                  <div className="my-1 border-t border-slate-800" />
                  <a
                    href="/lake-fishing/"
                    onClick={e => handleNav('/lake-fishing/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Fish className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Fishing Directory</span>
                  </a>
                  <a
                    href="/lake-boating/"
                    onClick={e => handleNav('/lake-boating/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Anchor className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Boating &amp; Marinas</span>
                  </a>
                  <a
                    href="/lake-camping/"
                    onClick={e => handleNav('/lake-camping/', e)}
                    className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 flex items-center gap-2"
                  >
                    <Tent className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Lakeside Camping</span>
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Zone 3: Primary Action (Search) + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span>Search Lakes</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              className="sm:hidden p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
              aria-label="Search lakes"
            >
              <Search className="w-5 h-5 text-cyan-400" />
            </button>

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
        <div className="lg:hidden border-t border-slate-800 bg-[#07090E] px-4 pt-3 pb-6 space-y-2">
          <a
            href="/lake-maps/"
            onClick={e => handleNav('/lake-maps/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Compass className="w-4 h-4 text-cyan-400" />
            <span>Lake Levels &amp; Map Explorer</span>
          </a>
          <a
            href="/lake-depth-charts/"
            onClick={e => handleNav('/lake-depth-charts/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-cyan-300 hover:bg-slate-800 text-sm font-medium block"
          >
            Lake Depth Charts
          </a>
          <a
            href="/lakes-near-me/"
            onClick={e => handleNav('/lakes-near-me/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Lakes Near Me
          </a>
          <a
            href="/lakes-low-water-levels/"
            onClick={e => handleNav('/lakes-low-water-levels/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Low Water Levels
          </a>
          <a
            href="/lake-water-temperature/"
            onClick={e => handleNav('/lake-water-temperature/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Water Temperature Map
          </a>
          <a
            href="/lakes/"
            onClick={e => handleNav('/lakes/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <MapPin className="w-4 h-4 text-emerald-400" />
            <span>Browse Lakes by 50 States</span>
          </a>
          <a
            href="/guides/"
            onClick={e => handleNav('/guides/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>Water Level &amp; Wind Guides (22)</span>
          </a>
          <a
            href="/glossary/"
            onClick={e => handleNav('/glossary/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Hydrology Glossary
          </a>
          <a
            href="/largest-lakes/"
            onClick={e => handleNav('/largest-lakes/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Largest US Lakes
          </a>
          <a
            href="/deepest-lakes/"
            onClick={e => handleNav('/deepest-lakes/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 text-sm font-medium block"
          >
            Deepest US Lakes
          </a>
          <a
            href="/water-level-calculator/"
            onClick={e => handleNav('/water-level-calculator/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Calculator className="w-4 h-4 text-cyan-400" />
            <span>Water Level Calculator</span>
          </a>
          <a
            href="/lake-comparisons/"
            onClick={e => handleNav('/lake-comparisons/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-slate-200 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Scale className="w-4 h-4 text-amber-400" />
            <span>Compare Lakes</span>
          </a>
          <a
            href="/lake-conditions-widget/"
            onClick={e => handleNav('/lake-conditions-widget/', e)}
            className="w-full text-left py-2 px-3 rounded-lg text-cyan-300 hover:bg-slate-800 flex items-center gap-2 text-sm font-medium"
          >
            <Code2 className="w-4 h-4 text-cyan-400" />
            <span>Embed Widget</span>
          </a>
        </div>
      )}
    </header>
  );
};

