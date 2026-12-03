import { Lake } from '../types/lake';

export type RawLakeInput = Omit<Lake, 'faqs'> & { faqs?: Lake['faqs'] };

export interface CompactLakeSeed {
  slug: string;
  name: string;
  state: string;
  stateCode: string;
  county: string;
  lat: number;
  lng: number;
  acres: number;
  maxDepth: number;
  avgDepth: number;
  fullPool: number;
  liveLevel?: number;
  liveTempF?: number;
  shoreline: number;
  lakeType: Lake['lakeType'];
  waterBodyType: string;
  basinDesc: string;
  fish: string[];
  activities?: string[];
  cities: { name: string; distanceMiles: number }[];
  ramps: string[];
  marinas: string[];
  parks: string[];
  source: string;
  url: string;
  gaugeId?: string;
  gaugeName?: string;
  hasLiveGauge?: boolean;
  bathymetrySource?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  isBigWater?: boolean;
  nearbyLakes?: string[];
  hydrologicSystemNote?: string;
  usSurfaceArea?: number;
  sharedRegionNote?: string;
}

export function buildProfiledLake(seed: CompactLakeSeed): RawLakeInput {
  const hasGauge = seed.hasLiveGauge !== false;
  return {
    id: seed.slug,
    name: seed.name,
    slug: seed.slug,
    state: seed.state,
    stateCode: seed.stateCode,
    county: seed.county,
    latitude: seed.lat,
    longitude: seed.lng,
    surfaceArea: seed.acres,
    usSurfaceArea: seed.usSurfaceArea,
    sharedRegionNote: seed.sharedRegionNote,
    maximumDepth: seed.maxDepth,
    averageDepth: seed.avgDepth,
    elevation: Math.round(seed.fullPool),
    fullPoolElevation: seed.fullPool,
    liveLevel: seed.liveLevel,
    liveTempF: seed.liveTempF,
    hasLiveGauge: hasGauge,
    bathymetrySource: seed.bathymetrySource || `${seed.source} Hydrographic Survey`,
    shorelineLength: seed.shoreline,
    lakeType: seed.lakeType,
    waterBodyType: seed.waterBodyType,
    primaryUses:
      seed.lakeType === 'Reservoir'
        ? ['Water Supply & Flood Control', 'Recreational Boating', 'Freshwater Sportfishing']
        : ['Public Recreation', 'Freshwater Fisheries', 'Watershed Habitat'],
    description: seed.basinDesc,
    activities:
      seed.activities || [
        'Power Boating',
        'Freshwater Fishing',
        'Kayaking & Paddleboarding',
        'Shoreline Camping',
      ],
    fishSpecies: seed.fish,
    cities: seed.cities,
    nearbyLakes: seed.nearbyLakes || [],
    marinas: seed.marinas,
    boatRamps: seed.ramps,
    parks: seed.parks,
    officialSource: seed.source,
    dataSourceUrl: seed.url,
    gaugeId: seed.gaugeId,
    gaugeName: seed.gaugeName,
    lastVerified: '2026-12-03',
    readingTimestamp: hasGauge ? '2026-12-03 12:00 UTC' : '2026-12-03 (Seasonal Datum)',
    image: seed.image,
    imageAlt: seed.imageAlt,
    indexable: true,
    featured: seed.featured,
    isBigWater: seed.isBigWater ?? seed.acres >= 25000,
    hydrologicSystemNote: seed.hydrologicSystemNote,
  };
}
