import React, { useState } from 'react';
import '../styles/editorial.css';
import {
  researchJournalEntries,
  type ResearchJournalEntry,
} from '../data/editorialContent';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Button } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { Plus, Minus } from 'lucide-react';

type StatusFilter = 'All' | ResearchJournalEntry['statusLabel'];

export const Research: React.FC = () => {
  const [filter, setFilter] = useState<StatusFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    researchJournalEntries[0]?.id ?? null
  );

  const filterOptions: StatusFilter[] = [
    'All',
    'Active Inquiry',
    'Ongoing Exploration',
    'Conceptual Frame',
  ];

  const entries =
    filter === 'All'
      ? researchJournalEntries
      : researchJournalEntries.filter((e) => e.statusLabel === filter);

  const handleToggle = (id: string) => {
    sounds.playNavClick();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="research"
      className="editorial-section relative py-20 sm:py-24 bg-surface-subtle border-y border-line overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="05"
          label="RESEARCH"
          titlePrefix="Questions worth"
          titleEmphasis="exploring."
          subtitle="Personal technical inquiries, not academic publications. Each note separates current project material from untested questions and next steps."
          rightMeta={
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {entries.length} {entries.length === 1 ? 'Entry' : 'Entries'}
            </span>
          }
        />

        <div className="flex flex-wrap items-center gap-2 mb-8" role="group" aria-label="Filter research entries">
          {filterOptions.map((option) => {
            const isActive = filter === option;
            return (
              <Button
                key={option}
                size="sm"
                variant={isActive ? 'secondary' : 'ghost'}
                aria-pressed={isActive}
                onClick={() => {
                  sounds.playNavClick();
                  setFilter(option);
                }}
                onMouseEnter={() => sounds.playNavHover()}
                className={`font-mono text-xs ${
                  isActive
                    ? 'border-accent-border bg-accent-soft text-ink'
                    : 'border border-line text-ink-muted'
                }`}
              >
                {option}
              </Button>
            );
          })}
        </div>

        <Reveal>
          <div className="divide-y divide-line border-y border-line text-left">
            {entries.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <article key={entry.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(entry.id)}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="w-full py-6 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-10 text-left cursor-pointer group rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <div className="flex items-start gap-5 sm:gap-8 min-w-0 flex-1">
                      <span className="font-mono text-xs text-accent tracking-[0.2em] pt-1.5 shrink-0 font-semibold">
                        {entry.index}
                      </span>

                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted">
                          <span className="uppercase tracking-wider text-ink-secondary">
                            {entry.domain}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.timeframe}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-accent font-medium">{entry.statusLabel}</span>
                        </div>

                        <h3 className="text-lg sm:text-xl lg:text-2xl font-medium text-ink group-hover:text-accent leading-snug transition-colors">
                          {entry.question}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-9 lg:pl-0 shrink-0">
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-muted group-hover:text-ink transition-colors">
                        {isOpen ? 'Close entry' : 'Read inquiry'}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'border-accent-border text-accent bg-accent-soft'
                            : 'border-line-strong text-ink-muted group-hover:border-accent-border group-hover:text-ink'
                        }`}
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-9 pl-9 sm:pl-13 pr-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-line pt-7">
                      <div className="lg:col-span-5 space-y-6">
                        <div>
                          <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-muted block mb-2">
                            CONTEXT
                          </span>
                          <p className="text-sm text-ink-secondary leading-relaxed">
                            {entry.context}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-info)] block mb-2">
                            APPROACH
                          </span>
                          <p className="text-sm text-ink leading-relaxed">
                            {entry.approach}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <span className="font-mono text-xs tracking-[0.18em] uppercase text-accent block mb-2">
                              OBSERVATIONS
                            </span>
                            <p className="text-sm text-ink-secondary leading-relaxed">
                              {entry.observations}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-muted block mb-2">
                              LIMITATIONS
                            </span>
                            <p className="text-sm text-ink-muted leading-relaxed">
                              {entry.limitations}
                            </p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                          <div className="max-w-2xl">
                            <span className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--color-info)] block mb-1.5">
                              FURTHER EXPLORATION
                            </span>
                            <p className="text-sm text-ink leading-relaxed">
                              {entry.furtherExploration}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5 shrink-0">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 rounded text-xs font-mono text-ink-muted bg-surface border border-line"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
