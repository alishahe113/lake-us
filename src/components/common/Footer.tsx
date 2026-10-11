import React from 'react';
import { Waves, ExternalLink, ShieldCheck, FileCode, CheckCircle2, Linkedin, Facebook } from 'lucide-react';

const PinterestIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.94-.1-2.39.02-3.42.13-.93.85-6.23.85-6.23s-.22-.44-.22-1.08c0-1.01.59-1.77 1.32-1.77.62 0 .92.47.92 1.03 0 .63-.4 1.56-.61 2.43-.17.73.37 1.32 1.09 1.32 1.31 0 2.32-1.38 2.32-3.37 0-1.76-1.27-2.99-3.08-2.99-2.09 0-3.32 1.57-3.32 3.19 0 .63.24 1.31.55 1.68.06.07.07.14.05.21-.06.24-.19.78-.22.89-.04.14-.12.17-.28.1-1.04-.48-1.69-2-1.69-3.21 0-2.61 1.9-5.01 5.48-5.01 2.88 0 5.11 2.05 5.11 4.79 0 2.86-1.8 5.16-4.3 5.16-.84 0-1.63-.44-1.9-.95l-.52 1.97c-.19.72-.7 1.63-1.04 2.18A12.02 12.02 0 0 0 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
  </svg>
);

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

            {/* Social Media Links */}
            <div className="pt-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                Connect With Us
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://www.linkedin.com/company/lakemapsus/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lake Maps on LinkedIn"
                  title="Follow Lake Maps on LinkedIn"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-[#0a66c2] border border-slate-800 hover:border-[#0a66c2] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/share/1Mf64gpYKu/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lake Maps on Facebook"
                  title="Follow Lake Maps on Facebook"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-[#1877f2] border border-slate-800 hover:border-[#1877f2] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://pin.it/7leule3s4"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Lake Maps on Pinterest"
                  title="Follow Lake Maps on Pinterest"
                  className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-[#e60023] border border-slate-800 hover:border-[#e60023] text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200 shadow-xs"
                >
                  <PinterestIcon className="w-4 h-4" />
                </a>
              </div>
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

          {/* Data Governance & Verification */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Data Governance & Sources
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="/methodology/"
                  onClick={(e) => { e.preventDefault(); onNavigate('/methodology/'); }}
                  className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Data Verification Methodology</span>
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>XML Sitemaps Index</span>
                </a>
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
                  href="https://www.glerl.noaa.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-white transition-colors"
                >
                  <span>NOAA GLERL Great Lakes</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regional Water Bodies & Directory Navigation */}
        <div className="py-8 border-b border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                United States Regional Hydrology Directory
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Explore comprehensive lake directories and interactive bathymetric maps across all 50 states.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <a
                href="/lakes/california/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/california/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                California
              </a>
              <a
                href="/lakes/michigan/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/michigan/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                Michigan
              </a>
              <a
                href="/lakes/texas/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/texas/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                Texas
              </a>
              <a
                href="/lakes/georgia/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/georgia/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                Georgia
              </a>
              <a
                href="/lakes/minnesota/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/minnesota/'); }}
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
              >
                Minnesota
              </a>
              <a
                href="/lakes/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
                className="px-3 py-1 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-300 hover:text-cyan-200 border border-cyan-800 font-semibold transition-colors"
              >
                View All 50 States →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar & legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4 border-t border-slate-900 mt-8">
          <div>
            © {new Date().getFullYear()} Lake Maps (https://lake-maps.us/). All data verified through official USGS, USACE, and State DNR repositories.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-3 pr-2 border-r border-slate-800">
              <a
                href="https://www.linkedin.com/company/lakemapsus/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="text-slate-400 hover:text-[#0a66c2] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.facebook.com/share/1Mf64gpYKu/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="text-slate-400 hover:text-[#1877f2] transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://pin.it/7leule3s4"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                title="Pinterest"
                className="text-slate-400 hover:text-[#e60023] transition-colors"
              >
                <PinterestIcon className="w-3.5 h-3.5" />
              </a>
            </div>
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
