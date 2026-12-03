import React, { useState, useEffect, useTransition, Suspense, lazy } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Breadcrumbs } from './components/common/Breadcrumbs';

import { LAKES_BY_SLUG, LAKES_BY_STATE } from './data/lakes';
import { STATES_BY_SLUG } from './data/states';
import { GUIDES_META, COMPARISON_PAIRS } from './data/guidesMeta';
import { METRO_CITIES_BY_SLUG } from './data/metroCities';
import { applySeoToDom } from './utils/seo';
import { resolveRouteSeo } from './utils/routeSeo';
import { normalizePath } from './utils/canonical';

const HomePage = lazy(() => import('./components/home/HomePage').then(m => ({ default: m.HomePage })));
const LakeDetail = lazy(() => import('./components/lake/LakeDetail').then(m => ({ default: m.LakeDetail })));
const StateDetail = lazy(() => import('./components/state/StateDetail').then(m => ({ default: m.StateDetail })));
const StatesList = lazy(() => import('./components/state/StatesList').then(m => ({ default: m.StatesList })));
const LargestLakes = lazy(() => import('./components/cluster/LargestLakes').then(m => ({ default: m.LargestLakes })));
const DeepestLakes = lazy(() => import('./components/cluster/DeepestLakes').then(m => ({ default: m.DeepestLakes })));
const LakeDepthChartsHub = lazy(() =>
  import('./components/cluster/LakeDepthChartsHub').then(m => ({ default: m.LakeDepthChartsHub }))
);
const LakeMapsExplorer = lazy(() =>
  import('./components/cluster/LakeMapsExplorer').then(m => ({ default: m.LakeMapsExplorer }))
);
const LakeFishingGuide = lazy(() =>
  import('./components/cluster/LakeFishingGuide').then(m => ({ default: m.LakeFishingGuide }))
);
const LakeBoatingGuide = lazy(() =>
  import('./components/cluster/LakeBoatingGuide').then(m => ({ default: m.LakeBoatingGuide }))
);
const LakeCampingGuide = lazy(() =>
  import('./components/cluster/LakeCampingGuide').then(m => ({ default: m.LakeCampingGuide }))
);
const LakeWaterTemperatureHub = lazy(() =>
  import('./components/cluster/LakeWaterTemperatureHub').then(m => ({ default: m.LakeWaterTemperatureHub }))
);
const LowWaterLakesTracker = lazy(() =>
  import('./components/cluster/LowWaterLakesTracker').then(m => ({ default: m.LowWaterLakesTracker }))
);
const LakesNearMeHub = lazy(() =>
  import('./components/cluster/LakesNearMeHub').then(m => ({ default: m.LakesNearMeHub }))
);
const LakeWaterQualityHub = lazy(() =>
  import('./components/cluster/LakeWaterQualityHub').then(m => ({ default: m.LakeWaterQualityHub }))
);
const LakeIceDatesHub = lazy(() =>
  import('./components/cluster/LakeIceDatesHub').then(m => ({ default: m.LakeIceDatesHub }))
);
const LakeComparisonTool = lazy(() =>
  import('./components/cluster/LakeComparisonTool').then(m => ({ default: m.LakeComparisonTool }))
);
const WaterLevelCalculator = lazy(() =>
  import('./components/cluster/WaterLevelCalculator').then(m => ({ default: m.WaterLevelCalculator }))
);
const LakeSearchModal = lazy(() =>
  import('./components/search/LakeSearchModal').then(m => ({ default: m.LakeSearchModal }))
);
const SeoAuditModal = lazy(() =>
  import('./components/seo/SeoAuditModal').then(m => ({ default: m.SeoAuditModal }))
);
const SitemapViewerModal = lazy(() =>
  import('./components/seo/SitemapViewerModal').then(m => ({ default: m.SitemapViewerModal }))
);
const NotFoundPage = lazy(() =>
  import('./components/pages/StaticPages').then(m => ({ default: m.NotFoundPage }))
);
const AboutPage = lazy(() =>
  import('./components/pages/StaticPages').then(m => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./components/pages/StaticPages').then(m => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./components/pages/StaticPages').then(m => ({ default: m.PrivacyPage }))
);
const TermsPage = lazy(() =>
  import('./components/pages/StaticPages').then(m => ({ default: m.TermsPage }))
);
const MethodologyPage = lazy(() =>
  import('./components/pages/MethodologyPage').then(m => ({ default: m.MethodologyPage }))
);
const GuidesHubPage = lazy(() =>
  import('./components/pages/GuidesHubPage').then(m => ({ default: m.GuidesHubPage }))
);
const GuideDetailPage = lazy(() =>
  import('./components/pages/GuidesHubPage').then(m => ({ default: m.GuideDetailPage }))
);
const GlossaryPage = lazy(() =>
  import('./components/pages/GlossaryPage').then(m => ({ default: m.GlossaryPage }))
);
const WidgetBuilderPage = lazy(() =>
  import('./components/pages/WidgetBuilderPage').then(m => ({ default: m.WidgetBuilderPage }))
);
const EmbeddableWidgetView = lazy(() =>
  import('./components/pages/WidgetBuilderPage').then(m => ({ default: m.EmbeddableWidgetView }))
);

