import React, { useState, useEffect } from 'react';
import { navigationData } from '../data/navigation';
import type { NavItem, SocialLink } from '../data/navigation';
import { sounds } from '../utils/soundEffects';
import { WhatsAppIcon, GmailIcon, LinkedInIcon } from './Icons';
import { Menu, X, ArrowUpRight } from 'lucide-react';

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050810]/90 backdrop-blur-xl border-b border-[#A66BFF]/20 py-2.5 shadow-[0_4px_30px_rgba(0,0,0,0.6)]'
          : 'bg-[#050810]/40 backdrop-blur-sm py-3.5 sm:py-4 border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left Brand Identification */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            onMouseEnter={() => sounds.playNavHover()}
            className="flex items-center gap-3.5 group text-left cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#A66BFF]"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#080D1B] border border-[#A66BFF]/30 group-hover:border-[#A66BFF] transition-all duration-300 shadow-[0_0_12px_rgba(166,107,255,0.15)] group-hover:shadow-[0_0_20px_rgba(166,107,255,0.4)]">
              <span className="font-mono text-sm font-bold text-white tracking-tight">
                {navigationData.brand.monogram}
              </span>
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#347DFF] animate-pulse" />
            </div>

            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-semibold tracking-wide text-[#F5F2FF] group-hover:text-white transition-colors">
                {navigationData.brand.name}
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono tracking-wider text-[#A66BFF] uppercase">
                {navigationData.brand.descriptor}
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navigationData.links.map((link: NavItem) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white bg-[#A66BFF]/15 border border-[#A66BFF]/40 shadow-[0_0_15px_rgba(166,107,255,0.25)]'
                      : 'text-[#B8B8C8] hover:text-[#F5F2FF] hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#A66BFF] shadow-[0_0_8px_#A66BFF]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Social Media Direct Actions */}
          <div className="hidden sm:flex items-center gap-2">
            {navigationData.socials.map((social: SocialLink) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                title={social.tooltip}
                onClick={() => sounds.playNavClick()}
                onMouseEnter={() => sounds.playNavHover()}
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#080D1B] text-[#B8B8C8] hover:text-[#F5F2FF] border border-white/10 hover:border-[#A66BFF]/50 hover:bg-[#A66BFF]/10 transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-[#A66BFF]"
              >
                {renderSocialIcon(social.icon)}
              </a>
            ))}

            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              onMouseEnter={() => sounds.playNavHover()}
              className="ml-2 hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded-lg text-[#F5F2FF] bg-[#A66BFF]/20 hover:bg-[#A66BFF]/30 border border-[#A66BFF]/40 transition-all duration-200 shadow-[0_0_15px_rgba(166,107,255,0.2)]"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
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
          <div className="lg:hidden mt-4 pt-4 pb-6 px-4 rounded-2xl bg-[#080D1B]/95 border border-[#A66BFF]/20 backdrop-blur-xl shadow-2xl space-y-4">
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
      </div>
    </header>
  );
};
