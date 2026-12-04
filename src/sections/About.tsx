import React, { useState } from 'react';
import '../styles/editorial.css';
import { Reveal } from '../components/editorial/Reveal';
import { sounds } from '../utils/soundEffects';
import { Button, Card } from '../components/ui';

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
    accent: 'var(--color-accent)',
    cx: 220,
    cy: 118,
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    shortLabel: 'AI Systems',
    angle: 'Multi-agent workflows',
    note: 'Designing inspectable multi-agent pipelines for research, SEO structuring, editorial drafting, and discovery—using multi-provider LLM routing to automate repetitive bottlenecks.',
    accent: 'var(--color-info)',
    cx: 342,
    cy: 220,
  },
  {
    id: 'software',
    label: 'Software',
    shortLabel: 'Software',
    angle: 'Web engineering & publishing',
    note: 'Shipping responsive web interfaces and backend tools across React, Node.js, static HTML/JS builds (Literate Guacamole), live WordPress publications (MBWriterzzz), and Canvas experiments (SWAFlibs).',
    accent: 'var(--color-accent)',
    cx: 220,
    cy: 322,
  },
  {
    id: 'science',
    label: 'Science & Tech Exploration',
    shortLabel: 'Science & Tech',
    angle: 'Curiosity-led inquiry',
    note: 'Exploring systems ideas drawn from biology, physics, and telemetry interfaces—including the VITALIS 3D anatomy prototype and bio-inspired routing studies—kept strictly honest about their experimental scope.',
    accent: 'var(--color-success)',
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
      className="editorial-section relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <div className="flex items-center gap-4 mb-10 sm:mb-12">
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent font-medium shrink-0">
            01 / ABOUT
          </span>
          <div className="editorial-hairline flex-1" />
          <span className="hidden sm:inline font-mono text-xs tracking-[0.16em] uppercase text-ink-muted">
            THE PERSPECTIVE
          </span>
        </div>

        {/* 1. The Perspective */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-14 sm:pb-16 border-b border-line text-left">
            <div className="lg:col-span-7">
              <h2 className="text-[length:var(--text-3xl)] font-semibold tracking-[-0.03em] text-ink leading-[1.08]">
                Thinking across disciplines to build{' '}
                <span className="font-serif italic font-normal text-accent">
                  meaningful
                </span>{' '}
                ventures.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3 pl-4 sm:pl-5 border-l-2 border-accent-border">
              <p className="text-[length:var(--text-sm)] sm:text-[length:var(--text-base)] text-ink leading-relaxed font-medium">
                I&apos;m Madhav Bhamardiwala — an AI-native web developer, independent builder, and business-oriented technology explorer working across AI systems, web software, and digital ventures.
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                I enjoy looking closely at how products and small businesses actually operate before writing code—whether designing multi-agent content pipelines, shipping operations portals, or building digital commerce storefronts.
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                For me, technology is most rewarding when it turns an idea into something practical, durable, and genuinely useful.
              </p>
            </div>
          </div>
        </Reveal>

        {/* 2. How I Approach Problems */}
        <Reveal delayMs={80}>
          <div className="py-14 sm:py-16 border-b border-line text-left">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted">
                HOW I APPROACH PROBLEMS
              </span>
              <span className="font-serif italic text-base sm:text-lg text-ink-secondary">
                Three working principles
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line">
              {principles.map((item, idx) => (
                <div
                  key={item.title}
                  onMouseEnter={() => sounds.playNavHover()}
                  className={`group py-6 lg:py-2 ${
                    idx === 0 ? 'lg:pr-10' : idx === 1 ? 'lg:px-10' : 'lg:pl-10'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-accent font-semibold">
                      {item.num}
                    </span>
                    <span className="font-mono text-xs tracking-wider uppercase text-ink-muted">
                      {item.cue}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-ink mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3. The Intersection */}
        <Reveal delayMs={120}>
          <div className="py-14 sm:py-16 border-b border-line text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <Card variant="default" className="p-5 sm:p-8 overflow-hidden">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="font-mono text-xs tracking-[0.18em] uppercase text-ink-muted">
                      THE INTERSECTION
                    </span>
                    <span className="font-mono text-xs text-accent tracking-wider uppercase">
                      SELECT NODE TO EXPLORE
                    </span>
                  </div>

                  <div className="relative w-full max-w-[420px] mx-auto aspect-square">
                    <svg
                      viewBox="0 0 440 440"
                      className="w-full h-full select-none"
                      role="img"
                      aria-label="Diagram connecting Business, Artificial Intelligence, Software, and Science and Technology Exploration"
                    >
                      <defs>
                        <radialGradient id="aboutCenterGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
                        </radialGradient>
                      </defs>

                      <circle cx="220" cy="220" r="150" fill="url(#aboutCenterGlow)" />

                      <circle
                        cx="220"
                        cy="220"
                        r="142"
                        fill="none"
                        stroke="var(--border-subtle)"
                        strokeWidth="1"
                        strokeDasharray="4 6"
                      />
                      <circle
                        cx="220"
                        cy="220"
                        r="102"
                        fill="none"
                        stroke="var(--color-accent-border)"
                        strokeWidth="1"
                      />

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
                                  ? 'var(--color-accent)'
                                  : 'var(--border-subtle)'
                              }
                              strokeOpacity={isHighlighted ? 0.55 : 1}
                              strokeWidth={isHighlighted ? 1.5 : 1}
                            />
                          );
                        })
                      )}

                      <circle
                        cx="220"
                        cy="220"
                        r="34"
                        fill="var(--bg-canvas)"
                        stroke="var(--color-accent-border)"
                        strokeWidth="1.5"
                      />
                      <text
                        x="220"
                        y="216"
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        className="text-[11px] font-mono tracking-widest uppercase"
                      >
                        SYNTHESIS
                      </text>
                      <text
                        x="220"
                        y="232"
                        textAnchor="middle"
                        fill="var(--color-accent)"
                        className="text-[11px] font-serif italic"
                      >
                        applied
                      </text>

                      {intersectionDomains.map((domain) => {
                        const isActive = domain.id === activeDomainId;
                        const textY = domain.cy < 180 ? domain.cy - 34 : domain.cy + 42;

                        return (
                          <g
                            key={domain.id}
                            role="button"
                            tabIndex={0}
                            aria-label={`Inspect ${domain.label}`}
                            aria-pressed={isActive}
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
                            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 28 : 22}
                              fill={domain.accent}
                              fillOpacity={isActive ? 0.16 : 0.06}
                            />
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 17 : 13}
                              fill="var(--bg-surface)"
                              stroke={domain.accent}
                              strokeWidth={isActive ? 2.2 : 1.4}
                            />
                            <circle
                              cx={domain.cx}
                              cy={domain.cy}
                              r={isActive ? 4.5 : 3}
                              fill={domain.accent}
                            />

                            <text
                              x={domain.cx}
                              y={textY}
                              textAnchor="middle"
                              fill={
                                isActive ? 'var(--text-primary)' : 'var(--text-muted)'
                              }
                              className="text-[12px] font-mono tracking-wider uppercase font-medium"
                            >
                              {domain.shortLabel}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block mb-3">
                    WHERE THE THREADS MEET
                  </span>
                  <h3 className="text-[length:var(--text-2xl)] font-semibold tracking-tight text-ink leading-tight">
                    Connecting{' '}
                    <span className="font-serif italic font-normal text-accent">
                      market sense
                    </span>{' '}
                    with technical curiosity.
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2" role="group" aria-label="Interdisciplinary domains">
                  {intersectionDomains.map((domain) => {
                    const isActive = domain.id === activeDomainId;
                    return (
                      <Button
                        key={domain.id}
                        size="sm"
                        variant={isActive ? 'secondary' : 'ghost'}
                        aria-pressed={isActive}
                        onClick={() => {
                          sounds.playNavClick();
                          setActiveDomainId(domain.id);
                        }}
                        onMouseEnter={() => sounds.playNavHover()}
                        className={`font-mono text-xs ${
                          isActive
                            ? 'border-accent-border bg-accent-soft text-ink'
                            : 'border border-line text-ink-muted'
                        }`}
                      >
                        {domain.label}
                      </Button>
                    );
                  })}
                </div>

                <div className="pt-6 border-t border-line space-y-3 min-h-[120px]">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeDomain.accent }}
                    />
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink font-semibold">
                      {activeDomain.label}
                    </span>
                    <span className="text-sm font-serif italic text-ink-muted">
                      — {activeDomain.angle}
                    </span>
                  </div>
                  <p className="text-[length:var(--text-sm)] sm:text-[length:var(--text-base)] text-ink-secondary leading-relaxed">
                    {activeDomain.note}
                  </p>
                </div>

                <p className="text-xs font-mono text-ink-muted pt-3 border-t border-line">
                  Interdisciplinary curiosity: Biology · Physics · Systems Thinking · Venture Craft
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4. The Philosophy */}
        <Reveal delayMs={150}>
          <div className="pt-14 sm:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
            <div className="lg:col-span-3">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink-muted">
                THE PHILOSOPHY
              </span>
            </div>

            <div className="lg:col-span-9 space-y-5">
              <blockquote className="font-serif italic text-2xl sm:text-3xl lg:text-[34px] text-ink leading-[1.35] font-normal">
                “Good software doesn&apos;t just automate tasks—it helps independent builders and businesses operate{' '}
                <span className="text-accent">with greater clarity, durability, and purpose</span>.”
              </blockquote>

              <p className="text-[length:var(--text-sm)] sm:text-[length:var(--text-base)] text-ink-secondary leading-relaxed max-w-2xl">
                Curiosity opens the right questions; cross-disciplinary exploration connects software with economics; consistent shipping tests which ideas actually work.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
