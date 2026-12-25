import React, { useState } from 'react';
import '../styles/editorial.css';
import type { ProjectCategory } from '../data/projects';
import {
  allProjects,
  type ShowcaseProject,
} from '../data/editorialContent';
import {
  featuredSystems,
  featuredSystemToShowcaseProject,
  type FeaturedSystem,
} from '../data/featuredSystems';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { GitHubIcon } from '../components/Icons';
import { Button, Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
} from 'lucide-react';

interface WorkProps {
  onSelectProject: (project: ShowcaseProject) => void;
  onSelectFeaturedSystem: (project: ShowcaseProject) => void;
}

const systemStatusTone = (statusLabel: FeaturedSystem['statusLabel']): TagTone => {
  if (statusLabel.includes('In Progress')) return 'info';
  if (statusLabel.includes('Implemented')) return 'accent';
  if (statusLabel.includes('Pending Public Proof')) return 'warning';
  return 'neutral';
};

const CASE_STUDY_FIELDS: Array<{
  key: keyof FeaturedSystem['caseStudy'];
  label: string;
}> = [
  { key: 'problem', label: 'Problem' },
  { key: 'vision', label: 'Vision' },
  { key: 'personalContribution', label: 'Personal Contribution' },
  { key: 'architecture', label: 'Architecture' },
  { key: 'stackRationale', label: 'Stack Rationale' },
  { key: 'challenges', label: 'Challenges' },
  { key: 'validationEvidence', label: 'Validation Evidence' },
  { key: 'resultsAndFutureDirection', label: 'Results / Future Direction' },
];

