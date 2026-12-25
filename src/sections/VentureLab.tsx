import React, { useState } from 'react';
import '../styles/editorial.css';
import {
  ideaStudioConcepts,
  type IdeaStudioConcept,
} from '../data/editorialContent';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Card, Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { ArrowRight } from 'lucide-react';

const stageToneMap: Record<IdeaStudioConcept['currentStage'], TagTone> = {
  'Active Prototype': 'accent',
  'Concept Shaping': 'info',
  'Early Exploration': 'neutral',
};

export const VentureLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ideaStudioConcepts[0].id);

  const activeConcept =
    ideaStudioConcepts.find((c) => c.id === selectedId) ?? ideaStudioConcepts[0];

  return (
    <section
      id="venture-lab"
      className="editorial-section relative py-20 sm:py-24 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="06"
          label="VENTURE LAB"
          titlePrefix="Ideas before they"
          titleEmphasis="become businesses."
          subtitle="Working notes from an independent venture lab—where observations turn into hypotheses, hands-on prototypes, and deliberate next steps."
          rightMeta={
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {ideaStudioConcepts.length} Working Concepts
            </span>
          }
        />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
            <div className="lg:col-span-4 divide-y divide-line border-y border-line">
              {ideaStudioConcepts.map((concept) => {
                const isSelected = concept.id === activeConcept.id;
                return (
                  <button
                    key={concept.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      sounds.playNavClick();
                      setSelectedId(concept.id);
                    }}
                    onMouseEnter={() => sounds.playNavHover()}
                    className={`w-full min-h-[44px] py-5 pr-4 text-left transition-colors cursor-pointer flex items-start gap-4 border-l-2 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                      isSelected
                        ? 'border-l-accent pl-4 bg-accent-soft'
                        : 'border-l-transparent pl-2 hover:pl-3 hover:bg-surface-subtle'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 tracking-[0.18em] font-semibold ${
                        isSelected ? 'text-accent' : 'text-ink-muted'
                      }`}
                    >
                      {concept.index}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                        <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                          {concept.domain}
                        </span>
                        <span className="font-mono text-xs text-ink-secondary shrink-0">
                          {concept.currentStage}
                        </span>
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-semibold leading-snug ${
                          isSelected ? 'text-ink' : 'text-ink-secondary'
                        }`}
                      >
                        {concept.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <Card variant="default" className="glass-surface p-6 sm:p-10 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                      <span className="text-accent tracking-[0.2em] font-semibold">
                        CONCEPT {activeConcept.index}
                      </span>
                      <span className="text-ink-muted">/</span>
                      <span className="uppercase tracking-wider text-ink-muted">
                        {activeConcept.domain}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ink">
                      {activeConcept.title}
                    </h3>
                  </div>

                  <Tag tone={stageToneMap[activeConcept.currentStage]} className="self-start shrink-0">
                    {activeConcept.currentStage}
                  </Tag>
                </div>

                <div className="pl-4 sm:pl-5 border-l-2 border-accent-border space-y-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent block">
                    WORKING HYPOTHESIS
                  </span>
                  <p className="font-serif italic text-lg sm:text-xl text-ink leading-relaxed">
                    “{activeConcept.hypothesis}”
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-2 border-t border-line">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-info)] block mb-2">
                      OPPORTUNITY
                    </span>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {activeConcept.opportunity}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-2">
                      PROBLEM
                    </span>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {activeConcept.problem}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-6 border-t border-line">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent block mb-2">
                      DIRECTION
                    </span>
                    <p className="text-sm text-ink leading-relaxed">
                      {activeConcept.direction}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-2">
                      ACTUAL EXPERIMENTS SO FAR
                    </span>
                    <ul className="space-y-2">
                      {activeConcept.actualExperiments.map((exp) => (
                        <li
                          key={exp}
                          className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                        >
                          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                          <span>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--color-info)] block">
                      NEXT STEP
                    </span>
                    <p className="text-sm text-ink leading-relaxed">
                      {activeConcept.nextStep}
                    </p>
                  </div>

                  <TextLink
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      sounds.playNavClick();
                      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                      document
                        .querySelector('#contact')
                        ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
                    }}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="min-h-[44px] font-mono text-xs text-accent shrink-0"
                  >
                    <span>Discuss this concept</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </TextLink>
                </div>
              </Card>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
