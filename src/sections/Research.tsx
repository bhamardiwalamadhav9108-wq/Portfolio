import React, { useState } from 'react';
import { sounds } from '../utils/soundEffects';

interface ResearchItem {
  id: string;
  title: string;
  focusArea: string;
  stage: 'Completed Study' | 'Active Experiment' | 'Future Inquiry';
  timeline: string;
  abstract: string;
  methodology: string;
  strategicOutcome: string;
  tags: string[];
}

const researchList: ResearchItem[] = [
  {
    id: 'res-1',
    title: 'Autonomous Multi-Agent Architectures for Lean Venture Discovery',
    focusArea: 'AI & Business Strategy',
    stage: 'Active Experiment',
    timeline: '2024 — Present',
    abstract: 'Investigating how specialized cooperative LLM agents can autonomously synthesize qualitative customer frustration signals from open forums into structured business model hypotheses.',
    methodology: 'Multi-agent role coordination, recursive web synthesis, and deterministic market validation rubrics.',
    strategicOutcome: 'Demonstrated an 80% decrease in manual competitive reconnaissance overhead for early-stage founder exploration.',
    tags: ['Intelligent Agents', 'Opportunity Discovery', 'Venture Creation'],
  },
  {
    id: 'res-2',
    title: 'Circular Unit Economics & Customer Lifetime Value Multipliers',
    focusArea: 'Sustainable Business Development',
    stage: 'Completed Study',
    timeline: '2024 — 2025',
    abstract: 'Empirical analysis of direct-to-consumer micro-brands that incorporate physical return, repair, and zero-inventory on-demand manufacturing workflows.',
    methodology: 'Quantitative gross margin modeling, customer cohort retention metrics, and packaging lifecycle carbon auditing.',
    strategicOutcome: 'Proved that verified circular commitments generate up to 24% higher customer repeat purchase velocity when communicated transparently.',
    tags: ['Circular Economy', 'Unit Economics', 'Sustainable Commerce'],
  },
  {
    id: 'res-3',
    title: 'Non-Invasive Biometric Telemetry & Astronaut Cognitive Fatigue (VITALIS)',
    focusArea: 'Space Health & Human Wellness',
    stage: 'Active Experiment',
    timeline: '2025 — Present',
    abstract: 'Exploring real-time physiological anomaly detection and sensory feedback loops to preserve crew wellness during simulated microgravity and isolation conditions.',
    methodology: 'Sensory telemetry pipelines, predictive cardiac drift heuristics, and high-contrast ambient interface design.',
    strategicOutcome: 'Conceptualized a dual-use telemetry framework bridging aerospace human endurance with civilian remote patient triage.',
    tags: ['Space Health', 'Biometrics', 'Tele-health'],
  },
  {
    id: 'res-4',
    title: 'Bio-Inspired Morphogenesis in Distributed Supply Chain Routing',
    focusArea: 'Bio-Inspired Systems',
    stage: 'Completed Study',
    timeline: '2023 — 2024',
    abstract: 'Translating biological slime mold (Physarum polycephalum) nutrient transport topologies into stochastic routing algorithms for regional decentralized fulfillment.',
    methodology: 'Mathematical graph simulations, iterative node pruning, and simulated supply shock stress-testing.',
    strategicOutcome: 'Observed self-healing network efficiency that lowered total transit latency by 18% under dynamic hub outage conditions.',
    tags: ['Biological Systems', 'Optimization', 'Decentralized Networks'],
  },
  {
    id: 'res-5',
    title: 'Procedural Vector Kinematics vs Pre-rendered Video Bandwidth Consumption',
    focusArea: 'Software & Open Technology',
    stage: 'Completed Study',
    timeline: '2024 — 2025',
    abstract: 'Comparative study on replacing high-megabyte media assets with sub-50KB algorithmic canvas character systems in web applications.',
    methodology: 'Network payload profiling, client-side CPU frame-rate auditing, and user engagement metrics across varying mobile hardware.',
    strategicOutcome: 'Direct architectural foundation for SWAFlibs, slashing initial asset transfer weight by 94% while enabling interactive physics.',
    tags: ['Web Performance', 'Procedural Math', 'Open Source'],
  },
  {
    id: 'res-6',
    title: 'Self-Sustaining Regenerative Micro-Enterprise Incubators',
    focusArea: 'Venture Incubation & Future Systems',
    stage: 'Future Inquiry',
    timeline: '2026+ Horizon',
    abstract: 'Hypothesizing autonomous software incubators that pair localized artisan cooperatives with global AI-driven marketing and fulfillment infrastructure.',
    methodology: 'Theoretical systems modeling, cooperative governance protocols, and smart margin allocation.',
    strategicOutcome: 'Drafting an open blueprint for hyper-localized, high-margin creative entrepreneurship networks.',
    tags: ['Future Ventures', 'Creative Economy', 'Regenerative Models'],
  },
];

