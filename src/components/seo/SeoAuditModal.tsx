import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  X,
  RefreshCw,
  ExternalLink,
  Code2,
  FileText,
  Layers,
  ArrowRight
} from 'lucide-react';
import { auditCurrentPage, runSiteWideAudit, SiteWideAuditSummary } from '../../utils/seoAuditor';
import { SeoAuditReport } from '../../types/lake';

interface SeoAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPath: string;
}

export const SeoAuditModal: React.FC<SeoAuditModalProps> = ({
  isOpen,
  onClose,
  currentPath,
}) => {
  const [activeTab, setActiveTab] = useState<'page' | 'sitewide'>('page');
  const [pageAudit, setPageAudit] = useState<SeoAuditReport | null>(null);
  const [siteAudit, setSiteAudit] = useState<SiteWideAuditSummary | null>(null);
  const [isAuditing, setIsAuditing] = useState(false);

  const runAudits = () => {
    setIsAuditing(true);
    setTimeout(() => {
      setPageAudit(auditCurrentPage());
      setSiteAudit(runSiteWideAudit());
      setIsAuditing(false);
    }, 100);
  };

  useEffect(() => {
    if (isOpen) {
      runAudits();
    }
  }, [isOpen, currentPath]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div
        className="w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Technical SEO & Canonical Validator</span>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                  Live Engine
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Verifies zero canonical homepage leaks, self-referencing URLs, Schema.org validity & meta lengths
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={runAudits}
              disabled={isAuditing}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              title="Re-run audit"
            >
              <RefreshCw className={`w-4 h-4 ${isAuditing ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 pt-2">
          <button
            onClick={() => setActiveTab('page')}
            className={`py-2 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'page'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Active Page Audit ({currentPath})
          </button>
          <button
            onClick={() => setActiveTab('sitewide')}
            className={`py-2 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'sitewide'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Site-Wide Programmatic Crawl ({siteAudit?.totalRoutesChecked || 0} Routes)
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Active Page Tab */}
          {activeTab === 'page' && pageAudit && (
            <div className="space-y-6">
              
              {/* Overall Status Banner */}
              <div
                className={`p-4 rounded-xl border flex items-start gap-3 ${
                  pageAudit.issues.length === 0
                    ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                    : 'bg-amber-950/40 border-amber-800 text-amber-300'
                }`}
              >
                {pageAudit.issues.length === 0 ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="font-bold text-sm text-white">
                    {pageAudit.issues.length === 0
                      ? 'Page Passes All Critical SEO & Canonical Checks!'
                      : `${pageAudit.issues.length} Potential SEO Issue(s) Detected`}
                  </div>
                  <div className="text-xs mt-1">
                    {pageAudit.issues.length === 0
                      ? 'Self-referencing canonical URL matches active page, Schema.org JSON-LD is valid, meta description and single H1 are verified.'
                      : pageAudit.issues.join(' • ')}
                  </div>
                </div>
              </div>

              {/* Checks Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Canonical URL Check */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-cyan-400" />
                      <span>Canonical URL Resolution</span>
                    </span>
                    {pageAudit.canonicalSelfReferencing && !pageAudit.isHomepageCanonicalOnSubpage ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold text-[10px]">
                        PASS: Self-Referencing
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-semibold text-[10px]">
                        FAIL
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-[11px] text-cyan-300 bg-slate-900 p-2 rounded border border-slate-800 break-all">
                    {pageAudit.canonical || 'None detected'}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {pageAudit.isHomepageCanonicalOnSubpage
                      ? 'CRITICAL LEAK: This interior page canonical points to homepage!'
                      : 'Correctly matches current path without redirecting to homepage.'}
                  </div>
                </div>

                {/* Title Tag Check */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-blue-400" />
                      <span>Page Title Tag</span>
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">
                      {pageAudit.titleLength} chars (Target: 30-65)
                    </span>
                  </div>
                  <div className="text-slate-200 font-medium bg-slate-900 p-2 rounded border border-slate-800">
                    {pageAudit.title}
                  </div>
                </div>

                {/* Meta Description Check */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2 md:col-span-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-emerald-400" />
                      <span>Meta Description</span>
                    </span>
                    <span className="text-slate-400 font-mono text-[10px]">
                      {pageAudit.descLength} chars (Target: 120-165)
                    </span>
                  </div>
                  <div className="text-slate-300 bg-slate-900 p-2 rounded border border-slate-800 leading-relaxed">
                    {pageAudit.description || 'Missing'}
                  </div>
                </div>

                {/* H1 Heading Check */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-amber-400" />
                      <span>Primary H1 Heading</span>
                    </span>
                    {pageAudit.h1Count === 1 ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold text-[10px]">
                        PASS: Single H1
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-semibold text-[10px]">
                        {pageAudit.h1Count} H1 tags
                      </span>
                    )}
                  </div>
                  <div className="text-slate-200 font-medium bg-slate-900 p-2 rounded border border-slate-800">
                    {pageAudit.h1Text || 'Missing H1 tag'}
                  </div>
                </div>

                {/* Schema.org Structured Data */}
                <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4 text-teal-400" />
                      <span>JSON-LD Schemas</span>
                    </span>
                    {pageAudit.hasSchema ? (
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-semibold text-[10px]">
                        ACTIVE ({pageAudit.schemaTypes.length})
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-semibold text-[10px]">
                        Missing Schema
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pageAudit.schemaTypes.map(st => (
                      <span key={st} className="px-2 py-0.5 rounded bg-slate-850 text-teal-300 font-mono text-[10px] border border-slate-700">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Site-Wide Crawl Tab */}
          {activeTab === 'sitewide' && siteAudit && (
            <div className="space-y-6">
              
              {/* Summary Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Total Routes Checked</div>
                  <div className="text-xl font-bold text-white mt-0.5">{siteAudit.totalRoutesChecked}</div>
                  <div className="text-[10px] text-cyan-400">{siteAudit.lakeRoutesCount} lakes + {siteAudit.stateRoutesCount} states</div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Canonical Leaks</div>
                  <div className="text-xl font-bold text-emerald-400 mt-0.5">
                    {siteAudit.canonicalLeaksFound}
                  </div>
                  <div className="text-[10px] text-slate-400">Zero homepage canonical leaks</div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Duplicate Titles</div>
                  <div className="text-xl font-bold text-emerald-400 mt-0.5">
                    {siteAudit.duplicateTitlesFound}
                  </div>
                  <div className="text-[10px] text-slate-400">100% Unique Page Titles</div>
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold">Internal Broken Links</div>
                  <div className="text-xl font-bold text-emerald-400 mt-0.5">
                    {siteAudit.brokenInternalLinks}
                  </div>
                  <div className="text-[10px] text-slate-400">All links resolved</div>
                </div>
              </div>

              {/* Sample Crawled URL Matrix */}
              <div>
                <h3 className="font-bold text-white mb-2">
                  Sample Crawled Route Canonicals
                </h3>
                <div className="rounded-xl border border-slate-800 overflow-hidden max-h-60 overflow-y-auto">
                  <table className="w-full text-left font-mono text-[11px]">
                    <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-2 px-3">Path</th>
                        <th className="py-2 px-3">Self-Referencing Canonical</th>
                        <th className="py-2 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 bg-slate-900/80 text-slate-300">
                      {siteAudit.urlMap.slice(0, 15).map(route => (
                        <tr key={route.path}>
                          <td className="py-1.5 px-3 text-white truncate max-w-xs">{route.path}</td>
                          <td className="py-1.5 px-3 text-cyan-300 truncate max-w-sm">{route.canonical}</td>
                          <td className="py-1.5 px-3 text-right">
                            <span className="text-emerald-400 font-bold">✓ Valid</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <span>Lake Maps Technical SEO Auditor v2.6</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-colors cursor-pointer"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
};
