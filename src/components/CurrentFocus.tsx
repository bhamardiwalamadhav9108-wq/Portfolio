import React from 'react';
import { sounds } from '../utils/soundEffects';
import { BrainCircuit, Leaf, Bot, Rocket } from 'lucide-react';

interface FocusArea {
  title: string;
  tags: string[];
  description: string;
  icon: React.ElementType;
  accent: string;
}

const focusAreas: FocusArea[] = [
  {
    title: 'AI-Powered Business Development',
    tags: ['Opportunity Discovery', 'Automation', 'Growth'],
    description: 'Identifying high-leverage business verticals, analyzing unit economics, and designing tech-driven growth flywheels.',
    icon: BrainCircuit,
    accent: '#A66BFF',
  },
  {
    title: 'Sustainable Business Models',
    tags: ['Responsible Products', 'Efficiency', 'Scalability'],
    description: 'Structuring commercially durable, zero-waste, and regenerative value chains that prove sustainability drives margin.',
    icon: Leaf,
    accent: '#10B981',
  },
  {
    title: 'AI Automation & Agents',
    tags: ['Research', 'Business Operations', 'Intelligent Workflows'],
    description: 'Deploying autonomous multi-agent systems and cognitive architectures to eliminate operational friction and manual bottlenecks.',
    icon: Bot,
    accent: '#347DFF',
  },
  {
    title: 'Venture Building',
    tags: ['Experimentation', 'Prototyping', 'Market Development'],
    description: 'Transforming zero-to-one hypotheses into tested consumer and technical brands with rapid customer validation.',
    icon: Rocket,
    accent: '#F59E0B',
  },
];

export const CurrentFocus: React.FC = () => {
  return (
    <section className="relative py-20 bg-[#080D1B]/60 border-y border-white/[0.06] backdrop-blur-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#050810] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
            <span>// CORE CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
            Current Focus &amp;{' '}
            <span className="italic font-serif font-normal text-[#A66BFF]">Strategic Vectors</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B8B8C8] max-w-2xl">
            Where entrepreneurial rigor meets advanced computation to architect resilient, future-ready business systems.
          </p>
        </div>

        {/* 4 Focus Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {focusAreas.map((area: FocusArea) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                onMouseEnter={() => sounds.playNavHover()}
                className="relative flex flex-col p-6 rounded-2xl bg-[#050810]/70 border border-white/[0.06] hover:border-[#A66BFF]/40 transition-all duration-300 group text-left hover:-translate-y-1 shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_25px_rgba(166,107,255,0.15)]"
              >
                {/* Glowing Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-[#080D1B] border border-white/10 flex items-center justify-center text-[#A66BFF] mb-5 group-hover:border-[#A66BFF]/60 group-hover:shadow-[0_0_15px_rgba(166,107,255,0.3)] transition-all">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Focus Area Title */}
                <h3 className="text-lg font-bold text-[#F5F2FF] group-hover:text-white transition-colors mb-2">
                  {area.title}
                </h3>

                {/* Narrative Description */}
                <p className="text-xs sm:text-sm text-[#8E92A8] leading-relaxed mb-6 flex-1">
                  {area.description}
                </p>

                {/* Tags / Subtitle */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {area.tags.map((tag, idx) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-[#B8B8C8]"
                      >
                        {tag}
                        {idx < area.tags.length - 1 && (
                          <span className="mx-1 text-[#A66BFF]/40">·</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
