import React from 'react';
import { impactStatsData } from '../data/stats';
import type { ImpactStat } from '../data/stats';
import { sounds } from '../utils/soundEffects';

export const ImpactStats: React.FC = () => {
  return (
    <section className="relative py-12 border-y border-white/[0.06] bg-[#080D1B]/40 backdrop-blur-sm z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {impactStatsData.map((stat: ImpactStat) => (
            <div
              key={stat.label}
              onMouseEnter={() => sounds.playNavHover()}
              className="relative p-5 rounded-xl bg-white/[0.015] border border-white/[0.04] hover:border-[#A66BFF]/30 transition-all duration-300 group text-left"
            >
              {/* Subtle accent corner line */}
              <div className="absolute top-0 left-0 w-8 h-[2px] bg-gradient-to-r from-[#A66BFF] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
                  {stat.value}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF] opacity-50 group-hover:opacity-100 group-hover:shadow-[0_0_8px_#A66BFF] transition-all" />
              </div>

              <h3 className="mt-2 text-sm sm:text-base font-semibold text-[#F5F2FF]">
                {stat.label}
              </h3>
              
              <p className="mt-0.5 text-xs font-mono text-[#8E92A8]">
                {stat.sublabel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