export const Research: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Completed Study' | 'Active Experiment' | 'Future Inquiry'>('All');

  const filteredResearch = activeFilter === 'All'
    ? researchList
    : researchList.filter((r) => r.stage === activeFilter);

  return (
    <section id="research" className="relative py-24 lg:py-32 bg-[#080D1B]/40 border-t border-white/[0.06] overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050810] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
              <span>// INQUIRY &amp; DISCOVERY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
              Research &amp;{' '}
              <span className="italic font-serif font-normal text-[#A66BFF]">Explorations</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B8B8C8] max-w-xl">
              Systematic investigations at the intersection of machine intelligence, ecological durability, and human systems.
            </p>
          </div>

          {/* Stage Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {(['All', 'Completed Study', 'Active Experiment', 'Future Inquiry'] as const).map((stage) => {
              const isActive = activeFilter === stage;
              return (
                <button
                  key={stage}
                  onClick={() => {
                    sounds.playNavClick();
                    setActiveFilter(stage);
                  }}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#A66BFF]/20 text-white border border-[#A66BFF] shadow-[0_0_15px_rgba(166,107,255,0.25)]'
                      : 'bg-[#050810] text-[#8E92A8] hover:text-[#F5F2FF] border border-white/10'
                  }`}
                >
                  {stage}
                </button>
              );
            })}
          </div>
        </div>

        {/* Research Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredResearch.map((item: ResearchItem) => {
            const isCompleted = item.stage === 'Completed Study';
            const isActive = item.stage === 'Active Experiment';
            return (
              <div
                key={item.id}
                onMouseEnter={() => sounds.playCardHover()}
                className="flex flex-col p-6 sm:p-7 rounded-2xl bg-[#050810]/80 border border-white/[0.06] hover:border-[#A66BFF]/40 transition-all duration-300 text-left group shadow-[0_4px_25px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(166,107,255,0.15)]"
              >
                {/* Stage Badge & Timeline */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono ${
                      isCompleted
                        ? 'bg-[#10B981]/15 text-[#34D399] border border-[#10B981]/30'
                        : isActive
                        ? 'bg-[#A66BFF]/15 text-[#A66BFF] border border-[#A66BFF]/30'
                        : 'bg-[#347DFF]/15 text-[#38bdf8] border border-[#347DFF]/30'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {item.stage}
                  </span>

                  <span className="text-[11px] font-mono text-[#8E92A8]">
                    {item.timeline}
                  </span>
                </div>

                {/* Focus Area */}
                <span className="text-xs font-mono text-[#A66BFF] tracking-wider uppercase mb-1">
                  {item.focusArea}
                </span>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#F5F2FF] group-hover:text-white transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Abstract */}
                <p className="text-xs sm:text-sm text-[#8E92A8] leading-relaxed mb-5 flex-1">
                  {item.abstract}
                </p>

                {/* Methodology & Outcome Details */}
                <div className="space-y-2.5 pt-4 border-t border-white/[0.06] text-xs">
                  <div>
                    <span className="font-mono text-[11px] text-[#F5F2FF]">Method: </span>
                    <span className="text-[#8E92A8]">{item.methodology}</span>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-[#A66BFF]">Outcome: </span>
                    <span className="text-[#B8B8C8]">{item.strategicOutcome}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-3 border-t border-white/[0.04]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono text-[#8E92A8] bg-white/[0.02]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
