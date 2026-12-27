import React, { useState, useEffect, useRef } from 'react';
import { navigationData } from '../data/navigation';
import type { NavItem, SocialLink } from '../data/navigation';
import { sounds } from '../utils/soundEffects';
import { WhatsAppIcon, GmailIcon, LinkedInIcon, GitHubIcon } from './Icons';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const renderSocialIcon = (icon: SocialLink['icon']) => {
    switch (icon) {
      case 'github':
        return <GitHubIcon className="w-4 h-4" />;
      case 'whatsapp':
        return <WhatsAppIcon className="w-4 h-4" />;
      case 'gmail':
        return <GmailIcon className="w-4 h-4" />;
      case 'linkedin':
        return <LinkedInIcon className="w-4 h-4" />;
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    sounds.playNavClick();
    setMobileMenuOpen(false);

    const target = document.querySelector(href);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-[background-color,border-color,padding,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)] border-b ${
          isScrolled
            ? 'bg-[var(--bg-header-scrolled)] border-accent-border py-2 shadow-[var(--shadow-md)]'
            : 'bg-[var(--bg-header)] border-line py-2.5 sm:py-3'
        }`}
      >
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-10 lg:px-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Brand Identity */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            onMouseEnter={() => sounds.playNavHover()}
            className="min-h-[44px] min-w-0 flex-1 lg:flex-initial flex items-center group text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="font-serif text-xl sm:text-3xl font-normal text-ink tracking-tight leading-none shrink-0">
              {navigationData.brand.monogram}
            </span>
            <span className="h-5 sm:h-6 w-[1px] bg-line-strong mx-2.5 sm:mx-3.5 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-ink group-hover:text-accent transition-colors leading-tight truncate">
                {navigationData.brand.name}
              </span>
              <span className="hidden sm:block text-[11px] sm:text-xs font-mono tracking-wider text-accent uppercase mt-0.5 leading-tight truncate">
                {navigationData.brand.descriptor}
              </span>
              <span className="sm:hidden text-[10px] font-mono tracking-[0.04em] text-accent uppercase mt-0.5 leading-tight truncate">
                AI · SOFTWARE · VENTURES
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            <nav aria-label="Primary navigation" className="flex items-center gap-6 xl:gap-7">
              {navigationData.links.map((link: NavItem) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    onMouseEnter={() => sounds.playNavHover()}
                    className={`relative min-h-[44px] inline-flex items-center px-1 text-sm font-medium tracking-wide transition-colors duration-[var(--duration-fast)] cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-1 right-1 h-[2px] bg-accent rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <a
              href={navigationData.blog.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={navigationData.blog.ariaLabel}
              onClick={() => sounds.playNavClick()}
              onMouseEnter={() => sounds.playNavHover()}
              className="min-h-[40px] px-4 inline-flex items-center gap-1.5 rounded-xl bg-accent-soft border border-accent-border text-ink hover:bg-accent-strong hover:text-on-accent hover:border-transparent text-xs font-mono font-semibold tracking-wide transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{navigationData.blog.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                sounds.playButtonClick();
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-surface border border-line-strong text-ink hover:border-accent-border hover:bg-accent-soft transition-colors cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-accent" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden mx-4 mt-2 mb-3 pt-4 pb-5 px-4 rounded-2xl bg-surface border border-accent-border shadow-[var(--shadow-lg)] space-y-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1.5">
              {navigationData.links.map((link: NavItem) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      isActive
                        ? 'text-ink bg-accent-soft border border-accent-border'
                        : 'text-ink-secondary hover:text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <a
                href={navigationData.blog.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={navigationData.blog.ariaLabel}
                onClick={() => {
                  sounds.playNavClick();
                  setMobileMenuOpen(false);
                }}
                className="min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-mono font-semibold text-ink bg-accent-soft border border-accent-border hover:bg-accent-strong hover:text-on-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{navigationData.blog.name}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </nav>

            <div className="pt-4 border-t border-line flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-ink-muted shrink-0">CONNECT:</span>
              <div className="flex items-center gap-1.5">
                {navigationData.socials.map((social: SocialLink) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-surface-elevated border border-line-strong text-ink hover:border-accent-border hover:text-accent transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {renderSocialIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
