import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, BookOpen, CheckCircle2, Waves, HelpCircle, Calendar, ShieldCheck, UserCheck } from 'lucide-react';
import { FULL_GUIDES, FullGuide } from '../../data/guides';
import { LAKES_BY_SLUG } from '../../data/lakes';
import { getLakeWaterConditions } from '../../utils/waterConditions';
import { LakeImage } from '../common/LakeImage';

interface GuidesHubPageProps {
  onNavigate: (path: string) => void;
}

export const GuidesHubPage: React.FC<GuidesHubPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', 'Water Levels', 'Wind & Sailing', 'Safety & Ice', 'Rankings & Regional'];

  const visibleGuides =
    selectedCategory === 'All'
      ? FULL_GUIDES
      : FULL_GUIDES.filter(g => g.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-10 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
            <BookOpen className="w-4 h-4" />
            <span>Hydrographic Guides & Marine Briefings</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-4xl">
            US Lake Water Level, Wind & Boating Guides
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            In-depth reservoir pool breakdowns, Great Lakes harbor wind patterns, ice thickness standards, and state-by-state bathymetric references grounded in USGS, USACE, and NOAA datasets.
          </p>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleGuides.map(guide => (
          <article
            key={guide.slug}
            className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-slate-700 transition-colors group"
          >
            <div>
              <div className="relative h-40 bg-slate-950 overflow-hidden">
                <LakeImage
                  src={guide.heroImage}
                  alt={guide.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-slate-300">
                  <span className="text-cyan-300 font-semibold">{guide.category}</span>
                  <span>Updated {guide.updatedDate}</span>
                </div>
              </div>

              <div className="p-6 pb-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>{guide.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Editorial Review</span>
                </div>

                <h2 className="text-lg font-bold text-white leading-snug">
                  <a
                    href={`/guides/${guide.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/guides/${guide.slug}/`);
                    }}
                    className="hover:text-cyan-400 transition-colors"
                  >
                    {guide.title}
                  </a>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {guide.description}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between">
              <a
                href={`/guides/${guide.slug}/`}
                onClick={e => {
                  e.preventDefault();
                  onNavigate(`/guides/${guide.slug}/`);
                }}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
              >
                <span>Read {guide.shortTitle}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

interface GuideDetailPageProps {
  guide?: FullGuide;
  guideSlug?: string;
  onNavigate: (path: string) => void;
}

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({ guide, guideSlug, onNavigate }) => {
  const resolvedGuide = guide || (guideSlug ? FULL_GUIDES.find(g => g.slug === guideSlug) : undefined);
  if (!resolvedGuide) return null;

  const referencedLakes = resolvedGuide.relatedLakeSlugs
    .map(slug => LAKES_BY_SLUG.get(slug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  const relatedGuides = resolvedGuide.relatedGuideSlugs
    .map(slug => FULL_GUIDES.find(g => g.slug === slug))
    .filter((g): g is FullGuide => Boolean(g));

  return (
    <article className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      {/* Header */}
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-400">
            <a
              href="/guides/"
              onClick={e => {
                e.preventDefault();
                onNavigate('/guides/');
              }}
              className="text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Lake Guides</span>
            </a>
            <span aria-hidden="true">·</span>
            <span className="text-slate-200">{resolvedGuide.category}</span>
            <span aria-hidden="true">·</span>
            <span>{resolvedGuide.readTime}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-slate-200 font-sans font-semibold">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>By Lake Maps Hydrographic Editorial Team</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Published {resolvedGuide.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Data-Verified {resolvedGuide.updatedDate}</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {resolvedGuide.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            {resolvedGuide.intro}
          </p>

          <div className="relative h-52 sm:h-64 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 mt-4">
            <LakeImage
              src={resolvedGuide.heroImage}
              alt={resolvedGuide.title}
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Key Takeaways */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-cyan-400 font-semibold">
            Key Hydrographic Takeaways
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-200">
            {resolvedGuide.keyTakeaways.map(point => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Live Referenced Lake Gauge Snapshots */}
        {referencedLakes.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Waves className="w-5 h-5 text-cyan-400" />
                <span>Live Gauge & Boating Conditions Referenced</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {referencedLakes.map(lake => {
                const cond = getLakeWaterConditions(lake);
                return (
                  <a
                    key={lake.slug}
                    href={`/lake/${lake.slug}/`}
                    onClick={e => {
                      e.preventDefault();
                      onNavigate(`/lake/${lake.slug}/`);
                    }}
                    className="p-5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/60 transition-colors block group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {lake.name} ({lake.stateCode})
                      </span>
                      <span className="text-xs font-mono text-slate-400">{cond.usgsStationId}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums py-2 border-y border-slate-800/80">
                      <div>
                        <span className="text-slate-400 block font-sans">Level</span>
                        <span className="text-cyan-300 font-bold">{cond.currentLevel.toFixed(1)} ft</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-sans">Wind / Gust</span>
                        <span className="text-slate-100 font-bold">
                          {cond.windSpeedMph}/{cond.windGustMph} mph
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-sans">Safety</span>
                        <span className="text-emerald-300 font-sans font-semibold truncate block">
                          {cond.boatingSafety}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2.5 text-xs text-cyan-400 font-semibold inline-flex items-center gap-1">
                      <span>Open {lake.name} Telemetry & Map</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Structured Guide Sections & Data Tables */}
        <div className="space-y-10">
          {resolvedGuide.sections.map(sec => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-white">{sec.heading}</h2>
              {sec.paragraphs.map(p => (
                <p key={p} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 list-disc pl-5 text-sm text-slate-300">
                  {sec.bullets.map(b => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.tableHeaders && sec.tableRows && (
                <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                      <tr>
                        {sec.tableHeaders.map(h => (
                          <th key={h} className="py-3 px-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-200 font-mono tabular-nums">
                      {sec.tableRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-4 ${cIdx === 0 ? 'font-sans font-semibold text-white' : ''}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Guide FAQs (Rendered Open in Initial SSR HTML) */}
        <section className="space-y-4 pt-6 border-t border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {resolvedGuide.faqs.map(faq => (
              <details
                key={faq.question}
                open
                className="border border-slate-800 rounded-xl bg-slate-900/70 overflow-hidden"
              >
                <summary className="list-none py-3.5 px-4 font-semibold text-white cursor-pointer text-sm sm:text-base">
                  {faq.question}
                </summary>
                <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="pt-6 border-t border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-white">Continue Reading</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedGuides.map(rel => (
                <a
                  key={rel.slug}
                  href={`/guides/${rel.slug}/`}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(`/guides/${rel.slug}/`);
                  }}
                  className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-cyan-500/60 transition-colors block"
                >
                  <div className="text-xs font-mono text-cyan-400 mb-1">{rel.category}</div>
                  <div className="text-sm font-bold text-white mb-2">{rel.shortTitle}</div>
                  <div className="text-xs text-slate-400 inline-flex items-center gap-1">
                    <span>Read Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
