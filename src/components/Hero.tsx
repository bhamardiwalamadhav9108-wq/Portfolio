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
    <section id="home" className="relative pt-20 pb-4 sm:pt-22 sm:pb-5 lg:pt-24 lg:pb-5 overflow-visible">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-8">

          {/* Left Column: Brand Message & Core CTA (Left-aligned, independent) */}
          <div className="w-full lg:max-w-xl xl:max-w-2xl flex flex-col items-start text-left z-10 shrink-0 lg:translate-y-8">
            {/* Section Eyebrow Label */}
            <div className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#8E92A8] mb-3 sm:mb-4">
              // AI-NATIVE DEVELOPER &amp; BUILDER
            </div>

            {/* Primary Headline with Editorial Serif Italic Purple Treatment */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] xl:text-[62px] font-bold tracking-tight text-[#F5F2FF] leading-[1.12] mb-3.5 sm:mb-4">
              Building{' '}
              <span className="italic font-serif font-normal text-[#A66BFF] drop-shadow-[0_0_25px_rgba(166,107,255,0.4)]">
                Sustainable Ventures
              </span>{' '}
              with AI.
            </h1>

            {/* Supporting Introduction with Editorial Left Accent Line */}
            <div className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed mb-5 sm:mb-6 max-w-lg pl-3.5 border-l-2 border-[#A66BFF]/60 py-0.5 space-y-2">
              <p>
                I&apos;m <span className="text-[#F5F2FF] font-medium">Madhav Bhamardiwala</span> — an AI-native web developer, independent builder, and business-oriented technology explorer.
              </p>
              <p>
                My work spans web software, multi-agent automation, and digital commerce — turning practical ideas into working products and real online ventures.
              </p>
            </div>

            {/* Compact CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(e) => handleScrollTo(e, '#work')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group relative inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl font-medium text-xs sm:text-sm text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:from-[#b37fff] hover:to-[#4f8eff] transition-all duration-300 shadow-[0_0_25px_rgba(166,107,255,0.4)] hover:shadow-[0_0_35px_rgba(166,107,255,0.6)] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                onClick={(e) => handleScrollTo(e, '#about')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl font-medium text-xs sm:text-sm text-[#F5F2FF] bg-[#080D1B]/80 hover:bg-[#A66BFF]/10 border border-[#A66BFF]/35 hover:border-[#A66BFF]/60 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                <span>The Mission</span>
                <Play className="w-3 h-3 text-[#A66BFF] fill-transparent stroke-[2.5] transition-transform duration-200 group-hover:scale-110" />
              </a>
            </div>

          </div>

          {/* Right Column: Mission Timeline toward far-right */}
          <div className="w-full lg:w-auto lg:max-w-[360px] xl:max-w-[380px] z-10 shrink-0 lg:ml-auto">
            <MissionTimeline />
          </div>

        </div>
      </div>
    </section>
  );
};
