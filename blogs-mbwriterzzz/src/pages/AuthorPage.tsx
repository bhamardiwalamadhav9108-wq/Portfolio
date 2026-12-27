import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { allArticles } from '../lib/articles';
import { applySeo, buildBreadcrumbSchema } from '../lib/seo';
import { siteConfig } from '../data/siteConfig';
import { ArticleCollection } from '../components/ArticleCollection';
import { hasUsableImage, partitionByImage, useFailedImages } from '../lib/imageSorting';
import { AppLink } from '../components/Link';

export const AuthorPage: React.FC = () => {
  const { failedSrcs, markFailed } = useFailedImages();
  const showAvatar = hasUsableImage(siteConfig.author.avatarUrl, failedSrcs);
  const recent = partitionByImage(
    allArticles,
    (a) => a.featuredImage?.src,
    failedSrcs
  ).combined.slice(0, 9);

  useEffect(() => {
    applySeo({
      title: `${siteConfig.author.name} — Author | ${siteConfig.name}`,
      description: siteConfig.author.bio,
      canonicalPath: '/author',
      schemas: [
        {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: siteConfig.author.name,
          description: siteConfig.author.bio,
          url: `${siteConfig.siteUrl}/author`,
          sameAs: siteConfig.author.profiles.map((p) => p.url),
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Author', path: '/author' },
        ]),
      ],
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <section className="rounded-2xl border border-line bg-surface p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {showAvatar && (
          <div className="md:col-span-3 flex flex-col items-start gap-3">
            <img
              src={siteConfig.author.avatarUrl}
              alt={`${siteConfig.author.name} profile portrait`}
              width={112}
              height={112}
              onError={() => markFailed(siteConfig.author.avatarUrl)}
              className="w-28 h-28 rounded-2xl border border-accent-border object-cover object-top"
            />
          </div>
        )}

        <div className={showAvatar ? 'md:col-span-9 space-y-5' : 'md:col-span-12 space-y-5'}>
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Author Profile
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-normal text-ink">
              {siteConfig.author.name}
            </h1>
            <p className="text-sm font-mono text-ink-muted">{siteConfig.author.role}</p>
          </div>

          <p className="text-base text-ink-secondary leading-relaxed max-w-2xl">
            {siteConfig.author.bio}
          </p>

          <div className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
              Areas of Interest
            </h2>
            <div className="flex flex-wrap gap-2">
              {siteConfig.author.interests.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-lg border border-line bg-surface-elevated text-xs font-mono text-ink-secondary"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            {siteConfig.author.profiles.map((profile) => (
              <a
                key={profile.label}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-4 rounded-xl border border-accent-border bg-accent-soft hover:bg-accent-strong text-ink hover:text-on-accent text-xs font-mono inline-flex items-center gap-1.5 transition-colors"
              >
                <span>{profile.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold">
            Published Articles ({allArticles.length})
          </h2>
          <AppLink to="/articles" className="text-xs font-mono text-accent hover:text-accent-hover">
            View complete archive →
          </AppLink>
        </div>

        <ArticleCollection articles={recent} alreadySorted />
      </section>
    </div>
  );
};
