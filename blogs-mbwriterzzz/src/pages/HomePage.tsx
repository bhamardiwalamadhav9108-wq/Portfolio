import React, { useEffect } from 'react';
import {
  ArrowRight,
  Clapperboard,
  Film,
  Folder,
  Star,
} from 'lucide-react';
import { allArticles, siteMeta } from '../lib/articles';
import { partitionByImage, useFailedImages } from '../lib/imageSorting';
import { applySeo, buildBlogSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import { ArticleCollection } from '../components/ArticleCollection';
import { NewsletterCard } from '../components/NewsletterCard';
import { AppLink } from '../components/Link';

const COLLECTION_TAG_SLUGS = [
  'marvel-cinematic-universe',
  'fan-theories',
  'spider-man',
  'stranger-things',
  'the-boys',
  'the-lord-of-the-rings',
];

export const HomePage: React.FC = () => {
  const { failedSrcs } = useFailedImages();

  useEffect(() => {
    applySeo({
      title: `${siteConfig.name} Blog — Movie Analysis, Reviews & Archive`,
      description: siteConfig.description,
      canonicalPath: '/',
      schemas: [buildBlogSchema()],
    });
  }, []);

  // Image-first ordering preserving chronological order inside each group
  const ordered = partitionByImage(allArticles, (a) => a.featuredImage?.src, failedSrcs);
  const latestImages = ordered.withImages.slice(0, 6);
  const latestText = ordered.withoutImages.slice(0, 3);
  const latestIds = new Set([...latestImages, ...latestText].map((a) => a.id));

  // Editor's Picks: remaining image-backed articles first, then deepest word-count essays
  const remaining = allArticles.filter((a) => !latestIds.has(a.id));
  const editorsPicks = partitionByImage(
    [...remaining].sort((a, b) => b.wordCount - a.wordCount),
    (a) => a.featuredImage?.src,
    failedSrcs
  ).combined.slice(0, 6);

  const sidebarCategories = siteMeta.categories.slice(0, 7);
  const collections = COLLECTION_TAG_SLUGS.map((slug) =>
    siteMeta.tags.find((t) => t.slug === slug)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="space-y-8 sm:space-y-10 pb-6">
      {/* Full-Width Cinematic Hero */}
      <section className="relative overflow-hidden border-b border-line bg-[#08090D]">
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <img
            src="/hero-cinema.svg"
            alt=""
            className="w-full h-full object-cover object-right opacity-95"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/82 to-[#08090D]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-[#08090D]/45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-xl space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.55rem] font-bold text-ink leading-[1.06] tracking-tight">
              Movie Blog &amp;
              <br />
              Cinematic <span className="text-accent">Analysis</span>
            </h1>

            <p className="text-base sm:text-[1.05rem] text-ink-secondary leading-relaxed max-w-md">
              Reviews, breakdowns and perspectives on movies, series and the stories that shape pop culture.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <AppLink
                to="/articles"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-md bg-accent-strong hover:bg-accent-strong-hover text-on-accent text-sm font-semibold transition-colors shadow-[0_0_24px_rgba(229,9,32,0.3)]"
              >
                <span>Explore Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </AppLink>

              <AppLink
                to="/categories"
                className="inline-flex items-center min-h-[44px] px-6 rounded-md border border-line-strong bg-[#0D0F15]/85 hover:border-accent-border text-ink text-sm font-medium transition-colors"
              >
                Browse Categories
              </AppLink>
            </div>

            <p className="text-xs font-mono text-ink-muted pt-1">
              {allArticles.length} published articles · {siteMeta.categories.length} categories · {siteMeta.tags.length} tags
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Editorial Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Primary Column */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6 min-w-0">
          {/* Latest Articles Panel */}
          <section aria-labelledby="latest-heading" className="cinema-panel rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <h2
                id="latest-heading"
                className="font-serif text-xl sm:text-2xl font-bold text-ink inline-flex items-center gap-2.5"
              >
                <Clapperboard className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                <span>Latest Articles</span>
              </h2>
              <AppLink
                to="/articles"
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-accent hover:text-accent-hover shrink-0 transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </AppLink>
            </div>

            <ArticleCollection
              articles={[...latestImages, ...latestText]}
              alreadySorted
              columnsClass="grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
            />
          </section>

          {/* Editor's Picks Panel */}
          {editorsPicks.length > 0 && (
            <section aria-labelledby="editors-heading" className="cinema-panel rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="editors-heading"
                  className="font-serif text-xl sm:text-2xl font-bold text-ink inline-flex items-center gap-2.5"
                >
                  <Star className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
                  <span>Editor&rsquo;s Picks</span>
                </h2>
                <span className="text-xs font-mono text-ink-muted">
                  Long-form essays · sorted by depth
                </span>
              </div>

              <ArticleCollection
                articles={editorsPicks}
                alreadySorted
                columnsClass="grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
              />
            </section>
          )}
        </div>

        {/* Right Editorial Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
          {/* Categories Panel */}
          <section aria-labelledby="sidebar-categories-heading" className="cinema-panel rounded-xl p-5 space-y-4">
            <h2
              id="sidebar-categories-heading"
              className="font-serif text-lg font-bold text-ink inline-flex items-center gap-2"
            >
              <Folder className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span>Categories</span>
            </h2>

            <ul className="divide-y divide-line">
              {sidebarCategories.map((cat) => (
                <li key={cat.slug}>
                  <AppLink
                    to={`/category/${encodeURIComponent(cat.slug)}`}
                    className="py-2.5 flex items-center justify-between gap-3 text-sm text-ink-secondary hover:text-ink group transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <Folder
                        className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                      <span className="truncate">{cat.name}</span>
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#181B25] border border-line text-[11px] font-mono text-ink-muted shrink-0">
                      {cat.count}
                    </span>
                  </AppLink>
                </li>
              ))}
            </ul>

            <AppLink
              to="/categories"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors pt-1"
            >
              <span>All {siteMeta.categories.length} categories</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </section>

          {/* Featured Series & Franchise Collections (real tag counts) */}
          {collections.length > 0 && (
            <section aria-labelledby="collections-heading" className="cinema-panel rounded-xl p-5 space-y-4">
              <h2
                id="collections-heading"
                className="font-serif text-lg font-bold text-ink inline-flex items-center gap-2"
              >
                <Film className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                <span>Popular Collections</span>
              </h2>

              <ul className="divide-y divide-line">
                {collections.map((tag) => (
                  <li key={tag.slug}>
                    <AppLink
                      to={`/tag/${encodeURIComponent(tag.slug)}`}
                      className="py-2.5 flex items-center justify-between gap-3 group transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-ink group-hover:text-accent transition-colors truncate">
                          {tag.name}
                        </div>
                        <div className="text-xs text-ink-muted">
                          {tag.count} article{tag.count === 1 ? '' : 's'}
                        </div>
                      </div>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Author Spotlight */}
          <section className="cinema-panel rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md border border-accent-border bg-accent-soft flex items-center justify-center font-serif text-base font-bold text-ink shrink-0">
                MB
              </div>
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-accent">
                  Editor &amp; Author
                </div>
                <div className="text-sm font-semibold text-ink truncate">
                  {siteConfig.author.name}
                </div>
              </div>
            </div>
            <p className="text-xs text-ink-secondary leading-relaxed line-clamp-4">
              {siteConfig.author.bio}
            </p>
            <AppLink
              to="/author"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover transition-colors"
            >
              <span>Author Profile</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </section>
        </aside>
      </div>

      {/* Honest Upcoming Newsletter Band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <NewsletterCard />
      </div>
    </div>
  );
};