export const Work: React.FC<WorkProps> = ({
  onSelectProject,
  onSelectFeaturedSystem,
}) => {
  const [indexFilter, setIndexFilter] = useState<'All' | ProjectCategory>('All');
  const [expandedSystemId, setExpandedSystemId] = useState<string | null>(
    featuredSystems[2]?.id ?? null
  );

  const projectCategories: Array<'All' | ProjectCategory> = [
    'All',
    'AI & Intelligent Systems',
    'Software & Web Development',
    'Business & Digital Commerce',
    'Experiments & Concepts',
  ];

  const displayedDirectoryProjects =
    indexFilter === 'All'
      ? allProjects
      : allProjects.filter((item) => item.category === indexFilter);

  const toggleCaseStudy = (id: string) => {
    sounds.playNavClick();
    setExpandedSystemId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="work"
      className="editorial-section relative py-20 sm:py-24 overflow-x-clip"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="02"
          label="SELECTED WORK"
          titlePrefix="Featured systems and"
          titleEmphasis="case-study breakdowns."
          subtitle="Four primary systems presented with honest status labels, separated implemented vs. planned scope, and zero fabricated metrics. Open any inline panel or launch the full-screen case study view."
          rightMeta={
            <span className="font-mono text-xs text-ink-muted tracking-wider uppercase">
              {featuredSystems.length} Featured Systems · {allProjects.length} Directory Items
            </span>
          }
        />

        {/* Featured Systems with Expandable 8-Part Case Study Panels */}
        <div className="space-y-6 text-left mb-16 sm:mb-20">
          {featuredSystems.map((system, idx) => {
            const isExpanded = expandedSystemId === system.id;
            const showcaseProject = featuredSystemToShowcaseProject(system);

            return (
              <Reveal key={system.id} delayMs={idx * 45}>
                <article
                  id={`case-study-${system.id}`}
                  onMouseEnter={() => sounds.playCardHover()}
                  className="gradient-border-card rounded-2xl overflow-hidden"
                >
                  <div className="p-6 sm:p-8 lg:p-9">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                      {/* Left Column: Narrative & Scope */}
                      <div className="lg:col-span-8 space-y-4 min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs text-accent tracking-[0.2em] font-semibold">
                            {system.index}
                          </span>
                          <span className="text-ink-muted">/</span>
                          <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                            {system.category}
                          </span>
                          <Tag
                            tone={systemStatusTone(system.statusLabel)}
                            dot
                            pulseDot={system.statusLabel.includes('In Progress')}
                          >
                            {system.statusLabel}
                          </Tag>
                        </div>

                        <div>
                          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-ink">
                            {system.name}
                          </h3>
                          <p className="font-serif italic text-base sm:text-lg text-ink-secondary mt-1">
                            {system.subtitle}
                          </p>
                        </div>

                        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-3xl">
                          {system.summary}
                        </p>

                        {/* Implemented vs Planned Snapshot */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          <div className="p-4 rounded-xl bg-surface-elevated border border-line space-y-2">
                            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-success)] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Implemented / Documented</span>
                            </div>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {system.implementedScope.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] mt-2 shrink-0"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="p-4 rounded-xl bg-surface-elevated border border-line space-y-2">
                            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-warning)] font-semibold">
                              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Planned / Pending Evidence</span>
                            </div>
                            <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {system.plannedScope.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[var(--color-warning)] mt-2 shrink-0"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {system.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md bg-surface border border-line font-mono text-xs text-ink-muted"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Column: Visual Preview */}
                      <div className="lg:col-span-4 space-y-3">
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playButtonClick();
                            onSelectFeaturedSystem(showcaseProject);
                          }}
                          aria-label={`Open full case study modal for ${system.name}`}
                          className="w-full rounded-xl border border-line hover:border-accent-border editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[16/10] relative overflow-hidden block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <img
                            src={system.image}
                            alt={system.imageAlt}
                            loading="lazy"
                            decoding="async"
                            width={640}
                            height={400}
                            className="w-full h-full object-cover object-center"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-line">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          sounds.playButtonClick();
                          onSelectFeaturedSystem(showcaseProject);
                        }}
                        className="font-mono text-xs"
                      >
                        <span>Open Full Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>

                      <Button
                        size="sm"
                        variant="secondary"
                        aria-expanded={isExpanded}
                        aria-controls={`case-study-panel-${system.id}`}
                        onClick={() => toggleCaseStudy(system.id)}
                        className="font-mono text-xs"
                      >
                        <span>{isExpanded ? 'Hide 8-Part Brief' : 'Expand 8-Part Brief'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </Button>

                      {system.repoUrl && (
                        <TextLink
                          href={system.repoUrl}
                          external
                          onClick={() => sounds.playNavClick()}
                          className="min-h-[40px] px-2 font-mono text-xs text-ink-secondary"
                        >
                          <GitHubIcon className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span>{system.repoLabel || 'View on GitHub'}</span>
                        </TextLink>
                      )}

                      {system.liveUrl && (
                        <TextLink
                          href={system.liveUrl}
                          external
                          onClick={() => sounds.playNavClick()}
                          className="min-h-[40px] px-2 font-mono text-xs text-ink-secondary"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--color-info)] shrink-0" aria-hidden="true" />
                          <span>{system.liveLabel || 'Visit Related Site'}</span>
                        </TextLink>
                      )}
                    </div>
                  </div>

                  {/* Expandable Inline 8-Part Case Study Panel */}
                  {isExpanded && (
                    <div
                      id={`case-study-panel-${system.id}`}
                      className="px-6 sm:px-8 lg:px-9 pb-7 pt-6 border-t border-line bg-surface-subtle"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {CASE_STUDY_FIELDS.map((field, fIdx) => (
                          <div
                            key={field.key}
                            className="p-4 rounded-xl bg-surface border border-line space-y-1.5"
                          >
                            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent font-semibold">
                              0{fIdx + 1} / {field.label}
                            </div>
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {system.caseStudy[field.key]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="section-divider-accent mb-14 sm:mb-16" />

        {/* Existing Live Properties & Secondary Builds Directory */}
        <Reveal delayMs={80}>
          <div className="text-left">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block mb-1">
                  SECONDARY PROJECTS &amp; LIVE PROPERTIES
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                  Verified storefronts, apps &amp;{' '}
                  <span className="font-serif italic font-normal text-ink-secondary">
                    exploratory prototypes
                  </span>
                </h3>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  Showing {displayedDirectoryProjects.length} of {allProjects.length} documented builds
                  {indexFilter !== 'All' ? ` in ${indexFilter}` : ''}.
                </p>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter project categories">
                {projectCategories.map((cat) => {
                  const isActive = indexFilter === cat;
                  return (
                    <Button
                      key={cat}
                      size="sm"
                      variant={isActive ? 'secondary' : 'ghost'}
                      aria-pressed={isActive}
                      onClick={() => {
                        sounds.playNavClick();
                        setIndexFilter(cat);
                      }}
                      onMouseEnter={() => sounds.playNavHover()}
                      className={`font-mono text-xs ${
                        isActive
                          ? 'border-accent-border bg-accent-soft text-ink'
                          : 'border border-line text-ink-muted'
                      }`}
                    >
                      {cat}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedDirectoryProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="full"
                  onSelect={onSelectProject}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
