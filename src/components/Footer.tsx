import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { AppLink } from './Link';

export const Footer: React.FC = () => (
  <footer className="border-t border-line bg-canvas mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-line">
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg border border-accent-border bg-surface flex items-center justify-center font-serif text-lg text-ink">
              MB
            </span>
            <div>
              <div className="font-semibold text-ink">{siteConfig.name}</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
                blogs.mbwriterzzz.com
              </div>
            </div>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
            Publication
          </h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            <li><AppLink to="/" className="hover:text-accent">Home</AppLink></li>
            <li><AppLink to="/articles" className="hover:text-accent">All Articles</AppLink></li>
            <li><AppLink to="/categories" className="hover:text-accent">Categories</AppLink></li>
            <li><AppLink to="/tags" className="hover:text-accent">Tags</AppLink></li>
            <li><AppLink to="/author" className="hover:text-accent">Author</AppLink></li>
            <li><AppLink to="/search" className="hover:text-accent">Search</AppLink></li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
            Connect
          </h2>
          <ul className="space-y-1.5 text-sm text-ink-muted">
            {siteConfig.author.profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-accent"
                >
                  <span>{profile.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-ink-muted">
        <p>© 2026 {siteConfig.author.name} · {siteConfig.name}</p>
        <p>Independent editorial platform</p>
      </div>
    </div>
  </footer>
);
