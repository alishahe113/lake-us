import React from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Breadcrumbs } from './components/common/Breadcrumbs';
import { HomePage } from './components/home/HomePage';
import { LakeDetail } from './components/lake/LakeDetail';
import { StateDetail } from './components/state/StateDetail';
import { StatesList } from './components/state/StatesList';
import { LargestLakes } from './components/cluster/LargestLakes';
import { DeepestLakes } from './components/cluster/DeepestLakes';
import { LakeDepthChartsHub } from './components/cluster/LakeDepthChartsHub';
import { LakeMapsExplorer } from './components/cluster/LakeMapsExplorer';
import { LakeFishingGuide } from './components/cluster/LakeFishingGuide';
import { LakeBoatingGuide } from './components/cluster/LakeBoatingGuide';
import { LakeCampingGuide } from './components/cluster/LakeCampingGuide';
import { LakeWaterTemperatureHub } from './components/cluster/LakeWaterTemperatureHub';
import { LowWaterLakesTracker } from './components/cluster/LowWaterLakesTracker';
import { LakesNearMeHub } from './components/cluster/LakesNearMeHub';
import { LakeWaterQualityHub } from './components/cluster/LakeWaterQualityHub';
import { LakeIceDatesHub } from './components/cluster/LakeIceDatesHub';
import { LakeComparisonTool } from './components/cluster/LakeComparisonTool';
import { WaterLevelCalculator } from './components/cluster/WaterLevelCalculator';
import { NotFoundPage, AboutPage, ContactPage, PrivacyPage, TermsPage } from './components/pages/StaticPages';
import { MethodologyPage } from './components/pages/MethodologyPage';
import { GuidesHubPage, GuideDetailPage } from './components/pages/GuidesHubPage';
import { GlossaryPage } from './components/pages/GlossaryPage';
import { WidgetBuilderPage, EmbeddableWidgetView } from './components/pages/WidgetBuilderPage';

import { LAKES_BY_SLUG, LAKES_BY_STATE } from './data/lakes';
import { STATES_BY_SLUG } from './data/states';
import { GUIDES_BY_SLUG } from './data/guides';
import { COMPARISON_PAIRS } from './data/guidesMeta';
import { METRO_CITIES_BY_SLUG } from './data/metroCities';
import { normalizePath } from './utils/canonical';
import { resolveRouteSeo } from './utils/routeSeo';

interface PrerenderAppProps {
  initialPath: string;
}

/**
 * Synchronous SSR Entry Component used exclusively by scripts/prerender.ts
 * Ensures React.renderToString generates full HTML on initial pass without Suspense fallbacks.
 */
