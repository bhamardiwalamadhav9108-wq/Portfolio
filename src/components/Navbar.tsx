import React, { useState, useEffect } from 'react';
import { navigationData } from '../data/navigation';
import type { NavItem, SocialLink } from '../data/navigation';
import { sounds } from '../utils/soundEffects';
import { WhatsAppIcon, GmailIcon, LinkedInIcon } from './Icons';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderSocialIcon = (icon: SocialLink['icon']) => {
    switch (icon) {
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
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050810]/95 backdrop-blur-xl border-b border-[#A66BFF]/20 py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'bg-[#050810]/80 backdrop-blur-md py-3 sm:py-3.5 border-b border-white/[0.08]'
      }`}
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        {/* Left Brand Identity: Elegant Editorial Typographic Treatment */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          onMouseEnter={() => sounds.playNavHover()}
          className="flex items-center group text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#A66BFF]/50"
        >
          <span className="font-serif text-2xl sm:text-3xl font-light text-[#F5F2FF] group-hover:text-white tracking-tight leading-none">
            {navigationData.brand.monogram}
          </span>
          <span className="h-5 sm:h-6 w-[1px] bg-white/20 mx-3 sm:mx-3.5" />
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#F5F2FF] group-hover:text-white transition-colors leading-tight">
              {navigationData.brand.name}
            </span>
            <span className="text-[8.5px] sm:text-[10px] font-mono tracking-[0.06em] sm:tracking-wider text-[#A66BFF] uppercase mt-0.5 leading-tight whitespace-nowrap">
              {navigationData.brand.descriptor}
            </span>
          </div>
        </a>

        {/* Right Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
          {navigationData.links.map((link: NavItem) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                onMouseEnter={() => sounds.playNavHover()}
                className={`relative py-1 text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#8E92A8] hover:text-[#F5F2FF]'
                }`}
              >
                {link.name}
                {isActive && (
                  <>
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#A66BFF] shadow-[0_0_8px_#A66BFF]" />
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-6 h-3 bg-[#A66BFF]/30 blur-sm rounded-full pointer-events-none" />
                  </>
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => {
              sounds.playButtonClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg bg-[#080D1B] border border-white/10 text-[#F5F2FF] hover:border-[#A66BFF]/40 focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#A66BFF]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mx-4 mt-3 pt-4 pb-6 px-4 rounded-2xl bg-[#080D1B]/95 border border-[#A66BFF]/20 backdrop-blur-xl shadow-2xl space-y-4">
          <nav className="flex flex-col space-y-2">
            {navigationData.links.map((link: NavItem) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-[#A66BFF]/20 border border-[#A66BFF]/40'
                      : 'text-[#B8B8C8] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs font-mono text-[#B8B8C8]">CONNECT DIRECTLY:</span>
            <div className="flex items-center gap-2">
              {navigationData.socials.map((social: SocialLink) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="p-2 rounded-lg bg-[#050810] border border-white/10 text-[#F5F2FF] hover:border-[#A66BFF]/50"
                >
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
