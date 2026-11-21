import React from 'react';
import { MissionTimeline } from './MissionTimeline';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, Play, Sparkles, Compass } from 'lucide-react';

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
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Brand Message & Core CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            
            {/* Section Eyebrow Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 mb-6 shadow-[0_0_15px_rgba(166,107,255,0.1)]">
              <span className="w-2 h-2 rounded-full bg-[#347DFF] animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#B8B8C8]">
                // PERSONAL PORTFOLIO
              </span>
            </div>

            {/* Primary Headline with Elegant Italic Purple Treatment */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-semibold tracking-[-0.03em] text-[#F5F2FF] leading-[1.12] mb-6">
              Building{' '}
              <span className="italic font-serif font-normal text-[#A66BFF] drop-shadow-[0_0_25px_rgba(166,107,255,0.35)]">
                Sustainable Businesses
              </span>{' '}
              with AI.
            </h1>

            {/* Supporting Introduction */}
            <p className="text-base sm:text-lg md:text-xl text-[#B8B8C8] font-normal leading-relaxed mb-8 max-w-2xl">
              I'm <span className="text-[#F5F2FF] font-medium">Madhav Bhamardiwala</span> — a business developer and interdisciplinary builder exploring how Artificial Intelligence, emerging technologies, and entrepreneurial innovation can create sustainable businesses and scalable solutions.
            </p>

            {/* Core Philosophy Pill */}
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.02] border border-white/[0.06] mb-8 text-xs font-mono text-[#8E92A8] max-w-xl">
              <Compass className="w-4 h-4 text-[#A66BFF] shrink-0" />
              <span>
                "Technology should not just make businesses faster. It should help businesses become smarter, more sustainable, and more valuable."
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                onClick={(e) => handleScrollTo(e, '#work')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-sm text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:from-[#b37fff] hover:to-[#4f8eff] transition-all duration-300 shadow-[0_0_25px_rgba(166,107,255,0.35)] hover:shadow-[0_0_35px_rgba(166,107,255,0.6)] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                onClick={(e) => handleScrollTo(e, '#about')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm text-[#F5F2FF] bg-[#080D1B]/90 hover:bg-[#A66BFF]/10 border border-[#A66BFF]/30 hover:border-[#A66BFF]/60 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                <span>The Mission</span>
                <Play className="w-3.5 h-3.5 text-[#A66BFF] fill-[#A66BFF] transition-transform duration-200 group-hover:scale-110" />
              </a>
            </div>

            {/* Micro Tags */}
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/[0.06] flex-wrap">
              <span className="flex items-center gap-1.5 text-xs font-mono text-[#8E92A8]">
                <Sparkles className="w-3.5 h-3.5 text-[#347DFF]" />
                Venture Creation
              </span>
              <span className="text-white/20">·</span>
              <span className="text-xs font-mono text-[#8E92A8]">Intelligent Workflows</span>
              <span className="text-white/20">·</span>
              <span className="text-xs font-mono text-[#8E92A8]">Circular Economics</span>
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
