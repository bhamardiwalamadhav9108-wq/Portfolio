import React from 'react';
import { MissionTimeline } from './MissionTimeline';
import { sounds } from '../utils/soundEffects';
import { ButtonLink } from './ui';
import { ArrowUpRight, Play } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    sounds.playButtonClick();
    const element = document.querySelector(targetId);
    if (element) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-24 pb-4 sm:pt-26 sm:pb-5 lg:pt-28 lg:pb-5 overflow-visible">
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-8">
          {/* Left Column: Brand Message & Core CTA */}
          <div className="w-full lg:max-w-xl xl:max-w-2xl flex flex-col items-start text-left z-10 shrink-0 lg:translate-y-6">
            <div className="font-mono text-xs uppercase tracking-widest text-ink-muted mb-3 sm:mb-4">
              // AI-NATIVE DEVELOPER &amp; BUILDER
            </div>

            <h1 className="text-[length:var(--text-display)] font-bold tracking-tight text-ink leading-[1.1] mb-4">
              Building{' '}
              <span className="italic font-serif font-normal text-accent">
                Sustainable Ventures
              </span>{' '}
              with AI.
            </h1>

            <div className="text-[length:var(--text-sm)] sm:text-[length:var(--text-base)] text-ink-secondary leading-relaxed mb-6 max-w-lg pl-4 border-l-2 border-accent-border py-0.5 space-y-2">
              <p>
                I&apos;m <span className="text-ink font-semibold">Madhav Bhamardiwala</span> — an AI-native web developer, independent builder, and business-oriented technology explorer.
              </p>
              <p>
                My work spans web software, multi-agent automation, and digital commerce — turning practical ideas into working products and real online ventures.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink
                href="#work"
                variant="primary"
                size="md"
                onClick={(e) => handleScrollTo(e, '#work')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="#about"
                variant="secondary"
                size="md"
                onClick={(e) => handleScrollTo(e, '#about')}
                onMouseEnter={() => sounds.playNavHover()}
                className="group"
              >
                <span>The Mission</span>
                <Play className="w-3.5 h-3.5 text-accent fill-transparent stroke-[2.5] transition-transform duration-[var(--duration-fast)] group-hover:scale-110" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Right Column: Mission Timeline */}
          <div className="w-full lg:w-auto lg:max-w-[360px] xl:max-w-[380px] z-10 shrink-0 lg:ml-auto">
            <MissionTimeline />
          </div>
        </div>
      </div>
    </section>
  );
};
