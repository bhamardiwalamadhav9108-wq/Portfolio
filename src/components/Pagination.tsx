import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AppLink } from './Link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, basePath }) => {
  if (totalPages <= 1) return null;

  const pageHref = (page: number) => (page <= 1 ? basePath : `${basePath}?page=${page}`);
  const pages: number[] = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {currentPage > 1 && (
        <AppLink
          to={pageHref(currentPage - 1)}
          className="min-h-[38px] px-3 rounded-md border border-line-strong bg-surface hover:border-accent-border text-ink-secondary hover:text-ink inline-flex items-center gap-1 text-xs font-medium"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Prev</span>
        </AppLink>
      )}

      {start > 1 && (
        <>
          <AppLink
            to={pageHref(1)}
            className="min-w-[38px] min-h-[38px] rounded-md border border-line bg-surface text-ink-secondary hover:text-ink inline-flex items-center justify-center text-xs font-mono"
          >
            1
          </AppLink>
          {start > 2 && <span className="px-1 text-ink-muted font-mono text-xs">…</span>}
        </>
      )}

      {pages.map((p) => (
        <AppLink
          key={p}
          to={pageHref(p)}
          aria-current={p === currentPage ? 'page' : undefined}
          className={`min-w-[38px] min-h-[38px] rounded-md border inline-flex items-center justify-center text-xs font-mono transition-colors ${
            p === currentPage
              ? 'border-accent bg-accent-strong text-on-accent font-semibold'
              : 'border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
          }`}
        >
          {p}
        </AppLink>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-1 text-ink-muted font-mono text-xs">…</span>}
          <AppLink
            to={pageHref(totalPages)}
            className="min-w-[38px] min-h-[38px] rounded-md border border-line bg-surface text-ink-secondary hover:text-ink inline-flex items-center justify-center text-xs font-mono"
          >
            {totalPages}
          </AppLink>
        </>
      )}

      {currentPage < totalPages && (
        <AppLink
          to={pageHref(currentPage + 1)}
          className="min-h-[38px] px-3 rounded-md border border-line-strong bg-surface hover:border-accent-border text-ink-secondary hover:text-ink inline-flex items-center gap-1 text-xs font-medium"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </AppLink>
      )}
    </nav>
  );
};
