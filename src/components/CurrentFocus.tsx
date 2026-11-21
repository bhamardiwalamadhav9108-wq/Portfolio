import React from 'react';
import { sounds } from '../utils/soundEffects';
import { BrainCircuit, Leaf, Bot, Rocket, Compass } from 'lucide-react';

interface FocusArea {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accent: string;
}

const focusAreas: FocusArea[] = [
  {
    title: 'AI-Powered Business Dev',
    subtitle: 'Opportunity Discovery · Automation · Growth',
    icon: BrainCircuit,
    accent: '#A66BFF',
  },
  {
    title: 'Sustainable Business Models',
    subtitle: 'Responsible Products · Efficiency · Scalability',
    icon: Leaf,
    accent: '#10B981',
  },
  {
    title: 'AI Automation & Agents',
    subtitle: 'Content · Research · Business Operations',
    icon: Bot,
    accent: '#347DFF',
  },
  {
    title: 'New Venture Building',
    subtitle: 'From Prototype to Market Deployment',
    icon: Rocket,
    accent: '#F59E0B',
  },
];

export const CurrentFocus: React.FC = () => {
  return (
    <section className="relative py-8 sm:py-10 bg-[#080D1B]/40 border-y border-white/[0.08] backdrop-blur-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Horizontal Luminous Accent Line (matching Image 1) */}
        <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8 text-left">
          <div className="flex items-center gap-2 text-[#A66BFF]">
            <Compass className="w-4 h-4 animate-spin-slow" />
            <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#F5F2FF] font-semibold whitespace-nowrap">
              CURRENT FOCUS
            </span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#A66BFF]/60 via-[#347DFF]/40 to-transparent" />
        </div>

        {/* 4 Focus Items in a Single Horizontal Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x divide-white/[0.08]">
          {focusAreas.map((area: FocusArea, index: number) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                onMouseEnter={() => sounds.playNavHover()}
                className={`flex items-center gap-3.5 text-left group transition-transform hover:-translate-y-0.5 duration-200 ${
                  index > 0 ? 'lg:pl-6' : ''
                }`}
              >
                {/* Sleek Icon Box */}
                <div className="w-10 h-10 rounded-xl bg-[#050810] border border-white/10 flex items-center justify-center text-[#A66BFF] shrink-0 group-hover:border-[#A66BFF]/60 group-hover:shadow-[0_0_12px_rgba(166,107,255,0.25)] transition-all">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Content */}
                <div className="flex flex-col min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-[#F5F2FF] group-hover:text-white transition-colors truncate">
                    {area.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[#8E92A8] mt-0.5 leading-snug">
                    {area.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
