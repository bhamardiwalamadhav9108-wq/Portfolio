import React, { useState } from 'react';
import '../styles/editorial.css';
import { Reveal } from '../components/editorial/Reveal';
import { sounds } from '../utils/soundEffects';

interface Principle {
  num: string;
  title: string;
  summary: string;
  cue: string;
}

interface IntersectionDomain {
  id: 'business' | 'ai' | 'software' | 'science';
  label: string;
  shortLabel: string;
  angle: string;
  note: string;
  accent: string;
  cx: number;
  cy: number;
}

const principles: Principle[] = [
  {
    num: '01',
    title: 'Understand',
    summary:
      'Every useful product starts with clear problem framing. I examine existing workflows, hidden operational constraints, and user friction before choosing a technical stack.',
    cue: 'First Principles · Problem Clarity',
  },
  {
    num: '02',
    title: 'Connect',
    summary:
      'Practical breakthroughs often sit between disciplines. Connecting software engineering with business unit economics and AI workflows uncovers opportunities isolated specialists overlook.',
    cue: 'Interdisciplinary Thinking · Systems View',
  },
  {
    num: '03',
    title: 'Build',
    summary:
      'Ideas only prove themselves through real execution. I focus on turning concepts into live web apps, storefronts, and working prototypes, then iterating from what actually holds up.',
    cue: 'Experimentation · Practical Execution',
  },
];

const intersectionDomains: IntersectionDomain[] = [
  {
    id: 'business',
    label: 'Business',
    shortLabel: 'Business',
    angle: 'Digital commerce & operations',
    note: 'Applying business thinking to real operations and brand launches—from managing production costing in Knotique Business Manager to building the Clothzie streetwear venture.',
    accent: '#A66BFF',
    cx: 220,
    cy: 118,
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'AI Systems',
    angle: 'Multi-agent workflows',
    note: 'Designing inspectable multi-agent pipelines for research, SEO structuring, editorial drafting, and discovery—using multi-provider LLM routing to automate repetitive bottlenecks.',
    accent: '#347DFF',
    cx: 342,
    cy: 220,
  },
  {
    id: 'software',
    label: 'Software',
    shortLabel: 'Software',
    angle: 'Web engineering & publishing',
    note: 'Shipping responsive web interfaces and backend tools across React, Node.js, static HTML/JS builds (Literate Guacamole), live WordPress publications (MBWriterzzz), and Canvas experiments (SWAFlibs).',
    accent: '#38BDF8',
    cx: 220,
    cy: 322,
  },
  {
    id: 'science',
    label: 'Science & Tech Exploration',
    shortLabel: 'Science & Tech',
    angle: 'Curiosity-led inquiry',
    note: 'Exploring systems ideas drawn from biology, physics, and telemetry interfaces—including the VITALIS 3D anatomy prototype and bio-inspired routing studies—kept strictly honest about their experimental scope.',
    accent: '#10B981',
    cx: 98,
    cy: 220,
  },
];

