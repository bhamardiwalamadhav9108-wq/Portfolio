import React, { useState } from 'react';
import '../styles/editorial.css';
import {
  ideaStudioConcepts,
  type IdeaStudioConcept,
} from '../data/editorialContent';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { sounds } from '../utils/soundEffects';
import { ArrowRight } from 'lucide-react';

const stageStyleMap: Record<IdeaStudioConcept['currentStage'], string> = {
  'Active Prototype': 'text-[#A66BFF] border-[#A66BFF]/35 bg-[#A66BFF]/10',
  'Concept Shaping': 'text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10',
  'Early Exploration': 'text-[#B8B8C8] border-white/15 bg-white/[0.04]',
};

export const VentureLab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ideaStudioConcepts[0].id);

  const activeConcept =
    ideaStudioConcepts.find((c) => c.id === selectedId) ?? ideaStudioConcepts[0];

  return (
    <section
      id="venture-lab"
      className="editorial-section relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionIntro
          index="04"
          label="VENTURE LAB"
          titlePrefix="Ideas before they"
          titleEmphasis="become businesses."
          subtitle="Working notes from an independent venture lab—where observations turn into hypotheses, hands-on prototypes, and deliberate next steps."
          rightMeta={
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E92A8]">
              {ideaStudioConcepts.length} Working Concepts
            </span>
          }
        />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
            {/* Left Rail: Concept Index Selector */}
            <div className="lg:col-span-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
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
                    className={`w-full py-5 pr-4 text-left transition-all cursor-pointer flex items-start gap-4 border-l-2 ${
                      isSelected
                        ? 'border-l-[#A66BFF] pl-4 bg-[#080D1B]/60'
                        : 'border-l-transparent pl-2 hover:pl-3 hover:bg-white/[0.02]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs pt-0.5 tracking-[0.18em] ${
                        isSelected ? 'text-[#A66BFF]' : 'text-[#8E92A8]'
                      }`}
                    >
                      {concept.index}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8E92A8]">
                          {concept.domain}
                        </span>
                        <span className="font-mono text-[10px] text-[#B8B8C8] shrink-0">
                          {concept.currentStage}
                        </span>
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-semibold leading-snug transition-colors ${
                          isSelected ? 'text-[#F5F2FF]' : 'text-[#B8B8C8]'
                        }`}
                      >
                        {concept.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Pane: Studio Dossier Sheet */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-[#080D1B]/70 backdrop-blur-md border border-white/[0.08] p-6 sm:p-10 space-y-8">
                {/* Dossier Title Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                      <span className="text-[#A66BFF] tracking-[0.2em]">
                        CONCEPT {activeConcept.index}
                      </span>
                      <span className="text-white/20">/</span>
                      <span className="uppercase tracking-wider text-[#8E92A8]">
                        {activeConcept.domain}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2FF]">
                      {activeConcept.title}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-mono border shrink-0 self-start ${stageStyleMap[activeConcept.currentStage]}`}
                  >
                    {activeConcept.currentStage}
                  </span>
                </div>

                {/* Hypothesis Pull Quote */}
                <div className="pl-4 sm:pl-5 border-l-2 border-[#A66BFF]/60 space-y-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A66BFF] block">
                    WORKING HYPOTHESIS
                  </span>
                  <p className="font-serif italic text-lg sm:text-xl text-[#F5F2FF] leading-relaxed">
                    “{activeConcept.hypothesis}”
                  </p>
                </div>

                {/* Opportunity & Problem */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-2 border-t border-white/[0.06]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#347DFF] block mb-2">
                      OPPORTUNITY
                    </span>
                    <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                      {activeConcept.opportunity}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-2">
                      PROBLEM
                    </span>
                    <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                      {activeConcept.problem}
                    </p>
                  </div>
                </div>

                {/* Direction & Actual Experiments */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-6 border-t border-white/[0.06]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A66BFF] block mb-2">
                      DIRECTION
                    </span>
                    <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                      {activeConcept.direction}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-2">
                      ACTUAL EXPERIMENTS SO FAR
                    </span>
                    <ul className="space-y-2">
                      {activeConcept.actualExperiments.map((exp) => (
                        <li
                          key={exp}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#B8B8C8] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF] mt-2 shrink-0" />
                          <span>{exp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Next Step Footer */}
                <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8] block">
                      NEXT STEP
                    </span>
                    <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                      {activeConcept.nextStep}
                    </p>
                  </div>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      sounds.playNavClick();
                      document
                        .querySelector('#contact')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="editorial-link font-mono text-xs text-[#A66BFF] hover:text-white shrink-0"
                  >
                    <span>Discuss this concept</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
