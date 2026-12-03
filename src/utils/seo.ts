import { Lake, StateData, SeoMetadata } from '../types/lake';
import { BASE_CANONICAL_DOMAIN, getCanonicalUrl } from './canonical';
import { DATA_AS_OF_DATE, getLakeWaterConditions } from './waterConditions';
import { GuideMeta } from '../data/guidesMeta';

/**
 * Ensures image and resource URLs are always absolute https://lake-maps.us/... URLs
 * for valid OpenGraph social cards and JSON-LD schemas.
 */
export function toAbsoluteUrl(urlOrPath?: string): string {
  if (!urlOrPath) return `${BASE_CANONICAL_DOMAIN}/og-image.jpg`;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  const clean = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${BASE_CANONICAL_DOMAIN}${clean}`;
}

/**
 * Cleanly trims a meta description to maxLength without cutting mid-word
 */
function trimMetaText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 40 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.-]+$/, '') + '.';
}

/**
 * Generate SEO metadata for an individual lake or Great Lakes harbor page
 * Targets <= 60 char title and <= 155 char description.
 */
export function generateLakeSeo(lake: Lake): SeoMetadata {
  const canonicalUrl = getCanonicalUrl(`/lake/${lake.slug}/`);
  const cond = getLakeWaterConditions(lake);
  const absImage = toAbsoluteUrl(lake.image);
  const hasGauge = lake.hasLiveGauge !== false;

  // Build concise <= 60 char title centered on intent (datum/depth for ungauged natural basins)
  let title = hasGauge
    ? `${lake.name} Water Level Today, Map & Depth (${lake.stateCode})`
    : `${lake.name} Depth Chart, Datum & Map (${lake.stateCode})`;

  if (title.length > 60) {
    title = hasGauge
      ? `${lake.name} Water Level & Map (${lake.stateCode})`
      : `${lake.name} Depth & Map (${lake.stateCode})`;
  }
  if (title.length > 60) {
    title = hasGauge
      ? `${lake.name} Water Level (${lake.stateCode})`
      : `${lake.name} Depth (${lake.stateCode})`;
  }
  if (title.length > 60) {
    title = trimMetaText(`${lake.name} (${lake.stateCode}) ${hasGauge ? 'Level' : 'Map'}`, 60).replace(/\.$/, '');
  }

  // Build concise <= 155 char meta description with live water level, wind, and depth
  const deltaPrefix = cond.levelDelta >= 0 ? '+' : '';
  const deltaStr = `${deltaPrefix}${cond.levelDelta.toFixed(1)} ft vs full pool`;
  const rawDesc = hasGauge
    ? `${lake.name} (${lake.stateCode}) water level is ${cond.currentLevel.toFixed(1)} ft (${deltaStr}) as of ${DATA_AS_OF_DATE}. Wind ${cond.windSpeedMph} mph, ${lake.maximumDepth.toLocaleString()} ft depth & map.`
    : `${lake.name} (${lake.stateCode}) datum ${lake.elevation.toLocaleString()} ft MSL, ${lake.maximumDepth.toLocaleString()} ft max depth, bathymetric depth chart, boat ramps & wind forecast (${DATA_AS_OF_DATE}).`;
  const description = trimMetaText(rawDesc, 155);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lakes', path: '/lakes/' },
    { name: lake.state, path: `/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/` },
    { name: lake.name, path: `/lake/${lake.slug}/` },
  ];

  // Schema: LakeBodyOfWater / Place with GeoCoordinates
  const bodyOfWaterSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['LakeBodyOfWater', 'Place'],
    name: lake.name,
    description: lake.description,
    url: canonicalUrl,
    image: absImage,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: lake.latitude,
      longitude: lake.longitude,
      elevation: `${lake.elevation} ft`,
    },
    address: {
      '@type': 'PostalAddress',
      addressRegion: lake.stateCode,
      addressCountry: 'US',
    },
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: `${lake.state}, United States`,
    },
  };

  // Breadcrumbs schema
  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: b.name,
      item: getCanonicalUrl(b.path),
    })),
  };

  // Dataset schema representing hydrographic gauge records
  const datasetSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `${lake.name} Water Level, Bathymetry & Wind Dataset`,
    description: `Hydrographic elevation (${cond.currentLevel.toFixed(2)} ft MSL), surface acreage (${lake.surfaceArea.toLocaleString()} acres), ${lake.maximumDepth.toLocaleString()} ft maximum depth, and public boat access records for ${lake.name}, ${lake.state}.`,
    url: canonicalUrl,
    creator: {
      '@type': 'Organization',
      name: lake.officialSource,
      url: lake.dataSourceUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Lake Maps',
      url: `${BASE_CANONICAL_DOMAIN}/`,
    },
    temporalCoverage: cond.readingTimestamp,
    spatialCoverage: {
      '@type': 'Place',
      name: `${lake.name}, ${lake.county ? `${lake.county} County, ` : ''}${lake.state}`,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: lake.latitude,
        longitude: lake.longitude,
        elevation: `${lake.elevation} ft`,
      },
    },
    variableMeasured: [
      'Water Surface Elevation (feet MSL)',
      'Net Tributary Inflow & Outflow (cfs)',
      'Wind Speed & Gusts (mph)',
      'Surface Area (acres)',
      'Maximum Bathymetric Depth (feet)',
      'Shoreline Length (miles)',
      'Centroid Coordinates (WGS84)',
    ],
    isAccessibleForFree: true,
  };

  const schemas: Record<string, unknown>[] = [bodyOfWaterSchema, breadcrumbsSchema, datasetSchema];
  if (lake.faqs && lake.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: lake.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    title,
    description,
    canonicalUrl,
    h1: `${lake.name} Water Level, Wind & Map (${lake.stateCode})`,
    ogType: 'place',
    ogImage: absImage,
    schema: schemas,
    breadcrumbs,
    noindex: !lake.indexable,
  };
}

/**
 * Generate SEO metadata for a state lake hub page
 */
export function generateStateSeo(state: StateData, lakeCount: number): SeoMetadata {
  const canonicalUrl = getCanonicalUrl(`/lakes/${state.slug}/`);
  const title = trimMetaText(`${state.name} Lake Levels, Maps & Depths (${lakeCount} Lakes)`, 60).replace(/\.$/, '');
  const description = trimMetaText(
    `Live water levels, wind speeds, depths, public boat ramps, and interactive maps for lakes across ${state.name}.`,
    155
  );

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lakes', path: '/lakes/' },
    { name: state.name, path: `/lakes/${state.slug}/` },
  ];

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${state.name} Lake Levels & Directory`,
      description: state.description,
      url: canonicalUrl,
      about: {
        '@type': 'AdministrativeArea',
        name: state.name,
        addressCountry: 'US',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: b.name,
        item: getCanonicalUrl(b.path),
      })),
    },
  ];

  return {
    title,
    description,
    canonicalUrl,
    h1: `${state.name} Lake Levels, Depths & Interactive Maps`,
    ogType: 'website',
    ogImage: `${BASE_CANONICAL_DOMAIN}/og-image.jpg`,
    schema: schemas,
    breadcrumbs,
  };
}

