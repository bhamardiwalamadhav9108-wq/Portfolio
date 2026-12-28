import React from 'react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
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
  const href = `/article/${encodeURIComponent(article.slug)}`;

  // -------------------------------------------------------------------------
  // Featured Article (kept clean and readable if ever used standalone)
  // -------------------------------------------------------------------------
  if (variant === 'featured') {
    if (!showImage) {
      return (
        <article className="group rounded-lg border border-line hover:border-accent-border bg-surface-elevated transition-colors">
          <AppLink
            to={href}
            className="block p-6 sm:p-8 space-y-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {primaryCategory && (
                <span className="px-2.5 py-0.5 rounded bg-accent-strong text-on-accent font-medium">
                  {primaryCategory.name}
                </span>
              )}
              <span className="text-ink-muted inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {dateLabel}
              </span>
              <span className="text-ink-muted">· {article.readingTimeMinutes} min read</span>
            </div>

            <div className="flex items-start justify-between gap-6">
              <div className="space-y-2.5 max-w-3xl">
                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-ink leading-tight group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-ink-muted group-hover:text-accent transition-colors shrink-0 mt-1"
                aria-hidden="true"
              />
            </div>
          </AppLink>
        </article>
      );
    }

    return (
      <article className="group rounded-lg border border-line hover:border-accent-border bg-surface-elevated overflow-hidden transition-colors grid grid-cols-1 lg:grid-cols-12">
        <AppLink
          to={href}
          aria-label={article.title}
          className="lg:col-span-7 block aspect-[16/10] lg:aspect-auto lg:min-h-[320px] relative overflow-hidden bg-canvas"
        >
          <img
            src={imageSrc!}
            alt={article.featuredImage?.alt || article.title}
            loading="eager"
            decoding="async"
            onError={() => markFailed(imageSrc)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090D]/70 via-transparent to-transparent pointer-events-none" />
          {primaryCategory && (
            <span className="absolute bottom-3.5 left-3.5 px-2.5 py-0.5 rounded bg-accent-strong text-on-accent text-[11px] font-semibold tracking-wide">
              {primaryCategory.name}
            </span>
          )}
        </AppLink>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink leading-tight group-hover:text-accent transition-colors">
              <AppLink to={href}>{article.title}</AppLink>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed line-clamp-4">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-line flex items-center justify-between gap-4 text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              {dateLabel} · {article.readingTimeMinutes} min read
            </span>
            <AppLink
              to={href}
              className="inline-flex items-center gap-1 text-accent hover:text-accent-hover font-semibold shrink-0"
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
  // Type B — Clean text-only article card (NO image element, NO empty space)
  // -------------------------------------------------------------------------
  if (!showImage) {
    return (
      <article className="group rounded-lg border border-line hover:border-accent-border bg-[#11131B] hover:bg-surface-elevated transition-colors">
        <AppLink
          to={href}
          className="flex flex-col justify-between h-full p-4 sm:p-5 gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-wider font-semibold">
              <span className="text-accent truncate">
                {primaryCategory ? primaryCategory.name : 'Archive'}
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                aria-hidden="true"
              />
            </div>

            <h3 className="font-serif text-base sm:text-[1.08rem] font-bold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2">
              {article.title}
            </h3>

            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>
          </div>

          <div className="pt-2 border-t border-line/70 flex items-center gap-2 text-xs text-ink-muted">
            <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>
        </AppLink>
      </article>
    );
  }

  // -------------------------------------------------------------------------
  // Type A — Cinematic image-based editorial card (crimson pill on thumbnail)
  // -------------------------------------------------------------------------
  return (
    <article className="group flex flex-col h-full rounded-lg border border-line hover:border-accent-border bg-[#11131B] overflow-hidden transition-all duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] bg-canvas overflow-hidden">
        <AppLink to={href} className="block w-full h-full" aria-label={article.title}>
          <img
            src={imageSrc!}
            alt={article.featuredImage?.alt || article.title}
            loading="lazy"
            decoding="async"
            onError={() => markFailed(imageSrc)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11131B] via-[#11131B]/15 to-transparent pointer-events-none" />
        </AppLink>

        {primaryCategory && (
          <AppLink
            to={`/category/${encodeURIComponent(primaryCategory.slug)}`}
            className="absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded bg-accent-strong hover:bg-accent text-on-accent text-[11px] font-semibold tracking-wide transition-colors shadow-sm max-w-[85%] truncate"
          >
            {primaryCategory.name}
          </AppLink>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-serif text-[1.08rem] font-bold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2">
          <AppLink to={href}>{article.title}</AppLink>
        </h3>

        <p className="text-xs sm:text-[13px] text-ink-secondary leading-relaxed line-clamp-2 flex-1">
          {article.excerpt}
        </p>

        <div className="pt-2.5 mt-auto flex items-center gap-2 text-[11px] text-ink-muted">
          <Calendar className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span className="truncate">{dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {article.readingTimeMinutes} min read
          </span>
        </div>
      </div>
    </article>
  );
};
