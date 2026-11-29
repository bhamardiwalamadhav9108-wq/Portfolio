import React from 'react';
import { impactStatsData } from '../data/stats';
import type { ImpactStat } from '../data/stats';
import { sounds } from '../utils/soundEffects';

export const ImpactStats: React.FC = () => {
  return (
    <section className="relative py-2 sm:py-3 z-10">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16 flex justify-end">
        {/* Compact Horizontal Statistics Composition positioned toward central-right */}
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-end gap-3 sm:gap-0 sm:divide-x divide-white/[0.12]">

          {/* Section Eyebrow Label */}
          <div className="font-mono text-[10px] font-bold tracking-widest text-[#8E92A8] uppercase text-left sm:pr-5 lg:pr-6 shrink-0 leading-tight">
            IMPACT<br className="hidden sm:block" /> <span className="sm:hidden"></span>AT A GLANCE
          </div>

          {/* Metrics Row: 4 in a single horizontal row on desktop, 2-column grid on narrow mobile */}
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:divide-x divide-white/[0.12] gap-3 sm:gap-0 w-full sm:w-auto">
            {impactStatsData.map((stat: ImpactStat) => (
              <div
                key={stat.label}
                onMouseEnter={() => sounds.playNavHover()}
                className="px-3 sm:px-5 lg:px-6 py-0.5 text-left group cursor-default transition-transform hover:-translate-y-0.5 duration-200"
              >
                <div className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors leading-none">
                  {stat.value}
                </div>
                <p className="text-[10px] sm:text-[11px] font-mono text-[#8E92A8] mt-0.5 whitespace-nowrap">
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