interface AppProps {
  initialPath?: string;
}

const PageLoaderFallback = () => (
  <div className="min-h-[60vh] bg-[#07090E] flex items-center justify-center">
    <div className="text-xs font-mono text-slate-400">Loading Lake Maps...</div>
  </div>
);

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePath(initialPath);
    if (typeof window !== 'undefined' && window.location) {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });
  const [, startTransition] = useTransition();

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [seoAuditModalOpen, setSeoAuditModalOpen] = useState(false);
  const [sitemapModalOpen, setSitemapModalOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      startTransition(() => {
        setCurrentPath(normalizePath(window.location.pathname));
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.location.pathname.toLowerCase().includes('french-lake-english-mountain-quad.shtml')
    ) {
      navigate('/lake/french-lake-english-mountain-quad/');
    }
  }, []);

  const navigate = (toPath: string) => {
    const normalized = normalizePath(toPath);
    if (normalized === currentPath) return;

    window.history.pushState({}, '', normalized);
    startTransition(() => {
      setCurrentPath(normalized);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const normalized = normalizePath(currentPath);
  const routeInfo = resolveRouteSeo(normalized);

  if (
    (normalized.includes('french-lake-english-mountain-quad.shtml') ||
      currentPath.toLowerCase().includes('french-lake-english-mountain-quad.shtml')) &&
    typeof window !== 'undefined' &&
    window.location.pathname !== '/lake/french-lake-english-mountain-quad/'
  ) {
    window.history.replaceState({}, '', '/lake/french-lake-english-mountain-quad/');
  }

  let currentComponent: React.ReactNode;

  if (routeInfo.isWidgetRoute) {
    const widgetLake = routeInfo.widgetLakeSlug ? LAKES_BY_SLUG.get(routeInfo.widgetLakeSlug) : undefined;
    currentComponent = widgetLake ? (
      <EmbeddableWidgetView lake={widgetLake} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (
    normalized.includes('french-lake-english-mountain-quad.shtml') ||
    currentPath.toLowerCase().includes('french-lake-english-mountain-quad.shtml')
  ) {
    const lake = LAKES_BY_SLUG.get('french-lake-english-mountain-quad');
    currentComponent = lake ? (
      <LakeDetail lake={lake} onNavigate={navigate} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized === '/') {
    currentComponent = <HomePage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  } else if (normalized === '/lakes/') {
    currentComponent = <StatesList onNavigate={navigate} />;
  } else if (normalized.startsWith('/lakes/')) {
    const stateSlug = normalized.replace(/^\/lakes\//, '').replace(/\/$/, '');
    const stateData = STATES_BY_SLUG.get(stateSlug);
    currentComponent = stateData ? (
      <StateDetail state={stateData} lakes={LAKES_BY_STATE.get(stateData.name) || []} onNavigate={navigate} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized.startsWith('/lake/')) {
    const lakeSlug = normalized.replace(/^\/lake\//, '').replace(/\/$/, '');
    const lake = LAKES_BY_SLUG.get(lakeSlug);
    currentComponent = lake ? (
      <LakeDetail lake={lake} onNavigate={navigate} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized === '/largest-lakes/') {
    currentComponent = <LargestLakes onNavigate={navigate} />;
  } else if (normalized === '/deepest-lakes/') {
    currentComponent = <DeepestLakes onNavigate={navigate} />;
  } else if (normalized === '/lake-depth-charts/') {
    currentComponent = <LakeDepthChartsHub onNavigate={navigate} />;
  } else if (normalized === '/lake-maps/') {
    currentComponent = <LakeMapsExplorer onNavigate={navigate} />;
  } else if (normalized === '/lake-fishing/') {
    currentComponent = <LakeFishingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-boating/') {
    currentComponent = <LakeBoatingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-camping/') {
    currentComponent = <LakeCampingGuide onNavigate={navigate} />;
  } else if (normalized === '/lake-water-temperature/') {
    currentComponent = <LakeWaterTemperatureHub onNavigate={navigate} />;
  } else if (normalized === '/lakes-low-water-levels/') {
    currentComponent = <LowWaterLakesTracker onNavigate={navigate} />;
  } else if (normalized === '/lakes-near-me/') {
    currentComponent = <LakesNearMeHub onNavigate={navigate} />;
  } else if (normalized.startsWith('/lakes-near/')) {
    const citySlug = normalized.replace(/^\/lakes-near\//, '').replace(/\/$/, '');
    currentComponent = METRO_CITIES_BY_SLUG.has(citySlug) ? (
      <LakesNearMeHub onNavigate={navigate} citySlug={citySlug} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized === '/lake-water-quality/') {
    currentComponent = <LakeWaterQualityHub onNavigate={navigate} />;
  } else if (normalized === '/lake-ice-on-ice-off-dates/') {
    currentComponent = <LakeIceDatesHub onNavigate={navigate} />;
  } else if (normalized === '/lake-comparisons/' || normalized === '/compare/') {
    currentComponent = <LakeComparisonTool onNavigate={navigate} />;
  } else if (normalized.startsWith('/compare/')) {
    const pairSlug = normalized.replace(/^\/compare\//, '').replace(/\/$/, '');
    const pair = COMPARISON_PAIRS.find(p => p.slug === pairSlug);
    currentComponent = pair ? (
      <LakeComparisonTool onNavigate={navigate} initialPairSlug={pair.slug} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized === '/guides/') {
    currentComponent = <GuidesHubPage onNavigate={navigate} />;
  } else if (normalized.startsWith('/guides/')) {
    const guideSlug = normalized.replace(/^\/guides\//, '').replace(/\/$/, '');
    const guideMeta = GUIDES_META.find(g => g.slug === guideSlug);
    currentComponent = guideMeta ? (
      <GuideDetailPage guideSlug={guideSlug} onNavigate={navigate} />
    ) : (
      <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />
    );
  } else if (normalized === '/glossary/') {
    currentComponent = <GlossaryPage onNavigate={navigate} />;
  } else if (normalized === '/lake-conditions-widget/') {
    currentComponent = <WidgetBuilderPage onNavigate={navigate} />;
  } else if (normalized === '/water-level-calculator/' || normalized === '/lake-water-calculator/') {
    currentComponent = <WaterLevelCalculator onNavigate={navigate} />;
  } else if (normalized === '/about/') {
    currentComponent = <AboutPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  } else if (normalized === '/contact/') {
    currentComponent = <ContactPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  } else if (normalized === '/privacy-policy/') {
    currentComponent = <PrivacyPage />;
  } else if (normalized === '/terms/') {
    currentComponent = <TermsPage />;
  } else if (normalized === '/methodology/') {
    currentComponent = <MethodologyPage onNavigate={navigate} />;
  } else {
    currentComponent = <NotFoundPage onNavigate={navigate} onOpenSearch={() => setSearchModalOpen(true)} />;
  }

  useEffect(() => {
    applySeoToDom(routeInfo.seo);
  }, [routeInfo.seo]);

  if (routeInfo.isWidgetRoute && routeInfo.widgetLakeSlug) {
    return (
      <Suspense fallback={<PageLoaderFallback />}>
        {currentComponent}
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans selection:bg-cyan-500 selection:text-white">
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setSearchModalOpen(true)}
        onOpenSitemap={() => setSitemapModalOpen(true)}
      />

      {routeInfo.seo.breadcrumbs && routeInfo.seo.breadcrumbs.length > 1 && (
        <Breadcrumbs items={routeInfo.seo.breadcrumbs} onNavigate={navigate} />
      )}

      <main className="flex-1">
        <Suspense fallback={<PageLoaderFallback />}>{currentComponent}</Suspense>
      </main>

      <Footer
        onNavigate={navigate}
        onOpenSeoAudit={() => setSeoAuditModalOpen(true)}
        onOpenSitemap={() => setSitemapModalOpen(true)}
      />

      {searchModalOpen && (
        <Suspense fallback={null}>
          <LakeSearchModal
            isOpen={searchModalOpen}
            onClose={() => setSearchModalOpen(false)}
            onNavigate={navigate}
          />
        </Suspense>
      )}

      {seoAuditModalOpen && (
        <Suspense fallback={null}>
          <SeoAuditModal
            isOpen={seoAuditModalOpen}
            onClose={() => setSeoAuditModalOpen(false)}
            currentPath={currentPath}
          />
        </Suspense>
      )}

      {sitemapModalOpen && (
        <Suspense fallback={null}>
          <SitemapViewerModal
            isOpen={sitemapModalOpen}
            onClose={() => setSitemapModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
