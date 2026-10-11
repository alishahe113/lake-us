import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LAKES_DATA } from '../src/data/lakes.ts';
import { US_STATES } from '../src/data/states.ts';
import {
  CORE_PAGES,
  generateAllUrlsSitemapXml,
  generatePagesSitemapXml,
  generateStatesSitemapXml,
  generateLakesSitemapXml
} from '../src/utils/sitemap.ts';
import { generateLakeSeo, generateStateSeo, generatePageSeo } from '../src/utils/seo.ts';
import { getCanonicalUrl } from '../src/utils/canonical.ts';
import { SeoMetadata } from '../src/types/lake.ts';

// Setup minimal browser polyfills for Node.js SSR rendering
const g = globalThis as any;
g.window = {
  location: { pathname: '/' },
  addEventListener: () => {},
  removeEventListener: () => {},
  history: { pushState: () => {} },
  scrollTo: () => {},
  requestAnimationFrame: (cb: any) => setTimeout(cb, 0),
  cancelAnimationFrame: () => {},
  screen: {},
  devicePixelRatio: 1,
};
g.document = {
  title: '',
  querySelector: () => null,
  querySelectorAll: () => [],
  documentElement: { style: {} },
  createElement: () => ({ style: {} }),
  getElementsByTagName: () => [],
};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

if (!fs.existsSync(distDir)) {
  console.error('Error: dist directory does not exist. Run vite build first.');
  process.exit(1);
}

const templatePath = path.join(distDir, 'index.html');
const templateHtml = fs.readFileSync(templatePath, 'utf-8');

interface RouteToRender {
  path: string;
  seo: SeoMetadata;
}

const routesToRender: RouteToRender[] = [];

