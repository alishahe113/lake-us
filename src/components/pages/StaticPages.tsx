import React, { useState } from 'react';
import { Search, Compass, AlertTriangle, ArrowRight, ShieldCheck, Mail, CheckCircle2 } from 'lucide-react';
import { US_STATES } from '../../data/states';

interface PageProps {
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const NotFoundPage: React.FC<PageProps> = ({ onNavigate, onOpenSearch }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mx-auto flex items-center justify-center">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          Lake Record Not Found (404)
        </h1>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          The requested lake or state URL does not exist or has been relocated in our hydrologic registry. We never redirect missing lake pages to the homepage to preserve canonical integrity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={onOpenSearch}
            className="w-full sm:w-auto px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search All Lakes</span>
          </button>
          
          <a
            href="/lakes/"
            onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Compass className="w-4 h-4 text-emerald-400" />
            <span>Browse 50 States</span>
          </a>

          <a
            href="/"
            onClick={(e) => { e.preventDefault(); onNavigate('/'); }}
            className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Return Home</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 text-xs text-left">
          <a
            href="/lakes-near-me/"
            onClick={(e) => { e.preventDefault(); onNavigate('/lakes-near-me/'); }}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 text-slate-200 hover:text-cyan-300 transition-colors"
          >
            <div className="font-semibold flex items-center justify-between">
              <span>Lakes Near Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
          <a
            href="/lake-depth-charts/"
            onClick={(e) => { e.preventDefault(); onNavigate('/lake-depth-charts/'); }}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 text-slate-200 hover:text-cyan-300 transition-colors"
          >
            <div className="font-semibold flex items-center justify-between">
              <span>Depth Charts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
          <a
            href="/lakes-low-water-levels/"
            onClick={(e) => { e.preventDefault(); onNavigate('/lakes-low-water-levels/'); }}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 text-slate-200 hover:text-cyan-300 transition-colors"
          >
            <div className="font-semibold flex items-center justify-between">
              <span>Low Water Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
          <a
            href="/water-level-calculator/"
            onClick={(e) => { e.preventDefault(); onNavigate('/water-level-calculator/'); }}
            className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 text-slate-200 hover:text-cyan-300 transition-colors"
          >
            <div className="font-semibold flex items-center justify-between">
              <span>Level Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>

        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500">
          Lake Maps Registry · HTTP 404 · robots: noindex
        </div>
      </div>
    </div>
  );
};

export const AboutPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="uppercase tracking-wider">About Lake Maps</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            About Lake Maps: US Lake Database &amp; Mapping Platform
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            Lake Maps (lake-maps.us) is an independent hydrologic reference platform and interactive mapping engine built for boaters, anglers, campers, researchers, and outdoor travelers throughout the United States.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8 text-sm text-slate-300 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">Our Data Verification Standards</h2>
          <p>
            Unlike automated thin scraper sites that mass-produce generic copy across unverified water bodies, Lake Maps focuses indexation on lakes, reservoirs, and harbor sectors with verifiable federal or state agency gauges, bathymetric surveys, or documented public boat ramps.
          </p>
          <p>Primary government data repositories and agency custodians include:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
            <li><strong>U.S. Geological Survey (USGS):</strong> National Hydrography Dataset (NHD) and NWIS stream/stage gauges.</li>
            <li><strong>U.S. Army Corps of Engineers (USACE):</strong> Civil Works reservoir elevations, full-pool acreages, dam operational records, and public boat ramp catalogs.</li>
            <li><strong>National Park Service (NPS) &amp; U.S. Forest Service (USFS):</strong> Public park boundaries, aquatic invasive species (AIS) inspection gates, camping facilities, and scenic lake preserves.</li>
            <li><strong>State Departments of Natural Resources &amp; Wildlife:</strong> Game fish species listings, stocking reports, and local boating ordinances.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">Zero-Fabrication Principle</h2>
          <p>
            We strictly enforce a <strong>Zero-Fabrication Policy</strong>. If maximum depth, water volume, or elevation cannot be corroborated from official USGS or governmental surveys, the field remains null or clearly marked as unverified. We never generate artificial statistics.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-white">Self-Referencing Programmatic Architecture</h2>
          <p>
            Lake Maps is engineered from the ground up for transparent SEO. Every single lake page produces its own unique, self-referencing canonical URL, Schema.org JSON-LD structured data, responsive interactive OpenStreetMap cartography, and validated XML sitemaps.
          </p>
        </section>
      </div>
    </div>
  );
};

