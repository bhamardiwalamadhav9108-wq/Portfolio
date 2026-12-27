import React from 'react';
import { missionTimelineData } from '../data/timeline';
import type { TimelineItem } from '../data/timeline';
import { sounds } from '../utils/soundEffects';
import { Card } from './ui';

export const MissionTimeline: React.FC = () => {
  return (
    <div className="relative w-full max-w-[360px] xl:max-w-[380px]">
      <Card variant="default" className="w-full border-accent-border px-5 py-4.5 sm:px-6 sm:py-5 shadow-[var(--shadow-md)]">
        <div className="text-center pb-2.5 mb-3.5 border-b border-line">
          <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-ink font-semibold">
            PROJECT STAGES
          </h2>
        </div>

        <div className="relative pl-5 space-y-3 sm:space-y-3.5">
          <div className="absolute left-[5.5px] top-1.5 bottom-2 w-[1px] bg-line-strong" />

          {missionTimelineData.map((item: TimelineItem) => {
            const isCurrent = item.status === 'live' || item.status === 'development';
            return (
              <div
                key={item.stage}
                onMouseEnter={() => sounds.playNavHover()}
                className="relative group transition-transform duration-[var(--duration-fast)] hover:translate-x-0.5 text-left"
              >
                <div
                  className={`absolute -left-[20px] top-1 w-3 h-3 rounded-full border transition-transform duration-[var(--duration-base)] bg-surface flex items-center justify-center group-hover:scale-110 ${
                    isCurrent ? 'border-accent' : 'border-[var(--color-info)]'
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      isCurrent ? 'bg-accent' : 'bg-[var(--color-info)]'
                    }`}
                  />
                </div>

                <div className="font-mono text-xs font-bold text-accent tracking-wider leading-none mb-1">
                  {item.stage}
                </div>

                <h3 className="text-sm font-semibold text-ink leading-snug">
                  {item.title}
                </h3>

                <div className="text-xs font-mono text-ink-muted leading-tight">
                  {item.tags.join(' · ')}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
