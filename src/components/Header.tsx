import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { navigateTo } from '../lib/router';
import { AppLink } from './Link';

interface HeaderProps {
  currentPath: string;
}

const PRIMARY_NAV = [
  { label: 'Movies', to: '/tag/2026-movies', match: '/tag/2026-movies' },
  { label: 'Series', to: '/search?q=series', match: '/search' },
  { label: 'Reviews', to: '/category/movie-reviews', match: '/category/movie-reviews' },
  { label: 'Analysis', to: '/tag/cinema-analysis', match: '/tag/cinema-analysis' },
  { label: 'Lists', to: '/search?q=top', match: '' },
];

const MORE_ITEMS = [
  { label: 'All Articles', to: '/articles' },
  { label: 'Box Office', to: '/category/box-office' },
  { label: 'Streaming News', to: '/category/streaming-news' },
  { label: 'Categories', to: '/categories' },
  { label: 'Tags', to: '/tags' },
  { label: 'Author', to: '/author' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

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
          {/* Cinematic Wordmark */}
          <AppLink to="/" className="flex items-center gap-2.5 min-w-0 group shrink-0">
            <span className="w-8 h-8 rounded-md bg-accent-strong flex items-center justify-center text-on-accent shrink-0 shadow-[0_0_16px_rgba(229,9,32,0.35)]">
              <Clapperboard className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-ink whitespace-nowrap">
              {siteConfig.name}{' '}
              <span className="text-accent">Blog</span>
            </span>
          </AppLink>

          {/* Desktop Editorial Navigation */}
          <nav
            aria-label="Primary blog navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {PRIMARY_NAV.map((item) => {
              const active =
                Boolean(item.match) &&
                item.match !== '/search' &&
                currentPath === item.match;
              return (
                <AppLink
                  key={item.label}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? 'text-ink border-accent'
                      : 'text-ink-secondary hover:text-ink border-transparent'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className="text-sm font-medium text-ink-secondary hover:text-ink inline-flex items-center gap-1 py-1 cursor-pointer transition-colors"
              >
                <span>More</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-52 rounded-lg border border-line-strong bg-surface-elevated shadow-[var(--shadow-md)] py-1.5 z-50"
                >
                  {MORE_ITEMS.map((item) => (
                    <AppLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className="block px-4 py-2 text-sm text-ink-secondary hover:text-ink hover:bg-surface-subtle transition-colors"
                    >
                      {item.label}
                    </AppLink>
                  ))}
                  <div className="my-1.5 border-t border-line" />
                  <a
                    role="menuitem"
                    href={siteConfig.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center justify-between px-4 py-2 text-sm text-accent hover:bg-accent-soft transition-colors"
                  >
                    <span>Main Portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls (Search + Portfolio on tablet + Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? 'Close search bar' : 'Search articles'}
              className="min-w-[38px] min-h-[38px] rounded-md border border-transparent hover:border-line-strong hover:bg-surface text-ink-secondary hover:text-ink inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <AppLink
              to="/articles"
              className="hidden sm:inline-flex items-center min-h-[38px] px-4 rounded-md border border-line-strong bg-surface hover:border-accent-border hover:text-accent text-ink text-xs font-medium tracking-wide transition-colors"
            >
              Archive
            </AppLink>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="lg:hidden min-w-[38px] min-h-[38px] rounded-md border border-line-strong bg-surface text-ink inline-flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="border-t border-line bg-surface">
            <form
              onSubmit={submitSearch}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2.5"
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
                placeholder="Search movies, series, reviews, tags..."
                className="flex-1 min-h-[40px] bg-transparent text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[36px] px-4 rounded-md bg-accent-strong text-on-accent text-xs font-semibold hover:bg-accent-strong-hover transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden border-t border-line bg-surface px-4 py-4 space-y-3">
            <nav aria-label="Mobile blog navigation" className="grid grid-cols-2 gap-1.5">
              {PRIMARY_NAV.map((item) => (
                <AppLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[42px] px-3 rounded-md flex items-center text-sm font-medium text-ink-secondary hover:text-ink hover:bg-surface-elevated"
                >
                  {item.label}
                </AppLink>
              ))}
              {MORE_ITEMS.map((item) => (
                <AppLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[42px] px-3 rounded-md flex items-center text-sm text-ink-muted hover:text-ink hover:bg-surface-elevated"
                >
                  {item.label}
                </AppLink>
              ))}
            </nav>

            <a
              href={siteConfig.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-3 rounded-md border border-accent-border bg-accent-soft flex items-center justify-between text-sm font-medium text-ink"
            >
              <span>Main Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>
    </>
  );
};
