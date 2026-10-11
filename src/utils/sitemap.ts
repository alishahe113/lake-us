import { LAKES_DATA } from '../data/lakes';
import { US_STATES } from '../data/states';
import { BASE_CANONICAL_DOMAIN, getCanonicalUrl } from './canonical';

export const CORE_PAGES = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/water-level-calculator/', priority: '0.9', changefreq: 'weekly' },
  { path: '/lakes/', priority: '0.9', changefreq: 'weekly' },
  { path: '/largest-lakes/', priority: '0.8', changefreq: 'weekly' },
  { path: '/deepest-lakes/', priority: '0.8', changefreq: 'weekly' },
  { path: '/lake-maps/', priority: '0.9', changefreq: 'weekly' },
  { path: '/lake-fishing/', priority: '0.8', changefreq: 'weekly' },
  { path: '/lake-boating/', priority: '0.8', changefreq: 'weekly' },
  { path: '/lake-camping/', priority: '0.8', changefreq: 'weekly' },
  { path: '/lake-comparisons/', priority: '0.8', changefreq: 'weekly' },
  { path: '/about/', priority: '0.5', changefreq: 'monthly' },
  { path: '/methodology/', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms/', priority: '0.3', changefreq: 'yearly' },
];

/**
 * Generate Unified XML Sitemap with ALL URLs listed in a single standard urlset
 * Matches the Google-supported sitemaps.org format:
 * <?xml version="1.0" encoding="UTF-8"?>
 * <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
 *   <url>
 *     <loc>https://lake-maps.us/...</loc>
 *     <lastmod>YYYY-MM-DD</lastmod>
 *   </url>
 * </urlset>
 */
export function generateAllUrlsSitemapXml(): string {
  const currentDate = new Date().toISOString().split('T')[0];

  // 1. Core pages
  const coreEntries = CORE_PAGES.map(p => `  <url>
    <loc>${getCanonicalUrl(p.path)}</loc>
    <lastmod>${currentDate}</lastmod>
  </url>`);

  // 2. 50 US State directories
  const stateEntries = US_STATES.map(s => `  <url>
    <loc>${getCanonicalUrl(`/lakes/${s.slug}/`)}</loc>
    <lastmod>${currentDate}</lastmod>
  </url>`);

  // 3. All indexable lake detail records
  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const lakeEntries = indexableLakes.map(l => `  <url>
    <loc>${getCanonicalUrl(`/lake/${l.slug}/`)}</loc>
    <lastmod>${l.lastVerified || currentDate}</lastmod>
  </url>`);

  const allEntries = [...coreEntries, ...stateEntries, ...lakeEntries].join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries}
</urlset>`;
}

/**
 * Generate XML string for core static and topic cluster pages
 */
export function generatePagesSitemapXml(): string {
  const currentDate = new Date().toISOString().split('T')[0];
  const urlEntries = CORE_PAGES.map(p => `  <url>
    <loc>${getCanonicalUrl(p.path)}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Generate XML string for all 50 US State lake pages
 */
export function generateStatesSitemapXml(): string {
  const currentDate = new Date().toISOString().split('T')[0];
  const urlEntries = US_STATES.map(s => `  <url>
    <loc>${getCanonicalUrl(`/lakes/${s.slug}/`)}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Generate XML string for all indexable individual Lake pages
 * Strictly excludes any noindex/draft lake records
 */
export function generateLakesSitemapXml(): string {
  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const urlEntries = indexableLakes.map(l => `  <url>
    <loc>${getCanonicalUrl(`/lake/${l.slug}/`)}</loc>
    <lastmod>${l.lastVerified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${l.featured ? '0.9' : '0.8'}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/**
 * Generate XML Sitemap Index pointing to segmented sub-sitemaps
 */
export function generateSitemapIndexXml(): string {
  const currentDate = new Date().toISOString().split('T')[0];
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_CANONICAL_DOMAIN}/sitemap-pages.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_CANONICAL_DOMAIN}/sitemap-states.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_CANONICAL_DOMAIN}/sitemap-lakes.xml</loc>
    <lastmod>${currentDate}</lastmod>
  </sitemap>
</sitemapindex>`;
}

/**
 * Generate robots.txt
 */
export function generateRobotsTxt(): string {
  return `# robots.txt for lake-maps.us
User-agent: *
Allow: /
Allow: /water-level-calculator/
Allow: /lake/
Allow: /lakes/
Allow: /largest-lakes/
Allow: /deepest-lakes/
Allow: /lake-maps/
Allow: /lake-fishing/
Allow: /lake-boating/
Allow: /lake-camping/
Allow: /lake-comparisons/

# Block crawl parameters and internal search queries to preserve crawl budget
Disallow: /*?*
Disallow: /api/
Disallow: /_dev/

# Sitemaps
Sitemap: ${BASE_CANONICAL_DOMAIN}/sitemap.xml
`;
}
