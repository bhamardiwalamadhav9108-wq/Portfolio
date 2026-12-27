import React from 'react';
import '../styles/editorial.css';
import { skillGroups, whatIBuildItems } from '../data/profile';
import type { ProjectCategory } from '../data/projects';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Card } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight } from 'lucide-react';

interface SkillsAndCapabilitiesProps {
  onFilterByCategory: (category: ProjectCategory) => void;
  onFilterByTechnology: (tech: string) => void;
}

export const SkillsAndCapabilities: React.FC<SkillsAndCapabilitiesProps> = ({
  onFilterByCategory,
  onFilterByTechnology,
}) => {
  return (
    <section
      id="capabilities"
      className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-y border-line overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="02"
          label="CAPABILITIES & STACK"
          titlePrefix="What I build and"
          titleEmphasis="tools I work with."
          subtitle="Areas and technologies represented in the linked projects below. Select a solution area or highlighted technology to filter the Project Library."
        />

        {/* What I Build */}
        <Reveal>
          <div className="mb-14 sm:mb-16 text-left">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted">
                WHAT I BUILD
              </span>
              <span className="font-serif italic text-base text-ink-secondary">
                Select a discipline to explore matching projects
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {whatIBuildItems.map((item) => (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => {
                    sounds.playNavClick();
                    if (item.filterCategory) {
                      onFilterByCategory(item.filterCategory as ProjectCategory);
                    }
                  }}
                  onMouseEnter={() => sounds.playCardHover()}
                  className="group text-left cursor-pointer rounded-2xl bg-surface border border-line hover:border-accent-border shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] p-5 sm:p-6 flex flex-col h-full transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-xs tracking-[0.18em] text-accent font-semibold">
                      {item.index}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-[var(--duration-fast)]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-ink tracking-tight mb-2 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-ink-secondary leading-relaxed mb-4 flex-1">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2 py-0.5 rounded bg-surface-elevated text-ink-muted border border-line"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Skills & Technology */}
        <Reveal delayMs={80}>
          <div className="text-left">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted">
                TOOLS &amp; WORKING AREAS
              </span>
              <span className="text-xs font-mono text-ink-muted">
                Highlighted chips jump to matching projects
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {skillGroups.map((group) => (
                <Card key={group.id} variant="default" className="p-5 sm:p-6 flex flex-col gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-ink tracking-tight">
                      {group.title}
                    </h3>
                    <p className="text-xs text-ink-muted leading-relaxed mt-1">
                      {group.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto">
                    {group.items.map((skill) =>
                      skill.filterTech ? (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => {
                            sounds.playNavClick();
                            onFilterByTechnology(skill.filterTech!);
                          }}
                          onMouseEnter={() => sounds.playNavHover()}
                          title={`Filter projects using ${skill.filterTech}`}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg font-mono text-xs bg-accent-soft text-ink border border-accent-border hover:border-accent hover:text-accent transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {skill.name}
                        </button>
                      ) : (
                        <span
                          key={skill.name}
                          title={skill.evidenceNote}
                          className="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg font-mono text-xs bg-surface-elevated text-ink-secondary border border-line"
                        >
                          {skill.name}
                        </span>
                      )
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
