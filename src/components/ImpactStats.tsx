import React from 'react';
import { impactStatsData } from '../data/stats';
import type { ImpactStat } from '../data/stats';
import { sounds } from '../utils/soundEffects';

export const ImpactStats: React.FC = () => {
  return (
    <section aria-label="Portfolio overview" className="relative py-3 sm:py-4 z-10">
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16 flex justify-end">
        <div className="w-full lg:w-auto flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-end gap-3 sm:gap-0 sm:divide-x divide-line">
          <div className="font-mono text-xs font-bold tracking-widest text-ink-muted uppercase text-left sm:pr-5 lg:pr-6 shrink-0 leading-tight">
            WORK
            <br className="hidden sm:block" />{' '}
            <span>AT A GLANCE</span>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center sm:divide-x divide-line gap-3 sm:gap-0 w-full sm:w-auto">
            {impactStatsData.map((stat: ImpactStat) => (
              <div
                key={stat.label}
                onMouseEnter={() => sounds.playNavHover()}
                className="px-3 sm:px-5 lg:px-6 py-1 text-left group cursor-default"
              >
                <div className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-ink leading-none">
                  {stat.value}
                </div>
                <p className="text-xs font-mono text-ink-muted mt-1 whitespace-nowrap">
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
