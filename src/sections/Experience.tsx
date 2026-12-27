import React, { useState } from 'react';
import '../styles/editorial.css';
import { experienceEntries, type ExperienceEntry } from '../data/profile';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Card, Tag, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { Briefcase, Code2, GraduationCap } from 'lucide-react';

const typeToneMap: Record<ExperienceEntry['type'], TagTone> = {
  Experience: 'success',
  'Independent Work': 'accent',
  Education: 'info',
};

const renderTypeIcon = (type: ExperienceEntry['type']) => {
  switch (type) {
    case 'Experience':
      return <Briefcase className="w-4 h-4 text-[var(--color-success)]" aria-hidden="true" />;
    case 'Independent Work':
      return <Code2 className="w-4 h-4 text-accent" aria-hidden="true" />;
    case 'Education':
      return <GraduationCap className="w-4 h-4 text-[var(--color-info)]" aria-hidden="true" />;
  }
};

export const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(experienceEntries[0].id);
  const activeEntry =
    experienceEntries.find((entry) => entry.id === activeId) ?? experienceEntries[0];

  return (
    <section
      id="experience"
      className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-y border-line overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="04"
          label="BACKGROUND"
          titlePrefix="Independent work and"
          titleEmphasis="learning through projects."
          subtitle="A brief view of the public repositories, web properties, prototypes, and concepts represented in this portfolio."
        />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start text-left">
            {/* Interactive Timeline Selector */}
            <div
              className="lg:col-span-5 divide-y divide-line border-y border-line"
              role="group"
              aria-label="Experience and education timeline"
            >
              {experienceEntries.map((entry) => {
                const isActive = entry.id === activeEntry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      sounds.playNavClick();
                      setActiveId(entry.id);
                    }}
                    onMouseEnter={() => sounds.playNavHover()}
                    className={`w-full min-h-[44px] py-5 pr-4 flex items-start gap-4 text-left border-l-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                      isActive
                        ? 'border-l-accent pl-4 bg-accent-soft'
                        : 'border-l-transparent pl-2 hover:pl-3 hover:bg-surface'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-surface border border-line flex items-center justify-center shrink-0 mt-0.5">
                      {renderTypeIcon(entry.type)}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                          {entry.type}
                        </span>
                        <span className="font-mono text-xs text-accent font-medium shrink-0">
                          {entry.period}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-ink leading-snug">
                        {entry.role}
                      </h3>
                      <p className="text-xs font-mono text-ink-secondary">
                        {entry.organization}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Detail Panel */}
            <div className="lg:col-span-7">
              <Card variant="default" className="p-6 sm:p-8 lg:p-10 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-line">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                      <span className="text-accent font-semibold uppercase tracking-wider">
                        {activeEntry.period}
                      </span>
                      <span className="text-ink-muted">·</span>
                      <span className="text-ink-secondary">{activeEntry.organization}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                      {activeEntry.role}
                    </h3>
                  </div>

                  <Tag tone={typeToneMap[activeEntry.type]} dot>
                    {activeEntry.type}
                  </Tag>
                </div>

                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {activeEntry.summary}
                </p>

                <div className="space-y-3 pt-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block">
                    KEY FOCUS
                  </span>
                  <ul className="space-y-2.5">
                    {activeEntry.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
