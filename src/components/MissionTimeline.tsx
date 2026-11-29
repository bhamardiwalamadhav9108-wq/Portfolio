import React from 'react';
import { missionTimelineData } from '../data/timeline';
import type { TimelineItem } from '../data/timeline';
import { sounds } from '../utils/soundEffects';

export const MissionTimeline: React.FC = () => {
  return (
    <div className="relative w-full max-w-[350px] xl:max-w-[370px]">
      {/* Decorative ambient corner illumination */}
      <div className="absolute -top-3 -right-3 w-20 h-20 bg-[#A66BFF]/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-3 -left-3 w-20 h-20 bg-[#347DFF]/15 rounded-full blur-xl pointer-events-none" />

      {/* Angular Outline with Chamfered / Clipped Corners and Thin Purple Illuminated Border */}
      <div
        className="relative p-[1px] bg-gradient-to-b from-[#A66BFF]/85 via-[#A66BFF]/35 to-[#347DFF]/45 shadow-[0_0_25px_rgba(166,107,255,0.18)]"
        style={{
          clipPath:
            'polygon(22px 0%, calc(100% - 22px) 0%, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0% calc(100% - 22px), 0% 22px)',
        }}
      >
        {/* Dark Translucent Interior with matching Angular Outline */}
        <div
          className="w-full h-full bg-[#080D1B]/90 backdrop-blur-xl px-5 py-4.5 sm:px-6 sm:py-5"
          style={{
            clipPath:
              'polygon(22px 0%, calc(100% - 22px) 0%, 100% 22px, 100% calc(100% - 22px), calc(100% - 22px) 100%, 22px 100%, 0% calc(100% - 22px), 0% 22px)',
          }}
        >
          {/* Centered Timeline Header matching Image 2 */}
          <div className="text-center pb-2.5 mb-3.5 border-b border-white/[0.08]">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F2FF] font-semibold">
              MISSION TIMELINE
            </span>
          </div>

          {/* Vertical Timeline Structure */}
          <div className="relative pl-5 space-y-3 sm:space-y-3.5">
            {/* Continuous Vertical Connecting Line */}
            <div className="absolute left-[5.5px] top-1.5 bottom-2 w-[1px] bg-white/[0.12]" />

            {missionTimelineData.map((item: TimelineItem) => {
              const isLatest = item.status === 'vision' || item.status === 'active';
              return (
                <div
                  key={item.year}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="relative group transition-transform duration-200 hover:translate-x-0.5 text-left"
                >
                  {/* Glowing Concentric Node */}
                  <div
                    className={`absolute -left-[20px] top-0.5 w-3 h-3 rounded-full border transition-all duration-300 ${
                      isLatest
                        ? 'bg-[#050810] border-[#A66BFF] shadow-[0_0_8px_#A66BFF]'
                        : 'bg-[#050810] border-[#347DFF]/80 shadow-[0_0_6px_rgba(52,125,255,0.4)]'
                    } group-hover:scale-110 flex items-center justify-center`}
                  >
                    <div
                      className={`w-1 h-1 rounded-full ${
                        isLatest ? 'bg-[#A66BFF]' : 'bg-[#347DFF]'
                      }`}
                    />
                  </div>

                  {/* Year */}
                  <div className="font-mono text-[10px] font-bold text-[#A66BFF] tracking-wider leading-none mb-0.5">
                    {item.year}
                  </div>

                  {/* Title */}
                  <h4 className="text-xs sm:text-[13px] font-semibold text-[#F5F2FF] group-hover:text-white transition-colors leading-snug">
                    {item.title}
                  </h4>

                  {/* Subtitle / Tags */}
                  <div className="text-[10px] font-mono text-[#8E92A8] group-hover:text-[#B8B8C8] transition-colors leading-tight">
                    {item.tags.join(' · ')}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
