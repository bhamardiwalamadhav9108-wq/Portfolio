import React from 'react';
import { navigationData } from '../data/navigation';
import type { SocialLink } from '../data/navigation';
import { sounds } from '../utils/soundEffects';
import { WhatsAppIcon, GmailIcon, LinkedInIcon, GitHubIcon } from './Icons';
import { Button, TextLink } from './ui';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { professionalPositioning } from '../data/profile';

const currentYear = 2026;

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sounds.playButtonClick();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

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

  return (
    <footer className="relative pt-16 pb-12 border-t border-line bg-canvas text-ink-secondary z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-line text-left">
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface border border-accent-border text-ink font-mono font-bold text-sm">
                {navigationData.brand.monogram}
              </div>
              <span className="text-lg font-bold text-ink tracking-tight">
                {navigationData.brand.name}
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              {navigationData.brand.descriptor}
            </p>

            <p className="text-sm text-ink-muted max-w-md leading-relaxed">
              {professionalPositioning.footerSummary}
            </p>
          </div>

          {/* Navigation Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
              NAVIGATION
            </h2>
            <ul className="space-y-2 text-sm font-mono">
              {navigationData.links.map((link) => (
                <li key={link.id}>
                  <TextLink
                    href={link.href}
                    onClick={() => sounds.playNavClick()}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="min-h-[36px]"
                  >
                    {link.name}
                  </TextLink>
                </li>
              ))}
              <li>
                <TextLink
                  href="#research"
                  onClick={() => sounds.playNavClick()}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="min-h-[36px]"
                >
              Research Notes
                </TextLink>
              </li>
              <li>
                <TextLink
                  href="#venture-lab"
                  onClick={() => sounds.playNavClick()}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="min-h-[36px]"
                >
                  Venture Lab
                </TextLink>
              </li>
              <li>
                <TextLink
                  href={navigationData.blog.href}
                  external
                  aria-label={navigationData.blog.ariaLabel}
                  onClick={() => sounds.playNavClick()}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="min-h-[36px] text-accent"
                >
                  <span>{navigationData.blog.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </TextLink>
              </li>
            </ul>
          </div>

          {/* Social Channels & Back to Top */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-ink font-semibold">
              CONNECT
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {navigationData.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  title={social.tooltip}
                  onClick={() => sounds.playNavClick()}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-surface border border-line-strong hover:border-accent-border hover:text-accent transition-colors text-ink-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2">
              <a
                href={navigationData.blog.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={navigationData.blog.ariaLabel}
                onClick={() => sounds.playNavClick()}
                onMouseEnter={() => sounds.playNavHover()}
                className="min-h-[40px] px-4 inline-flex items-center gap-1.5 rounded-xl bg-accent-soft border border-accent-border text-ink hover:bg-accent-strong hover:text-on-accent hover:border-transparent text-xs font-mono font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Visit Blog</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <Button
                variant="ghost"
                size="sm"
                onClick={scrollToTop}
                onMouseEnter={() => sounds.playNavHover()}
                className="font-mono text-xs px-3"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-ink-muted">
          <p>© {currentYear} Madhav Bhamardiwala. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[var(--color-success)] motion-safe:animate-pulse"
            />
            <span>Open to relevant collaboration</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
