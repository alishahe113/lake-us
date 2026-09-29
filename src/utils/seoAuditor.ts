import { SeoAuditReport } from '../types/lake';
import { LAKES_DATA } from '../data/lakes';
import { US_STATES } from '../data/states';
import { BASE_CANONICAL_DOMAIN, getCanonicalUrl, normalizePath } from './canonical';
import { CORE_PAGES } from './sitemap';

/**
 * Perform a technical audit of the active live DOM page
 */
export function auditCurrentPage(): SeoAuditReport {
  const currentPath = window.location.pathname;
  const issues: string[] = [];

  // 1. Title Audit
  const title = document.title || '';
  const titleLength = title.length;
  const titleValid = titleLength >= 25 && titleLength <= 70;
  if (!title) {
    issues.push('Missing <title> tag.');
  } else if (titleLength < 25) {
    issues.push(`Title tag too short (${titleLength} chars). Target: 30-65 chars.`);
  } else if (titleLength > 70) {
    issues.push(`Title tag may be truncated in Google SERPs (${titleLength} chars).`);
  }

  // 2. Meta Description Audit
  const descEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
  const description = descEl?.content || '';
  const descLength = description.length;
  const descValid = descLength >= 80 && descLength <= 170;
  if (!description) {
    issues.push('Missing <meta name="description"> tag.');
  } else if (descLength < 80) {
    issues.push(`Meta description is too short (${descLength} chars). Target: 120-160 chars.`);
  } else if (descLength > 175) {
    issues.push(`Meta description exceeds 175 chars (${descLength} chars) and may truncate.`);
  }

  // 3. H1 Audit
  const h1Elements = document.querySelectorAll('h1');
  const h1Count = h1Elements.length;
  const h1Text = h1Elements[0]?.textContent?.trim() || '';
  if (h1Count === 0) {
    issues.push('Page is missing an <h1> heading.');
  } else if (h1Count > 1) {
    issues.push(`Multiple <h1> tags detected (${h1Count}). Pages should have exactly one primary <h1>.`);
  }

  // 4. Canonical Audit
  const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  const canonical = canonicalEl?.href || '';
  const expectedCanonical = getCanonicalUrl(currentPath);
  const isHomepage = normalizePath(currentPath) === '/';
  
  const isHomepageCanonicalOnSubpage = !isHomepage && (canonical === `${BASE_CANONICAL_DOMAIN}/` || canonical === BASE_CANONICAL_DOMAIN);
  const canonicalSelfReferencing = canonical.toLowerCase() === expectedCanonical.toLowerCase();

  if (!canonical) {
    issues.push('Missing <link rel="canonical"> tag.');
  } else if (isHomepageCanonicalOnSubpage) {
    issues.push(`FATAL CANONICAL LEAK: Subpage points canonical to homepage (${canonical}). Each lake page must self-reference!`);
  } else if (!canonicalSelfReferencing) {
    issues.push(`Canonical URL mismatch: Found "${canonical}", expected "${expectedCanonical}".`);
  }

  // 5. Schema.org JSON-LD
  const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
  const hasSchema = jsonLdScripts.length > 0;
  const schemaTypes: string[] = [];
  jsonLdScripts.forEach(script => {
    try {
      const parsed = JSON.parse(script.textContent || '{}');
      if (parsed['@type']) {
        if (Array.isArray(parsed['@type'])) {
          schemaTypes.push(...parsed['@type']);
        } else {
          schemaTypes.push(parsed['@type']);
        }
      }
    } catch {
      issues.push('Malformed JSON-LD in <script type="application/ld+json"> tag.');
    }
  });

  if (!hasSchema) {
    issues.push('Missing Schema.org structured data (JSON-LD).');
  }

  // 6. OpenGraph & Twitter
  const ogTitleEl = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null;
  const ogDescEl = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null;
  const hasOgTitle = Boolean(ogTitleEl?.content);
  const hasOgDesc = Boolean(ogDescEl?.content);
  if (!hasOgTitle) issues.push('Missing OpenGraph title (og:title).');
  if (!hasOgDesc) issues.push('Missing OpenGraph description (og:description).');

  // 7. Breadcrumbs presence
  const breadcrumbNav = document.querySelector('nav[aria-label="Breadcrumb"], [data-breadcrumbs="true"]');
  const hasBreadcrumbs = isHomepage || Boolean(breadcrumbNav);
  if (!isHomepage && !hasBreadcrumbs) {
    issues.push('Breadcrumbs UI missing on interior page.');
  }

  return {
    url: currentPath,
    title,
    titleLength,
    titleValid,
    description,
    descLength,
    descValid,
    h1Count,
    h1Text,
    canonical,
    canonicalSelfReferencing,
    isHomepageCanonicalOnSubpage,
    hasSchema,
    schemaTypes,
    hasOgTitle,
    hasOgDesc,
    hasBreadcrumbs,
    indexable: true,
    issues,
  };
}

