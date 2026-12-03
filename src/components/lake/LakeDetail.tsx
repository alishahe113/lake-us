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
  Share2,
  Compass,
  ArrowRight,
  Info,
  Calculator,
  Code2,
  BookOpen
} from 'lucide-react';
import { Lake } from '../../types/lake';
import { LakeMap } from '../map/LakeMap';
import { LakeConditionsVisualizer } from './LakeConditionsVisualizer';
import { BathymetricDepthChart } from './BathymetricDepthChart';
import { LAKES_DATA } from '../../data/lakes';
import { getCanonicalUrl } from '../../utils/canonical';
import { LakeImage } from '../common/LakeImage';
import { getLakeWaterConditions, getNearestLakes } from '../../utils/waterConditions';

interface LakeDetailProps {
  lake: Lake;
  onNavigate: (path: string) => void;
}

/**
 * Generates climate-, region-, and hydrology-accurate seasonal fishing patterns
 * so southern reservoirs never display northern ice-fishing templates and
 * deep non-freezing alpine lakes stay factually accurate.
 */
function getSeasonalFishingPatterns(lake: Lake) {
  const isGreatLakes =
    lake.isGreatLakesHarbor ||
    ['lake-superior-mi', 'lake-michigan-il', 'lake-erie-oh', 'lake-huron-mi', 'lake-ontario-ny'].includes(lake.slug);
  const nonFreezingDeep = ['lake-tahoe-ca', 'crater-lake-or', 'lake-chelan-wa'].includes(lake.slug);
  const isSouthernWarmWater = lake.latitude < 37.5 && lake.elevation < 2500;
  const isShallowTidalOrMarsh = lake.maximumDepth <= 35 && lake.latitude < 33;

  if (isGreatLakes) {
    const primaryFish = lake.fishSpecies.slice(0, 3).join(', ') || 'salmon and lake trout';
    const primaryMarina = lake.marinas[0] || lake.name;
    const primaryRamp = lake.boatRamps[0] || `${lake.state} public launch`;
    const cityLabel = lake.cities[0]?.name || lake.county;
    const channelFt = lake.harborSpecs?.channelDepthFt || 20;

    return [
      {
        season: 'Spring (March – May)',
        phase: `${cityLabel} Nearshore Warming`,
        color: 'text-emerald-400',
        body: `Spring thermal plumes outside ${primaryMarina} draw ${primaryFish} into shallow 10–25 ft coastal bars along ${lake.county} County. Boats launching from ${primaryRamp} troll flatline crankbaits and flasher rigs along shoreline color lines.`,
      },
      {
        season: 'Summer (June – August)',
        phase: `${lake.stateCode} Offshore Thermocline`,
        color: 'text-amber-400',
        body: `Summer stratification pushes feeding schools into deeper offshore contour breaks outside the ${channelFt}-ft ${cityLabel} shipping corridor. Downrigger spreads set between 40–90 ft target cold-water salmonids and cool bottom reefs.`,
      },
      {
        season: 'Autumn (Sept – November)',
        phase: `${cityLabel} Breakwall Staging`,
        color: 'text-cyan-400',
        body: `Cooling autumn squalls bring mature spawners inside harbor approaches near ${lake.parks[0] || primaryMarina}, concentrating tributary runs and nearshore jigging along rock riprap and pierheads.`,
      },
      {
        season: 'Winter (Dec – February)',
        phase: `${cityLabel} Harbor Basin & Thermal Flows`,
        color: 'text-blue-400',
        body: `Sheltered backwaters inside ${primaryMarina} offer cold-weather trout action during calm windows, while open main-lake navigation corridors require heavy-weather vigilance.`,
      },
    ];
  }

  if (nonFreezingDeep) {
    return [
      {
        season: 'Spring (April – May)',
        phase: 'Snowmelt Mixing',
        color: 'text-emerald-400',
        body: `Cold surface inflows trigger spring turnover; rainbow trout, kokanee salmon, and Mackinaw feed along shoreline drop-offs in 15–50 ft.`,
      },
      {
        season: 'Summer (June – August)',
        phase: 'Deep Pelagic Thermocline',
        color: 'text-amber-400',
        body: `Crystal clarity forces trout and salmon below 50–120 ft during bright midday sun. Dawn downrigger trolling and deep vertical jigging yield best hookups.`,
      },
      {
        season: 'Autumn (Sept – November)',
        phase: 'Kokanee Staging',
        color: 'text-cyan-400',
        body: `Cooling nights flatten surface stratification, bringing brown trout and lake trout up onto rocky underwater shelves and tributary inlets.`,
      },
      {
        season: 'Winter (Dec – February)',
        phase: 'Ice-Free Cold Convective Mixing',
        color: 'text-blue-400',
        body: `${lake.name} remains open-water all winter due to its immense thermal mass and convective depth. Anglers troll slow dodger-and-minnow rigs on calm sunny winter mornings.`,
      },
    ];
  }

  if (isShallowTidalOrMarsh || isSouthernWarmWater) {
    return [
      {
        season: 'Spring (February – April)',
        phase: 'Shallow Spawn',
        color: 'text-emerald-400',
        body: `Early southern warmups pull largemouth, spotted bass, and crappie into 2–10 ft sheltered creeks, riprap banks, and flooded brush once surface temperatures pass 58°F.`,
      },
      {
        season: 'Summer (May – September)',
        phase: 'Main-Channel Points & Humped Timber',
        color: 'text-amber-400',
        body: `Warm surface layers push striped bass and hybrid bass onto cool deep-water points, humps, and aerated dam discharge corridors, especially at first light.`,
      },
      {
        season: 'Autumn (Oct – November)',
        phase: 'Creek Threadfin Shad Runs',
        color: 'text-cyan-400',
        body: `Falling air temperatures draw threadfin shad and blueback herring into major tributary creeks, fueling aggressive topwater schooling activity across points.`,
      },
      {
        season: 'Winter (Dec – February)',
        phase: 'Open-Water Coldwater Suspension',
        color: 'text-blue-400',
        body: `${lake.name} stays open and ice-free year-round. Game fish suspend in deep main-basin ditches and around sunlit boat docks (25–55 ft); vertical jigging spoons and slow finesse rigs outperform fast baits.`,
      },
    ];
  }

  return [
    {
      season: 'Spring (March – May)',
      phase: 'Post-Ice-Out & Spawn',
      color: 'text-emerald-400',
      body: `After ice-out and spring warming, walleye, northern pike, and bass push onto rocky windswept reefs and warming back bays.`,
    },
    {
      season: 'Summer (June – August)',
      phase: 'Weedlines & Deep Structure',
      color: 'text-amber-400',
      body: `Predators track deep outer weed edges, sunken islands, and mid-lake thermocline structure using live-bait Lindy rigs and deep crankbaits.`,
    },
    {
      season: 'Autumn (Sept – November)',
      phase: 'Fall Turnover Feed',
      color: 'text-cyan-400',
      body: `Turnover restores oxygen throughout the water column, triggering heavy feeding along rocky points prior to winter freeze-up.`,
    },
    {
      season: 'Winter (Dec – February)',
      phase: 'Solid Clear Ice Season',
      color: 'text-blue-400',
      body: `Once state agencies report safe clear ice thickness (minimum 4 inches for foot traffic), anglers target deep basin transitions with glow jigs and tip-ups.`,
    },
  ];
}

