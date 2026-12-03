import { LAKES_BY_SLUG, LAKES_BY_STATE } from '../data/lakes';
import { STATES_BY_SLUG } from '../data/states';
import { GUIDES_META, COMPARISON_PAIRS } from '../data/guidesMeta';
import { METRO_CITIES_BY_SLUG } from '../data/metroCities';
import { SeoMetadata } from '../types/lake';
import { generateLakeSeo, generateStateSeo, generatePageSeo, generateGuideSeo } from './seo';
import { getCanonicalUrl } from './canonical';
import { DATA_AS_OF_DATE } from './waterConditions';

export interface ResolvedRouteInfo {
  normalizedPath: string;
  seo: SeoMetadata;
  isWidgetRoute: boolean;
  widgetLakeSlug?: string;
}

export function resolveRouteSeo(
  rawPath: string,
  getGuideFaqs?: (slug: string) => { question: string; answer: string }[] | undefined
): ResolvedRouteInfo {
  const normalized =
    rawPath.startsWith('/') || rawPath === ''
      ? rawPath === ''
        ? '/'
        : rawPath
      : `/${rawPath}`;

  if (
    normalized.toLowerCase().includes('french-lake-english-mountain-quad.shtml') ||
    rawPath.toLowerCase().includes('french-lake-english-mountain-quad.shtml')
  ) {
    const lake = LAKES_BY_SLUG.get('french-lake-english-mountain-quad');
    if (lake) {
      return {
        normalizedPath: '/lake/french-lake-english-mountain-quad/',
        seo: generateLakeSeo(lake),
        isWidgetRoute: false,
      };
    }
  }

  if (normalized.startsWith('/widget/')) {
    const lakeSlug = normalized.replace(/^\/widget\//, '').replace(/\/$/, '');
    const widgetLake = LAKES_BY_SLUG.get(lakeSlug);
    if (widgetLake) {
      return {
        normalizedPath: normalized,
        seo: generatePageSeo({
          title: `${widgetLake.name} Live Conditions Widget`,
          description: `Embeddable water level and wind conditions badge for ${widgetLake.name}, ${widgetLake.stateCode}.`,
          path: normalized,
          h1: `${widgetLake.name} Conditions`,
          breadcrumbs: [],
          noindex: true,
        }),
        isWidgetRoute: true,
        widgetLakeSlug: lakeSlug,
      };
    }
    return {
      normalizedPath: normalized,
      seo: {
        title: 'Widget Not Found | Lake Maps',
        description: 'The requested lake widget was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Widget Not Found',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      },
      isWidgetRoute: true,
    };
  }

  if (normalized === '/') {
    return {
      normalizedPath: '/',
      isWidgetRoute: false,
      seo: {
        title: 'Lake Maps – US Lake Database, Interactive Maps & Depths',
        description:
          'United States lake directory with interactive maps, water levels, wind forecasts, maximum depth, surface acreage, coordinates, and public boat ramps.',
        canonicalUrl: getCanonicalUrl('/'),
        h1: 'Lake Maps: United States Lake Levels, Wind & Maps',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        ogType: 'website',
        ogImage: 'https://lake-maps.us/og-image.jpg',
        schema: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Lake Maps',
            url: 'https://lake-maps.us/',
            description:
              'United States lake directory, water levels, wind forecasts, and interactive mapping platform.',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://lake-maps.us/?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          },
        ],
      },
    };
  }

  if (normalized === '/lakes/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Lakes by State: All 50 US States Lake Directory',
        description:
          'Directory of lakes across all 50 US states. Access interactive state lake maps, deepest and largest water bodies, and public access points.',
        path: '/lakes/',
        h1: 'Lakes by State: All 50 US States Directory',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lakes by State', path: '/lakes/' },
        ],
      }),
    };
  }

  if (normalized.startsWith('/lakes/')) {
    const stateSlug = normalized.replace(/^\/lakes\//, '').replace(/\/$/, '');
    const stateData = STATES_BY_SLUG.get(stateSlug);
    if (stateData) {
      const stateLakes = LAKES_BY_STATE.get(stateData.name) || [];
      const indexableCount = stateLakes.filter(l => l.indexable).length;
      return {
        normalizedPath: normalized,
        isWidgetRoute: false,
        seo: generateStateSeo(stateData, indexableCount),
      };
    }
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'State Not Found | Lake Maps',
        description: 'The requested state lake directory was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'State Not Found',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      },
    };
  }

  if (normalized.startsWith('/lake/')) {
    const lakeSlug = normalized.replace(/^\/lake\//, '').replace(/\/$/, '');
    const lake = LAKES_BY_SLUG.get(lakeSlug);
    if (lake) {
      return {
        normalizedPath: normalized,
        isWidgetRoute: false,
        seo: generateLakeSeo(lake),
      };
    }
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'Lake Not Found | Lake Maps',
        description: 'The requested lake record was not found in our US hydrologic database.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Lake Record Not Found (404)',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      },
    };
  }

  if (normalized === '/largest-lakes/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Largest Lakes in the United States by Surface Area',
        description:
          'Ranked list of the largest lakes in the United States by surface acreage. Compare Great Lakes, reservoirs, and natural inland freshwater bodies.',
        path: '/largest-lakes/',
        h1: 'Largest Lakes in the United States by Surface Area',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Largest Lakes', path: '/largest-lakes/' },
        ],
      }),
    };
  }

  if (normalized === '/deepest-lakes/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Deepest Lakes in the United States: Official Bathymetry',
        description:
          'Discover the deepest lakes in the United States, including Crater Lake (1,949 ft), Lake Tahoe, and Lake Chelan, with bathymetric data.',
        path: '/deepest-lakes/',
        h1: 'Deepest Lakes in the United States: Bathymetric Rankings',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Deepest Lakes', path: '/deepest-lakes/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-depth-charts/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Depth Charts & Bathymetric Contours | Lake Maps',
        description:
          'Explore bathymetric depth charts, cross-section profiles, and downloadable SVG contour schematics across deepest US lakes and reservoirs.',
        path: '/lake-depth-charts/',
        h1: 'US Lake Depth Charts & Bathymetric Contour Profiles',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lake Depth Charts', path: '/lake-depth-charts/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-maps/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'United States Lake Map Explorer: Interactive GIS Database',
        description:
          'Interactive map of lakes across the United States. Filter by state, depth, surface area, and recreation to explore coordinates and bathymetry.',
        path: '/lake-maps/',
        h1: 'United States Lake Map Explorer: Interactive GIS Database',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lake Maps Explorer', path: '/lake-maps/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-fishing/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Fishing Guide: Top Lakes by Game Fish Species',
        description:
          'Find premier fishing lakes across the United States. Filter by game species including bass, trout, walleye, and crappie with public boat ramps.',
        path: '/lake-fishing/',
        h1: 'US Lake Fishing Guide: Top Lakes by Game Fish Species',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Fishing Guide', path: '/lake-fishing/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-boating/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
        description:
          'Guide to boating on US lakes. Find public boat ramps, full-service marinas, navigation regulations, and recreational waterways.',
        path: '/lake-boating/',
        h1: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Boating Guide', path: '/lake-boating/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-camping/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
        description:
          'Lakeside campgrounds and state parks across the United States. Explore waterfront tent sites, RV parks, and wilderness recreation.',
        path: '/lake-camping/',
        h1: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Camping Guide', path: '/lake-camping/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-water-temperature/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: `US Lake Water Temperature Map & Gauge Index (${DATA_AS_OF_DATE})`,
        description:
          'Check surface water temperatures (°F), cold-shock wetsuit thresholds, and Secchi clarity across US reservoirs, natural lakes, and Great Lakes harbors.',
        path: '/lake-water-temperature/',
        h1: 'US Lake Water Temperature Map & Gauge Index',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Water Temperature Map', path: '/lake-water-temperature/' },
        ],
      }),
    };
  }

  if (normalized === '/lakes-low-water-levels/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: `US Lakes with Low Water Levels & Drought Tracker (${DATA_AS_OF_DATE})`,
        description:
          'Track US reservoirs and lakes below conservation pool, monitor Lake Mead and Lake Powell deficits, and review low-water boat ramp conditions.',
        path: '/lakes-low-water-levels/',
        h1: 'US Lakes with Low Water Levels & Ramp Impact Tracker',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Low Water Levels', path: '/lakes-low-water-levels/' },
        ],
      }),
    };
  }

  if (normalized === '/lakes-near-me/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Lakes Near Me: Live Water Levels, Wind & Ramps Finder',
        description:
          'Locate lakes near your GPS coordinates or 20 major US metro areas with current water elevations, wind gusts, depth charts, and launch ramps.',
        path: '/lakes-near-me/',
        h1: 'Lakes Near Me: Live Water Levels, Boat Ramps & Distances',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lakes Near Me', path: '/lakes-near-me/' },
        ],
      }),
    };
  }

  if (normalized.startsWith('/lakes-near/')) {
    const citySlug = normalized.replace(/^\/lakes-near\//, '').replace(/\/$/, '');
    const city = METRO_CITIES_BY_SLUG.get(citySlug);
    if (city) {
      return {
        normalizedPath: normalized,
        isWidgetRoute: false,
        seo: generatePageSeo({
          title: `Lakes Near ${city.cityName}, ${city.stateCode}: Levels & Map`,
          description: `Compare lakes near ${city.cityName} (${city.stateCode}) sorted by driving radius, live gauge elevation, wind safety status, and public boat ramps.`,
          path: normalized,
          h1: `Lakes Near ${city.cityName}, ${city.stateCode}: Water Levels & Distances`,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Lakes Near Me', path: '/lakes-near-me/' },
            { name: city.cityName, path: normalized },
          ],
        }),
      };
    }
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'Metro Lake Hub Not Found (404) | Lake Maps',
        description: 'The requested metro lake distance directory was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Metro Lake Hub Not Found',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      },
    };
  }

  if (normalized === '/lake-water-quality/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Water Clarity, Secchi Depth & Swim Safety | Lake Maps',
        description:
          'Compare lake transparency via Secchi disk clarity rankings, trophic classification, and seasonal cyanobacteria/algae bloom verification protocols.',
        path: '/lake-water-quality/',
        h1: 'US Lake Water Clarity, Secchi Depth & Swim Safety Advisories',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Water Clarity & Quality', path: '/lake-water-quality/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-ice-on-ice-off-dates/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Ice-On & Ice-Off Dates by Region | Lake Maps',
        description:
          'Historical northern US lake freeze-up and spring ice-out windows across Minnesota, Wisconsin, Michigan, Maine, and Rockies basins plus clear ice thickness limits.',
        path: '/lake-ice-on-ice-off-dates/',
        h1: 'US Lake Ice-On & Ice-Out Dates by Region',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Ice-On & Ice-Off Dates', path: '/lake-ice-on-ice-off-dates/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-comparisons/' || normalized === '/compare/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Comparison Tool: Side-by-Side Analysis',
        description:
          'Compare US lakes side-by-side. Compare surface area, depth, elevation, shoreline, coordinates, and water levels across 10 curated matchups.',
        path: normalized,
        h1: 'US Lake Comparison Tool: Side-by-Side Analysis',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lake Comparisons', path: normalized },
        ],
      }),
    };
  }

  if (normalized.startsWith('/compare/')) {
    const pairSlug = normalized.replace(/^\/compare\//, '').replace(/\/$/, '');
    const pair = COMPARISON_PAIRS.find(p => p.slug === pairSlug);
    if (pair) {
      return {
        normalizedPath: normalized,
        isWidgetRoute: false,
        seo: generatePageSeo({
          title: pair.title,
          description: pair.description,
          path: normalized,
          h1: pair.title,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Lake Comparisons', path: '/compare/' },
            { name: pair.shortLabel || pair.title.split(' Water')[0], path: normalized },
          ],
        }),
      };
    }
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'Comparison Not Found (404) | Lake Maps',
        description: 'The requested lake comparison was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Comparison Not Found',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      },
    };
  }

  if (normalized === '/guides/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'US Lake Water Level, Wind & Boating Guides | Lake Maps',
        description:
          'Guides to Lake Mead and Lake Powell water levels, Lake Lanier full pool, state reservoir levels, Great Lakes wind forecasts, and ice safety.',
        path: '/guides/',
        h1: 'US Lake Water Level, Wind & Boating Guides',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lake Guides', path: '/guides/' },
        ],
      }),
    };
  }

  if (normalized.startsWith('/guides/')) {
    const guideSlug = normalized.replace(/^\/guides\//, '').replace(/\/$/, '');
    const guideMeta = GUIDES_META.find(g => g.slug === guideSlug);
    if (guideMeta) {
      return {
        normalizedPath: normalized,
        isWidgetRoute: false,
        seo: generateGuideSeo(guideMeta, getGuideFaqs ? getGuideFaqs(guideSlug) : undefined),
      };
    }
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'Guide Not Found | Lake Maps',
        description: 'The requested lake guide was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Guide Not Found (404)',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lake Guides', path: '/guides/' },
        ],
        noindex: true,
      },
    };
  }

  if (normalized === '/glossary/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Lake Hydrology & Marine Weather Glossary | Lake Maps',
        description:
          'Understand full pool vs. conservation pool, acre-feet, seiches, wind setup, knots vs. mph, Beaufort marine scale, and reading USGS stream gauges.',
        path: '/glossary/',
        h1: 'Lake Hydrology & Marine Weather Glossary',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Glossary', path: '/glossary/' },
        ],
      }),
    };
  }

  if (normalized === '/lake-conditions-widget/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Embed Lake Conditions Widget on Your Website | Lake Maps',
        description:
          'Generate a free, lightweight HTML iframe badge showing live water levels, wind gusts, and boating conditions for marinas, clubs, and outfitters.',
        path: '/lake-conditions-widget/',
        h1: 'Embed Live Lake Conditions on Your Website',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Conditions Widget', path: '/lake-conditions-widget/' },
        ],
      }),
    };
  }

  if (normalized === '/water-level-calculator/' || normalized === '/lake-water-calculator/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: {
        title: 'Lake Water Level & Storage Volume Calculator | Lake Maps',
        description:
          'Calculate reservoir water level departure, storage volume fluctuations in acre-feet and gallons, horizontal shoreline displacement, and refill projections.',
        canonicalUrl: getCanonicalUrl('/water-level-calculator/'),
        h1: 'Lake Water Level, Storage Volume & Shoreline Calculator',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Water Level Calculator', path: '/water-level-calculator/' },
        ],
        ogType: 'website',
        ogImage: 'https://lake-maps.us/og-image.jpg',
        schema: [
          {
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Lake Water Level & Storage Volume Calculator',
            url: 'https://lake-maps.us/water-level-calculator/',
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'All',
            description:
              'Calculate reservoir water level departure, storage volume fluctuations in acre-feet and gallons, horizontal shoreline displacement, and refill projections.',
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
        ],
      },
    };
  }

  if (normalized === '/about/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'About Lake Maps: US Hydrographic Directory',
        description:
          'Learn about Lake Maps (lake-maps.us), our USGS, USACE, and NOAA data sourcing standards, and our quality-gated lake index.',
        path: '/about/',
        h1: 'About Lake Maps: US Hydrographic Directory',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about/' },
        ],
      }),
    };
  }

  if (normalized === '/contact/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Contact the Lake Maps Editorial Team',
        description:
          'Submit lake bathymetric data, newly constructed public boat ramps, or corrections from official state agencies to the Lake Maps GIS team.',
        path: '/contact/',
        h1: 'Contact the Lake Maps Editorial Team',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact/' },
        ],
      }),
    };
  }

  if (normalized === '/privacy-policy/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Privacy Policy | Lake Maps',
        description: 'Lake Maps privacy policy regarding analytics, cookies, and data integrity.',
        path: '/privacy-policy/',
        h1: 'Privacy Policy',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy/' },
        ],
      }),
    };
  }

  if (normalized === '/terms/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Terms of Use | Lake Maps',
        description: 'Lake Maps terms of use, navigation disclaimer, and data usage terms.',
        path: '/terms/',
        h1: 'Terms of Use',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Terms of Use', path: '/terms/' },
        ],
      }),
    };
  }

  if (normalized === '/methodology/') {
    return {
      normalizedPath: normalized,
      isWidgetRoute: false,
      seo: generatePageSeo({
        title: 'Lake Maps Hydrologic Data & Sourcing Methodology',
        description:
          'USGS, USACE, and NOAA GLERL gauge sourcing, gust-based small-craft safety thresholds, and indexation quality gates.',
        path: '/methodology/',
        h1: 'Lake Maps Hydrologic Data & Sourcing Methodology',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Data Methodology', path: '/methodology/' },
        ],
      }),
    };
  }

  return {
    normalizedPath: normalized,
    isWidgetRoute: false,
    seo: {
      title: 'Page Not Found (404) | Lake Maps',
      description: 'The requested page was not found on Lake Maps.',
      canonicalUrl: getCanonicalUrl(normalized),
      h1: 'Page Not Found',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      noindex: true,
    },
  };
}
