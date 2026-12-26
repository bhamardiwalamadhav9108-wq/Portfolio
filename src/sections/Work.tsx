import React, { useState } from 'react';
import '../styles/editorial.css';
import type { ProjectCategory, ProjectDevelopmentStatus } from '../data/projects';
import {
  allProjects,
  directoryProjects,
  featuredWorkEntries,
  type FeaturedWorkEntry,
  type ShowcaseProject,
} from '../data/editorialContent';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Button, Card, Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';

interface WorkProps {
  onSelectProject: (project: ShowcaseProject) => void;
}

const statusToneMap: Record<ProjectDevelopmentStatus, TagTone> = {
  Live: 'success',
  'In Development': 'info',
  Prototype: 'accent',
  Concept: 'neutral',
};

const renderStatusPill = (status: ProjectDevelopmentStatus) => (
  <Tag tone={statusToneMap[status]} dot pulseDot={status === 'Live'}>
    {status}
  </Tag>
);

const ProjectLinksBar: React.FC<{
  liveUrl?: string;
  liveLabel?: string;
  statusNote?: string;
  onOpenBrief: () => void;
}> = ({ liveUrl, liveLabel, statusNote, onOpenBrief }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-line">
    <Button
      size="sm"
      variant="secondary"
      onClick={() => {
        sounds.playButtonClick();
        onOpenBrief();
      }}
      onMouseEnter={() => sounds.playNavHover()}
      className="font-mono text-xs"
    >
      <span>Open Project Overview</span>
      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
    </Button>

    {liveUrl ? (
      <TextLink
        href={liveUrl}
        external
        onClick={() => sounds.playNavClick()}
        onMouseEnter={() => sounds.playNavHover()}
        className="min-h-[44px] text-xs font-mono text-ink-secondary"
      >
        <ExternalLink className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
        <span>{liveLabel || 'Visit Live Site'}</span>
      </TextLink>
    ) : (
      statusNote && (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
          <Layers className="w-3.5 h-3.5 text-[var(--color-info)]" aria-hidden="true" />
          <span>{statusNote}</span>
        </span>
      )
    )}
  </div>
);

