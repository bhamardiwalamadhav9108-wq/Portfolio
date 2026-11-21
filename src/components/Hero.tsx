import React from 'react';
import { MissionTimeline } from './MissionTimeline';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    sounds.playButtonClick();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-32 lg:pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Brand Message & Core CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Section Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 mb-4 shadow-[0_0_15px_rgba(166,107,255,0.1)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#347DFF] animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#B8B8C8]">
                // PERSONAL PORTFOLIO
              </span>
            </div>

            {/* Primary Headline (~54px on desktop with Elegant Italic Purple Treatment) */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] text-[#F5F2FF] leading-[1.14] mb-4">
              Building{' '}
              <span className="italic font-serif font-normal text-[#A66BFF] drop-shadow-[0_0_25px_rgba(166,107,255,0.35)]">
                Sustainable Businesses
              </span>{' '}
              with AI.
            </h1>

            {/* Supporting Introduction with Editorial Left Accent Line */}
            <p className="text-sm sm:text-base text-[#B8B8C8] font-normal leading-relaxed mb-6 max-w-xl pl-3.5 border-l-2 border-[#A66BFF]/50">
              I'm <span className="text-[#F5F2FF] font-medium">Madhav Bhamardiwala</span> — a business developer and interdisciplinary builder exploring how Artificial Intelligence, emerging technologies, and entrepreneurial innovation can create sustainable businesses and scalable solutions.
            </p>

            {/* Compact CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                onClick={(e) => handleScrollTo(e, '#work')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:from-[#b37fff] hover:to-[#4f8eff] transition-all duration-300 shadow-[0_0_25px_rgba(166,107,255,0.35)] hover:shadow-[0_0_35px_rgba(166,107,255,0.6)] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                onClick={(e) => handleScrollTo(e, '#about')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl font-medium text-sm text-[#F5F2FF] bg-[#080D1B]/90 hover:bg-[#A66BFF]/10 border border-[#A66BFF]/30 hover:border-[#A66BFF]/60 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                <span>The Mission</span>
                <Play className="w-3.5 h-3.5 text-[#A66BFF] fill-[#A66BFF] transition-transform duration-200 group-hover:scale-110" />
              </a>
            </div>

          </div>

          {/* Right Column: Mission Timeline */}
          <div className="lg:col-span-5 z-10">
            <MissionTimeline />
          </div>

        </div>
      </div>
    </section>
  );
};