// 1. Core Pages (including Homepage '/')
CORE_PAGES.forEach(page => {
  let seo: SeoMetadata;
  if (page.path === '/') {
    seo = {
      title: 'Lake Maps – US Lake Database, Interactive Maps & Depths',
      description: 'Authoritative United States lake database and interactive maps. Explore verified lake depth, acreage, elevations, coordinates, boat ramps, and fishing spots.',
      canonicalUrl: getCanonicalUrl('/'),
      h1: 'Lake Maps: Explore Lakes Across the United States',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      ogType: 'website',
      ogImage: 'https://lake-maps.us/og-image.jpg',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Lake Maps',
          url: 'https://lake-maps.us/',
          description: 'Authoritative United States lake directory and interactive mapping engine.',
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://lake-maps.us/?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        },
      ],
    };
  } else if (page.path === '/water-level-calculator/') {
    seo = {
      title: 'Lake Water Level & Storage Volume Calculator | Lake Maps',
      description: 'Calculate reservoir water level departure, storage volume fluctuations in acre-feet and gallons, horizontal shoreline displacement, and refill projections.',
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
          description: 'Calculate reservoir water level departure, storage volume fluctuations in acre-feet and gallons, horizontal shoreline displacement, and refill projections.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      ],
    };
  } else if (page.path === '/lakes/') {
    seo = generatePageSeo({
      title: 'Lakes by State: All 50 US States Lake Directory',
      description: 'Directory of lakes across all 50 US states. Access interactive state lake maps, deepest and largest water bodies, and public access points.',
      path: '/lakes/',
      h1: 'Lakes by State: All 50 US States Directory',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lakes by State', path: '/lakes/' },
      ],
    });
  } else if (page.path === '/largest-lakes/') {
    seo = generatePageSeo({
      title: 'Largest Lakes in the United States by Surface Area',
      description: 'Ranked list of the largest lakes in the United States by surface acreage. Compare Great Lakes, reservoirs, and natural inland freshwater bodies.',
      path: '/largest-lakes/',
      h1: 'Largest Lakes in the United States by Surface Area',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Largest Lakes', path: '/largest-lakes/' },
      ],
    });
  } else if (page.path === '/deepest-lakes/') {
    seo = generatePageSeo({
      title: 'Deepest Lakes in the United States: Official Bathymetry',
      description: 'Discover the deepest lakes in the United States, including Crater Lake (1,949 ft), Lake Tahoe, and Lake Chelan, with bathymetric data.',
      path: '/deepest-lakes/',
      h1: 'Deepest Lakes in the United States: Verified Bathymetry',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Deepest Lakes', path: '/deepest-lakes/' },
      ],
    });
  } else if (page.path === '/lake-maps/') {
    seo = generatePageSeo({
      title: 'United States Lake Map Explorer: Interactive GIS Database',
      description: 'Interactive map of lakes across the United States. Filter by state, depth, surface area, and recreation to explore coordinates and bathymetry.',
      path: '/lake-maps/',
      h1: 'United States Lake Map Explorer: Interactive GIS Database',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lake Maps Explorer', path: '/lake-maps/' },
      ],
    });
  } else if (page.path === '/lake-fishing/') {
    seo = generatePageSeo({
      title: 'US Lake Fishing Guide: Species, Ramps & Regulations',
      description: 'Directory of freshwater fishing lakes across the United States. Find bass, walleye, trout, and catfish hotspots with public boat launch directories.',
      path: '/lake-fishing/',
      h1: 'US Lake Fishing Guide: Species, Public Ramps & Fisheries',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Fishing Guide', path: '/lake-fishing/' },
      ],
    });
  } else if (page.path === '/lake-boating/') {
    seo = generatePageSeo({
      title: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
      description: 'Guide to boating on US lakes. Find public boat ramps, full-service marinas, navigation regulations, and recreational waterways.',
      path: '/lake-boating/',
      h1: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Boating Guide', path: '/lake-boating/' },
      ],
    });
  } else if (page.path === '/lake-camping/') {
    seo = generatePageSeo({
      title: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
      description: 'Lakeside campgrounds and state parks across the United States. Explore waterfront tent sites, RV parks, and wilderness recreation.',
      path: '/lake-camping/',
      h1: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Camping Guide', path: '/lake-camping/' },
      ],
    });
  } else if (page.path === '/lake-comparisons/') {
    seo = generatePageSeo({
      title: 'US Lake Comparison Tool: Side-by-Side Analysis',
      description: 'Compare US lakes side-by-side. Compare surface area, depth, elevation, shoreline, coordinates, and activities with interactive visual charts.',
      path: '/lake-comparisons/',
      h1: 'US Lake Comparison Tool: Side-by-Side Analysis',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lake Comparisons', path: '/lake-comparisons/' },
      ],
    });
  } else if (page.path === '/about/') {
    seo = generatePageSeo({
      title: 'About Lake Maps: Authoritative US Lake Database',
      description: 'Learn about Lake Maps (lake-maps.us), our data verification standards with USGS, USACE, and our zero-fabrication hydrologic mission.',
      path: '/about/',
      h1: 'About Lake Maps: Authoritative US Lake Database',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about/' },
      ],
    });
  } else if (page.path === '/methodology/') {
    seo = generatePageSeo({
      title: 'Lake Maps Hydrologic Data & Verification Methodology',
      description: 'Authoritative data governance, zero-fabrication standard, and QA/QC verification pipelines across 30,000+ public U.S. water bodies.',
      path: '/methodology/',
      h1: 'Lake Maps Hydrologic Data & Verification Methodology',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Data Methodology', path: '/methodology/' },
      ],
    });
  } else if (page.path === '/contact/') {
    seo = generatePageSeo({
      title: 'Contact the Lake Maps Editorial Team',
      description: 'Submit lake bathymetric data, newly constructed public boat ramps, or corrections from official state agencies to the Lake Maps GIS team.',
      path: '/contact/',
      h1: 'Contact the Lake Maps Editorial Team',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact/' },
      ],
    });
  } else if (page.path === '/privacy-policy/') {
    seo = generatePageSeo({
      title: 'Privacy Policy | Lake Maps',
      description: 'Lake Maps privacy policy regarding analytics, cookies, and data integrity.',
      path: '/privacy-policy/',
      h1: 'Privacy Policy',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy/' },
      ],
    });
  } else if (page.path === '/terms/') {
    seo = generatePageSeo({
      title: 'Terms of Use | Lake Maps',
      description: 'Lake Maps terms of use, navigation disclaimer, and data usage terms.',
      path: '/terms/',
      h1: 'Terms of Use',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms/' },
      ],
    });
  } else {
    seo = generatePageSeo({
      title: 'Lake Maps – US Lake Database & Interactive Maps',
      description: 'Authoritative US lake directory with interactive maps, depth, surface area, elevation, coordinates, fishing, and boating.',
      path: page.path,
      h1: 'Lake Maps',
      breadcrumbs: [{ name: 'Home', path: '/' }],
    });
  }

  routesToRender.push({ path: page.path, seo });
});

// 2. 50 US States
US_STATES.forEach(state => {
  const seo = generateStateSeo(state, 10);
  routesToRender.push({ path: `/lakes/${state.slug}/`, seo });
});

// 3. All Indexable Lakes
const indexableLakes = LAKES_DATA.filter(l => l.indexable);
indexableLakes.forEach(lake => {
  const seo = generateLakeSeo(lake);
  routesToRender.push({ path: `/lake/${lake.slug}/`, seo });
});

console.log(`Pre-rendering ${routesToRender.length} static HTML pages with full SSR markup...`);