export const LakeDetail: React.FC<LakeDetailProps> = ({ lake, onNavigate }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const conditions = getLakeWaterConditions(lake);
  const nearestLakes = getNearestLakes(lake, LAKES_DATA, 4);

  const siblingHarbors = lake.isGreatLakesHarbor
    ? LAKES_DATA.filter(l => l.isGreatLakesHarbor && l.parentLakeSlug === lake.parentLakeSlug && l.slug !== lake.slug)
    : LAKES_DATA.filter(l => l.isGreatLakesHarbor && l.parentLakeSlug === lake.slug);

  const handleShare = () => {
    const url = getCanonicalUrl(`/lake/${lake.slug}/`);
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const surfaceAreaSqKm = (lake.surfaceArea * 0.00404686).toFixed(1);
  const maxDepthMeters = (lake.maximumDepth * 0.3048).toFixed(1);
  const avgDepthMeters = lake.averageDepth ? (lake.averageDepth * 0.3048).toFixed(1) : null;
  const elevationMeters = (lake.elevation * 0.3048).toFixed(0);
  const shorelineKm = (lake.shorelineLength * 1.60934).toFixed(0);
  const stateSlug = lake.state.toLowerCase().replace(/\s+/g, '-').split(',')[0].trim();

  const seasonalPatterns = getSeasonalFishingPatterns(lake);

  return (
    <article className="min-h-screen bg-slate-950 text-slate-100 pb-20">
      {/* Hero Header Section */}
      <section className="relative border-b border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-3 text-xs font-medium text-slate-400">
            <span className="text-cyan-400 uppercase tracking-wider font-semibold">{lake.lakeType}</span>
            <span className="text-slate-600">·</span>
            <a
              href={`/lakes/${stateSlug}/`}
              onClick={e => {
                e.preventDefault();
                onNavigate(`/lakes/${stateSlug}/`);
              }}
              className="hover:underline text-slate-200 cursor-pointer"
            >
              {lake.state} Lakes
            </a>
            {lake.county && (
              <>
                <span className="text-slate-600">·</span>
                <span>{lake.county} County</span>
              </>
            )}
            <span className="text-slate-600">·</span>
            <span className="font-mono text-slate-300">
              {conditions.usgsStationId}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {lake.hasLiveGauge === false
                  ? `${lake.name} Bathymetric Depth, Datum & Map (${lake.stateCode})`
                  : `${lake.name} Water Level, Wind & Map (${lake.stateCode})`}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
                {lake.hasLiveGauge === false
                  ? `Seasonal datum reference, bathymetric depth contours (${lake.maximumDepth.toLocaleString()} ft max), wind forecast, and public access guide.`
                  : `Current water level vs. full pool, wind gust advisory status, bathymetric depth (${lake.maximumDepth.toLocaleString()} ft max), public boat ramps, and shoreline recreation guide.`}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-cyan-400" />
                <span>{copiedLink ? 'Link Copied' : 'Share Page'}</span>
              </button>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded-lg transition-colors"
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
              <div className="text-lg sm:text-xl font-bold text-white font-mono tabular-nums">
                {lake.surfaceArea.toLocaleString()} <span className="text-xs font-sans font-normal text-slate-400">acres</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono tabular-nums">{surfaceAreaSqKm} km²</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Ruler className="w-4 h-4 text-blue-400" />
                <span>Max Depth</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white font-mono tabular-nums">
                {lake.maximumDepth.toLocaleString()} <span className="text-xs font-sans font-normal text-slate-400">ft</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono tabular-nums">{maxDepthMeters} m</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Mountain className="w-4 h-4 text-emerald-400" />
                <span>Full Pool Datum</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white font-mono tabular-nums">
                {lake.elevation.toLocaleString()} <span className="text-xs font-sans font-normal text-slate-400">ft</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono tabular-nums">{elevationMeters} m MSL</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Shoreline</span>
              </div>
              <div className="text-lg sm:text-xl font-bold text-white font-mono tabular-nums">
                {lake.shorelineLength.toLocaleString()} <span className="text-xs font-sans font-normal text-slate-400">mi</span>
              </div>
              <div className="text-[11px] text-slate-400 font-mono tabular-nums">{shorelineKm} km</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>Coordinates</span>
              </div>
              <div className="text-xs font-mono font-bold text-white truncate tabular-nums">
                {lake.latitude.toFixed(3)}°, {lake.longitude.toFixed(3)}°
              </div>
              <div className="text-[11px] text-slate-400">WGS84 Datum</div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-xl">
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>Agency Source</span>
              </div>
              <a
                href={lake.dataSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1 font-mono truncate"
              >
                <span>{conditions.usgsStationId}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              <div className="text-[11px] text-slate-400 font-mono truncate">Reviewed {lake.lastVerified}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <LakeConditionsVisualizer lake={lake} />

        {/* Great Lakes Harbor Segments Link Bar (if Great Lake or Harbor) */}
        {siblingHarbors.length > 0 && (
          <div className="mb-8 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
            <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
              Marine Wind & Harbor Sectors
            </div>
            <div className="flex flex-wrap gap-2">
              {lake.parentLakeSlug && (
                <a
                  href={`/lake/${lake.parentLakeSlug}/`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(`/lake/${lake.parentLakeSlug}/`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/80 text-xs font-semibold text-cyan-300 hover:bg-cyan-900/60"
                >
                  Main Lake Overview
                </a>
              )}
              {siblingHarbors.map(h => (
                <a
                  key={h.slug}
                  href={`/lake/${h.slug}/`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(`/lake/${h.slug}/`);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300 hover:text-cyan-300 hover:border-slate-700"
                >
                  {h.name.replace(/^Lake [A-Za-z]+ – /, '')}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Quick Tool Strip: Calculator + Embed Widget */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center shrink-0">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block">Water Level & Volume Calculator</span>
                <span className="text-slate-400">Model acre-feet storage changes and shoreline shift.</span>
              </div>
            </div>
            <a
              href="/water-level-calculator/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/water-level-calculator/');
              }}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold shrink-0 transition-colors"
            >
              Open
            </a>
          </div>

          <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-950 border border-blue-800 text-blue-400 flex items-center justify-center shrink-0">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-white block">Embed {lake.name} Conditions</span>
                <span className="text-slate-400">Add a live wind & water widget to your marina or club site.</span>
              </div>
            </div>
            <a
              href={`/lake-conditions-widget/`}
              onClick={e => {
                e.preventDefault();
                onNavigate('/lake-conditions-widget/');
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-semibold shrink-0 transition-colors"
            >
              Get Code
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left 2 Columns */}
          <div className="lg:col-span-2 space-y-12">
            {/* 1. Interactive Map */}
            <section aria-labelledby="map-heading">
              <div className="flex items-center justify-between mb-4">
                <h2 id="map-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <Compass className="w-6 h-6 text-cyan-400" />
                  <span>Interactive Map of {lake.name}</span>
                </h2>
                <span className="text-xs text-slate-400 hidden sm:inline">Scroll/pinch to zoom · Toggle topo layer</span>
              </div>

              <LakeMap lake={lake} className="h-[420px] sm:h-[480px]" />

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>
                  Centroid: <strong className="text-slate-200 font-mono">{lake.latitude}°, {lake.longitude}°</strong>
                </span>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${lake.latitude},${lake.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </section>

            {/* 1b. Bathymetric Depth Chart & Contour Profile */}
            <BathymetricDepthChart lake={lake} onNavigate={onNavigate} />

            {/* 1c. Harbor Marine Geometry & Fetch Exposure (Great Lakes Harbor Sector Pages) */}
            {lake.harborSpecs && (
              <section
                aria-labelledby="harbor-geometry-heading"
                className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                      Local Marine Geometry &amp; Fetch Profile
                    </div>
                    <h2 id="harbor-geometry-heading" className="text-xl sm:text-2xl font-bold text-white mt-1 flex items-center gap-2">
                      <Anchor className="w-5 h-5 text-cyan-400" />
                      <span>Harbor Marine Geometry &amp; Fetch Exposure</span>
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 px-3 py-1 rounded-lg">
                    Entrance Depth: {lake.harborSpecs.channelDepthFt} ft LWD
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">Basin Aspect</div>
                    <div className="font-bold text-white">{lake.harborSpecs.basinDirection}</div>
                  </div>
                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">Federal Channel Depth</div>
                    <div className="font-bold text-cyan-300 font-mono tabular-nums">
                      {lake.harborSpecs.channelDepthFt} ft ({(lake.harborSpecs.channelDepthFt * 0.3048).toFixed(1)} m)
                    </div>
                  </div>
                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">Breakwater Protection</div>
                    <div className="font-bold text-white">{lake.harborSpecs.breakwaterType}</div>
                  </div>
                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <div className="text-slate-400 mb-1">Primary Fetch Hazard</div>
                    <div className="font-bold text-amber-300">{lake.harborSpecs.primaryFetchHazard}</div>
                  </div>
                </div>

                <div className="text-sm text-slate-300 leading-relaxed bg-slate-950/50 border border-slate-800 rounded-xl p-4 space-y-3">
                  <p>{lake.harborSpecs.harborNotes}</p>
                  {lake.harborSpecs.harborDetailsParagraphs?.map(para => (
                    <p key={para} className="text-slate-300 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            )}

            {/* 2. Where is [Lake Name]? */}
            <section aria-labelledby="location-heading" className="bg-slate-900/60 border border-slate-800 p-6 sm:p-8 rounded-2xl">
              <h2 id="location-heading" className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-emerald-400" />
                <span>Location & Nearby Cities</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {lake.name} lies in <strong>{lake.county} County, {lake.state}</strong> at {lake.latitude.toFixed(4)}° N,{' '}
                {Math.abs(lake.longitude).toFixed(4)}° W. Normal conservation pool datum is{' '}
                <strong className="font-mono">{lake.elevation.toLocaleString()} ft</strong> ({elevationMeters} m) above sea level.
              </p>

              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Closest Municipalities (Straight-Line Miles)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {lake.cities.map(city => (
                    <div key={city.name} className="bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                      <div className="text-sm font-bold text-white">{city.name}</div>
                      <div className="text-xs text-cyan-400 font-mono tabular-nums">{city.distanceMiles} mi away</div>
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

              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 group">
                <LakeImage
                  src={lake.image}
                  alt={lake.imageAlt || `${lake.name} scenic shoreline view`}
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-300">
                  <span className="bg-slate-950/85 px-3 py-1 rounded-lg border border-slate-700/80 text-cyan-300 font-medium">
                    {lake.lakeType} · {lake.waterBodyType}
                  </span>
                  <span className="text-[11px] font-mono text-slate-300 bg-slate-950/80 px-2.5 py-1 rounded">
                    Reviewed {lake.lastVerified}
                  </span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm sm:text-base space-y-4">
                <p>{lake.description}</p>
                {lake.hydrologicSystemNote && (
                  <div className="p-4 bg-cyan-950/30 border border-cyan-800/70 rounded-xl text-xs sm:text-sm text-cyan-200">
                    <p className="font-semibold text-white mb-1">Hydrologic System & Boundary Accounting</p>
                    <p className="text-slate-300">{lake.hydrologicSystemNote}</p>
                  </div>
                )}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-300">
                  <p className="font-semibold text-white mb-1">Water Body Classification & Authorized Uses</p>
                  <p>
                    {lake.name} is classified as a <strong>{lake.waterBodyType}</strong>. Primary operational uses include{' '}
                    {lake.primaryUses.join(', ')}.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Activities & Fisheries */}
            <section aria-labelledby="activities-heading" className="space-y-6">
              <h2 id="activities-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Fish className="w-6 h-6 text-cyan-400" />
                <span>Fisheries & On-Water Activities</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold text-base mb-2">
                    <Fish className="w-5 h-5" />
                    <span>Primary Game Fish</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">
                    Documented species targeted in {lake.name}:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {lake.fishSpecies.map(fish => (
                      <span key={fish} className="px-2.5 py-1 text-[11px] font-medium bg-slate-800 text-cyan-200 rounded-md border border-slate-700">
                        {fish}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-base mb-2">
                    <Anchor className="w-5 h-5" />
                    <span>Watercraft & Recreation</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">Popular activities across public access areas:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {lake.activities.map(act => (
                      <span key={act} className="px-2.5 py-1 text-[11px] font-medium bg-slate-800 text-blue-200 rounded-md border border-slate-700">
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 5. Boat Ramps, Marinas & Parks with structured details & links */}
            <section aria-labelledby="facilities-heading" className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="facilities-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                  <Anchor className="w-6 h-6 text-emerald-400" />
                  <span>Boat Ramps, Marinas & Public Parks</span>
                </h2>
                <a
                  href={lake.dataSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-cyan-400 hover:underline flex items-center gap-1"
                >
                  <span>Check Official Access Closures</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {lake.facilityDetails && lake.facilityDetails.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {lake.facilityDetails.map(fac => (
                    <div key={fac.name} className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-white text-sm">{fac.name}</span>
                        <span
                          className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded border ${
                            fac.status === 'Low-Water Advisory'
                              ? 'text-amber-300 border-amber-800 bg-amber-950/60'
                              : 'text-emerald-300 border-emerald-800 bg-emerald-950/60'
                          }`}
                        >
                          {fac.status || 'Open'}
                        </span>
                      </div>
                      {fac.location && <div className="text-slate-300">{fac.location}</div>}
                      {fac.agency && <div className="text-slate-400">Managed by: {fac.agency}</div>}
                      {fac.hours && <div className="text-slate-400">Hours: {fac.hours}</div>}
                      {fac.fees && <div className="text-slate-400">Fees/Notes: {fac.fees}</div>}
                      <div className="pt-1">
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            `${fac.name} ${lake.name} ${lake.stateCode}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 hover:underline inline-flex items-center gap-1 font-medium"
                        >
                          <span>Directions & Map</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-cyan-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Anchor className="w-4 h-4" /> Marinas ({lake.marinas.length})
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    {lake.marinas.length > 0 ? (
                      lake.marinas.map(m => (
                        <li key={m} className="flex items-start justify-between gap-2">
                          <span>{m}</span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${m} ${lake.name} ${lake.stateCode}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:underline shrink-0"
                            title={`Directions to ${m}`}
                          >
                            Map ↗
                          </a>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400">No commercial marinas on-lake; carry-in access only.</li>
                    )}
                  </ul>
                </div>

                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-blue-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Navigation className="w-4 h-4" /> Boat Ramps ({lake.boatRamps.length})
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    {lake.boatRamps.length > 0 ? (
                      lake.boatRamps.map(r => (
                        <li key={r} className="flex items-start justify-between gap-2">
                          <span>{r}</span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r} ${lake.name} ${lake.stateCode}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:underline shrink-0"
                            title={`Directions to ${r}`}
                          >
                            Map ↗
                          </a>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400">Primitive carry-in access only.</li>
                    )}
                  </ul>
                </div>

                <div className="bg-slate-900/70 border border-slate-800 p-4 rounded-xl">
                  <h3 className="font-bold text-emerald-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Tent className="w-4 h-4" /> Parks & Shores ({lake.parks.length})
                  </h3>
                  <ul className="space-y-2 text-slate-300">
                    {lake.parks.length > 0 ? (
                      lake.parks.map(p => (
                        <li key={p} className="flex items-start justify-between gap-2">
                          <span>{p}</span>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p} ${lake.stateCode}`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:underline shrink-0"
                            title={`Map of ${p}`}
                          >
                            Map ↗
                          </a>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-400">Adjacent public forest and shoreline management lands.</li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Navigation & AIS Requirements */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 text-xs text-slate-300 space-y-3">
                <h3 className="font-bold text-sm flex items-center gap-2 text-cyan-400">
                  <ShieldCheck className="w-4 h-4" /> Navigation Rules &amp; Aquatic Invasive Species (AIS)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1">
                    <span className="font-semibold text-slate-200 block">
                      {lake.harborSpecs ? `${lake.name} Breakwater & Channel Transit` : 'No-Wake & Buffer Zones'}
                    </span>
                    <p className="text-slate-400 leading-relaxed">
                      {lake.harborSpecs
                        ? `Maintain idle speed past ${lake.marinas.slice(0, 2).join(' and ')} slips and monitor commercial vessel traffic in the ${lake.harborSpecs.channelDepthFt}-ft ${lake.cities[0]?.name || lake.county} approach channel.`
                        : 'Observe mandatory 100–200 ft idle-speed buffers around public launch ramps, fuel docks, marinas, bridges, and swimmers. Verify launch depth clearances if elevation is below normal full pool.'}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-semibold text-slate-200 block">
                      {lake.harborSpecs ? `${lake.state} Vessel Equipment & AIS Decontamination` : 'Safety Gear & Aquatic Invasive Species (AIS)'}
                    </span>
                    <p className="text-slate-400 leading-relaxed">
                      {lake.harborSpecs
                        ? `Federal inland navigation lights, VHF Ch. 16 watch, and ${lake.state} Aquatic Invasive Species (AIS) Clean-Drain-Dry bilge inspections apply before moving boats from ${lake.cities[0]?.name || lake.county} ramps to inland lakes.`
                        : 'Coast Guard-approved PFDs are required for every person aboard. Boaters must complete Clean, Drain, and Dry aquatic invasive species (AIS) decontamination before launching to block zebra/quagga mussels and hydrilla.'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Climate-Accurate Seasonal Fishing Patterns */}
            <section aria-labelledby="fishing-season-heading" className="space-y-4">
              <h2 id="fishing-season-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Fish className="w-6 h-6 text-amber-400" />
                <span>Seasonal Fishing Patterns for {lake.name}</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {seasonalPatterns.map(item => (
                  <div key={item.season} className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-bold ${item.color}`}>{item.season}</span>
                      <span className="text-[11px] text-slate-400 font-mono">{item.phase}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Detailed Lake Statistics Table */}
            <section aria-labelledby="stats-heading">
              <h2 id="stats-heading" className="text-xl sm:text-2xl font-bold text-white mb-4">
                {lake.name} Hydrography & Measurements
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
                  <tbody className="divide-y divide-slate-800 bg-slate-950/60 text-slate-300 font-mono tabular-nums">
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">Surface Area</td>
                      <td className="py-2.5 px-4">{lake.surfaceArea.toLocaleString()} acres</td>
                      <td className="py-2.5 px-4">{Number(surfaceAreaSqKm).toLocaleString()} km²</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">Maximum Depth</td>
                      <td className="py-2.5 px-4">{lake.maximumDepth.toLocaleString()} feet</td>
                      <td className="py-2.5 px-4">{maxDepthMeters} meters</td>
                    </tr>
                    {lake.averageDepth && (
                      <tr>
                        <td className="py-2.5 px-4 font-sans font-medium text-white">Average Depth</td>
                        <td className="py-2.5 px-4">{lake.averageDepth.toLocaleString()} feet</td>
                        <td className="py-2.5 px-4">{avgDepthMeters} meters</td>
                      </tr>
                    )}
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">Full Pool Elevation</td>
                      <td className="py-2.5 px-4">{lake.elevation.toLocaleString()} ft MSL</td>
                      <td className="py-2.5 px-4">{Number(elevationMeters).toLocaleString()} meters</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">Shoreline Length</td>
                      <td className="py-2.5 px-4">{lake.shorelineLength.toLocaleString()} miles</td>
                      <td className="py-2.5 px-4">{Number(shorelineKm).toLocaleString()} km</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">Classification</td>
                      <td className="py-2.5 px-4 font-sans" colSpan={2}>
                        {lake.lakeType} ({lake.waterBodyType})
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-sans font-medium text-white">GPS Coordinates</td>
                      <td className="py-2.5 px-4 text-cyan-300" colSpan={2}>
                        {lake.latitude.toFixed(4)}° N, {Math.abs(lake.longitude).toFixed(4)}° W
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 8. Frequently Asked Questions (All answers in initial SSR HTML) */}
            {lake.faqs && lake.faqs.length > 0 && (
              <section aria-labelledby="faq-heading" className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <HelpCircle className="w-6 h-6 text-cyan-400" />
                    <span>Frequently Asked Questions</span>
                  </h2>
                  <span className="text-xs text-slate-400 font-mono">{lake.faqs.length} answers</span>
                </div>

                <div className="space-y-3">
                  {lake.faqs.map(faq => (
                    <details key={faq.question} open className="border border-slate-800 rounded-xl bg-slate-900/70 overflow-hidden group">
                      <summary className="list-none w-full py-3.5 px-4 font-semibold text-white flex items-center justify-between gap-4 hover:bg-slate-800/40 transition-colors cursor-pointer select-none text-sm sm:text-base">
                        <span>{faq.question}</span>
                        <span className="text-cyan-400 text-lg font-mono group-open:hidden">+</span>
                        <span className="text-cyan-400 text-lg font-mono hidden group-open:inline">−</span>
                      </summary>
                      <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* 9. Official Data Attribution */}
            <section className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl text-xs text-slate-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="font-semibold text-slate-200">Primary Data Source: </span>
                <span>{lake.officialSource}</span>
                <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                  Gauge: {conditions.usgsStationId} · Reading: {conditions.readingTimestamp} · Record: {lake.id}
                </div>
              </div>
              <a
                href={lake.dataSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium shrink-0"
              >
                <span>Official Agency Record</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </section>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Real Haversine Nearest Lakes */}
            {nearestLakes.length > 0 && (
              <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-4 flex items-center gap-2">
                  <Waves className="w-4 h-4 text-cyan-400" />
                  <span>Closest Profiled Lakes</span>
                </h3>
                <div className="space-y-3">
                  {nearestLakes.map(({ lake: nearby, distanceMiles }) => (
                    <a
                      key={nearby.slug}
                      href={`/lake/${nearby.slug}/`}
                      onClick={e => {
                        e.preventDefault();
                        onNavigate(`/lake/${nearby.slug}/`);
                      }}
                      className="w-full text-left p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800 transition-colors group cursor-pointer block"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white group-hover:text-cyan-300">{nearby.name}</span>
                        <span className="text-[11px] font-mono text-cyan-400 shrink-0">{distanceMiles} mi</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                        <span>{nearby.stateCode}</span>
                        <span>·</span>
                        <span className="font-mono">{nearby.surfaceArea.toLocaleString()} acres</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* State Hub Card */}
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-2">More Lakes in {lake.state}</h3>
              <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                Compare water levels, depths, and boat launches across {lake.state}.
              </p>
              <a
                href={`/lakes/${stateSlug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/lakes/${stateSlug}/`);
                }}
                className="w-full py-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold transition-colors text-center cursor-pointer block"
              >
                {lake.state} Lake Levels & Map →
              </a>
            </div>

            {/* Guides & Glossary */}
            <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl">
              <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Reference Guides & Tools</span>
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <a
                    href="/lake-depth-charts/"
                    onClick={e => {
                      e.preventDefault();
                      onNavigate('/lake-depth-charts/');
                    }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>US Lake Depth Charts Directory</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href={`/lake-comparisons/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake-comparisons/`);
                    }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>Compare {lake.name} Side-by-Side</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/glossary/"
                    onClick={e => {
                      e.preventDefault();
                      onNavigate('/glossary/');
                    }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>Full Pool & Gauge Glossary</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/guides/"
                    onClick={e => {
                      e.preventDefault();
                      onNavigate('/guides/');
                    }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>Boating Wind & Level Guides</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
                  </a>
                </li>
                <li>
                  <a
                    href="/lake-conditions-widget/"
                    onClick={e => {
                      e.preventDefault();
                      onNavigate('/lake-conditions-widget/');
                    }}
                    className="text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>Embed Conditions Widget</span>
                    <ArrowRight className="w-3 h-3 text-slate-500" />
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
