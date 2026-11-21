import React from 'react';
import { navigationData } from '../data/navigation';
import type { SocialLink } from '../data/navigation';
import { sounds } from '../utils/soundEffects';
import { WhatsAppIcon, GmailIcon, LinkedInIcon } from './Icons';
import { ArrowUp } from 'lucide-react';

const currentYear = 2026;

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    sounds.playButtonClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  return (
    <footer className="relative pt-16 pb-12 border-t border-white/[0.08] bg-[#050810] text-[#B8B8C8] z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/[0.06] text-left">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#080D1B] border border-[#A66BFF]/40 text-white font-mono font-bold text-sm">
                {navigationData.brand.monogram}
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {navigationData.brand.name}
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-wider text-[#A66BFF]">
              {navigationData.brand.descriptor}
            </p>

            <p className="text-xs sm:text-sm text-[#8E92A8] max-w-md leading-relaxed">
              Building sustainable businesses through AI-powered innovation, technology, and entrepreneurial thinking.
            </p>
          </div>

          {/* Navigation Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F5F2FF]">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-mono">
              {navigationData.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => sounds.playNavClick()}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="hover:text-[#A66BFF] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels & Back to Top */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#F5F2FF]">
              CONNECT
            </h4>
            
            <div className="flex items-center gap-2">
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
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#080D1B] border border-white/10 hover:border-[#A66BFF]/50 hover:text-white transition-all text-[#B8B8C8]"
                >
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                onMouseEnter={() => sounds.playNavHover()}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#8E92A8] hover:text-[#A66BFF] transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8E92A8]">
          <p>© {currentYear} Madhav Bhamardiwala. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>Operational &amp; Open for Venture Collaboration</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
