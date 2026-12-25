import React from 'react';
import '../styles/editorial.css';
import { experienceEntries } from '../data/portfolioExtensions';
import { missionTimelineData } from '../data/timeline';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Tag } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { Briefcase, GraduationCap, Compass } from 'lucide-react';

export const Experience: React.FC = () => (
  <section
    id="experience"
    className="editorial-section relative py-20 sm:py-24 overflow-x-clip"
  >
    <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
      <SectionIntro
        index="08"
        label="EXPERIENCE TIMELINE"
        titlePrefix="Work, ventures and"
        titleEmphasis="learning path."
        subtitle="Structured slots for MADz, Emsuez, and Education alongside the documented 2023–2026+ builder trajectory. Unconfirmed dates, titles, and degrees are explicitly marked pending."
      />

      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 text-left">
          {/* Primary Timeline: MADz, Emsuez, Education */}
          <div className="lg:col-span-7">
            <div className="relative pl-6 sm:pl-8 space-y-5">
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[13px] top-3 bottom-3 w-[1px] bg-line-strong"
              />

              {experienceEntries.map((entry) => {
                const isEdu = entry.track === 'Education';
                return (
                  <article
                    key={entry.id}
                    onMouseEnter={() => sounds.playCardHover()}
                    className="relative gradient-border-card rounded-2xl p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -left-[24px] sm:-left-[31px] top-6 w-6 h-6 rounded-full bg-surface border border-accent-border flex items-center justify-center text-accent"
                    >
                      {isEdu ? (
                        <GraduationCap className="w-3.5 h-3.5" />
                      ) : (
                        <Briefcase className="w-3.5 h-3.5" />
                      )}
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent block mb-1">
                          {entry.track}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                          {entry.org}
                        </h3>
                      </div>

                      <Tag tone="warning" className="text-[11px] px-2.5 py-0.5 shrink-0">
                        {entry.statusNote}
                      </Tag>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-muted mb-3">
                      <span>{entry.roleLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.timeframeLabel}</span>
                    </div>

                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {entry.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Companion Builder Trajectory (preserved from existing timeline data) */}
          <div className="lg:col-span-5">
            <div className="glass-surface rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2 pb-4 border-b border-line">
                <Compass className="w-4 h-4 text-accent" aria-hidden="true" />
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink font-semibold">
                  BUILDER TRAJECTORY (2023 — 2026+)
                </h3>
              </div>

              <div className="space-y-4">
                {missionTimelineData.map((step) => (
                  <div key={step.year} className="pb-4 border-b border-line last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-accent tracking-wider">
                        {step.year}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                        {step.status}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-semibold text-ink mb-1">
                      {step.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
