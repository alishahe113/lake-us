import React, { useState, useEffect, useTransition } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Breadcrumbs } from './components/common/Breadcrumbs';
import { HomePage } from './components/home/HomePage';
import { LakeDetail } from './components/lake/LakeDetail';
import { StateDetail } from './components/state/StateDetail';
import { StatesList } from './components/state/StatesList';
import { LargestLakes } from './components/cluster/LargestLakes';
import { DeepestLakes } from './components/cluster/DeepestLakes';
import { LakeMapsExplorer } from './components/cluster/LakeMapsExplorer';
import { LakeFishingGuide } from './components/cluster/LakeFishingGuide';
import { LakeBoatingGuide } from './components/cluster/LakeBoatingGuide';
import { LakeCampingGuide } from './components/cluster/LakeCampingGuide';
import { LakeComparisonTool } from './components/cluster/LakeComparisonTool';
import { WaterLevelCalculator } from './components/cluster/WaterLevelCalculator';
import { LakeSearchModal } from './components/search/LakeSearchModal';
import { SeoAuditModal } from './components/seo/SeoAuditModal';
import { SitemapViewerModal } from './components/seo/SitemapViewerModal';
import { NotFoundPage, AboutPage, ContactPage, PrivacyPage, TermsPage } from './components/pages/StaticPages';
import { MethodologyPage } from './components/pages/MethodologyPage';

