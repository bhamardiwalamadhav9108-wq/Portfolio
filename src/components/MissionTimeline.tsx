import React from 'react';
import { missionTimelineData } from '../data/timeline';
import type { TimelineItem } from '../data/timeline';
import { sounds } from '../utils/soundEffects';

export const MissionTimeline: React.FC = () => {
  return (
    <div className="relative p-6 sm:p-7 rounded-2xl bg-[#080D1B]/80 border border-[#A66BFF]/25 backdrop-blur-md shadow-[0_0_30px_rgba(166,107,255,0.08)]">
      {/* Decorative ambient corner aura */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#A66BFF]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#347DFF]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#A66BFF] shadow-[0_0_8px_#A66BFF] animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-[#B8B8C8]">
            // MISSION TIMELINE
          </span>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] text-[#A66BFF] border border-[#A66BFF]/20">
          TRAJECTORY
        </span>
      </div>

      {/* Timeline items */}
      <div className="relative pl-6 space-y-7 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#347DFF] before:via-[#A66BFF] before:to-[#A66BFF]/20">
        {missionTimelineData.map((item: TimelineItem) => {
          const isLatest = item.status === 'vision' || item.status === 'active';
          return (
            <div
              key={item.year}
              onMouseEnter={() => sounds.playNavHover()}
              className="relative group transition-transform duration-200 hover:translate-x-1"
            >
              {/* Glowing Node */}
              <div
                className={`absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  isLatest
                    ? 'bg-[#050810] border-[#A66BFF] shadow-[0_0_12px_#A66BFF]'
                    : 'bg-[#050810] border-[#347DFF]/70 shadow-[0_0_8px_rgba(52,125,255,0.5)]'
                } group-hover:scale-125`}
              >
                <div
                  className={`w-1.5 h-1.5 m-auto mt-[3px] rounded-full ${
                    isLatest ? 'bg-[#A66BFF]' : 'bg-[#347DFF]'
                  }`}
                />
              </div>

              {/* Year & Title Header */}
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="font-mono text-xs font-bold text-[#A66BFF] tracking-wider">
                  {item.year}
                </span>
                <span className="text-white/40 text-xs font-mono">—</span>
                <h4 className="text-sm font-semibold text-[#F5F2FF] group-hover:text-white transition-colors">
                  {item.title}
                </h4>
              </div>

              {/* Tags / Subtitle */}
              <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono text-[#B8B8C8] group-hover:text-[#F5F2FF] transition-colors"
                  >
                    {tag}
                    {tIdx < item.tags.length - 1 && (
                      <span className="mx-1 text-[#A66BFF]/50">·</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Brief narrative */}
              <p className="mt-1.5 text-xs text-[#8E92A8] leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
