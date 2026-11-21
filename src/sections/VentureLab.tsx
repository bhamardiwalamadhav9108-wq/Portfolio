import React, { useState } from 'react';
import { sounds } from '../utils/soundEffects';
import { FlaskConical, Terminal, ShieldCheck, Zap, Activity } from 'lucide-react';

interface VentureConcept {
  id: string;
  name: string;
  codename: string;
  vertical: string;
  hypothesis: string;
  aiAdvantage: string;
  sustainabilityThesis: string;
  status: 'Prototyping' | 'Market Testing' | 'Concept Synthesis';
  metrics: string;
}

const ventureConcepts: VentureConcept[] = [
  {
    id: 'vc-1',
    name: 'Micro-Maker Circular Fulfillment Grid',
    codename: 'PROJECT HEIRLOOM',
    vertical: 'Artisanal Commerce / Made-to-Order',
    hypothesis: 'Small-batch artisanal luxury goods can achieve 60%+ gross margins by replacing centralized warehouses with localized on-demand artisan clusters linked via an automated order dispatch API.',
    aiAdvantage: 'Computer vision quality inspection and predictive material consumption balancing across regional artisan pods.',
    sustainabilityThesis: 'Complete elimination of pre-production warehouse overstock and zero excess inventory liquidation write-offs.',
    status: 'Market Testing',
    metrics: '60% Target Margin · 0 Overstock',
  },
  {
    id: 'vc-2',
    name: 'Autonomous Niche Arbitrage Scout',
    codename: 'RADAR-01',
    vertical: 'AI SaaS / Venture Intelligence',
    hypothesis: 'Sub-communities (Reddit, Discord, specialized forums) produce high-frequency unmet tooling complaints that can be automatically parsed into validated B2B micro-SaaS requirements before enterprise competitors notice.',
    aiAdvantage: 'Semantic sentiment delta analysis and automated mock landing page generation for instant demand gauging.',
    sustainabilityThesis: 'Minimizes wasteful startup burn cycles by validating paying intent within 72 hours before code commitment.',
    status: 'Prototyping',
    metrics: '72hr Validation Cycle · 10x Velocity',
  },
  {
    id: 'vc-3',
    name: 'Closed-Loop Garment Lifecycle Passports',
    codename: 'VERITAS ECO',
    vertical: 'Supply Chain / ESG Compliance',
    hypothesis: 'Affixing lightweight cryptographic NFC thread identifiers to handcrafted items increases long-term secondary market resale value by 35% through guaranteed provenance and buy-back guarantees.',
    aiAdvantage: 'Automated trade-in condition assessment via multi-spectral mobile photo evaluation.',
    sustainabilityThesis: 'Extends product lifespan from months to decades, proving regenerative models boost client retention.',
    status: 'Concept Synthesis',
    metrics: '+35% Secondary Resale Value',
  },
  {
    id: 'vc-4',
    name: 'Extreme Environment Bio-Sensory Array',
    codename: 'VITALIS EDGE',
    vertical: 'Space Health / Remote Monitoring',
    hypothesis: 'Synthesizing low-power photoplethysmography (PPG) with micro-vibration telemetry can detect early neuro-vestibular disorientation in extreme environments hours before acute symptom onset.',
    aiAdvantage: 'Edge tinyML anomaly classifier running locally on sub-milliwatt microcontrollers with zero cloud dependency.',
    sustainabilityThesis: 'Resilient preventive human maintenance requiring minimal medical mass payload.',
    status: 'Prototyping',
    metrics: '<1mW Edge Computing · Zero Cloud Latency',
  },
];

export const VentureLab: React.FC = () => {
  const [selectedConcept, setSelectedConcept] = useState<VentureConcept>(ventureConcepts[0]);

  return (
    <section id="venture-lab" className="relative py-24 lg:py-32 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
            <FlaskConical className="w-3.5 h-3.5" />
            <span>// VENTURE LABORATORY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
            Venture Lab &amp;{' '}
            <span className="italic font-serif font-normal text-[#A66BFF]">Incubation Sandbox</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B8B8C8] max-w-2xl">
            Where early-stage business hypotheses, AI experiments, and sustainable product models are systematically prototyped and validated.
          </p>
        </div>

        {/* Interactive Lab Workspace: Left Concept Selector, Right Detailed Sandbox Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left Column: Concept List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#8E92A8]">
                ACTIVE HYPOTHESES ({ventureConcepts.length})
              </span>
              <span className="flex items-center gap-1.5 text-xs font-mono text-[#34D399]">
                <Activity className="w-3 h-3 animate-pulse" />
                LAB LIVE
              </span>
            </div>

            {ventureConcepts.map((concept) => {
              const isSelected = selectedConcept.id === concept.id;
              return (
                <div
                  key={concept.id}
                  onClick={() => {
                    sounds.playNavClick();
                    setSelectedConcept(concept);
                  }}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`p-4 sm:p-5 rounded-2xl transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#080D1B] border border-[#A66BFF] shadow-[0_0_25px_rgba(166,107,255,0.2)]'
                      : 'bg-[#080D1B]/40 border border-white/[0.06] hover:border-white/20 hover:bg-[#080D1B]/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs text-[#A66BFF]">
                      {concept.codename}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/[0.04] text-[#B8B8C8]">
                      {concept.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#F5F2FF] mb-1">
                    {concept.name}
                  </h3>

                  <p className="text-xs text-[#8E92A8] line-clamp-2">
                    {concept.vertical}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Hypothesis Sandbox */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#080D1B] border border-[#A66BFF]/30 shadow-[0_0_40px_rgba(166,107,255,0.12)]">
              
              {/* Header */}
              <div className="flex items-start justify-between flex-wrap gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#A66BFF] animate-pulse" />
                    <span className="text-xs font-mono text-[#A66BFF] uppercase tracking-wider">
                      SPECIFICATION: {selectedConcept.codename}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {selectedConcept.name}
                  </h3>
                  <span className="text-xs font-mono text-[#8E92A8]">
                    Vertical: {selectedConcept.vertical}
                  </span>
                </div>

                <div className="px-3 py-1.5 rounded-lg bg-[#A66BFF]/10 border border-[#A66BFF]/30 text-xs font-mono text-[#F5F2FF]">
                  {selectedConcept.metrics}
                </div>
              </div>

              {/* Core Hypothesis Block */}
              <div className="mb-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#B8B8C8] mb-2 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-[#347DFF]" />
                  The Business Hypothesis
                </h4>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] text-sm text-[#F5F2FF] leading-relaxed">
                  {selectedConcept.hypothesis}
                </div>
              </div>

              {/* AI & Sustainability Deep Dives */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#A66BFF]/[0.03] border border-[#A66BFF]/20">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-[#A66BFF] flex items-center gap-1.5 mb-2">
                    <Zap className="w-3.5 h-3.5 text-[#A66BFF]" />
                    AI Automation Engine
                  </h5>
                  <p className="text-xs text-[#B8B8C8] leading-relaxed">
                    {selectedConcept.aiAdvantage}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#10B981]/[0.03] border border-[#10B981]/20">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-[#10B981] flex items-center gap-1.5 mb-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                    Sustainability Thesis
                  </h5>
                  <p className="text-xs text-[#B8B8C8] leading-relaxed">
                    {selectedConcept.sustainabilityThesis}
                  </p>
                </div>
              </div>

              {/* Bottom Note */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#8E92A8]">
                <span>Validated via rapid prototyping &amp; customer signal polling</span>
                <span className="text-[#A66BFF]">Phase: {selectedConcept.status}</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