import { LAKES_BY_SLUG, LAKES_BY_STATE } from './data/lakes';
import { STATES_BY_SLUG, US_STATES } from './data/states';
import { generateLakeSeo, generateStateSeo, generatePageSeo, applySeoToDom } from './utils/seo';
import { normalizePath, getCanonicalUrl } from './utils/canonical';
import { SeoMetadata } from './types/lake';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined' && window.location) {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });
  const [isPending, startTransition] = useTransition();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [seoAuditModalOpen, setSeoAuditModalOpen] = useState(false);
  const [sitemapModalOpen, setSitemapModalOpen] = useState(false);

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      startTransition(() => {
        setCurrentPath(normalizePath(window.location.pathname));
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handle immediate client redirect for legacy SHTML URL
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('french-lake-english-mountain-quad.shtml')) {
      navigate('/lake/french-lake-english-mountain-quad/');
    }
  }, []);

  // Centralized Navigation Handler
  const navigate = (toPath: string) => {
    const normalized = normalizePath(toPath);
    if (normalized === currentPath) return;

    window.history.pushState({}, '', normalized);
    startTransition(() => {
      setCurrentPath(normalized);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route Resolver & SEO Metadata Generator
  let currentComponent: React.ReactNode = null;
  let activeSeo: SeoMetadata | null = null;

  const normalized = normalizePath(currentPath);

  // Check legacy French Lake SHTML redirect
  if (
    normalized.includes('french-lake-english-mountain-quad.shtml') ||
    currentPath.toLowerCase().includes('french-lake-english-mountain-quad.shtml')
  ) {
    const target = '/lake/french-lake-english-mountain-quad/';
    if (typeof window !== 'undefined' && window.location.pathname !== target) {
      window.history.replaceState({}, '', target);
    }
    const lake = LAKES_BY_SLUG.get('french-lake-english-mountain-quad');
    if (lake) {
      activeSeo = generateLakeSeo(lake);
      currentComponent = <LakeDetail lake={lake} onNavigate={navigate} />;
    }
  } else if (normalized === '/') {
    // 1. Homepage
    activeSeo = {
      title: 'Lake Maps – US Lake Database, Interactive Maps & Depths',
      description: 'Authoritative United States lake database and interactive maps. Explore verified lake depth, acreage, elevations, coordinates, boat ramps, and fishing spots.',
      canonicalUrl: getCanonicalUrl('/'),
      h1: 'Lake Maps: Explore Lakes Across the United States',
      breadcrumbs: [{ name: 'Home', path: '/' }],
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
    currentComponent = (
      <HomePage
        onNavigate={navigate}
        onOpenSearch={() => setSearchModalOpen(true)}
      />
    );
  } else if (normalized === '/lakes/') {
    // 2. States Directory
    activeSeo = generatePageSeo({
      title: 'Lakes by State: All 50 US States Lake Directory',
      description: 'Directory of lakes across all 50 US states. Access interactive state lake maps, deepest and largest water bodies, and public access points.',
      path: '/lakes/',
      h1: 'Lakes by State: All 50 US States Directory',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lakes by State', path: '/lakes/' },
      ],
    });
    currentComponent = <StatesList onNavigate={navigate} />;
  } else if (normalized.startsWith('/lakes/')) {
    // 3. State Page: /lakes/:stateSlug/
    const stateSlug = normalized.replace(/^\/lakes\//, '').replace(/\/$/, '');
    const stateData = STATES_BY_SLUG.get(stateSlug);

    if (stateData) {
      const stateLakes = LAKES_BY_STATE.get(stateData.name) || [];
      activeSeo = generateStateSeo(stateData, stateLakes.length);
      currentComponent = (
        <StateDetail
          state={stateData}
          lakes={stateLakes}
          onNavigate={navigate}
        />
      );
    } else {
      // 404 for unknown state
      activeSeo = {
        title: 'State Not Found | Lake Maps',
        description: 'The requested state lake directory was not found.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'State Not Found',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      };
      currentComponent = <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
    }
  } else if (normalized.startsWith('/lake/')) {
    // 4. Lake Detail Page: /lake/:lakeSlug/
    const lakeSlug = normalized.replace(/^\/lake\//, '').replace(/\/$/, '');
    const lake = LAKES_BY_SLUG.get(lakeSlug);

    if (lake) {
      activeSeo = generateLakeSeo(lake);
      currentComponent = (
        <LakeDetail
          lake={lake}
          onNavigate={navigate}
        />
      );
    } else {
      // 404 for unknown lake
      activeSeo = {
        title: 'Lake Not Found | Lake Maps',
        description: 'The requested lake record was not found in our US hydrologic database.',
        canonicalUrl: getCanonicalUrl(normalized),
        h1: 'Lake Record Not Found (404)',
        breadcrumbs: [{ name: 'Home', path: '/' }],
        noindex: true,
      };
      currentComponent = <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
    }
  } else if (normalized === '/largest-lakes/') {
    // 5. Largest Lakes
    activeSeo = generatePageSeo({
      title: 'Largest Lakes in the United States by Surface Area',
      description: 'Ranked list of the largest lakes in the United States by surface acreage. Compare Great Lakes, reservoirs, and natural inland freshwater bodies.',
      path: '/largest-lakes/',
      h1: 'Largest Lakes in the United States by Surface Area',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Largest Lakes', path: '/largest-lakes/' },
      ],
    });
    currentComponent = <LargestLakes onNavigate={navigate} />;
  } else if (normalized === '/deepest-lakes/') {
    // 6. Deepest Lakes
    activeSeo = generatePageSeo({
      title: 'Deepest Lakes in the United States: Official Bathymetry',
      description: 'Discover the deepest lakes in the United States, including Crater Lake (1,949 ft), Lake Tahoe, and Lake Chelan, with bathymetric data.',
      path: '/deepest-lakes/',
      h1: 'Deepest Lakes in the United States: Verified Bathymetry',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Deepest Lakes', path: '/deepest-lakes/' },
      ],
    });
    currentComponent = <DeepestLakes onNavigate={navigate} />;
  } else if (normalized === '/lake-maps/') {
    // 7. Lake Maps Explorer
    activeSeo = generatePageSeo({
      title: 'United States Lake Map Explorer: Interactive GIS Database',
      description: 'Interactive map of lakes across the United States. Filter by state, depth, surface area, and recreation to explore coordinates and bathymetry.',
      path: '/lake-maps/',
      h1: 'United States Lake Map Explorer: Interactive GIS Database',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lake Maps Explorer', path: '/lake-maps/' },
      ],
    });
    currentComponent = <LakeMapsExplorer onNavigate={navigate} />;
  } else if (normalized === '/lake-fishing/') {
    // 8. Fishing Guide
    activeSeo = generatePageSeo({
      title: 'US Lake Fishing Guide: Top Lakes by Game Fish Species',
      description: 'Find premier fishing lakes across the United States. Filter by game species including bass, trout, walleye, and crappie with public boat ramps.',
      path: '/lake-fishing/',
      h1: 'US Lake Fishing Guide: Top Lakes by Game Fish Species',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Fishing Guide', path: '/lake-fishing/' },
      ],
    });
    currentComponent = <LakeFishingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-boating/') {
    // 9. Boating Guide
    activeSeo = generatePageSeo({
      title: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
      description: 'Guide to boating on US lakes. Find public boat ramps, full-service marinas, navigation regulations, and recreational waterways.',
      path: '/lake-boating/',
      h1: 'US Lake Boating Guide: Public Ramps & Marina Infrastructure',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Boating Guide', path: '/lake-boating/' },
      ],
    });
    currentComponent = <LakeBoatingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-camping/') {
    // 10. Camping Guide
    activeSeo = generatePageSeo({
      title: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
      description: 'Lakeside campgrounds and state parks across the United States. Explore waterfront tent sites, RV parks, and wilderness recreation.',
      path: '/lake-camping/',
      h1: 'US Lake Camping Guide: Lakeside State Parks & Campgrounds',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Camping Guide', path: '/lake-camping/' },
      ],
    });
    currentComponent = <LakeCampingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-comparisons/') {
    // 11. Comparison Tool
    activeSeo = generatePageSeo({
      title: 'US Lake Comparison Tool: Side-by-Side Analysis',
      description: 'Compare US lakes side-by-side. Compare surface area, depth, elevation, shoreline, coordinates, and activities with interactive visual charts.',
      path: '/lake-comparisons/',
      h1: 'US Lake Comparison Tool: Side-by-Side Analysis',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lake Comparisons', path: '/lake-comparisons/' },
      ],
    });
    currentComponent = <LakeComparisonTool onNavigate={navigate} />;
  } else if (normalized === '/water-level-calculator/' || normalized === '/lake-water-calculator/') {
    // 12. Water Level & Storage Volume Calculator
    activeSeo = {
      title: 'Lake Water Level & Storage Volume Calculator | Lake Maps',
      description: 'Calculate reservoir water level departure, storage volume fluctuations in acre-feet and gallons, horizontal shoreline displacement, and refill projections.',
      canonicalUrl: getCanonicalUrl('/water-level-calculator/'),
      h1: 'Lake Water Level, Storage Volume & Shoreline Calculator',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Water Level Calculator', path: '/water-level-calculator/' },
      ],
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
    currentComponent = <WaterLevelCalculator onNavigate={navigate} />;
  } else if (normalized === '/about/') {
    // 12. About
    activeSeo = generatePageSeo({
      title: 'About Lake Maps: Authoritative US Lake Database',
      description: 'Learn about Lake Maps (lake-maps.us), our data verification standards with USGS, USACE, and our zero-fabrication hydrologic mission.',
      path: '/about/',
      h1: 'About Lake Maps: Authoritative US Lake Database',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about/' },
      ],
    });
    currentComponent = <AboutPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  } else if (normalized === '/contact/') {
    // 13. Contact
    activeSeo = generatePageSeo({
      title: 'Contact the Lake Maps Editorial Team',
      description: 'Submit lake bathymetric data, newly constructed public boat ramps, or corrections from official state agencies to the Lake Maps GIS team.',
      path: '/contact/',
      h1: 'Contact the Lake Maps Editorial Team',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact/' },
      ],
    });
    currentComponent = <ContactPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  } else if (normalized === '/privacy-policy/') {
    // 14. Privacy
    activeSeo = generatePageSeo({
      title: 'Privacy Policy | Lake Maps',
      description: 'Lake Maps privacy policy regarding analytics, cookies, and data integrity.',
      path: '/privacy-policy/',
      h1: 'Privacy Policy',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy/' },
      ],
    });
    currentComponent = <PrivacyPage />;
  } else if (normalized === '/terms/') {
    // 15. Terms
    activeSeo = generatePageSeo({
      title: 'Terms of Use | Lake Maps',
      description: 'Lake Maps terms of use, navigation disclaimer, and data usage terms.',
      path: '/terms/',
      h1: 'Terms of Use',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Use', path: '/terms/' },
      ],
    });
    currentComponent = <TermsPage />;
  } else if (normalized === '/methodology/') {
    // 16. Data Methodology
    activeSeo = generatePageSeo({
      title: 'Lake Maps Hydrologic Data & Verification Methodology',
      description: 'Authoritative data governance, zero-fabrication standard, and QA/QC verification pipelines across 30,000+ public U.S. water bodies.',
      path: '/methodology/',
      h1: 'Lake Maps Hydrologic Data & Verification Methodology',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Data Methodology', path: '/methodology/' },
      ],
    });
    currentComponent = <MethodologyPage onNavigate={navigate} />;
  } else {
    // Fallback 404
    activeSeo = {
      title: 'Page Not Found (404) | Lake Maps',
      description: 'The requested page was not found on Lake Maps.',
      canonicalUrl: getCanonicalUrl(normalized),
      h1: 'Page Not Found',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      noindex: true,
    };
    currentComponent = <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  }

  // Update DOM Title, Meta Description, OpenGraph, Canonical, Schema.org
  useEffect(() => {
    if (activeSeo) {
      applySeoToDom(activeSeo);
    }
  }, [activeSeo]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans selection:bg-cyan-500 selection:text-white">
      {/* Site Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenSitemap={() => setSitemapModalOpen(true)}
      />

      {/* Breadcrumbs Navigation with Schema.org markup */}
      {activeSeo && activeSeo.breadcrumbs && activeSeo.breadcrumbs.length > 1 && (
        <Breadcrumbs items={activeSeo.breadcrumbs} onNavigate={navigate} />
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {currentComponent}
      </main>

      {/* Crawlable Footer */}
      <Footer
        onNavigate={navigate}
        onOpenSeoAudit={() => setSeoAuditModalOpen(true)}
        onOpenSitemap={() => setSitemapModalOpen(true)}
      />

      {/* Modals */}
      <LakeSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={navigate}
      />

      <SeoAuditModal
        isOpen={seoAuditModalOpen}
        onClose={() => setSeoAuditModalOpen(false)}
        currentPath={currentPath}
      />

      <SitemapViewerModal
        isOpen={sitemapModalOpen}
        onClose={() => setSitemapModalOpen(false)}
      />
    </div>
  );
}
