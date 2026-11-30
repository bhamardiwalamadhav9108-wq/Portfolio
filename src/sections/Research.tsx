import React, { useState } from 'react';
import '../styles/editorial.css';
import {
  researchJournalEntries,
  type ResearchJournalEntry,
} from '../data/editorialContent';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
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
      className="editorial-section relative py-20 sm:py-24 lg:py-32 bg-[#080D1B]/30 border-y border-white/[0.06] overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionIntro
          index="03"
          label="RESEARCH"
          titlePrefix="Questions worth"
          titleEmphasis="exploring."
          subtitle="An ongoing archive of open questions, conceptual frameworks, and honest notes on what remains untested."
          rightMeta={
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E92A8]">
              {entries.length} {entries.length === 1 ? 'Entry' : 'Entries'}
            </span>
          }
        />

        {/* Editorial Filter Row */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {filterOptions.map((option) => {
            const isActive = filter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  sounds.playNavClick();
                  setFilter(option);
                }}
                onMouseEnter={() => sounds.playNavHover()}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#050810] text-[#F5F2FF] border-[#A66BFF]/60'
                    : 'bg-transparent text-[#8E92A8] border-white/[0.08] hover:text-[#F5F2FF] hover:border-white/20'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {/* Editorial Exploration Journal List */}
        <Reveal>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-left">
            {entries.map((entry) => {
              const isOpen = expandedId === entry.id;
              return (
                <article key={entry.id} className="transition-colors">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(entry.id)}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="w-full py-7 sm:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-10 text-left cursor-pointer group focus:outline-none"
                  >
                    <div className="flex items-start gap-5 sm:gap-8 min-w-0 flex-1">
                      <span className="font-mono text-xs text-[#A66BFF] tracking-[0.2em] pt-1.5 shrink-0">
                        {entry.index}
                      </span>

                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono text-[#8E92A8]">
                          <span className="uppercase tracking-wider text-[#B8B8C8]">
                            {entry.domain}
                          </span>
                          <span className="text-white/20">·</span>
                          <span>{entry.timeframe}</span>
                          <span className="text-white/20">·</span>
                          <span className="text-[#A66BFF]">{entry.statusLabel}</span>
                        </div>

                        <h3 className="text-lg sm:text-xl lg:text-2xl font-medium text-[#F5F2FF] group-hover:text-white leading-snug transition-colors">
                          {entry.question}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pl-9 lg:pl-0 shrink-0">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E92A8] group-hover:text-[#F5F2FF] transition-colors">
                        {isOpen ? 'Close entry' : 'Read inquiry'}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen
                            ? 'border-[#A66BFF]/60 text-[#A66BFF] bg-[#050810]'
                            : 'border-white/15 text-[#8E92A8] group-hover:border-[#A66BFF]/40 group-hover:text-[#F5F2FF]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-9 pl-9 sm:pl-13 pr-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-t border-white/[0.05] pt-7">
                      <div className="lg:col-span-5 space-y-6">
                        <div>
                          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8E92A8] block mb-2">
                            CONTEXT
                          </span>
                          <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                            {entry.context}
                          </p>
                        </div>

                        <div>
                          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#347DFF] block mb-2">
                            APPROACH
                          </span>
                          <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                            {entry.approach}
                          </p>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A66BFF] block mb-2">
                              OBSERVATIONS
                            </span>
                            <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                              {entry.observations}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#8E92A8] block mb-2">
                              LIMITATIONS
                            </span>
                            <p className="text-xs sm:text-sm text-[#8E92A8] leading-relaxed">
                              {entry.limitations}
                            </p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                          <div className="max-w-2xl">
                            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#38BDF8] block mb-1.5">
                              FURTHER EXPLORATION
                            </span>
                            <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                              {entry.furtherExploration}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-1.5 shrink-0">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded text-[10px] font-mono text-[#8E92A8] border border-white/[0.06]"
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
