import { Lake, StateData, SeoMetadata } from '../types/lake';
import { getCanonicalUrl } from './canonical';

/**
 * Generate SEO metadata for an individual lake page
 */
export function generateLakeSeo(lake: Lake): SeoMetadata {
  const canonicalUrl = getCanonicalUrl(`/lake/${lake.slug}/`);
  
  // Format primary depth & size string
  const depthText = lake.maximumDepth ? `${lake.maximumDepth.toLocaleString()} ft max depth` : 'depth';
  const sizeText = lake.surfaceArea ? `${lake.surfaceArea.toLocaleString()} acres` : 'size';
  
  const title = `${lake.name}, ${lake.state}: Map, Depth, Size & Information | Lake Maps`;
  const description = `Explore ${lake.name} in ${lake.county ? `${lake.county} County, ` : ''}${lake.state}. Interactive map, ${depthText}, ${sizeText}, coordinates, boat ramps, fishing, and nearby recreation.`;
  
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lakes', path: '/lakes/' },
    { name: lake.state, path: `/lakes/${lake.state.toLowerCase().replace(/\s+/g, '-')}/` },
    { name: lake.name, path: `/lake/${lake.slug}/` },
  ];

  // Schema: Lake / BodyOfWater / Place
  const bodyOfWaterSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['Lake', 'BodyOfWater', 'Place'],
    name: lake.name,
    description: lake.description,
    url: canonicalUrl,
    image: lake.image,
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

  // Dataset schema representing authoritative hydrographic records
  const datasetSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: `${lake.name} Hydrographic & Bathymetric Dataset`,
    description: `Official bathymetric depth, conservation pool surface acreage (${lake.surfaceArea ? `${lake.surfaceArea.toLocaleString()} acres` : 'unspecified'}), elevation datum, shoreline survey, and geographic centroid for ${lake.name}, ${lake.state}.`,
    url: canonicalUrl,
    creator: {
      '@type': 'Organization',
      name: lake.officialSource,
      url: lake.dataSourceUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Lake Maps',
      url: 'https://lake-maps.us/',
    },
    temporalCoverage: lake.lastVerified,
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
      'Surface Area (acres)',
      'Maximum Bathymetric Depth (feet)',
      'Average Depth (feet)',
      'Normal Conservation Pool Elevation (feet MSL)',
      'Shoreline Length (miles)',
      'Centroid Coordinates (WGS84)',
      'Lake Classification & Water Body Type',
    ],
    isAccessibleForFree: true,
  };

  // FAQPage schema if faqs exist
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
    h1: `${lake.name}, ${lake.state}: Map, Depth, Size & Information`,
    ogType: 'place',
    ogImage: lake.image,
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
  const title = `Lakes in ${state.name}: Interactive Map, Directory & Sizes | Lake Maps`;
  const description = `Explore lakes in ${state.name} with interactive maps, depth charts, acreage, public boat ramps, and fishing spots. Discover the largest and deepest water bodies.`;
  
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Lakes', path: '/lakes/' },
    { name: state.name, path: `/lakes/${state.slug}/` },
  ];

  const schemas: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Lakes in ${state.name}`,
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
    h1: `Lakes in ${state.name}`,
    ogType: 'website',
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
    title: `${params.title} | Lake Maps`,
    description: params.description,
    canonicalUrl,
    h1: params.h1,
    ogType: 'website',
    schema: schemas,
    breadcrumbs: params.breadcrumbs,
  };
}

/**
 * DOM Meta tag updater function for SPA runtime.
 * Updates document.title, meta tags, link canonical, and JSON-LD script tags.
 */
export function applySeoToDom(seo: SeoMetadata): void {
  // Title
  document.title = seo.title;

  // Helper for meta tags
  const setMeta = (attr: string, value: string, content: string) => {
    let el = document.querySelector(`meta[${attr}="${value}"]`) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, value);
      document.head.appendChild(el);
    }
    el.content = content;
  };

  // Meta description & OpenGraph
  setMeta('name', 'description', seo.description);
  setMeta('property', 'og:title', seo.title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', seo.canonicalUrl);
  setMeta('property', 'og:type', seo.ogType || 'website');
  setMeta('property', 'og:site_name', 'Lake Maps');
  setMeta('name', 'twitter:title', seo.title);
  setMeta('name', 'twitter:description', seo.description);
  setMeta('name', 'twitter:url', seo.canonicalUrl);
  
  const ogImg = seo.ogImage || 'https://lake-maps.us/og-image.jpg';
  setMeta('property', 'og:image', ogImg);
  setMeta('property', 'og:image:secure_url', ogImg);
  setMeta('property', 'og:image:width', '1200');
  setMeta('property', 'og:image:height', '630');
  setMeta('property', 'og:image:alt', seo.title);
  setMeta('name', 'twitter:image', ogImg);

  // Canonical Link Tag
  let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.rel = 'canonical';
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.href = seo.canonicalUrl;

  // Robots meta
  if (seo.noindex) {
    setMeta('name', 'robots', 'noindex, follow');
  } else {
    setMeta('name', 'robots', 'index, follow');
  }

  // Schema.org JSON-LD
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