export const Work: React.FC<WorkProps> = ({ onSelectProject }) => {
  const [indexFilter, setIndexFilter] = useState<'All' | ProjectCategory>('All');

  const projectCategories: Array<'All' | ProjectCategory> = [
    'All',
    'AI & Intelligent Systems',
    'Software & Web Development',
    'Business & Digital Commerce',
    'Experiments & Concepts',
  ];

  const displayedDirectoryProjects =
    indexFilter === 'All'
      ? directoryProjects
      : allProjects.filter((item) => item.category === indexFilter);

  const renderSpreadOne = (entry: FeaturedWorkEntry) => (
    <article key={entry.id} className="group py-12 sm:py-16 border-b border-line text-left">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono text-xs text-accent tracking-[0.2em] font-semibold">
              {entry.index}
            </span>
            <span className="text-ink-muted">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {entry.category}
            </span>
            {renderStatusPill(entry.status)}
          </div>
          <h3 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink">
            {entry.title}
          </h3>
          <p className="font-serif italic text-lg sm:text-xl text-ink-secondary mt-1">
            {entry.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {entry.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 rounded border border-line bg-surface text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
        <button
          type="button"
          onClick={() => {
            sounds.playButtonClick();
            onSelectProject(entry.modalProject);
          }}
          aria-label={`Open architecture overview for ${entry.title}`}
          className="lg:col-span-7 rounded-2xl border border-line hover:border-accent-border editorial-placeholder-frame editorial-image-reveal cursor-pointer min-h-[260px] sm:min-h-[360px] relative overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <img
            src={entry.image}
            alt={entry.imageAlt}
            loading="lazy"
            decoding="async"
            width={800}
            height={480}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </button>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <button
            type="button"
            onClick={() => {
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }}
            aria-label={`Open workflow topology for ${entry.title}`}
            className="flex-1 rounded-2xl border border-line hover:border-accent-border editorial-placeholder-frame editorial-image-reveal cursor-pointer min-h-[200px] relative overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {entry.secondaryImage && (
              <img
                src={entry.secondaryImage}
                alt={entry.secondaryLabel || entry.title}
                loading="lazy"
                decoding="async"
                width={560}
                height={320}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )}
          </button>

          <Card variant="default" className="p-4 flex items-center gap-4">
            <div className="w-14 h-12 rounded-lg border border-accent-border bg-accent-soft flex items-center justify-center shrink-0">
              <span className="font-mono text-sm font-semibold text-accent">{entry.index}</span>
            </div>
            <div>
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-accent font-medium">
                IMPLEMENTATION SCOPE
              </div>
              <p className="text-xs sm:text-sm text-ink-secondary mt-1 leading-relaxed">
                {entry.identityCaption || entry.subtitle}
              </p>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-2">
            OVERVIEW
          </span>
          <p className="text-sm text-ink leading-relaxed">{entry.overview}</p>
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-2">
            PROBLEM / OPPORTUNITY
          </span>
          <p className="text-sm text-ink-secondary leading-relaxed">
            {entry.problemOrOpportunity}
          </p>
        </div>

        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent block mb-2">
            MY CONTRIBUTION
          </span>
          <p className="text-sm text-ink-secondary leading-relaxed">{entry.contribution}</p>
        </div>
      </div>

      <ProjectLinksBar
        liveUrl={entry.liveUrl}
        liveLabel={entry.liveLabel}
        statusNote={entry.statusNote}
        onOpenBrief={() => onSelectProject(entry.modalProject)}
      />
    </article>
  );

  const renderSpreadTwo = (entry: FeaturedWorkEntry) => (
    <article key={entry.id} className="group py-12 sm:py-16 border-b border-line text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-accent tracking-[0.2em] font-semibold">
              {entry.index}
            </span>
            <span className="text-ink-muted">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {entry.category}
            </span>
            {renderStatusPill(entry.status)}
          </div>

          <div>
            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink">
              {entry.title}
            </h3>
            <p className="font-serif italic text-lg sm:text-xl text-ink-secondary mt-1">
              {entry.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-line">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-1.5">
                OVERVIEW
              </span>
              <p className="text-sm text-ink leading-relaxed">{entry.overview}</p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-1.5">
                PROBLEM / OPPORTUNITY
              </span>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.problemOrOpportunity}
              </p>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent block mb-1.5">
                MY CONTRIBUTION
              </span>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.contribution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {entry.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded border border-line bg-surface text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <ProjectLinksBar
            liveUrl={entry.liveUrl}
            liveLabel={entry.liveLabel}
            statusNote={entry.statusNote}
            onOpenBrief={() => onSelectProject(entry.modalProject)}
          />
        </div>

        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => {
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }}
            aria-label={`Open overview for ${entry.title}`}
            className="w-full rounded-2xl border border-line hover:border-accent-border editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[16/10] relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <img
              src={entry.image}
              alt={entry.imageAlt}
              loading="lazy"
              decoding="async"
              width={800}
              height={500}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </button>
        </div>
      </div>
    </article>
  );

  const renderSpreadThree = (entry: FeaturedWorkEntry) => {
    const isPortraitPrimary = entry.image.includes('literate-guacamole');
    return (
      <article key={entry.id} className="group py-12 sm:py-16 border-b border-line text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <button
              type="button"
              onClick={() => {
                sounds.playButtonClick();
                onSelectProject(entry.modalProject);
              }}
              aria-label={`Open overview for ${entry.title}`}
              className="w-full rounded-2xl border border-line hover:border-accent-border editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[4/4] sm:aspect-[5/4] max-w-[540px] relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <img
                src={entry.image}
                alt={entry.imageAlt}
                loading="lazy"
                decoding="async"
                width={540}
                height={432}
                className={`absolute inset-0 w-full h-full object-cover ${
                  isPortraitPrimary ? 'object-top' : 'object-center'
                }`}
              />
            </button>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-accent tracking-[0.2em] font-semibold">
                {entry.index}
              </span>
              <span className="text-ink-muted">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {entry.category}
              </span>
              {renderStatusPill(entry.status)}
            </div>

            <div>
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink">
                {entry.title}
              </h3>
              <p className="font-serif italic text-lg sm:text-xl text-ink-secondary mt-1">
                {entry.subtitle}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-line">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-1.5">
                  OVERVIEW
                </span>
                <p className="text-sm text-ink leading-relaxed">{entry.overview}</p>
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block mb-1.5">
                  PROBLEM / OPPORTUNITY
                </span>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {entry.problemOrOpportunity}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent block mb-1.5">
                  MY CONTRIBUTION
                </span>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {entry.contribution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {entry.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded border border-line bg-surface text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ProjectLinksBar
              liveUrl={entry.liveUrl}
              liveLabel={entry.liveLabel}
              statusNote={entry.statusNote}
              onOpenBrief={() => onSelectProject(entry.modalProject)}
            />
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="work"
      className="editorial-section relative py-20 sm:py-24 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16">
        <SectionIntro
          index="02"
          label="WORK"
          titlePrefix="Projects, ventures and"
          titleEmphasis="systems I've built."
          subtitle="Selected software builds, live digital properties, apparel commerce, and early technical experiments—organized transparently by category and current stage."
          rightMeta={
            <span className="font-mono text-xs text-ink-muted tracking-wider uppercase">
              {featuredWorkEntries.length} Featured · {directoryProjects.length} Directory
            </span>
          }
        />

        <div>
          {featuredWorkEntries.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 60}>
              {entry.layoutVariant === 'spread-1'
                ? renderSpreadOne(entry)
                : entry.layoutVariant === 'spread-2'
                  ? renderSpreadTwo(entry)
                  : renderSpreadThree(entry)}
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={80}>
          <div className="pt-14 sm:pt-16 text-left">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block mb-1">
                  COMPLETE PROJECT DIRECTORY
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                  Ventures, web properties &amp;{' '}
                  <span className="font-serif italic font-normal text-ink-secondary">
                    experiments by category
                  </span>
                </h3>
                <p className="text-xs font-mono text-ink-muted mt-1">
                  {indexFilter === 'All'
                    ? `Showing ${directoryProjects.length} additional ventures & prototypes (${allProjects.length} total across categories)`
                    : `Showing all ${displayedDirectoryProjects.length} project${displayedDirectoryProjects.length === 1 ? '' : 's'} in ${indexFilter}`}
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
