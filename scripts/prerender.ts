import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { LAKES_DATA, LAKES_BY_STATE } from '../src/data/lakes.ts';
import { US_STATES } from '../src/data/states.ts';
import { GUIDES_BY_SLUG } from '../src/data/guides.ts';
import {
  CORE_PAGES,
  generateAllUrlsSitemapXml,
  generatePagesSitemapXml,
  generateStatesSitemapXml,
  generateLakesSitemapXml,
  generateRobotsTxt,
} from '../src/utils/sitemap.ts';
import { generateLakeSeo, generateStateSeo, generatePageSeo } from '../src/utils/seo.ts';
import { resolveRouteSeo } from '../src/utils/routeSeo.ts';
import { SeoMetadata } from '../src/types/lake.ts';

// Setup minimal browser polyfills for Node.js SSR rendering
const g = globalThis as any;
g.window = {
  location: { pathname: '/' },
  addEventListener: () => {},
  removeEventListener: () => {},
  history: { pushState: () => {}, replaceState: () => {} },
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

// 1. Core Pages, Opportunity Hubs, 20 Metro Hubs, Guides & Comparisons
CORE_PAGES.forEach(page => {
  const resolved = resolveRouteSeo(page.path, slug => GUIDES_BY_SLUG.get(slug)?.faqs);
  routesToRender.push({ path: page.path, seo: resolved.seo });
});

// 2. 50 US States
US_STATES.forEach(state => {
  const indexableCount = (LAKES_BY_STATE.get(state.name) || []).filter(l => l.indexable).length;
  const seo = generateStateSeo(state, indexableCount);
  routesToRender.push({ path: `/lakes/${state.slug}/`, seo });
});

// 3. All Lakes (indexable lakes get index, follow + sitemap entry; thin lakes get noindex, follow HTML)
LAKES_DATA.forEach(lake => {
  const seo = generateLakeSeo(lake);
  routesToRender.push({ path: `/lake/${lake.slug}/`, seo });
  if (lake.indexable) {
    routesToRender.push({
      path: `/widget/${lake.slug}/`,
      seo: generatePageSeo({
        title: `${lake.name} Live Conditions Widget`,
        description: `Embeddable water level and wind conditions badge for ${lake.name}, ${lake.stateCode}.`,
        path: `/widget/${lake.slug}/`,
        h1: `${lake.name} Conditions`,
        breadcrumbs: [],
        noindex: true,
      }),
    });
  }
});

console.log(`Pre-rendering ${routesToRender.length} static HTML pages with full SSR markup...`);

function injectSeoIntoHtml(html: string, seo: SeoMetadata): string {
  let output = html;

  output = output.replace(/<title>.*?<\/title>/i, `<title>${seo.title}</title>`);

  output = output.replace(
    /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
    `<meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  output = output.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
    `<link rel="canonical" href="${seo.canonicalUrl}" />`
  );

  output = output.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
  );

  output = output.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  output = output.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:url" content="${seo.canonicalUrl}" />`
  );

  const ogImg = seo.ogImage || 'https://lake-maps.us/og-image.jpg';
  output = output.replace(
    /<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:image" content="${ogImg}" />`
  );
  output = output.replace(
    /<meta\s+property="og:image:secure_url"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:image:secure_url" content="${ogImg}" />`
  );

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

  const robotsValue = seo.noindex ? 'noindex, follow' : 'index, follow';
  if (/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i.test(output)) {
    output = output.replace(
      /<meta\s+name="robots"\s+content=".*?"\s*\/?>/i,
      `<meta name="robots" content="${robotsValue}" />`
    );
  } else {
    output = output.replace('</head>', `<meta name="robots" content="${robotsValue}" />\n</head>`);
  }

  if (seo.schema) {
    const schemas = Array.isArray(seo.schema) ? seo.schema : [seo.schema];
    const scriptTags = schemas
      .map(s => `<script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(s)}</script>`)
      .join('\n');
    output = output.replace('</head>', `${scriptTags}\n</head>`);
  }

  return output;
}

async function renderAll() {
  const React = await import('react');
  const { renderToString } = await import('react-dom/server');
  const { default: PrerenderApp } = await import('../src/PrerenderApp.tsx');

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

    let bodyHtml = '';
    try {
      bodyHtml = renderToString(
        React.createElement(PrerenderApp as React.ComponentType<{ initialPath: string }>, {
          initialPath: route.path,
        })
      );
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

  let notFoundBody = '';
  try {
    notFoundBody = renderToString(
      React.createElement(PrerenderApp as React.ComponentType<{ initialPath: string }>, {
        initialPath: '/404.html',
      })
    );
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

  const publicDir = path.resolve(__dirname, '../public');
  const allSitemapXml = generateAllUrlsSitemapXml();
  const pagesSitemapXml = generatePagesSitemapXml();
  const statesSitemapXml = generateStatesSitemapXml();
  const lakesSitemapXml = generateLakesSitemapXml();
  const robotsTxt = generateRobotsTxt();

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), allSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), allSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-pages.xml'), pagesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-pages.xml'), pagesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-states.xml'), statesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-states.xml'), statesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'sitemap-lakes.xml'), lakesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap-lakes.xml'), lakesSitemapXml, 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');

  console.log(`Pre-rendering complete! Successfully created ${count} static SSR route files, 404.html, XML sitemaps, and legacy SHTML redirect in dist/`);
}

renderAll().catch(err => {
  console.error('Prerender error:', err);
  process.exit(1);
});
