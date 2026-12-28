import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { allArticles, searchArticles, siteMeta } from '../lib/articles';
import { partitionByImage, useFailedImages } from '../lib/imageSorting';
import { applySeo, buildBreadcrumbSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import { navigateTo } from '../lib/router';
import { ArticleCollection } from '../components/ArticleCollection';
import { Pagination } from '../components/Pagination';
import { AppLink } from '../components/Link';

type ArticlesPageMode =
  | { kind: 'all'; page: number }
  | { kind: 'category'; slug: string; page: number }
  | { kind: 'tag'; slug: string; page: number }
  | { kind: 'search'; query: string };

export const ArticlesPage: React.FC<{ mode: ArticlesPageMode }> = ({ mode }) => {
  const [localQuery, setLocalQuery] = useState(mode.kind === 'search' ? mode.query : '');
  const { failedSrcs } = useFailedImages();

  useEffect(() => {
    if (mode.kind === 'search') setLocalQuery(mode.query);
  }, [mode]);

  const termInfo = useMemo(() => {
    if (mode.kind === 'category') return siteMeta.categories.find((c) => c.slug === mode.slug) || null;
    if (mode.kind === 'tag') return siteMeta.tags.find((t) => t.slug === mode.slug) || null;
    return null;
  }, [mode]);

  const filtered = useMemo(() => {
    let list;
    if (mode.kind === 'search') list = searchArticles(mode.query);
    else if (mode.kind === 'category') {
      list = allArticles.filter((a) => a.categories.some((c) => c.slug === mode.slug));
    } else if (mode.kind === 'tag') {
      list = allArticles.filter((a) => a.tags.some((t) => t.slug === mode.slug));
    } else {
      list = allArticles;
    }
    // Stable sort BEFORE pagination: valid images first, text-only afterwards
    return partitionByImage(list, (a) => a.featuredImage?.src, failedSrcs).combined;
  }, [mode, failedSrcs]);

  const currentPage = mode.kind === 'search' ? 1 : mode.page;
  const perPage = siteConfig.articlesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems =
    mode.kind === 'search'
      ? filtered
      : filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const heading =
    mode.kind === 'search'
      ? mode.query
        ? `Search: “${mode.query}”`
        : 'Search Articles'
      : mode.kind === 'category'
        ? termInfo?.name || mode.slug
        : mode.kind === 'tag'
          ? `#${termInfo?.name || mode.slug}`
          : 'All Articles';

  const basePath =
    mode.kind === 'category'
      ? `/category/${encodeURIComponent(mode.slug)}`
      : mode.kind === 'tag'
        ? `/tag/${encodeURIComponent(mode.slug)}`
        : '/articles';

  useEffect(() => {
    const label =
      mode.kind === 'category'
        ? `Category: ${heading}`
        : mode.kind === 'tag'
          ? `Tag: ${heading}`
          : mode.kind === 'search'
            ? heading
            : `All Articles${safePage > 1 ? ` — Page ${safePage}` : ''}`;

    applySeo({
      title: `${label} | ${siteConfig.name}`,
      description: `Browse ${filtered.length} article${filtered.length === 1 ? '' : 's'} on ${siteConfig.name}.`,
      canonicalPath: mode.kind === 'search' ? '/search' : safePage > 1 ? `${basePath}?page=${safePage}` : basePath,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: label, path: basePath },
        ]),
      ],
    });
  }, [mode.kind, heading, filtered.length, basePath, safePage]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo(localQuery.trim() ? `/search?q=${encodeURIComponent(localQuery.trim())}` : '/search');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-mono text-ink-muted flex flex-wrap items-center gap-2">
        <AppLink to="/" className="hover:text-accent">Home</AppLink>
        <span>/</span>
        {mode.kind === 'category' && (
          <>
            <AppLink to="/categories" className="hover:text-accent">Categories</AppLink>
            <span>/</span>
          </>
        )}
        {mode.kind === 'tag' && (
          <>
            <AppLink to="/tags" className="hover:text-accent">Tags</AppLink>
            <span>/</span>
          </>
        )}
        <span className="text-ink">{heading}</span>
      </nav>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-line">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {mode.kind === 'category'
              ? 'Category Archive'
              : mode.kind === 'tag'
                ? 'Tag Archive'
                : mode.kind === 'search'
                  ? 'Archive Search'
                  : 'Complete Archive'}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ink">{heading}</h1>
          <p className="text-xs font-mono text-ink-muted">
            {filtered.length} article{filtered.length === 1 ? '' : 's'}
            {mode.kind !== 'search' && totalPages > 1 ? ` · Page ${safePage} of ${totalPages}` : ''}
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full md:w-80">
          <label htmlFor="archive-search" className="sr-only">
            Search articles
          </label>
          <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 focus-within:border-accent">
            <Search className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            <input
              id="archive-search"
              type="search"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search titles, text, tags..."
              className="flex-1 min-h-[38px] bg-transparent text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none"
            />
            {localQuery && (
              <button
                type="button"
                onClick={() => {
                  setLocalQuery('');
                  if (mode.kind === 'search') navigateTo('/search');
                }}
                aria-label="Clear search"
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>
      </header>

      {pageItems.length > 0 ? (
        <>
          <ArticleCollection articles={pageItems} alreadySorted />
          {mode.kind !== 'search' && (
            <Pagination currentPage={safePage} totalPages={totalPages} basePath={basePath} />
          )}
        </>
      ) : (
        <div className="cinema-panel rounded-xl p-12 text-center space-y-4">
          <h2 className="font-serif text-2xl font-bold text-ink">No articles found</h2>
          <p className="text-sm text-ink-secondary">
            Try another keyword or browse the complete archive.
          </p>
          <AppLink
            to="/articles"
            className="inline-flex items-center min-h-[42px] px-5 rounded-md bg-accent-strong hover:bg-accent-strong-hover text-on-accent text-xs font-semibold transition-colors"
          >
            Browse All Articles
          </AppLink>
        </div>
      )}
    </div>
  );
};
