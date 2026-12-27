import React from 'react';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import type { ArticleIndexItem } from '../types/blog';
import { formatDisplayDate } from '../lib/articles';
import { hasUsableImage, useFailedImages } from '../lib/imageSorting';
import { AppLink } from './Link';

interface ArticleCardProps {
  article: ArticleIndexItem;
  variant?: 'featured' | 'grid';
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'grid' }) => {
  const { failedSrcs, markFailed } = useFailedImages();
  const imageSrc = article.featuredImage?.src;
  const showImage = hasUsableImage(imageSrc, failedSrcs);
  const primaryCategory = article.categories[0];
  const dateLabel = formatDisplayDate(article.publishedAt);
  const metaLine = `${dateLabel} · ${article.readingTimeMinutes} min read`;
  const href = `/article/${encodeURIComponent(article.slug)}`;

  // -------------------------------------------------------------------------
  // Featured Article
  // -------------------------------------------------------------------------
  if (variant === 'featured') {
    if (!showImage) {
      // Clean text-only featured entry (no image element, no empty container)
      return (
        <article className="group rounded-2xl border border-line hover:border-accent-border bg-surface transition-colors">
          <AppLink
            to={href}
            className="block p-6 sm:p-8 lg:p-10 space-y-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent rounded-2xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-full bg-accent-soft border border-accent-border text-accent">
                Latest Feature
              </span>
              {primaryCategory && (
                <span className="text-ink-muted uppercase tracking-wider">
                  {primaryCategory.name}
                </span>
              )}
              <span className="text-ink-muted">{metaLine}</span>
            </div>

            <div className="flex items-start justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <h2 className="font-serif text-2xl sm:text-4xl font-normal text-ink leading-tight group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-1"
                aria-hidden="true"
              />
            </div>
          </AppLink>
        </article>
      );
    }

    return (
      <article className="group rounded-2xl border border-line hover:border-accent-border bg-surface overflow-hidden transition-colors grid grid-cols-1 lg:grid-cols-12">
        <AppLink
          to={href}
          aria-label={article.title}
          className="lg:col-span-7 block aspect-[16/10] lg:aspect-auto lg:min-h-[340px] relative overflow-hidden bg-surface-elevated"
        >
          <img
            src={imageSrc!}
            alt={article.featuredImage?.alt || article.title}
            loading="eager"
            decoding="async"
            onError={() => markFailed(imageSrc)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </AppLink>

        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-full bg-accent-soft border border-accent-border text-accent">
                Latest Feature
              </span>
              {primaryCategory && (
                <AppLink
                  to={`/category/${encodeURIComponent(primaryCategory.slug)}`}
                  className="text-ink-muted hover:text-ink uppercase tracking-wider"
                >
                  {primaryCategory.name}
                </AppLink>
              )}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink leading-tight group-hover:text-accent transition-colors">
              <AppLink to={href}>{article.title}</AppLink>
            </h2>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed line-clamp-4">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-5 border-t border-line flex items-center justify-between gap-4">
            <div className="text-xs font-mono text-ink-muted space-y-0.5">
              <div className="text-ink font-medium">{article.authorName}</div>
              <div>{metaLine}</div>
            </div>

            <AppLink
              to={href}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-accent-strong hover:bg-accent-strong-hover text-on-accent text-xs font-mono font-medium shrink-0 transition-colors"
            >
              <span>Read</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // Type B — Clean text-only article card (NO image element, NO image space)
  // -------------------------------------------------------------------------
  if (!showImage) {
    return (
      <article className="group rounded-xl border border-line hover:border-accent-border bg-surface transition-colors">
        <AppLink
          to={href}
          className="flex flex-col justify-between h-full p-5 gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs font-mono text-ink-muted">
              <span className="text-accent truncate">
                {primaryCategory ? primaryCategory.name : 'Article'}
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </div>

            <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2">
              {article.title}
            </h3>

            <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-2 flex items-center gap-3 text-xs font-mono text-ink-muted">
            <span>{dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>
        </AppLink>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // Type A — Existing image-based editorial article card
  // -------------------------------------------------------------------------
  return (
    <article className="group flex flex-col h-full rounded-2xl border border-line hover:border-accent-border bg-surface overflow-hidden transition-colors">
      <AppLink
        to={href}
        className="block relative aspect-[16/9] bg-surface-elevated border-b border-line overflow-hidden"
        aria-label={article.title}
      >
        <img
          src={imageSrc!}
          alt={article.featuredImage?.alt || article.title}
          loading="lazy"
          decoding="async"
          onError={() => markFailed(imageSrc)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </AppLink>

      <div className="p-5 flex flex-col flex-1 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          {primaryCategory ? (
            <AppLink
              to={`/category/${encodeURIComponent(primaryCategory.slug)}`}
              className="text-accent hover:text-accent-hover truncate max-w-[65%]"
            >
              {primaryCategory.name}
            </AppLink>
          ) : (
            <span className="text-ink-muted">Archive</span>
          )}
          <span className="inline-flex items-center gap-1 text-ink-muted shrink-0">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {article.readingTimeMinutes} min
          </span>
        </div>

        <h3 className="text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2">
          <AppLink to={href}>{article.title}</AppLink>
        </h3>

        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3 flex-1">
          {article.excerpt}
        </p>

        <div className="pt-3 mt-auto border-t border-line flex items-center justify-between gap-2 text-xs font-mono text-ink-muted">
          <span className="inline-flex items-center gap-1.5 truncate">
            <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{dateLabel}</span>
          </span>
          <span className="truncate">{article.authorName}</span>
        </div>
      </div>
    </article>
  );
};
