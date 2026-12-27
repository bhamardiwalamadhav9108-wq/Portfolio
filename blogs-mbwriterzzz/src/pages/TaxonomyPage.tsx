import React, { useEffect } from 'react';
import { siteMeta } from '../lib/articles';
import { applySeo, buildBreadcrumbSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import { AppLink } from '../components/Link';

export const TaxonomyPage: React.FC<{ kind: 'categories' | 'tags' }> = ({ kind }) => {
  const isCategories = kind === 'categories';
  const items = isCategories ? siteMeta.categories : siteMeta.tags;
  const title = isCategories ? 'Categories' : 'Tags';

  useEffect(() => {
    applySeo({
      title: `${title} | ${siteConfig.name}`,
      description: `Browse all ${items.length} ${kind} across the ${siteConfig.name} archive.`,
      canonicalPath: `/${kind}`,
      schemas: [
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: title, path: `/${kind}` },
        ]),
      ],
    });
  }, [kind, title, items.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-mono text-ink-muted flex items-center gap-2">
        <AppLink to="/" className="hover:text-accent">Home</AppLink>
        <span>/</span>
        <span className="text-ink">{title}</span>
      </nav>

      <header className="pb-8 border-b border-line space-y-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
          Archive Index
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ink">{title}</h1>
        <p className="text-sm font-mono text-ink-muted">
          {items.length} {kind} indexed from recovered posts
        </p>
      </header>

      <div className={isCategories ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'flex flex-wrap gap-2.5'}>
        {items.map((item) =>
          isCategories ? (
            <AppLink
              key={item.slug}
              to={`/category/${encodeURIComponent(item.slug)}`}
              className="rounded-xl border border-line hover:border-accent-border bg-surface p-5 flex items-center justify-between gap-4 transition-colors"
            >
              <span className="font-medium text-ink">{item.name}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft border border-accent-border text-accent font-mono text-xs shrink-0">
                {item.count}
              </span>
            </AppLink>
          ) : (
            <AppLink
              key={item.slug}
              to={`/tag/${encodeURIComponent(item.slug)}`}
              className="min-h-[36px] px-3 rounded-lg border border-line hover:border-accent-border bg-surface text-ink-secondary hover:text-accent inline-flex items-center gap-1.5 text-xs font-mono transition-colors"
            >
              <span>#{item.name}</span>
              <span className="text-ink-muted">({item.count})</span>
            </AppLink>
          )
        )}
      </div>
    </div>
  );
};