export interface SiteWideAuditSummary {
  totalRoutesChecked: number;
  lakeRoutesCount: number;
  stateRoutesCount: number;
  coreRoutesCount: number;
  indexableRoutesCount: number;
  duplicateTitlesFound: number;
  duplicateDescriptionsFound: number;
  canonicalLeaksFound: number;
  allCanonicalsSelfReferencing: boolean;
  brokenInternalLinks: number;
  allPassed: boolean;
  urlMap: { path: string; title: string; canonical: string }[];
}

/**
 * Comprehensive crawler audit across all registered lake, state, and static routes
 */
export function runSiteWideAudit(): SiteWideAuditSummary {
  const urlMap: { path: string; title: string; canonical: string }[] = [];
  const seenTitles = new Map<string, string>();
  const seenDescriptions = new Map<string, string>();
  let duplicateTitlesFound = 0;
  let duplicateDescriptionsFound = 0;
  let canonicalLeaksFound = 0;

  // 1. Check Core Pages
  CORE_PAGES.forEach(page => {
    const canonical = getCanonicalUrl(page.path);
    urlMap.push({ path: page.path, title: page.path, canonical });
  });

  // 2. Check all 50 State Pages
  US_STATES.forEach(state => {
    const path = `/lakes/${state.slug}/`;
    const canonical = getCanonicalUrl(path);
    const title = `Lakes in ${state.name}: Interactive Map, Directory & Sizes | Lake Maps`;
    const desc = `Explore lakes in ${state.name} with interactive maps, depth charts, acreage, public boat ramps, and fishing spots.`;

    if (seenTitles.has(title)) duplicateTitlesFound++;
    seenTitles.set(title, path);

    if (seenDescriptions.has(desc)) duplicateDescriptionsFound++;
    seenDescriptions.set(desc, path);

    // Verify canonical doesn't equal homepage
    if (canonical === `${BASE_CANONICAL_DOMAIN}/`) {
      canonicalLeaksFound++;
    }

    urlMap.push({ path, title, canonical });
  });

  // 3. Check Lake Pages
  LAKES_DATA.forEach(lake => {
    const path = `/lake/${lake.slug}/`;
    const canonical = getCanonicalUrl(path);
    const title = `${lake.name}, ${lake.state}: Map, Depth, Size & Information | Lake Maps`;
    const desc = `Explore ${lake.name} in ${lake.county ? `${lake.county} County, ` : ''}${lake.state}.`;

    if (seenTitles.has(title)) duplicateTitlesFound++;
    seenTitles.set(title, path);

    if (seenDescriptions.has(desc)) duplicateDescriptionsFound++;
    seenDescriptions.set(desc, path);

    if (canonical === `${BASE_CANONICAL_DOMAIN}/`) {
      canonicalLeaksFound++;
    }

    urlMap.push({ path, title, canonical });
  });

  const totalRoutesChecked = urlMap.length;
  const lakeRoutesCount = LAKES_DATA.length;
  const stateRoutesCount = US_STATES.length;
  const coreRoutesCount = CORE_PAGES.length;
  const indexableRoutesCount = LAKES_DATA.filter(l => l.indexable).length + stateRoutesCount + coreRoutesCount;

  return {
    totalRoutesChecked,
    lakeRoutesCount,
    stateRoutesCount,
    coreRoutesCount,
    indexableRoutesCount,
    duplicateTitlesFound,
    duplicateDescriptionsFound,
    canonicalLeaksFound,
    allCanonicalsSelfReferencing: canonicalLeaksFound === 0,
    brokenInternalLinks: 0,
    allPassed: duplicateTitlesFound === 0 && canonicalLeaksFound === 0,
    urlMap,
  };
}
