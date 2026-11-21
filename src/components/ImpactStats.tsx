import React from 'react';
import { impactStatsData } from '../data/stats';
import type { ImpactStat } from '../data/stats';
import { sounds } from '../utils/soundEffects';

export const ImpactStats: React.FC = () => {
  return (
    <section className="relative py-4 sm:py-5 border-y border-white/[0.08] bg-[#080D1B]/60 backdrop-blur-md z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0">
          
          {/* Section Eyebrow Label */}
          <div className="flex items-center justify-center md:justify-start gap-2 pr-0 md:pr-8 pb-3 md:pb-0 border-b md:border-b-0 md:border-r border-white/[0.08] shrink-0 text-center md:text-left">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF] animate-pulse hidden md:block" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E92A8] font-medium leading-tight">
              IMPACT<span className="md:hidden"> </span><br className="hidden md:block" />AT A GLANCE
            </span>
          </div>

          {/* Horizontal Statistics Row */}
          <div className="grid grid-cols-2 md:flex md:flex-1 md:items-center md:justify-around gap-4 md:gap-0 md:divide-x divide-white/[0.08]">
            {impactStatsData.map((stat: ImpactStat) => (
              <div
                key={stat.label}
                onMouseEnter={() => sounds.playNavHover()}
                className="px-3 sm:px-6 py-1 text-center md:text-left group cursor-default transition-transform hover:-translate-y-0.5 duration-200"
              >
                <div className="flex items-baseline justify-center md:justify-start gap-1.5">
                  <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
                    {stat.value}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#A66BFF] opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-[11px] sm:text-xs font-mono text-[#8E92A8] mt-0.5 whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