export default function PrerenderApp({ initialPath }: PrerenderAppProps) {
  const normalized = normalizePath(initialPath);
  const noop = () => {};

  const routeInfo = resolveRouteSeo(normalized, slug => GUIDES_BY_SLUG.get(slug)?.faqs);

  if (routeInfo.isWidgetRoute) {
    const widgetLake = routeInfo.widgetLakeSlug ? LAKES_BY_SLUG.get(routeInfo.widgetLakeSlug) : undefined;
    if (widgetLake) {
      return <EmbeddableWidgetView lake={widgetLake} />;
    }
  }

  let currentComponent: React.ReactNode;

  if (
    normalized.includes('french-lake-english-mountain-quad.shtml') ||
    initialPath.toLowerCase().includes('french-lake-english-mountain-quad.shtml')
  ) {
    const lake = LAKES_BY_SLUG.get('french-lake-english-mountain-quad');
    currentComponent = lake ? <LakeDetail lake={lake} onNavigate={noop} /> : <NotFoundPage onNavigate={noop} onOpenSearch={noop} />;
  } else if (normalized === '/') {
    currentComponent = <HomePage onNavigate={noop} onOpenSearch={noop} />;
  } else if (normalized === '/lakes/') {
    currentComponent = <StatesList onNavigate={noop} />;
  } else if (normalized.startsWith('/lakes/')) {
    const stateSlug = normalized.replace(/^\/lakes\//, '').replace(/\/$/, '');
    const stateData = STATES_BY_SLUG.get(stateSlug);
    currentComponent = stateData ? (
      <StateDetail state={stateData} lakes={LAKES_BY_STATE.get(stateData.name) || []} onNavigate={noop} />
    ) : (
      <NotFoundPage onNavigate={noop} onOpenSearch={noop} />
    );
  } else if (normalized.startsWith('/lake/')) {
    const lakeSlug = normalized.replace(/^\/lake\//, '').replace(/\/$/, '');
    const lake = LAKES_BY_SLUG.get(lakeSlug);
    currentComponent = lake ? <LakeDetail lake={lake} onNavigate={noop} /> : <NotFoundPage onNavigate={noop} onOpenSearch={noop} />;
  } else if (normalized === '/largest-lakes/') {
    currentComponent = <LargestLakes onNavigate={noop} />;
  } else if (normalized === '/deepest-lakes/') {
    currentComponent = <DeepestLakes onNavigate={noop} />;
  } else if (normalized === '/lake-depth-charts/') {
    currentComponent = <LakeDepthChartsHub onNavigate={noop} />;
  } else if (normalized === '/lake-maps/') {
    currentComponent = <LakeMapsExplorer onNavigate={noop} />;
  } else if (normalized === '/lake-fishing/') {
    currentComponent = <LakeFishingGuide onNavigate={noop} />;
  } else if (normalized === '/lake-boating/') {
    currentComponent = <LakeBoatingGuide onNavigate={noop} />;
  } else if (normalized === '/lake-camping/') {
    currentComponent = <LakeCampingGuide onNavigate={noop} />;
  } else if (normalized === '/lake-water-temperature/') {
    currentComponent = <LakeWaterTemperatureHub onNavigate={noop} />;
  } else if (normalized === '/lakes-low-water-levels/') {
    currentComponent = <LowWaterLakesTracker onNavigate={noop} />;
  } else if (normalized === '/lakes-near-me/') {
    currentComponent = <LakesNearMeHub onNavigate={noop} />;
  } else if (normalized.startsWith('/lakes-near/')) {
    const citySlug = normalized.replace(/^\/lakes-near\//, '').replace(/\/$/, '');
    currentComponent = METRO_CITIES_BY_SLUG.has(citySlug) ? (
      <LakesNearMeHub onNavigate={noop} citySlug={citySlug} />
    ) : (
      <NotFoundPage onNavigate={noop} onOpenSearch={noop} />
    );
  } else if (normalized === '/lake-water-quality/') {
    currentComponent = <LakeWaterQualityHub onNavigate={noop} />;
  } else if (normalized === '/lake-ice-on-ice-off-dates/') {
    currentComponent = <LakeIceDatesHub onNavigate={noop} />;
  } else if (normalized === '/lake-comparisons/' || normalized === '/compare/') {
    currentComponent = <LakeComparisonTool onNavigate={noop} />;
  } else if (normalized.startsWith('/compare/')) {
    const pairSlug = normalized.replace(/^\/compare\//, '').replace(/\/$/, '');
    const pair = COMPARISON_PAIRS.find(p => p.slug === pairSlug);
    currentComponent = pair ? (
      <LakeComparisonTool onNavigate={noop} initialPairSlug={pair.slug} />
    ) : (
      <NotFoundPage onNavigate={noop} onOpenSearch={noop} />
    );
  } else if (normalized === '/guides/') {
    currentComponent = <GuidesHubPage onNavigate={noop} />;
  } else if (normalized.startsWith('/guides/')) {
    const guideSlug = normalized.replace(/^\/guides\//, '').replace(/\/$/, '');
    const guide = GUIDES_BY_SLUG.get(guideSlug);
    currentComponent = guide ? (
      <GuideDetailPage guide={guide} onNavigate={noop} />
    ) : (
      <NotFoundPage onNavigate={noop} onOpenSearch={noop} />
    );
  } else if (normalized === '/glossary/') {
    currentComponent = <GlossaryPage onNavigate={noop} />;
  } else if (normalized === '/lake-conditions-widget/') {
    currentComponent = <WidgetBuilderPage onNavigate={noop} />;
  } else if (normalized === '/water-level-calculator/' || normalized === '/lake-water-calculator/') {
    currentComponent = <WaterLevelCalculator onNavigate={noop} />;
  } else if (normalized === '/about/') {
    currentComponent = <AboutPage onNavigate={noop} onOpenSearch={noop} />;
  } else if (normalized === '/methodology/') {
    currentComponent = <MethodologyPage onNavigate={noop} />;
  } else if (normalized === '/contact/') {
    currentComponent = <ContactPage onNavigate={noop} onOpenSearch={noop} />;
  } else if (normalized === '/privacy-policy/') {
    currentComponent = <PrivacyPage />;
  } else if (normalized === '/terms/') {
    currentComponent = <TermsPage />;
  } else {
    currentComponent = <NotFoundPage onNavigate={noop} onOpenSearch={noop} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 font-sans selection:bg-cyan-500 selection:text-white">
      <Header
        currentPath={normalized}
        onNavigate={noop}
        onOpenSearch={noop}
        onOpenSitemap={noop}
      />
      {routeInfo.seo.breadcrumbs && routeInfo.seo.breadcrumbs.length > 1 && (
        <Breadcrumbs items={routeInfo.seo.breadcrumbs} onNavigate={noop} />
      )}
      <main className="flex-1">{currentComponent}</main>
      <Footer onNavigate={noop} onOpenSeoAudit={noop} onOpenSitemap={noop} />
    </div>
  );
}