export const ContactPage: React.FC<PageProps> = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-cyan-400">
            <Mail className="w-4 h-4" />
            <span className="uppercase tracking-wider">Editorial & Data Support</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Contact the Lake Maps Editorial Team
          </h1>

          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Have updated bathymetric data, newly constructed public boat ramps, or corrections from official state agencies? Send our GIS editorial team a note below.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {submitted ? (
          <div className="p-8 bg-emerald-950/40 border border-emerald-800 rounded-2xl text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">Verification Submission Received</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Thank you for contributing to the Lake Maps US repository. Our GIS team reviews all submissions against USGS & state data before updating records.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 p-6 sm:p-8 rounded-2xl space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Your Name</label>
              <input required type="text" placeholder="John Doe" className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Email Address</label>
              <input required type="email" placeholder="john@example.com" className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Lake Name & State</label>
              <input required type="text" placeholder="e.g. Lake Lanier, Georgia" className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Source / Verification Details</label>
              <textarea required rows={4} placeholder="Include USGS station ID, USACE link, or facility updates..." className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500" />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer shadow-md"
            >
              Submit Data Verification Notice
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white">Privacy Policy</h1>
        <p>Last updated: December 2026</p>
        <p>
          Lake Maps (<a href="/" className="text-cyan-400 hover:underline">https://lake-maps.us/</a>) respects your privacy. We do not sell, rent, or trade your personal information. Our mapping functions use client-side OpenStreetMap tiles without tracking cookies or advertising pixels.
        </p>
        <h2 className="text-xl font-bold text-white pt-4">Data Collection</h2>
        <p>
          We do not require user account registration to access lake coordinates, depths, maps, or guides. Anonymous web server access logs are retained strictly for security, load balancing, and performance monitoring.
        </p>
        <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-4 text-xs text-slate-400">
          <span>Explore our directory:</span>
          <a href="/lakes/" className="text-cyan-400 hover:underline">Browse All 50 States</a>
          <a href="/lake-maps/" className="text-cyan-400 hover:underline">National Map Explorer</a>
          <a href="/about/" className="text-cyan-400 hover:underline">About Us</a>
          <a href="/contact/" className="text-cyan-400 hover:underline">Contact Editorial Team</a>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 pt-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-white">Terms of Use</h1>
        <p>Last updated: December 2026</p>
        <p>
          By accessing Lake Maps (<a href="/" className="text-cyan-400 hover:underline">https://lake-maps.us/</a>), you agree to use our data responsibly. All hydrographic information, elevation gauges, coordinates, and depths are published for informational and recreational purposes.
        </p>
        <h2 className="text-xl font-bold text-white pt-4">Navigation Disclaimer</h2>
        <p>
          Lake Maps bathymetric charts and coordinates are not certified for commercial navigational or maritime pilotage. Always consult official NOAA and USACE nautical charts, local buoys, and state DNR markers when operating watercraft.
        </p>
        <div className="pt-6 border-t border-slate-800 flex flex-wrap gap-4 text-xs text-slate-400">
          <span>Explore our resources:</span>
          <a href="/lakes/" className="text-cyan-400 hover:underline">50 States Lake Directory</a>
          <a href="/largest-lakes/" className="text-cyan-400 hover:underline">Largest US Lakes</a>
          <a href="/deepest-lakes/" className="text-cyan-400 hover:underline">Deepest US Lakes</a>
          <a href="/contact/" className="text-cyan-400 hover:underline">Contact Editorial Team</a>
        </div>
      </div>
    </div>
  );
};
