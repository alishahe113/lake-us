import React, { useState } from 'react';
import {
  MapPin,
  Waves,
  Ruler,
  Mountain,
  Navigation,
  ExternalLink,
  Fish,
  Anchor,
  Tent,
  HelpCircle,
  ShieldCheck,
  CheckCircle,
  Share2,
  Calendar,
  Compass,
  ArrowRight,
  Info,
  Calculator
} from 'lucide-react';
import { Lake } from '../../types/lake';
import { LakeMap } from '../map/LakeMap';
import { LakeConditionsVisualizer } from './LakeConditionsVisualizer';
import { LAKES_BY_SLUG } from '../../data/lakes';
import { getCanonicalUrl } from '../../utils/canonical';
import { LakeImage } from '../common/LakeImage';

interface LakeDetailProps {
  lake: Lake;
  onNavigate: (path: string) => void;
}

export const LakeDetail: React.FC<LakeDetailProps> = ({ lake, onNavigate }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = () => {
    const url = getCanonicalUrl(`/lake/${lake.slug}/`);
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const nearbyLakeObjects = lake.nearbyLakes
    .map(slug => LAKES_BY_SLUG.get(slug))
    .filter((l): l is Lake => Boolean(l));

  // Imperial to Metric helpers
  const surfaceAreaSqKm = (lake.surfaceArea * 0.00404686).toFixed(1);
  const maxDepthMeters = (lake.maximumDepth * 0.3048).toFixed(1);
  const avgDepthMeters = lake.averageDepth ? (lake.averageDepth * 0.3048).toFixed(1) : null;
  const elevationMeters = (lake.elevation * 0.3048).toFixed(0);
  const shorelineKm = (lake.shorelineLength * 1.60934).toFixed(0);

  return (
    <article className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      
      {/* Hero Header Section */}
      <section className="relative border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-wrap items-center gap-2 mb-4 text-xs font-semibold text-cyan-400">
            <span className="px-2.5 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/80 uppercase tracking-wider">
              {lake.lakeType}
            </span>
            <span className="text-slate-600">•</span>
            <a
              href={`/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/`}
              onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/`); }}
              className="hover:underline text-slate-300 cursor-pointer"
            >
              {lake.state} Lakes
            </a>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">{lake.county} County</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              {/* Mandatory Single H1 matching programmatic SEO standard */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {lake.name}, {lake.state}: Map, Depth, Size & Information
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
                Comprehensive hydrographic guide to {lake.name} featuring verified USGS & USACE water statistics, interactive topographic mapping, shoreline facilities, boating ramps, and game fisheries.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-850 hover:bg-slate-800 border border-slate-700 rounded-xl shadow-md transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-cyan-400" />
                <span>{copiedLink ? 'Canonical Link Copied!' : 'Share Lake'}</span>
              </button>
              
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-xl shadow-md shadow-cyan-950 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Key Facts Stat Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Waves className="w-4 h-4 text-cyan-400" />
                <span>Surface Area</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {lake.surfaceArea.toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-400">acres</span>
              </div>
              <div className="text-[11px] text-slate-400">
                {surfaceAreaSqKm} km²
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Ruler className="w-4 h-4 text-blue-400" />
                <span>Max Depth</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {lake.maximumDepth}{' '}
                <span className="text-xs font-normal text-slate-400">feet</span>
              </div>
              <div className="text-[11px] text-slate-400">
                {maxDepthMeters} m
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Mountain className="w-4 h-4 text-emerald-400" />
                <span>Elevation</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {lake.elevation.toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-400">feet</span>
              </div>
              <div className="text-[11px] text-slate-400">
                {elevationMeters} m ASL
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Shoreline</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white">
                {lake.shorelineLength.toLocaleString()}{' '}
                <span className="text-xs font-normal text-slate-400">miles</span>
              </div>
              <div className="text-[11px] text-slate-400">
                {shorelineKm} km
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>Coordinates</span>
              </div>
              <div className="text-xs font-mono font-bold text-white truncate" title={`${lake.latitude}° N, ${lake.longitude}° W`}>
                {lake.latitude.toFixed(3)}°, {lake.longitude.toFixed(3)}°
              </div>
              <div className="text-[11px] text-slate-400">
                GPS WGS84
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>Verification</span>
              </div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Official Data
              </div>
              <div className="text-[11px] text-slate-400 truncate" title={lake.officialSource}>
                {lake.lastVerified}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Interactive Water Level Status & Wind Conditions Visualization */}
        <LakeConditionsVisualizer lake={lake} />

        {/* Quick Link to Water Level Calculator */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center shrink-0">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">Calculate Water Level & Volume Changes</span>
              <span className="text-slate-400">
                Model acre-feet storage loss, shoreline recession, and drought reserve projections for {lake.name}.
              </span>
            </div>
          </div>
          <a
            href="/water-level-calculator/"
            onClick={(e) => { e.preventDefault(); onNavigate('/water-level-calculator/'); }}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
          >
            <span>Open Calculator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left 2 Columns: Core Content */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* 1. Interactive Lake Map */}
            <section aria-labelledby="map-heading">
              <div className="flex items-center justify-between mb-4">
                <h2 id="map-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <Compass className="w-6 h-6 text-cyan-400" />
                  <span>Interactive Map of {lake.name}</span>
                </h2>
                <span className="text-xs text-slate-400 hidden sm:inline">
                  Scroll/pinch to zoom • Toggle Topo layers
                </span>
              </div>

              <LakeMap lake={lake} className="h-[420px] sm:h-[480px]" />
              
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Centroid Coordinates: <strong className="text-slate-200">{lake.latitude}° N, {lake.longitude}° W</strong></span>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <span>Open Directions in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </section>

            {/* 2. Where is [Lake Name]? */}
            <section aria-labelledby="location-heading" className="bg-slate-900/60 border border-slate-800/80 p-6 sm:p-8 rounded-2xl">
              <h2 id="location-heading" className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-emerald-400" />
                <span>Where is {lake.name}?</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {lake.name} is located in <strong>{lake.county} County</strong> in the state of <strong>{lake.state}</strong>, at geographical coordinates {lake.latitude.toFixed(4)}° North latitude and {Math.abs(lake.longitude).toFixed(4)}° West longitude. The water body lies at a surface elevation of approximately <strong>{lake.elevation.toLocaleString()} feet</strong> ({elevationMeters} meters) above mean sea level.
              </p>

              {/* Nearby Cities List */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Nearby Cities & Distances
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {lake.cities.map(city => (
                    <div key={city.name} className="bg-slate-850 p-3 rounded-xl border border-slate-750">
                      <div className="text-sm font-bold text-white">{city.name}</div>
                      <div className="text-xs text-cyan-400 font-medium">
                        {city.distanceMiles} miles away
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. About [Lake Name] */}
            <section aria-labelledby="about-heading" className="space-y-4">
              <h2 id="about-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Info className="w-6 h-6 text-cyan-400" />
                <span>About {lake.name}</span>
              </h2>

              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-xl group">
                <LakeImage
                  src={lake.image}
                  alt={lake.imageAlt || `${lake.name} scenic shoreline view`}
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                  <span className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700/80 text-cyan-300 font-medium">
                    {lake.lakeType} • {lake.waterBodyType}
                  </span>
                  <span className="text-[11px] text-slate-400 bg-slate-950/70 px-2 py-0.5 rounded">
                    Verified {lake.lastVerified}
                  </span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm sm:text-base space-y-4">
                <p>{lake.description}</p>
                {lake.hydrologicSystemNote && (
                  <div className="p-4 bg-cyan-950/40 border border-cyan-800/80 rounded-xl text-xs sm:text-sm text-cyan-200">
                    <p className="font-semibold text-white mb-1">Hydrologic System & Boundary Accounting:</p>
                    <p className="text-slate-300">{lake.hydrologicSystemNote}</p>
                  </div>
                )}
                <div className="p-4 bg-slate-900 border-l-4 border-cyan-500 rounded-r-xl text-xs sm:text-sm text-slate-300">
                  <p className="font-semibold text-white mb-1">Hydrographic Classification:</p>
                  <p>
                    {lake.name} is categorized as a <strong>{lake.waterBodyType}</strong>. Its designated primary authorized uses include {lake.primaryUses.join(', ')}.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Activities & Recreation */}
            <section aria-labelledby="activities-heading" className="space-y-6">
              <h2 id="activities-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Fish className="w-6 h-6 text-cyan-400" />
                <span>Activities & Recreation</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Fishing Card */}
                <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl">
                  <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-base mb-3">
                    <Fish className="w-5 h-5" />
                    <span>Sport Fishing</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-3">
                    {lake.name} is known for its resident game fish species. Common targets include:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {lake.fishSpecies.map(fish => (
                      <span key={fish} className="px-2.5 py-1 text-[11px] font-medium bg-slate-800 text-cyan-200 rounded-lg border border-slate-700">
                        {fish}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Boating & Watersports Card */}
                <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl">
                  <div className="flex items-center gap-2.5 text-blue-400 font-bold text-base mb-3">
                    <Anchor className="w-5 h-5" />
                    <span>Boating & Watersports</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-3">
                    Popular watercraft activities permitted across regulated channels:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {lake.activities.map(act => (
                      <span key={act} className="px-2.5 py-1 text-[11px] font-medium bg-slate-800 text-blue-200 rounded-lg border border-slate-700">
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Boat Ramps, Marinas & Parks */}
            <section aria-labelledby="facilities-heading" className="space-y-6">
              <h2 id="facilities-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Anchor className="w-6 h-6 text-emerald-400" />
                <span>Boat Ramps, Marinas & Public Parks</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                {/* Marinas */}
                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-cyan-400">
                    <Anchor className="w-4 h-4" /> Marinas ({lake.marinas.length})
                  </h3>
                  <ul className="space-y-1.5 text-slate-300">
                    {lake.marinas.length > 0 ? (
                      lake.marinas.map(m => (
                        <li key={m} className="flex items-start gap-1.5">
                          <span className="text-cyan-500">•</span>
                          <span>{m}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400 italic">Self-service shoreline access; nearest private marinas in adjacent county harbors.</li>
                    )}
                  </ul>
                </div>

                {/* Boat Ramps */}
                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-blue-400">
                    <Navigation className="w-4 h-4" /> Public Boat Launches ({lake.boatRamps.length})
                  </h3>
                  <ul className="space-y-1.5 text-slate-300">
                    {lake.boatRamps.length > 0 ? (
                      lake.boatRamps.map(r => (
                        <li key={r} className="flex items-start gap-1.5">
                          <span className="text-blue-500">•</span>
                          <span>{r}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400 italic">Primitive carry-in and unpaved kayak/canoe launch points available.</li>
                    )}
                  </ul>
                </div>

                {/* Parks */}
                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 text-emerald-400">
                    <Tent className="w-4 h-4" /> Parks & Recreation ({lake.parks.length})
                  </h3>
                  <ul className="space-y-1.5 text-slate-300">
                    {lake.parks.length > 0 ? (
                      lake.parks.map(p => (
                        <li key={p} className="flex items-start gap-1.5">
                          <span className="text-emerald-500">•</span>
                          <span>{p}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400 italic">Surrounding state forest and wildlife management areas open for dispersed recreation.</li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Boating Regulations & Navigation Safety */}
              <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-5 text-xs text-slate-300 space-y-3">
                <h4 className="font-bold text-white text-sm flex items-center gap-2 text-cyan-400">
                  <ShieldCheck className="w-4 h-4" /> Boating Safety, Wake Zones & Aquatic Regulations
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1.5">
                    <span className="font-semibold text-slate-200 block">• Speed & Wake Buffer Zones:</span>
                    <p className="text-slate-400 leading-relaxed">
                      A mandatory 100-to-200-foot no-wake zone is enforced around all public boat launches, designated swimming areas, private docks, and moored vessels. Vessel operators must maintain idle speed in narrow coves and bridge passes.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <span className="font-semibold text-slate-200 block">• Safety Gear & AIS Protocol:</span>
                    <p className="text-slate-400 leading-relaxed">
                      Coast Guard-approved Type I, II, or III PFDs are required for all vessel occupants. To prevent aquatic invasive species (quagga mussels, hydrilla), boaters must adhere to Clean, Drain, and Dry inspection procedures prior to launching.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Seasonal Sportfishing Calendar & Fish Movement */}
            <section aria-labelledby="fishing-season-heading" className="space-y-4">
              <h2 id="fishing-season-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Fish className="w-6 h-6 text-amber-400" />
                <span>Seasonal Fishing Patterns for {lake.name}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-emerald-400">
                    <span>Spring (March – May)</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/80">Pre-Spawn & Spawn</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Game fish move into sheltered secondary coves, shallow flats (4–12 ft depth), and creek mouths as surface temperatures climb into the 50s and 60s. Target submerged timber, riprap, and emerging vegetation with spinnerbaits, suspending jerkbaits, and soft plastics.
                  </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-amber-400">
                    <span>Summer (June – August)</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-amber-950/80 border border-amber-800/80">Thermocline & Main Basin</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Predators retreat to deep underwater humps, main river channel ledges, and thermocline layers (20–45 ft). Peak activity shifts to dawn, dusk, and night trolling. Use deep-diving crankbaits, spoons, drop-shots, and downrigger spreads.
                  </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-cyan-400">
                    <span>Autumn (Sept – November)</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/80">Fall Turnover & Feeding Blitz</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Cooling weather triggers lake turnover and intense schooling feeding. Bass, trout, and walleye push baitfish into primary points and pocket coves. Fast-moving topwater plugs, lipless crankbaits, and swimbaits produce explosive strikes.
                  </p>
                </div>

                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between font-bold text-blue-400">
                    <span>Winter (Dec – February)</span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-blue-950/80 border border-blue-800/80">Deep Suspension & Ice</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    Fish consolidate around deep wintering holes (40–80+ ft) or under safe solid ice on northern waterways. Slow finesse presentations—vertical jigging spoons, blade baits, and live bait rigs—dominate the cold-water season.
                  </p>
                </div>
              </div>
            </section>

            {/* 7. Detailed Lake Statistics Table */}
            <section aria-labelledby="stats-heading">
              <h2 id="stats-heading" className="text-xl sm:text-2xl font-bold text-white mb-4">
                {lake.name} Statistics & Hydrography
              </h2>
              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Measurement</th>
                      <th className="py-3 px-4 font-semibold">Imperial Value</th>
                      <th className="py-3 px-4 font-semibold">Metric Equivalent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-950/60 text-slate-300">
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">Surface Area</td>
                      <td className="py-2.5 px-4">{lake.surfaceArea.toLocaleString()} acres</td>
                      <td className="py-2.5 px-4">{surfaceAreaSqKm} km²</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">Maximum Depth</td>
                      <td className="py-2.5 px-4">{lake.maximumDepth} feet</td>
                      <td className="py-2.5 px-4">{maxDepthMeters} meters</td>
                    </tr>
                    {lake.averageDepth && (
                      <tr>
                        <td className="py-2.5 px-4 font-medium text-white">Average Depth</td>
                        <td className="py-2.5 px-4">{lake.averageDepth} feet</td>
                        <td className="py-2.5 px-4">{avgDepthMeters} meters</td>
                      </tr>
                    )}
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">Water Surface Elevation</td>
                      <td className="py-2.5 px-4">{lake.elevation.toLocaleString()} feet above sea level</td>
                      <td className="py-2.5 px-4">{elevationMeters} meters</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">Shoreline Length</td>
                      <td className="py-2.5 px-4">{lake.shorelineLength.toLocaleString()} miles</td>
                      <td className="py-2.5 px-4">{shorelineKm} km</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">Lake Classification</td>
                      <td className="py-2.5 px-4" colSpan={2}>{lake.lakeType} ({lake.waterBodyType})</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-white">GPS Coordinates</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300" colSpan={2}>
                        {lake.latitude.toFixed(4)}° N, {Math.abs(lake.longitude).toFixed(4)}° W
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 8. Frequently Asked Questions */}
            {lake.faqs && lake.faqs.length > 0 && (
              <section aria-labelledby="faq-heading" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-6 h-6 text-cyan-400" />
                    <span>Frequently Asked Questions about {lake.name}</span>
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">
                    {lake.faqs.length} verified answers
                  </span>
                </div>
                
                <div className="space-y-3">
                  {lake.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      open
                      className="border border-slate-800 rounded-xl bg-slate-900/70 overflow-hidden group"
                    >
                      <summary className="list-none w-full py-3.5 px-4 font-semibold text-white flex items-center justify-between gap-4 hover:bg-slate-850/60 transition-colors cursor-pointer select-none text-sm sm:text-base">
                        <span>{faq.question}</span>
                        <span className="text-cyan-400 text-lg font-mono group-open:hidden">+</span>
                        <span className="text-cyan-400 text-lg font-mono hidden group-open:inline">−</span>
                      </summary>
                      <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                        {faq.answer}
                        {faq.question.toLowerCase().includes('data') && (
                          <div className="mt-2 pt-2 border-t border-slate-800/40">
                            <a
                              href="/methodology/"
                              onClick={(e) => { e.preventDefault(); onNavigate('/methodology/'); }}
                              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium underline inline-flex items-center gap-1"
                            >
                              <span>Review Full Data Methodology & Verification Guidelines</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* 9. Official Source Attribution */}
            <section className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="font-semibold text-slate-200">Authoritative Data Source: </span>
                <span>{lake.officialSource}</span>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Last verified: {lake.lastVerified} • Record ID: {lake.id}
                </div>
              </div>
              <a
                href={lake.dataSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium shrink-0"
              >
                <span>View Official Source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </section>
          </div>

          {/* Right Sidebar: Nearby Lakes & Related Resources */}
          <div className="space-y-8">
            
            {/* Nearby Lakes in the Region */}
            {nearbyLakeObjects.length > 0 && (
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
                  <Waves className="w-4 h-4 text-cyan-400" />
                  <span>Nearby Lakes to Explore</span>
                </h3>
                <div className="space-y-3">
                  {nearbyLakeObjects.map(nearby => (
                    <a
                      key={nearby.slug}
                      href={`/lake/${nearby.slug}/`}
                      onClick={(e) => { e.preventDefault(); onNavigate(`/lake/${nearby.slug}/`); }}
                      className="w-full text-left p-3 rounded-xl bg-slate-950/60 hover:bg-slate-850 border border-slate-800 transition-colors group cursor-pointer block"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white group-hover:text-cyan-300">
                          {nearby.name}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                        <span>{nearby.state}</span>
                        <span>•</span>
                        <span>{nearby.surfaceArea.toLocaleString()} acres</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* State Hub Link Card */}
            <div className="bg-gradient-to-br from-slate-900 to-cyan-950/40 border border-slate-800 p-5 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-2">
                Explore More Lakes in {lake.state}
              </h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Discover the largest reservoirs, alpine tarns, public boat launches, and fishing regulations across {lake.state}.
              </p>
              <a
                href={`/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/`}
                onClick={(e) => { e.preventDefault(); onNavigate(`/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/`); }}
                className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold shadow-md transition-colors text-center cursor-pointer block"
              >
                View All {lake.state} Lakes →
              </a>
            </div>

            {/* Compare This Lake Widget */}
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-2">
                Compare {lake.name}
              </h3>
              <p className="text-xs text-slate-300 mb-3">
                See how {lake.name} measures up against Lake Tahoe, Lake Superior, or Lake Mead in surface acreage, depth, and volume.
              </p>
              <a
                href="/lake-comparisons/"
                onClick={(e) => { e.preventDefault(); onNavigate('/lake-comparisons/'); }}
                className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-750 text-cyan-300 border border-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer text-center block"
              >
                Launch Comparison Tool →
              </a>
            </div>

            {/* National Lake Guides & Hubs */}
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                <span>National Lake Guides</span>
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="/largest-lakes/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/largest-lakes/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Largest US Lakes by Size</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/deepest-lakes/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/deepest-lakes/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Deepest US Lakes</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/lake-boating/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/lake-boating/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>US Lake Boating Guide</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/lake-camping/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/lake-camping/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Lakeside Camping & Parks</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/lake-fishing/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/lake-fishing/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Freshwater Fishing Directory</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/water-level-calculator/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/water-level-calculator/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Water Level & Volume Calculator</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/lake-maps/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/lake-maps/'); }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1 transition-colors cursor-pointer"
                  >
                    <span>Interactive Map Explorer</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li className="pt-2 border-t border-slate-800">
                  <a
                    href="/lakes/"
                    onClick={(e) => { e.preventDefault(); onNavigate('/lakes/'); }}
                    className="text-cyan-400 hover:underline flex items-center justify-between font-semibold cursor-pointer"
                  >
                    <span>All 50 States Directory →</span>
                  </a>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </div>
    </article>
  );
};
