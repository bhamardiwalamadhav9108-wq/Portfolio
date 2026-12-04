import React from 'react';
import { sounds } from '../utils/soundEffects';
import { Compass } from 'lucide-react';

interface FocusArea {
  title: string;
  subtitle: string;
}

const focusAreas: FocusArea[] = [
  {
    title: 'AI-Native Web Development',
    subtitle: 'Full-Stack Apps · Modern Frontends',
  },
  {
    title: 'Multi-Agent Workflows',
    subtitle: 'Editorial Pipelines · Research · Automation',
  },
  {
    title: 'Digital Commerce & Ops',
    subtitle: 'Storefronts · Brand Building · BOM Costing',
  },
  {
    title: 'Applied Exploration',
    subtitle: 'Canvas Kinematics · 3D UI · Systems',
  },
];

export const CurrentFocus: React.FC = () => {
  return (
    <section aria-labelledby="current-focus-heading" className="relative pt-6 pb-8 sm:pt-4 sm:pb-10 z-10">
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5 text-left">
          <div className="flex items-center gap-2 text-accent">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <h2
              id="current-focus-heading"
              className="font-mono text-xs uppercase tracking-widest text-ink font-semibold whitespace-nowrap"
            >
              CURRENT FOCUS
            </h2>
          </div>
          <div className="editorial-hairline flex-1" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-line">
          {focusAreas.map((area: FocusArea, index: number) => (
            <div
              key={area.title}
              onMouseEnter={() => sounds.playNavHover()}
              className={`flex items-center gap-3 text-left group ${
                index > 0 ? 'lg:pl-6 xl:pl-8' : ''
              }`}
            >
              <div className="flex flex-col min-w-0">
                <h3 className="text-sm font-semibold text-ink leading-snug">
                  {area.title}
                </h3>
                <p className="text-xs font-mono text-ink-muted mt-0.5 leading-snug">
                  {area.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