export const About: React.FC = () => {
  const [activeDomainId, setActiveDomainId] = useState<IntersectionDomain['id']>('business');
  const activeDomain =
    intersectionDomains.find((d) => d.id === activeDomainId) ?? intersectionDomains[0];

  return (
    <section
      id="about"
      className="editorial-section relative pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-36 lg:pb-32 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top editorial transition rule */}
        <div className="flex items-center gap-4 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-[#A66BFF] shrink-0">
            01 / ABOUT
          </span>
          <div className="editorial-hairline flex-1" />
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.18em] uppercase text-[#8E92A8]">
            THE PERSPECTIVE
          </span>
        </div>

        {/* 1. The Perspective */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-16 sm:pb-20 border-b border-white/[0.08] text-left">
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[56px] font-semibold tracking-[-0.03em] text-[#F5F2FF] leading-[1.08]">
                Thinking across disciplines to build{' '}
                <span className="font-serif italic font-normal text-[#A66BFF]">
                  meaningful
                </span>{' '}
                ventures.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 pl-4 sm:pl-5 border-l border-[#A66BFF]/45">
              <p className="text-sm sm:text-base text-[#F5F2FF] leading-relaxed">
                I&apos;m Madhav Bhamardiwala — an AI-native web developer, independent builder, and business-oriented technology explorer working across AI systems, web software, and digital ventures.
              </p>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                I enjoy looking closely at how products and small businesses actually operate before writing code—whether designing multi-agent content pipelines, shipping operations portals, or building digital commerce storefronts.
              </p>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                For me, technology is most rewarding when it turns an idea into something practical, durable, and genuinely useful.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 2. How I Approach Problems: Understand, Connect, Build */}
        <Reveal delayMs={80}>
          <div className="py-16 sm:py-20 border-b border-white/[0.08] text-left">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10 sm:mb-12">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E92A8]">
                HOW I APPROACH PROBLEMS
              </span>
              <span className="font-serif italic text-base sm:text-lg text-[#B8B8C8]">
                Three working principles
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.1]">
              {principles.map((item, idx) => (
                <div
                  key={item.title}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`group py-7 lg:py-2 transition-colors ${
                    idx === 0
                      ? 'lg:pr-10'
                      : idx === 1
                        ? 'lg:px-10'
                        : 'lg:pl-10'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#A66BFF]">
                      {item.num}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider uppercase text-[#8E92A8]">
                      {item.cue}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3. The Intersection: Visual Composition */}
        <Reveal delayMs={120}>
          <div className="py-16 sm:py-20 border-b border-white/[0.08] text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Editorial Intersection Diagram */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-[#080D1B]/65 backdrop-blur-md border border-white/[0.08] p-5 sm:p-8 overflow-hidden">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8E92A8]">
                      THE INTERSECTION
                    </span>
                    <span className="font-mono text-[10px] text-[#A66BFF] tracking-wider uppercase">
                      SELECT NODE TO EXPLORE
                    </span>
                  </div>

                  <div className="relative w-full max-w-[440px] mx-auto aspect-square">
                    <svg
                      viewBox="0 0 440 440"
                      className="w-full h-full select-none"
                      role="img"
                      aria-label="Diagram connecting Business, Artificial Intelligence, Software, and Science and Technology Exploration"
                    >
                      <defs>
                        <radialGradient id="aboutCenterGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="rgba(166, 107, 255, 0.22)" />
                          <stop offset="70%" stopColor="rgba(52, 125, 255, 0.06)" />
                          <stop offset="100%" stopColor="rgba(5, 8, 16, 0)" />
                        </radialGradient>
                      </defs>

                      {/* Ambient center pulse */}
                      <circle cx="220" cy="220" r="150" fill="url(#aboutCenterGlow)" />

                      {/* Orbital rings */}
                      <circle
                        cx="220"
                        cy="220"
                        r="142"
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.07)"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <circle
                        cx="220"
                        cy="220"
                        r="102"
                        fill="none"
                        stroke="rgba(166, 107, 255, 0.18)"
                        strokeWidth="1"
                      />

                      {/* Cross-connecting lines between all 4 nodes */}
                      {intersectionDomains.map((a, i) =>
                        intersectionDomains.slice(i + 1).map((b) => {
                          const isHighlighted =
                            a.id === activeDomainId || b.id === activeDomainId;
                          return (
                            <line
                              key={`${a.id}-${b.id}`}
                              x1={a.cx}
                              y1={a.cy}
                              x2={b.cx}
                              y2={b.cy}
                              stroke={
                                isHighlighted
                                  ? 'rgba(166, 107, 255, 0.45)'
                                  : 'rgba(255, 255, 255, 0.08)'
                              }
                              strokeWidth={isHighlighted ? 1.5 : 1}
                              className="transition-all duration-300"
                            />
                          );
                        })
                      )}

                      {/* Center nexus */}
                      <circle
                        cx="220"
                        cy="220"
                        r="32"
                        fill="#050810"
                        stroke="rgba(166, 107, 255, 0.45)"
                        strokeWidth="1.2"
                      />
                      <text
                        x="220"
                        y="216"
                        textAnchor="middle"
                        className="fill-[#F5F2FF] text-[10px] font-mono tracking-widest uppercase"
                      >
                        SYNTHESIS
                      </text>
                      <text
                        x="220"
                        y="231"
                        textAnchor="middle"
                        className="fill-[#A66BFF] text-[9px] font-serif italic"
                      >
                        applied
                      </text>

                      {/* 4 Interactive Domain Nodes */}
                      {intersectionDomains.map((domain) => {
                        const isActive = domain.id === activeDomainId;
                        const labelOffsetY =
                          domain.cy < 180 ? -36 : domain.cy > 260 ? 44 : 0;
                        const labelOffsetX =
                          domain.cx < 160 ? 0 : domain.cx > 280 ? 0 : 0;
                        const textY =
                          domain.cy < 180
                            ? domain.cy - 34
                            : domain.cy > 260
                              ? domain.cy + 42
                              : domain.cy + 42;

                        return (
                          <g
                            key={domain.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`Inspect ${domain.label}`}
                            onClick={() => {
                              sounds.playNavClick();
                              setActiveDomainId(domain.id);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                sounds.playNavClick();
                                setActiveDomainId(domain.id);
                              }
                            }}
                            onMouseEnter={() => sounds.playNavHover()}
                            className="cursor-pointer focus:outline-none"
                          >
                            {/* Halo */}
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 28 : 20}
                              fill={domain.accent}
                              fillOpacity={isActive ? 0.14 : 0.04}
                              className="transition-all duration-300"
                            />
                            {/* Node circle */}
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 17 : 13}
                              fill="#050810"
                              stroke={domain.accent}
                              strokeWidth={isActive ? 2 : 1.2}
                              strokeOpacity={isActive ? 1 : 0.65}
                              className="transition-all duration-300"
                            />
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 4.5 : 3}
                              fill={domain.accent}
                            />

                            {/* Label */}
                            <text
                              x={domain.cx + labelOffsetX}
                              y={labelOffsetY !== 0 ? textY : domain.cy + 40}
                              textAnchor="middle"
                              className={`text-[11px] font-mono tracking-wider uppercase transition-colors ${
                                isActive ? 'fill-[#F5F2FF]' : 'fill-[#8E92A8]'
                              }`}
                            >
                              {domain.shortLabel}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right: Domain Reading & Interactive Tabs */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block mb-3">
                    WHERE THE THREADS MEET
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2FF] leading-tight">
                    Connecting{' '}
                    <span className="font-serif italic font-normal text-[#A66BFF]">
                      market sense
                    </span>{' '}
                    with technical curiosity.
                  </h3>
                </div>

                {/* Minimal selector tabs */}
                <div className="flex flex-wrap gap-2">
                  {intersectionDomains.map((domain) => {
                    const isActive = domain.id === activeDomainId;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        onClick={() => {
                          sounds.playNavClick();
                          setActiveDomainId(domain.id);
                        }}
                        onMouseEnter={() => sounds.playNavHover()}
                        className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                          isActive
                            ? 'bg-[#080D1B] text-[#F5F2FF] border-[#A66BFF]/60'
                            : 'bg-transparent text-[#8E92A8] border-white/[0.08] hover:text-[#F5F2FF] hover:border-white/20'
                        }`}
                      >
                        {domain.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Domain Editorial Detail */}
                <div className="pt-6 border-t border-white/[0.08] space-y-3 min-h-[130px]">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: activeDomain.accent }}
                    />
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2FF]">
                      {activeDomain.label}
                    </span>
                    <span className="text-xs font-serif italic text-[#8E92A8]">
                      — {activeDomain.angle}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed">
                    {activeDomain.note}
                  </p>
                </div>

                <p className="text-xs font-mono text-[#8E92A8] pt-2 border-t border-white/[0.05]">
                  Interdisciplinary curiosity: Biology · Physics · Systems Thinking · Venture Craft
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4. The Philosophy */}
        <Reveal delayMs={150}>
          <div className="pt-14 sm:pt-18 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#8E92A8]">
                THE PHILOSOPHY
              </span>
            </div>

            <div className="lg:col-span-9 space-y-6">
              <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[34px] text-[#F5F2FF] leading-[1.35] font-normal">
                “Good software doesn&apos;t just automate tasks—it helps independent builders and businesses operate{' '}
                <span className="text-[#A66BFF]">with greater clarity, durability, and purpose</span>.”
              </blockquote>

              <p className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed max-w-2xl">
                Curiosity opens the right questions; cross-disciplinary exploration connects software with economics; consistent shipping tests which ideas actually work.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
