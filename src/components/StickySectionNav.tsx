import React from 'react';
import { navigationData } from '../data/navigation';
import { sounds } from '../utils/soundEffects';

interface StickySectionNavProps {
  activeSection: string;
}

/**
 * Slim sticky section jump rail preserving the existing primary header links
 * while offering instant navigation across the expanded portfolio architecture.
 */
export const StickySectionNav: React.FC<StickySectionNavProps> = ({ activeSection }) => {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    sounds.playNavClick();
    const target = document.querySelector(href);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="sticky top-[64px] sm:top-[68px] z-30 w-full glass-rail">
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-10 lg:px-16">
        <nav
          aria-label="Section quick navigation"
          className="flex items-center gap-1.5 py-2 overflow-x-auto no-scrollbar"
        >
          <span className="hidden xl:inline font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted pr-2 shrink-0">
            JUMP:
          </span>
          {navigationData.sectionRailLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleJump(e, link.href)}
                onMouseEnter={() => sounds.playNavHover()}
                className={`shrink-0 whitespace-nowrap min-h-[36px] px-3 inline-flex items-center rounded-full font-mono text-xs border transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive
                    ? 'bg-accent-soft border-accent-border text-ink font-medium'
                    : 'bg-transparent border-transparent text-ink-muted hover:text-ink hover:bg-surface-subtle hover:border-line'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
