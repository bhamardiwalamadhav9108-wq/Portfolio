import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Copy, Share2 } from 'lucide-react';
import {
  allArticles,
  formatDisplayDate,
  getRelatedArticles,
  loadArticleDetail,
} from '../lib/articles';
import { sanitizeArticleHtml } from '../lib/sanitize';
import { applySeo, buildBreadcrumbSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import type { ArticleDetail } from '../types/blog';
import { ArticleCollection } from '../components/ArticleCollection';
import { attachInlineImageFallbacks } from '../components/EditorialImage';
import { hasUsableImage, partitionByImage, useFailedImages } from '../lib/imageSorting';
import { AppLink } from '../components/Link';

export const ArticlePage: React.FC<{ slug: string }> = ({ slug }) => {
  const [detail, setDetail] = useState<ArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const { failedSrcs, markFailed } = useFailedImages();

  const indexEntry = useMemo(
    () => allArticles.find((a) => a.slug === slug) || null,
    [slug]
  );

  const currentIdx = useMemo(
    () => allArticles.findIndex((a) => a.slug === slug),
    [slug]
  );
  const prevArticle = currentIdx > 0 ? allArticles[currentIdx - 1] : null;
  const nextArticle =
    currentIdx >= 0 && currentIdx < allArticles.length - 1
      ? allArticles[currentIdx + 1]
      : null;

  const related = useMemo(
    () =>
      indexEntry
        ? partitionByImage(
            getRelatedArticles(indexEntry, 6),
            (a) => a.featuredImage?.src,
            failedSrcs
          ).combined.slice(0, 3)
        : [],
    [indexEntry, failedSrcs]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadArticleDetail(slug).then((data) => {
      if (!cancelled) {
        setDetail(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    const entry = detail || indexEntry;
    if (!entry) return;
    const articleUrl = `${siteConfig.siteUrl}/article/${encodeURIComponent(entry.slug)}`;
    applySeo({
      title: `${entry.seo.title || entry.title} | ${siteConfig.name}`,
      description: entry.seo.description || entry.excerpt,
      canonicalPath: `/article/${entry.slug}`,
      ogType: 'article',
      image: entry.featuredImage?.src || null,
      publishedAt: entry.publishedAt,
      updatedAt: entry.updatedAt,
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: entry.title,
          description: entry.seo.description || entry.excerpt,
          datePublished: entry.publishedAt || undefined,
          dateModified: entry.updatedAt || entry.publishedAt || undefined,
          author: {
            '@type': 'Person',
            name: siteConfig.author.name,
            url: siteConfig.portfolioUrl,
          },
          publisher: {
            '@type': 'Person',
            name: siteConfig.name,
            url: siteConfig.siteUrl,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl,
          },
          image: entry.featuredImage?.src
            ? `${siteConfig.siteUrl}${entry.featuredImage.src}`
            : `${siteConfig.siteUrl}/og-image.png`,
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Articles', path: '/articles' },
          { name: entry.title, path: `/article/${entry.slug}` },
        ]),
      ],
    });
  }, [detail, indexEntry]);

  const sanitizedHtml = useMemo(
    () => (detail ? sanitizeArticleHtml(detail.contentHtml) : ''),
    [detail]
  );

  useEffect(() => {
    if (loading || !sanitizedHtml) return;
    return attachInlineImageFallbacks(bodyRef.current);
  }, [loading, sanitizedHtml]);

  const shareUrl = `${siteConfig.siteUrl}/article/${encodeURIComponent(slug)}`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!loading && !detail && !indexEntry) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-ink">Article not found</h1>
        <p className="text-sm text-ink-secondary">
          The requested article URL could not be matched in the recovered archive.
        </p>
        <AppLink
          to="/articles"
          className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-xl bg-accent-strong text-on-accent text-xs font-mono font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </AppLink>
      </div>
    );
  }

  const active = detail || indexEntry!;
  const tocHeadings = (detail?.headings || []).filter(
    (h) => h.text.toLowerCase() !== 'table of contents'
  );
  const showToc = tocHeadings.length >= 2 && active.wordCount >= 400;

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs font-mono text-ink-muted flex flex-wrap items-center gap-2 mb-8">
        <AppLink to="/" className="hover:text-accent">Home</AppLink>
        <span>/</span>
        <AppLink to="/articles" className="hover:text-accent">Articles</AppLink>
        {active.categories[0] && (
          <>
            <span>/</span>
            <AppLink
              to={`/category/${encodeURIComponent(active.categories[0].slug)}`}
              className="hover:text-accent"
            >
              {active.categories[0].name}
            </AppLink>
          </>
        )}
      </nav>

      {/* Header */}
      <header className="max-w-4xl space-y-5 pb-8 border-b border-line">
        <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
          {active.categories.map((cat) => (
            <AppLink
              key={cat.slug}
              to={`/category/${encodeURIComponent(cat.slug)}`}
              className="px-2.5 py-1 rounded-full border border-accent-border bg-accent-soft text-accent hover:bg-accent-strong hover:text-on-accent transition-colors"
            >
              {cat.name}
            </AppLink>
          ))}
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ink leading-[1.12] tracking-tight">
          {active.title}
        </h1>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
          {active.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-mono text-ink-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <AppLink to="/author" className="text-ink font-medium hover:text-accent">
              {active.authorName}
            </AppLink>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Published {formatDisplayDate(active.publishedAt)}
            </span>
            {active.updatedAt && (
              <span>Updated {formatDisplayDate(active.updatedAt)}</span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {active.readingTimeMinutes} min read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[34px] px-3 rounded-lg border border-line-strong bg-surface hover:border-accent-border text-ink-secondary hover:text-ink inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[var(--color-success)]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(active.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on X"
              className="min-h-[34px] px-2.5 rounded-lg border border-line-strong bg-surface hover:border-accent-border text-ink-secondary hover:text-accent inline-flex items-center gap-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </a>
          </div>
        </div>
      </header>

      {/* Featured Image (omitted cleanly when missing or failed) */}
      {hasUsableImage(active.featuredImage?.src, failedSrcs) && (
        <figure className="max-w-4xl mt-8">
          <img
            src={active.featuredImage!.src}
            alt={active.featuredImage!.alt || active.title}
            loading="eager"
            decoding="async"
            onError={() => markFailed(active.featuredImage?.src)}
            className="w-full max-h-[540px] object-cover rounded-2xl border border-line bg-surface"
          />
          {active.featuredImage!.caption && (
            <figcaption className="mt-2.5 text-xs font-mono text-ink-muted text-center">
              {active.featuredImage!.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Body + TOC */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-8 min-w-0">
          {loading ? (
            <div className="space-y-4 py-8">
              <div className="h-4 w-3/4 rounded bg-surface-elevated animate-pulse" />
              <div className="h-4 w-full rounded bg-surface-elevated animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-surface-elevated animate-pulse" />
            </div>
          ) : (
            <div
              ref={bodyRef}
              className="prose-editorial"
              dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
            />
          )}

          {/* Tags */}
          {active.tags.length > 0 && (
            <div className="mt-12 pt-6 border-t border-line flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted mr-1">
                Tags:
              </span>
              {active.tags.map((tag) => (
                <AppLink
                  key={tag.slug}
                  to={`/tag/${encodeURIComponent(tag.slug)}`}
                  className="px-2.5 py-1 rounded-lg border border-line bg-surface hover:border-accent-border text-xs font-mono text-ink-secondary hover:text-accent transition-colors"
                >
                  #{tag.name}
                </AppLink>
              ))}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <nav aria-label="Article navigation" className="mt-12 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevArticle ? (
              <AppLink
                to={`/article/${encodeURIComponent(prevArticle.slug)}`}
                className="rounded-xl border border-line hover:border-accent-border bg-surface p-4 space-y-1 transition-colors"
              >
                <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Newer Article</span>
                </span>
                <div className="text-sm font-medium text-ink line-clamp-2">{prevArticle.title}</div>
              </AppLink>
            ) : <div />}

            {nextArticle && (
              <AppLink
                to={`/article/${encodeURIComponent(nextArticle.slug)}`}
                className="rounded-xl border border-line hover:border-accent-border bg-surface p-4 space-y-1 sm:text-right transition-colors"
              >
                <span className="inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                  <span>Older Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <div className="text-sm font-medium text-ink line-clamp-2">{nextArticle.title}</div>
              </AppLink>
            )}
          </nav>
        </div>

        {/* Sticky TOC Sidebar */}
        {showToc && (
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-5 space-y-3">
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent font-semibold">
                On This Page
              </div>
              <nav aria-label="Table of contents" className="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
                {tocHeadings.map((h) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    className={`block text-xs sm:text-sm text-ink-secondary hover:text-accent transition-colors leading-snug ${
                      h.level === 3 ? 'pl-4 text-ink-muted' : ''
                    }`}
                  >
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>

      {/* Related Articles */}
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="mt-16 pt-12 border-t border-line space-y-6">
          <h2 id="related-heading" className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold">
            Related Articles
          </h2>
          <ArticleCollection articles={related} alreadySorted />
        </section>
      )}
    </article>
  );
};
