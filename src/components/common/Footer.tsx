import React from 'react';
import { Waves, ExternalLink, ShieldCheck, FileCode, CheckCircle2 } from 'lucide-react';
import { US_STATES } from '../../data/states';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenSeoAudit: () => void;
  onOpenSitemap: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenSeoAudit,
  onOpenSitemap,
}) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top brand & mission */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 p-0.5">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Waves className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Lake Maps
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Authoritative, verified US lake database and interactive mapping engine. Providing accurate hydrography, depths, surface areas, coordinates, and recreational facility directories across all 50 states.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> USGS & USACE Grounded
              </span>
              <span>•</span>
              <span>Updated 2026</span>
            </div>
          </div>

          {/* Core Lake Clusters */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Lake Research & Clusters
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="/lake-maps/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lake-maps/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  US Interactive Map Explorer
                </a>
              </li>
              <li>
                <a
                  href="/largest-lakes/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/largest-lakes/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Largest US Lakes by Surface Area
                </a>
              </li>
              <li>
                <a
                  href="/deepest-lakes/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/deepest-lakes/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Deepest US Lakes & Cryptodepressions
                </a>
              </li>
              <li>
                <a
                  href="/lake-comparisons/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lake-comparisons/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Side-by-Side Lake Comparison Tool
                </a>
              </li>
              <li>
                <a
                  href="/water-level-calculator/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/water-level-calculator/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer text-cyan-300 block"
                >
                  Lake Water Level & Storage Calculator
                </a>
              </li>
              <li>
                <a
                  href="/lakes/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Directory of All 50 States
                </a>
              </li>
            </ul>
          </div>

          {/* Recreation Guides */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Water Recreation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="/lake-fishing/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lake-fishing/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Freshwater Fishing & Game Species
                </a>
              </li>
              <li>
                <a
                  href="/lake-boating/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lake-boating/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Boating, Public Ramps & Marinas
                </a>
              </li>
              <li>
                <a
                  href="/lake-camping/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/lake-camping/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Lakeside Camping & State Parks
                </a>
              </li>
              <li>
                <a
                  href="/about/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/about/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  About the Lake Maps Database
                </a>
              </li>
              <li>
                <a
                  href="/contact/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/contact/'); }}
                  className="hover:text-cyan-400 transition-colors cursor-pointer block"
                >
                  Submit Lake Verification Data
                </a>
              </li>
            </ul>
          </div>

          {/* Technical SEO, Sitemaps & Sources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Technical SEO & Data Architecture
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={onOpenSeoAudit}
                  className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Live SEO Technical Auditor</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSitemap}
                  className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Programmatic XML Sitemaps Index</span>
                </button>
              </li>
              <li>
                <a
                  href="https://waterdata.usgs.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>USGS National Water Info System</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.usace.army.mil/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>U.S. Army Corps of Engineers</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.nps.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>National Park Service</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 50 States Internal Linking Grid */}
        <div className="py-8 border-b border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Browse Lakes by All 50 US States
            </h4>
            <a
              href="/lakes/"
              onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
              className="text-xs text-cyan-400 hover:underline cursor-pointer"
            >
              View Full State Directory →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-x-2 gap-y-1.5 text-[11px]">
            {US_STATES.map(state => (
              <a
                key={state.slug}
                href={`/lakes/${state.slug}/`}
                onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${state.slug}/`); }}
                className="text-left text-slate-400 hover:text-cyan-300 transition-colors truncate cursor-pointer py-0.5 block"
                title={`Explore lakes in ${state.name}`}
              >
                {state.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar & legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © {new Date().getFullYear()} Lake Maps (https://lake-maps.us/). All data verified through official USGS, USACE, and State DNR repositories.
          </div>
          <div className="flex items-center space-x-6">
            <a
              href="/privacy-policy/"
              onClick={(e) => { e.preventDefault(); onNavigate('/privacy-policy/'); }}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <a
              href="/terms/"
              onClick={(e) => { e.preventDefault(); onNavigate('/terms/'); }}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Terms of Use
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              sitemap.xml
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
