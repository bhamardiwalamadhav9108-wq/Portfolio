import React from 'react';
import { sounds } from '../utils/soundEffects';
import { Activity, Leaf, Bot, Rocket, Compass } from 'lucide-react';

interface FocusArea {
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const focusAreas: FocusArea[] = [
  {
    title: 'Astronaut Health Systems',
    subtitle: 'Monitoring · Wellness · Longevity',
    icon: Activity,
  },
  {
    title: 'Bio-inspired Products',
    subtitle: 'Sustainable · Functional · Scalable',
    icon: Leaf,
  },
  {
    title: 'AI Automation & Agents',
    subtitle: 'Content · Research · Business Ops',
    icon: Bot,
  },
  {
    title: 'New Ventures',
    subtitle: 'From Prototype to Market',
    icon: Rocket,
  },
];

export const CurrentFocus: React.FC = () => {
  return (
    <section className="relative pt-3 pb-8 sm:pt-4 sm:pb-10 z-10">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">

        {/* Horizontal Divider Above the Section with CURRENT FOCUS Heading */}
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5 text-left">
          <div className="flex items-center gap-2 text-[#A66BFF]">
            <Compass className="w-3.5 h-3.5 animate-spin-slow" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#F5F2FF] font-semibold whitespace-nowrap">
              CURRENT FOCUS
            </span>
          </div>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#A66BFF]/60 via-[#347DFF]/40 to-transparent" />
        </div>

        {/* Four Focus Items in a Single Horizontal Arrangement Across Viewport */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-white/[0.12]">
          {focusAreas.map((area: FocusArea, index: number) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                onMouseEnter={() => sounds.playNavHover()}
                className={`flex items-center gap-3 text-left group transition-transform hover:-translate-y-0.5 duration-200 ${
                  index > 0 ? 'lg:pl-6 xl:pl-8' : ''
                }`}
              >
                {/* Small Icon matching Image 2 */}
                <div className="text-[#A66BFF] group-hover:text-white transition-colors shrink-0">
                  <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>

                {/* Content: Heading & Supporting Label */}
                <div className="flex flex-col min-w-0">
                  <h3 className="text-xs sm:text-[13px] font-semibold text-[#F5F2FF] group-hover:text-white transition-colors truncate">
                    {area.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] font-mono text-[#8E92A8] mt-0.5 leading-snug truncate">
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
