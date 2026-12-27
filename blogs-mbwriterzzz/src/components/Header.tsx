import React, { useState } from 'react';
import { Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { navigateTo } from '../lib/router';
import { AppLink } from './Link';

interface HeaderProps {
  currentPath: string;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Articles', to: '/articles' },
  { label: 'Categories', to: '/categories' },
  { label: 'Tags', to: '/tags' },
  { label: 'Author', to: '/author' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setMenuOpen(false);
    navigateTo(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : '/search');
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-[var(--bg-header)] border-b border-line backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <AppLink to="/" className="flex items-center gap-3 min-w-0 group">
            <span className="font-serif text-2xl text-ink leading-none shrink-0">MB</span>
            <span className="h-5 w-[1px] bg-line-strong shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-semibold text-ink group-hover:text-accent transition-colors truncate">
                {siteConfig.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent truncate">
                EDITORIAL BLOG
              </span>
            </div>
          </AppLink>

          <nav aria-label="Primary blog navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active =
                item.to === '/'
                  ? currentPath === '/'
                  : currentPath === item.to || currentPath.startsWith(item.to + '/');
              return (
                <AppLink
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? 'text-ink border-accent'
                      : 'text-ink-muted hover:text-ink border-transparent'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? 'Close search bar' : 'Search articles'}
              className="min-w-[40px] min-h-[40px] rounded-xl border border-line-strong bg-surface hover:border-accent-border text-ink-secondary hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 min-h-[40px] px-3.5 rounded-xl border border-accent-border bg-accent-soft text-ink hover:bg-accent-strong hover:text-on-accent text-xs font-mono transition-colors"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden min-w-[40px] min-h-[40px] rounded-xl border border-line-strong bg-surface text-ink inline-flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-line bg-surface">
            <form
              onSubmit={submitSearch}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2"
            >
              <Search className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              <label htmlFor="header-search-input" className="sr-only">
                Search blog articles
              </label>
              <input
                id="header-search-input"
                type="search"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search titles, topics, categories, tags..."
                className="flex-1 min-h-[40px] bg-transparent text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[38px] px-4 rounded-lg bg-accent-strong text-on-accent text-xs font-mono font-semibold hover:bg-accent-strong-hover transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {menuOpen && (
          <div className="md:hidden border-t border-line bg-surface px-4 py-4 space-y-2">
            <nav aria-label="Mobile blog navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <AppLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] px-3 rounded-xl flex items-center text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-elevated"
                >
                  {item.label}
                </AppLink>
              ))}
              <a
                href={siteConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 rounded-xl flex items-center justify-between text-sm font-mono text-accent hover:bg-accent-soft"
              >
                <span>Main Portfolio</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
