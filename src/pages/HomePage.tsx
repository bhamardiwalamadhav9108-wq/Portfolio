import React, { useEffect, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { allArticles, siteMeta } from '../lib/articles';
import { partitionByImage, useFailedImages } from '../lib/imageSorting';
import { applySeo, buildBlogSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import { navigateTo } from '../lib/router';
import { ArticleCard } from '../components/ArticleCard';
import { ArticleCollection } from '../components/ArticleCollection';
import { NewsletterCard } from '../components/NewsletterCard';
import { AppLink } from '../components/Link';

export const HomePage: React.FC = () => {
  const [searchInput, setSearchInput] = useState('');
  const { failedSrcs } = useFailedImages();

  useEffect(() => {
    applySeo({
      title: `${siteConfig.name} — Editorial Blog & Archive`,
      description: siteConfig.description,
      canonicalPath: '/',
      schemas: [buildBlogSchema()],
    });
  }, []);

  // Sort globally: valid images first, preserving chronological order within each group
  const ordered = partitionByImage(allArticles, (a) => a.featuredImage?.src, failedSrcs).combined;
  const featured = ordered[0];
  const latest = ordered.slice(1, 7);
  const selectedReads = partitionByImage(
    [...ordered.slice(7)].sort((a, b) => b.wordCount - a.wordCount),
    (a) => a.featuredImage?.src,
    failedSrcs
  ).combined.slice(0, 3);
  const topCategories = siteMeta.categories.slice(0, 8);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo(searchInput.trim() ? `/search?q=${encodeURIComponent(searchInput.trim())}` : '/search');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16 sm:space-y-20">
      {/* Editorial Hero */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-line">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              // {siteConfig.name} · blogs.mbwriterzzz.com
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink leading-[1.08] tracking-tight">
              Long-form writing on <span className="italic text-accent">cinema</span>, culture &amp; modern storytelling.
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary max-w-2xl leading-relaxed">
              {allArticles.length} recovered articles from the {siteConfig.name} WordPress archive — organized cleanly across {siteMeta.categories.length} categories and {siteMeta.tags.length} tags.
            </p>
          </div>

          <form onSubmit={handleSearch} className="lg:col-span-4 w-full">
            <label htmlFor="hero-search" className="sr-only">
              Search articles
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-3 py-1.5 focus-within:border-accent">
              <Search className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              <input
                id="hero-search"
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search archive..."
                className="flex-1 min-h-[38px] bg-transparent text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[36px] px-3 rounded-lg bg-accent-soft border border-accent-border text-accent text-xs font-mono hover:bg-accent-strong hover:text-on-accent transition-colors cursor-pointer"
              >
                Go
              </button>
            </div>
          </form>
        </div>

        {featured && <ArticleCard article={featured} variant="featured" />}
      </section>

      {/* Categories Strip */}
      <section aria-labelledby="categories-heading" className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 id="categories-heading" className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold">
            Browse Categories
          </h2>
          <AppLink to="/categories" className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-accent-hover">
            <span>All {siteMeta.categories.length} categories</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </AppLink>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {topCategories.map((cat) => (
            <AppLink
              key={cat.slug}
              to={`/category/${encodeURIComponent(cat.slug)}`}
              className="min-h-[38px] px-3.5 rounded-xl border border-line bg-surface hover:border-accent-border hover:text-accent text-sm text-ink-secondary inline-flex items-center gap-2 transition-colors"
            >
              <span>{cat.name}</span>
              <span className="font-mono text-xs text-ink-muted">{cat.count}</span>
            </AppLink>
          ))}
        </div>
      </section>

      {/* Latest Articles (images first, text-only afterwards) */}
      <section aria-labelledby="latest-heading" className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 id="latest-heading" className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold shrink-0">
            Latest Articles
          </h2>
          <div className="editorial-hairline flex-1" />
          <AppLink to="/articles" className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:text-accent-hover shrink-0">
            <span>View All ({allArticles.length})</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </AppLink>
        </div>

        <ArticleCollection articles={latest} alreadySorted />
      </section>

      {/* Selected Deep-Dive Reads */}
      {selectedReads.length > 0 && (
        <section aria-labelledby="selected-heading" className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 id="selected-heading" className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold shrink-0">
              Selected Long Reads
            </h2>
            <div className="editorial-hairline flex-1" />
            <span className="hidden sm:inline font-mono text-xs text-ink-muted">
              Sorted by depth (word count)
            </span>
          </div>

          <ArticleCollection articles={selectedReads} alreadySorted />
        </section>
      )}

      {/* Author Introduction */}
      <section className="rounded-2xl border border-line bg-surface p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-5 max-w-2xl">
          <div className="w-16 h-16 rounded-2xl border border-accent-border bg-accent-soft flex items-center justify-center font-serif text-2xl text-ink shrink-0">
            MB
          </div>
          <div className="space-y-2">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              About the Author
            </div>
            <h2 className="text-2xl font-semibold text-ink">{siteConfig.author.name}</h2>
            <p className="text-sm text-ink-secondary leading-relaxed">{siteConfig.author.bio}</p>
          </div>
        </div>
        <AppLink
          to="/author"
          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl border border-line-strong bg-surface-elevated hover:border-accent-border text-ink hover:text-accent text-xs font-mono shrink-0 transition-colors"
        >
          <span>Author Profile</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </AppLink>
      </section>

      <NewsletterCard />
    </div>
  );
};