function injectSeoIntoHtml(html: string, seo: SeoMetadata): string {
  let output = html;

  // Replace Title
  output = output.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);

  // Replace Description
  output = output.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  // Replace Canonical
  output = output.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`
  );

  // Replace og:title
  output = output.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
  );

  // Replace og:description
  output = output.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  // Replace og:url
  output = output.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${seo.canonicalUrl}" />`
  );

  // Replace og:image
  const ogImg = seo.ogImage || 'https://lake-maps.us/og-image.jpg';
  output = output.replace(
    /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:image" content="${ogImg}" />`
  );
  output = output.replace(
    /<meta\s+property="og:image:secure_url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:image:secure_url" content="${ogImg}" />`
  );

  // Replace twitter tags
  output = output.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${ogImg}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:url"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:url" content="${seo.canonicalUrl}" />`
  );

  // Inject Schema.org JSON-LD
  if (seo.schema) {
    const schemas = Array.isArray(seo.schema) ? seo.schema : [seo.schema];
    const scriptTags = schemas
      .map(
        s => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(s)}</script>`
      )
      .join('\n');
    output = output.replace('</head>', `${scriptTags}\n</head>`);
  }

  return output;
}

async function renderAll() {
  const React = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { default: App } = await import('../src/App.tsx');

  let count = 0;
  for (const route of routesToRender) {
    const cleanRoute = route.path.replace(/^\//, '').replace(/\/$/, '');
    let targetHtmlPath: string;

    if (cleanRoute === '') {
      targetHtmlPath = path.join(distDir, 'index.html');
    } else {
      const targetDir = path.join(distDir, cleanRoute);
      fs.mkdirSync(targetDir, { recursive: true });
      targetHtmlPath = path.join(targetDir, 'index.html');
    }

    // SSR render React DOM to string for full crawlability and internal link detection
    let bodyHtml = '';
    try {
      bodyHtml = renderToString(React.createElement(App as React.ComponentType<{ initialPath?: string }>, { initialPath: route.path }));
    } catch (err) {
      console.warn(`SSR render warning for ${route.path}:`, err);
    }

    let renderedHtml = injectSeoIntoHtml(templateHtml, route.seo);
    if (bodyHtml) {
      renderedHtml = renderedHtml.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
    }

    fs.writeFileSync(targetHtmlPath, renderedHtml, 'utf-8');
    count++;
  }

  // Also create dist/404.html
  let notFoundBody = '';
  try {
    notFoundBody = renderToString(React.createElement(App as React.ComponentType<{ initialPath?: string }>, { initialPath: '/404.html' }));
  } catch (err) {
    console.warn('SSR 404 warning:', err);
  }

  let notFoundHtml = injectSeoIntoHtml(templateHtml, {
    title: 'Page Not Found (404) | Lake Maps',
    description: 'The requested lake, state directory, or guide was not found on Lake Maps.',
    canonicalUrl: 'https://lake-maps.us/404.html',
    h1: 'Page Not Found (404)',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    noindex: true,
  });
  if (notFoundBody) {
    notFoundHtml = notFoundHtml.replace('<div id="root"></div>', `<div id="root">${notFoundBody}</div>`);
  }
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  // Generate physical 301 redirect file for legacy French Lake English Mountain Quad SHTML URL
  const calDir = path.join(distDir, 'california');
  fs.mkdirSync(calDir, { recursive: true });
  const shtmlRedirectContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>301 Moved Permanently - French Lake (English Mountain Quad) | Lake Maps</title>
  <link rel="canonical" href="https://lake-maps.us/lake/french-lake-english-mountain-quad/" />
  <meta http-equiv="refresh" content="0; url=https://lake-maps.us/lake/french-lake-english-mountain-quad/" />
  <meta name="robots" content="noindex, follow" />
  <script>
    window.location.replace('/lake/french-lake-english-mountain-quad/');
  </script>
</head>
<body style="background:#020617;color:#94a3b8;font-family:system-ui,-apple-system,sans-serif;padding:60px 20px;text-align:center;">
  <div style="max-width:600px;margin:0 auto;background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:32px;box-shadow:0 20px 25px -5px rgba(0,0,0,0.5);">
    <h2 style="color:#f8fafc;margin-top:0;font-size:24px;">French Lake (English Mountain Quad)</h2>
    <p style="font-size:15px;line-height:1.6;color:#cbd5e1;">This page has permanently moved to our interactive California lake guide:</p>
    <p style="margin:24px 0;">
      <a href="/lake/french-lake-english-mountain-quad/" style="display:inline-block;background:#0891b2;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:10px;font-weight:600;font-size:14px;">
        Go to French Lake Page &rarr;
      </a>
    </p>
    <p style="font-size:12px;color:#64748b;">If you are not redirected automatically within a few seconds, please click the button above.</p>
  </div>
</body>
</html>`;
  fs.writeFileSync(path.join(calDir, 'french-lake-english-mountain-quad.shtml'), shtmlRedirectContent, 'utf-8');

  // Generate latest XML Sitemaps in dist and public
  const publicDir = path.resolve(__dirname, '../public');
  const allSitemapXml = generateAllUrlsSitemapXml();
  const pagesSitemapXml = generatePagesSitemapXml();
  const statesSitemapXml = generateStatesSitemapXml();
  const lakesSitemapXml = generateLakesSitemapXml();

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), allSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), allSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-pages.xml'), pagesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-pages.xml'), pagesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-states.xml'), statesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-states.xml'), statesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-lakes.xml'), lakesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-lakes.xml'), lakesSitemapXml, 'utf-8');

  console.log(`Pre-rendering complete! Successfully created ${count} static SSR route files, 404.html, XML sitemaps, and legacy SHTML redirect in dist/`);
}

renderAll().catch(err => {
  console.error('Prerender error:', err);
  process.exit(1);
});
