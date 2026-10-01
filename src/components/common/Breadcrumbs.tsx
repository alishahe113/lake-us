import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  items: { name: string; path: string }[];
  onNavigate: (path: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      data-breadcrumbs="true"
      className="py-3 px-4 sm:px-6 bg-slate-900/50 border-b border-slate-800 text-xs sm:text-sm text-slate-400 overflow-x-auto no-scrollbar"
    >
      <ol className="flex items-center space-x-2 max-w-7xl mx-auto whitespace-nowrap">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isFirst = index === 0;

          return (
            <li key={item.path + index} className="flex items-center space-x-2">
              {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
              {isLast ? (
                <span className="font-semibold text-cyan-400 truncate max-w-[200px] sm:max-w-xs" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
                >
                  {isFirst && <Home className="w-3.5 h-3.5 shrink-0" />}
                  <span>{item.name}</span>
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
