export interface Lake {
  id: string;
  name: string;
  slug: string;
  state: string;
  stateCode: string;
  county: string;
  latitude: number;
  longitude: number;
  surfaceArea: number; // in acres
  maximumDepth: number; // in feet
  averageDepth?: number; // in feet
  elevation: number; // in feet
  shorelineLength: number; // in miles
  lakeType: 'Natural Glacial' | 'Reservoir' | 'Volcanic Crater' | 'Tectonic Rift' | 'Endorheic Salt' | 'Natural Freshwater';
  waterBodyType: string;
  primaryUses: string[];
  description: string;
  activities: string[];
  fishSpecies: string[];
  cities: { name: string; distanceMiles: number }[];
  nearbyLakes: string[]; // slugs
  marinas: string[];
  boatRamps: string[];
  parks: string[];
  officialSource: string;
  dataSourceUrl: string;
  lastVerified: string;
  image: string;
  imageAlt: string;
  indexable: boolean;
  featured?: boolean;
  sharedRegionNote?: string;
  usSurfaceArea?: number;
  hydrologicSystemNote?: string;
  waterConditions?: LakeWaterConditions;
  faqs: { question: string; answer: string }[];
}

export interface LakeWaterConditions {
  fullPoolElevation: number; // feet MSL
  currentLevel: number; // feet MSL
  levelDelta: number; // current - fullPool (positive or negative)
  levelStatus: 'Normal Conservation Pool' | 'Full Pool' | 'Below Full Pool' | 'Above Full Pool' | 'Flood Storage' | 'Drought Watch';
  trend24h: number; // feet change in past 24h
  capacityPercent: number; // 0 - 100%
  storageAcreFeet?: number;
  inflowCfs: number; // cubic feet per second
  outflowCfs: number; // cubic feet per second
  waterTemperature: number; // Fahrenheit
  claritySecchiFeet: number; // feet
  windSpeedMph: number;
  windGustMph: number;
  windDirectionDeg: number;
  windDirectionCardinal: string;
  waveCondition: 'Calm (< 0.5 ft)' | 'Light Chop (0.5 - 1.0 ft)' | 'Moderate Chop (1.0 - 2.0 ft)' | 'Rough / Whitecaps (2.0 - 4.0 ft)' | 'Hazardous (> 4.0 ft)';
  boatingSafety: 'Optimal / All Watercraft' | 'Good Boating Conditions' | 'Caution for Small Craft' | 'Small Craft Advisory';
  barometerInHg: number;
  solunarRating: 'Peak Feeding Window' | 'Active Feeding' | 'Moderate Activity' | 'Slow Bite';
  usgsStationId?: string;
  historical7Day: Array<{
    day: string;
    level: number;
    inflow: number;
    outflow: number;
  }>;
  hourlyForecast: Array<{
    hour: string;
    windMph: number;
    gustMph: number;
    windDir: string;
    windDeg: number;
    waveFt: number;
    waterTemp: number;
    condition: string;
  }>;
}

export interface StateData {
  name: string;
  code: string;
  slug: string;
  region: 'Northeast' | 'Southeast' | 'Midwest' | 'Southwest' | 'West' | 'Pacific';
  capital: string;
  lakeCountEstimate: number;
  featuredLakeSlug?: string;
  description: string;
  centerCoordinates: [number, number];
  zoomLevel: number;
}

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  h1: string;
  ogType?: string;
  ogImage?: string;
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
  breadcrumbs: { name: string; path: string }[];
  noindex?: boolean;
}

export interface SeoAuditReport {
  url: string;
  title: string;
  titleLength: number;
  titleValid: boolean;
  description: string;
  descLength: number;
  descValid: boolean;
  h1Count: number;
  h1Text: string;
  canonical: string;
  canonicalSelfReferencing: boolean;
  isHomepageCanonicalOnSubpage: boolean;
  hasSchema: boolean;
  schemaTypes: string[];
  hasOgTitle: boolean;
  hasOgDesc: boolean;
  hasBreadcrumbs: boolean;
  indexable: boolean;
  issues: string[];
}
