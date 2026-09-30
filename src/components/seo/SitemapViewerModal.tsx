import React, { useState } from 'react';
import { FileCode, Copy, Check, Download, X } from 'lucide-react';
import {
  generateAllUrlsSitemapXml,
  generateSitemapIndexXml,
  generateLakesSitemapXml,
  generateStatesSitemapXml,
  generatePagesSitemapXml,
  generateRobotsTxt
} from '../../utils/sitemap';

interface SitemapViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SitemapViewerModal: React.FC<SitemapViewerModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedFile, setSelectedFile] = useState<'all' | 'index' | 'lakes' | 'states' | 'pages' | 'robots'>('all');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  let content = '';
  let filename = 'sitemap.xml';

  if (selectedFile === 'all') {
    content = generateAllUrlsSitemapXml();
    filename = 'sitemap.xml';
  } else if (selectedFile === 'index') {
    content = generateSitemapIndexXml();
    filename = 'sitemap-index.xml';
  } else if (selectedFile === 'lakes') {
    content = generateLakesSitemapXml();
    filename = 'sitemap-lakes.xml';
  } else if (selectedFile === 'states') {
    content = generateStatesSitemapXml();
    filename = 'sitemap-states.xml';
  } else if (selectedFile === 'pages') {
    content = generatePagesSitemapXml();
    filename = 'sitemap-pages.xml';
  } else if (selectedFile === 'robots') {
    content = generateRobotsTxt();
    filename = 'robots.txt';
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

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
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                Programmatic XML Sitemaps & robots.txt
              </h2>
              <p className="text-xs text-slate-400">
                Segmented sitemaps generated according to Google Search Central specifications
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* File Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 pt-2 overflow-x-auto no-scrollbar gap-1 text-xs">
          <button
            onClick={() => setSelectedFile('all')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'all' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            sitemap.xml (All URLs)
          </button>
          <button
            onClick={() => setSelectedFile('pages')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'pages' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            sitemap-pages.xml (Core Pages)
          </button>
          <button
            onClick={() => setSelectedFile('states')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'states' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            sitemap-states.xml (50 States)
          </button>
          <button
            onClick={() => setSelectedFile('lakes')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'lakes' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            sitemap-lakes.xml
          </button>
          <button
            onClick={() => setSelectedFile('index')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'index' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            sitemap-index.xml
          </button>
          <button
            onClick={() => setSelectedFile('robots')}
            className={`py-2 px-3 font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              selectedFile === 'robots' ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            robots.txt
          </button>
        </div>

        {/* Code Content Box */}
        <div className="p-6 flex-1 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-slate-300">
              {filename}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] text-cyan-300 overflow-auto leading-relaxed select-all">
            {content}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Self-generating sitemap architecture • Zero noindex inclusion</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