/**
 * Generate SEO metadata for guides
 */
export function generateGuideSeo(guide: GuideMeta, faqs?: { question: string; answer: string }[]): SeoMetadata {
  const path = `/guides/${guide.slug}/`;
  const canonicalUrl = getCanonicalUrl(path);
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lake Guides', path: '/guides/' },
    { name: guide.shortTitle, path },
  ];

  const guideAbsImage = toAbsoluteUrl(guide.heroImage);
  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      url: canonicalUrl,
      datePublished: guide.publishedDate,
      dateModified: guide.updatedDate,
      author: {
        '@type': 'Organization',
        name: 'Lake Maps Hydrographic Editorial Team',
        url: `${BASE_CANONICAL_DOMAIN}/methodology/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Lake Maps',
        url: `${BASE_CANONICAL_DOMAIN}/`,
      },
      image: guideAbsImage,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: b.name,
        item: getCanonicalUrl(b.path),
      })),
    },
  ];

  if (faqs && faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }

  return {
    title: guide.metaTitle,
    description: trimMetaText(guide.description, 155),
    canonicalUrl,
    h1: guide.title,
    ogType: 'article',
    ogImage: guideAbsImage,
    schema: schemas,
    breadcrumbs,
  };
}

/**
 * Generate SEO metadata for cluster and directory pages
 */
export function generatePageSeo(params: {
  title: string;
  description: string;
  path: string;
  h1: string;
  breadcrumbs: { name: string; path: string }[];
  faqs?: { question: string; answer: string }[];
  noindex?: boolean;
}): SeoMetadata {
  const canonicalUrl = getCanonicalUrl(params.path);

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: params.breadcrumbs.map((b, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: b.name,
      item: getCanonicalUrl(b.path),
    })),
  };

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: params.title,
      description: params.description,
      url: canonicalUrl,
    },
    breadcrumbsSchema,
  ];

  if (params.faqs && params.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: params.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    title: params.title.includes('Lake Maps') ? params.title : `${params.title} | Lake Maps`,
    description: trimMetaText(params.description, 155),
    canonicalUrl,
    h1: params.h1,
    ogType: 'website',
    ogImage: `${BASE_CANONICAL_DOMAIN}/og-image.jpg`,
    schema: schemas,
    breadcrumbs: params.breadcrumbs,
    noindex: params.noindex,
  };
}

/**
 * DOM Meta tag updater function for SPA runtime.
 * Updates document.title, meta tags, link canonical, and JSON-LD script tags.
 */
export function applySeoToDom(seo: SeoMetadata): void {
  document.title = seo.title;

  const setMeta = (attr: string, value: string, content: string) => {
    let el = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, value);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  setMeta('name', 'description', seo.description);
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', seo.canonicalUrl);
  setMeta('property', 'og:type', seo.ogType || 'website');
  setMeta('property', 'og:site_name', 'Lake Maps');
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:url', seo.canonicalUrl);

  const ogImg = toAbsoluteUrl(seo.ogImage);
  setMeta('property', 'og:image', ogImg);
  setMeta('property', 'og:image:secure_url', ogImg);
  setMeta('property', 'og:image:width', '1200');
  setMeta('property', 'og:image:height', '630');
  setMeta('property', 'og:image:alt', seo.title);
  setMeta('name', 'twitter:image', ogImg);

  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = seo.canonicalUrl;

  if (seo.noindex) {
    setMeta('name', 'robots', 'noindex, follow');
  } else {
    setMeta('name', 'robots', 'index, follow');
  }

  const existingScripts = document.querySelectorAll('script[data-seo-jsonld="true"]');
  existingScripts.forEach(s => s.remove());

  if (seo.schema) {
    const schemas = Array.isArray(seo.schema) ? seo.schema : [seo.schema];
    schemas.forEach(schemaObj => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'true');
      script.textContent = JSON.stringify(schemaObj, null, 2);
      document.head.appendChild(script);
    });
  }
}
