import React from 'react';
import { ArrowUpRight, Clapperboard } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { AppLink } from './Link';

export const Footer: React.FC = () => (
  <footer className="border-t border-line bg-canvas mt-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-line">
        <div className="md:col-span-6 space-y-3">
          <AppLink to="/" className="inline-flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-md bg-accent-strong flex items-center justify-center text-on-accent shrink-0">
              <Clapperboard className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <div className="font-serif text-lg font-bold text-ink leading-tight">
                {siteConfig.name} <span className="text-accent">Blog</span>
              </div>
              <div className="font-mono text-[11px] text-ink-muted">
                blog.mbwriterzzz.com
              </div>
            </div>
          </AppLink>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink">
            Sections
          </h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            <li><AppLink to="/" className="hover:text-accent transition-colors">Home</AppLink></li>
            <li><AppLink to="/articles" className="hover:text-accent transition-colors">All Articles</AppLink></li>
            <li><AppLink to="/category/movie-reviews" className="hover:text-accent transition-colors">Reviews</AppLink></li>
            <li><AppLink to="/categories" className="hover:text-accent transition-colors">Categories</AppLink></li>
            <li><AppLink to="/tags" className="hover:text-accent transition-colors">Tags</AppLink></li>
            <li><AppLink to="/author" className="hover:text-accent transition-colors">Author</AppLink></li>
            <li><AppLink to="/search" className="hover:text-accent transition-colors">Search</AppLink></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-ink">
            Connect
          </h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            {siteConfig.author.profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
        <p>© 2026 {siteConfig.author.name} · {siteConfig.name} Blog</p>
        <p>Independent movie &amp; television editorial archive</p>
      </div>
    </div>
  </footer>
);
