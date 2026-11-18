import { LAKES_DATA } from '../data/lakes';
import { US_STATES } from '../data/states';
import { GUIDES_META, COMPARISON_PAIRS } from '../data/guidesMeta';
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
  { path: '/guides/', priority: '0.9', changefreq: 'weekly' },
  ...GUIDES_META.map(g => ({
    path: `/guides/${g.slug}/`,
    priority: '0.85',
    changefreq: 'weekly',
  })),
  ...COMPARISON_PAIRS.map(p => ({
    path: `/compare/${p.slug}/`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
  { path: '/glossary/', priority: '0.85', changefreq: 'monthly' },
  { path: '/lake-conditions-widget/', priority: '0.8', changefreq: 'monthly' },
  { path: '/about/', priority: '0.5', changefreq: 'monthly' },
  { path: '/methodology/', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact/', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms/', priority: '0.3', changefreq: 'yearly' },
];

export function generateAllUrlsSitemapXml(): string {
  const currentDate = new Date().toISOString().split('T')[0];

  const coreEntries = CORE_PAGES.map(p => `  <url>
    <loc>${getCanonicalUrl(p.path)}</loc>
    <lastmod>${currentDate}</lastmod>
  </url>`);

  const stateEntries = US_STATES.map(s => `  <url>
    <loc>${getCanonicalUrl(`/lakes/${s.slug}/`)}</loc>
    <lastmod>${currentDate}</lastmod>
  </url>`);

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

export function generateLakesSitemapXml(): string {
  const indexableLakes = LAKES_DATA.filter(l => l.indexable);
  const urlEntries = indexableLakes.map(l => `  <url>
    <loc>${getCanonicalUrl(`/lake/${l.slug}/`)}</loc>
    <lastmod>${l.lastVerified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${l.featured ? '0.9' : '0.8'}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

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

export function generateRobotsTxt(): string {
  return `# robots.txt for lake-maps.us
User-agent: *
Allow: /
Allow: /water-level-calculator/
Allow: /lake/
Allow: /lakes/
Allow: /guides/
Allow: /glossary/
Allow: /compare/
Allow: /lake-conditions-widget/
Allow: /largest-lakes/
Allow: /deepest-lakes/
Allow: /lake-maps/
Allow: /lake-fishing/
Allow: /lake-boating/
Allow: /lake-camping/
Allow: /lake-comparisons/

# Block crawl parameters, widget embeds, and internal search queries
Disallow: /*?*
Disallow: /widget/
Disallow: /api/
Disallow: /_dev/

# Sitemaps
Sitemap: ${BASE_CANONICAL_DOMAIN}/sitemap.xml
`;
}
