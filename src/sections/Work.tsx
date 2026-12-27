import React, { useMemo, useState } from 'react';
import '../styles/editorial.css';
import {
  PROJECT_CATEGORIES,
  PROJECT_STATUSES,
  type GitHubSourceOwner,
  type ProjectCategory,
  type ProjectDevelopmentStatus,
} from '../data/projects';
import {
  allProjects,
  featuredWorkEntries,
  githubRepoProjects,
  type FeaturedWorkEntry,
  type ShowcaseProject,
} from '../data/editorialContent';
import { ProjectCard } from '../components/ProjectCard';
import { GitHubIcon } from '../components/Icons';
import { hasUsableImage, partitionByImage, useFailedImages } from '../utils/imageSorting';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { Button, Card, Tag, TextLink, type TagTone } from '../components/ui';
import { sounds } from '../utils/soundEffects';
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';

export interface ProjectLibraryFilterState {
  category: 'All' | ProjectCategory;
  technology: string;
  revision: number;
}

interface WorkProps {
  onSelectProject: (project: ShowcaseProject) => void;
  externalFilter: ProjectLibraryFilterState | null;
}

type SortOption = 'featured' | 'recent' | 'name-asc' | 'live-first';
type SourceScope = 'all' | 'github-only' | 'non-repo' | GitHubSourceOwner;

const statusToneMap: Record<ProjectDevelopmentStatus, TagTone> = {
  Live: 'success',
  'In Development': 'info',
  Prototype: 'accent',
  Concept: 'neutral',
  Placeholder: 'warning',
};

const sourceOwners = Array.from(
  new Set(
    githubRepoProjects
      .map((project) => project.sourceOwner)
      .filter((owner): owner is GitHubSourceOwner => Boolean(owner))
  )
);

const renderStatusPill = (status: ProjectDevelopmentStatus) => (
  <Tag tone={statusToneMap[status]} dot pulseDot={status === 'Live'}>
    {status}
  </Tag>
);

const ProjectLinksBar: React.FC<{
  repositoryUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  previewAvailable: boolean;
  previewNote?: string;
  onOpenBrief: () => void;
}> = ({ repositoryUrl, liveUrl, liveLabel, previewAvailable, previewNote, onOpenBrief }) => (
  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-line">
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
      <span>Open Overview</span>
      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
    </Button>

    {repositoryUrl && (
      <a
        href={repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => sounds.playNavClick()}
        onMouseEnter={() => sounds.playNavHover()}
        className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-xl bg-surface-elevated border border-line-strong hover:border-accent-border text-ink hover:text-accent font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
        <span>View Repository</span>
      </a>
    )}

    {previewAvailable && liveUrl ? (
      <TextLink
        href={liveUrl}
        external
        onClick={() => sounds.playNavClick()}
        onMouseEnter={() => sounds.playNavHover()}
        className="min-h-[44px] px-1 text-xs font-mono text-[var(--color-success)]"
      >
        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{liveLabel || 'Live Preview'}</span>
      </TextLink>
    ) : (
      <span
        title={previewNote || 'No public preview link is listed'}
        className="min-h-[44px] px-3 inline-flex items-center gap-1.5 rounded-xl bg-surface-subtle border border-line text-xs font-mono text-ink-muted"
      >
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Preview Coming Soon</span>
      </span>
    )}
  </div>
);

export const Work: React.FC<WorkProps> = ({
  onSelectProject,
  externalFilter,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [techFilter, setTechFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectDevelopmentStatus>('All');
  const [sourceScope, setSourceScope] = useState<SourceScope>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [appliedRevision, setAppliedRevision] = useState<number>(0);
  const { failedSrcs, markFailed } = useFailedImages();

  if (externalFilter && externalFilter.revision !== appliedRevision) {
    setAppliedRevision(externalFilter.revision);
    setCategoryFilter(externalFilter.category);
    setTechFilter(externalFilter.technology);
    setSearchQuery('');
    setStatusFilter('All');
    setSourceScope('all');
  }

  const availableTechnologies = useMemo(() => {
    const counts = new Map<string, number>();
    for (const project of allProjects) {
      for (const tech of project.technologies) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, []);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'All' ||
    techFilter !== 'All' ||
    statusFilter !== 'All' ||
    sourceScope !== 'all' ||
    sortBy !== 'featured';

  const handleClearFilters = () => {
    sounds.playNavClick();
    setSearchQuery('');
    setCategoryFilter('All');
    setTechFilter('All');
    setStatusFilter('All');
    setSourceScope('all');
    setSortBy('featured');
  };

  const handleFilterByTechChip = (tech: string) => {
    setTechFilter(tech);
    const el = document.getElementById('project-library');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = allProjects.filter((project) => {
      if (categoryFilter !== 'All' && project.category !== categoryFilter) {
        return false;
      }
      if (techFilter !== 'All' && !project.technologies.includes(techFilter)) {
        return false;
      }
      if (statusFilter !== 'All' && project.status !== statusFilter) {
        return false;
      }
      if (sourceScope === 'github-only' && project.entryKind !== 'github-repo') {
        return false;
      }
      if (sourceScope === 'non-repo' && project.entryKind === 'github-repo') {
        return false;
      }
      if (
        sourceScope !== 'all' &&
        sourceScope !== 'github-only' &&
        sourceScope !== 'non-repo' &&
        project.sourceOwner !== sourceScope
      ) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        project.name,
        project.tagline,
        project.description,
        project.category,
        project.status,
        project.sourceOwner ?? '',
        project.repoFullName ?? '',
        ...project.technologies,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recent') {
      sorted.sort((a, b) => {
        const at = a.pushedAt ? Date.parse(a.pushedAt) : 0;
        const bt = b.pushedAt ? Date.parse(b.pushedAt) : 0;
        if (bt !== at) return bt - at;
        return Number(a.index) - Number(b.index);
      });
    } else if (sortBy === 'live-first') {
      sorted.sort((a, b) => {
        if (a.previewAvailable !== b.previewAvailable) {
          return a.previewAvailable ? -1 : 1;
        }
        return Number(a.index) - Number(b.index);
      });
    } else {
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return Number(a.index) - Number(b.index);
      });
    }
    return sorted;
  }, [searchQuery, categoryFilter, techFilter, statusFilter, sourceScope, sortBy]);

  const partitionedProjects = useMemo(
    () =>
      partitionByImage(
        filteredProjects,
        (project) => project.thumbnail || project.image,
        failedSrcs
      ),
    [filteredProjects, failedSrcs]
  );

  const orderedFeaturedEntries = useMemo(
    () =>
      partitionByImage(
        featuredWorkEntries,
        (entry) => entry.image,
        failedSrcs
      ).combined,
    [failedSrcs]
  );

  const selectClassName =
    'min-h-[44px] w-full px-3 py-2 rounded-xl bg-surface border border-line-strong text-xs font-mono text-ink focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 transition-colors cursor-pointer';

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
        {hasUsableImage(entry.image, failedSrcs) && (
          <button
            type="button"
            onClick={() => {
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }}
            aria-label={`Open architecture overview for ${entry.title}`}
            className="lg:col-span-7 rounded-2xl border border-line hover:border-accent-border editorial-image-reveal cursor-pointer min-h-[240px] sm:min-h-[340px] relative overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <img
              src={entry.image}
              alt={entry.imageAlt}
              loading="lazy"
              decoding="async"
              width={800}
              height={480}
              onError={() => markFailed(entry.image)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </button>
        )}

        <div className={`${hasUsableImage(entry.image, failedSrcs) ? 'lg:col-span-5' : 'lg:col-span-12'} flex flex-col justify-between gap-5`}>
          <Card variant="default" className="p-6 flex-1 flex flex-col justify-between gap-4">
            <div>
              <div className="font-mono text-xs tracking-[0.18em] uppercase text-accent font-medium mb-2">
                IMPLEMENTATION SCOPE
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {entry.identityCaption || entry.subtitle}
              </p>
            </div>
            {entry.repoFullName && (
              <div className="pt-4 border-t border-line font-mono text-xs text-ink-muted break-all">
                <span className="text-ink-secondary">SOURCE REPO: </span>
                {entry.repoFullName}
              </div>
            )}
          </Card>

          <Card variant="elevated" className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg border border-accent-border bg-accent-soft flex items-center justify-center shrink-0">
              <span className="font-mono text-sm font-semibold text-accent">{entry.index}</span>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                PREVIEW STATUS
              </div>
              <p className="text-xs sm:text-sm text-ink mt-0.5 leading-snug">
                {entry.previewAvailable ? 'Preview link available' : 'No hosted preview'}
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
        repositoryUrl={entry.repositoryUrl}
        liveUrl={entry.liveUrl}
        liveLabel={entry.liveLabel}
        previewAvailable={entry.previewAvailable}
        previewNote={entry.previewNote}
        onOpenBrief={() => onSelectProject(entry.modalProject)}
      />
    </article>
  );

  const renderSpreadTwo = (entry: FeaturedWorkEntry) => (
    <article key={entry.id} className="group py-12 sm:py-16 border-b border-line text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className={`${hasUsableImage(entry.image, failedSrcs) ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-6`}>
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
            repositoryUrl={entry.repositoryUrl}
            liveUrl={entry.liveUrl}
            liveLabel={entry.liveLabel}
            previewAvailable={entry.previewAvailable}
            previewNote={entry.previewNote}
            onOpenBrief={() => onSelectProject(entry.modalProject)}
          />
        </div>

        {hasUsableImage(entry.image, failedSrcs) && (
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => {
                sounds.playButtonClick();
                onSelectProject(entry.modalProject);
              }}
              aria-label={`Open overview for ${entry.title}`}
              className="w-full rounded-2xl border border-line hover:border-accent-border editorial-image-reveal cursor-pointer aspect-[16/10] relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <img
                src={entry.image}
                alt={entry.imageAlt}
                loading="lazy"
                decoding="async"
                width={800}
                height={500}
                onError={() => markFailed(entry.image)}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </button>
          </div>
        )}
      </div>
    </article>
  );

  const renderSpreadThree = (entry: FeaturedWorkEntry) => {
    const isPortraitPrimary = entry.image.includes('literate-guacamole');
    return (
      <article key={entry.id} className="group py-12 sm:py-16 border-b border-line text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {hasUsableImage(entry.image, failedSrcs) && (
            <div className="lg:col-span-6 order-2 lg:order-1">
              <button
                type="button"
                onClick={() => {
                  sounds.playButtonClick();
                  onSelectProject(entry.modalProject);
                }}
                aria-label={`Open overview for ${entry.title}`}
                className="w-full rounded-2xl border border-line hover:border-accent-border editorial-image-reveal cursor-pointer aspect-[4/4] sm:aspect-[5/4] max-w-[540px] relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <img
                  src={entry.image}
                  alt={entry.imageAlt}
                  loading="lazy"
                  decoding="async"
                  width={540}
                  height={432}
                  onError={() => markFailed(entry.image)}
                  className={`absolute inset-0 w-full h-full object-cover ${
                    isPortraitPrimary ? 'object-top' : 'object-center'
                  }`}
                />
              </button>
            </div>
          )}

          <div className={`${hasUsableImage(entry.image, failedSrcs) ? 'lg:col-span-6' : 'lg:col-span-12'} order-1 lg:order-2 space-y-6`}>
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
              repositoryUrl={entry.repositoryUrl}
              liveUrl={entry.liveUrl}
              liveLabel={entry.liveLabel}
              previewAvailable={entry.previewAvailable}
              previewNote={entry.previewNote}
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
          index="03"
          label="PROJECTS"
          titlePrefix="Featured builds and"
          titleEmphasis="complete project library."
        subtitle="A curated directory of public repositories, live properties, prototypes, and early concepts. Each entry is marked by stage and links to its source where available."
          rightMeta={
            <span className="font-mono text-xs text-ink-muted tracking-wider uppercase">
              {featuredWorkEntries.length} Featured · {githubRepoProjects.length} Public Repos ·{' '}
              {allProjects.length} Entries
            </span>
          }
        />

        {/* Part 1: Featured Case Studies */}
        <div>
          {orderedFeaturedEntries.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 40}>
              {entry.layoutVariant === 'spread-1'
                ? renderSpreadOne(entry)
                : entry.layoutVariant === 'spread-2'
                  ? renderSpreadTwo(entry)
                  : renderSpreadThree(entry)}
            </Reveal>
          ))}
        </div>

        {/* Part 2: Complete Project Library */}
        <div id="project-library" className="pt-16 sm:pt-20 scroll-mt-24 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block">
                COMPLETE PROJECT LIBRARY
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                Projects, repositories &amp;{' '}
                <span className="font-serif italic font-normal text-ink-secondary">
                  portfolio initiatives
                </span>
              </h3>
              <p className="text-xs font-mono text-ink-muted">
                Includes live work, development projects, prototypes, and concepts.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by source scope">
              {(
                [
                  { id: 'all', label: `All (${allProjects.length})` },
                  { id: 'github-only', label: `Public Repos (${githubRepoProjects.length})` },
                  {
                    id: 'non-repo',
                    label: `Properties & Concepts (${allProjects.length - githubRepoProjects.length})`,
                  },
                ] as const
              ).map((tab) => {
                const active = sourceScope === tab.id;
                return (
                  <Button
                    key={tab.id}
                    size="sm"
                    variant={active ? 'secondary' : 'ghost'}
                    aria-pressed={active}
                    onClick={() => {
                      sounds.playNavClick();
                      setSourceScope(tab.id);
                    }}
                    className={`font-mono text-xs ${
                      active
                        ? 'border-accent-border bg-accent-soft text-ink'
                        : 'border border-line text-ink-muted'
                    }`}
                  >
                    {tab.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Interactive Search & Multi-Filter Control Surface */}
          <Card variant="default" className="p-4 sm:p-5 mb-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 xl:grid-cols-12 gap-3 items-center">
              {/* Live Search */}
              <div className="sm:col-span-3 xl:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="project-search" className="sr-only">
                  Search projects by name, description, owner, or technology
                </label>
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects, repos, tech..."
                  className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-xl bg-surface-elevated border border-line-strong text-sm text-ink placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg inline-flex items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Technology Dropdown */}
              <div className="sm:col-span-1 xl:col-span-2">
                <label htmlFor="filter-tech" className="sr-only">
                  Filter by technology
                </label>
                <select
                  id="filter-tech"
                  value={techFilter}
                  onChange={(e) => {
                    sounds.playNavClick();
                    setTechFilter(e.target.value);
                  }}
                  className={selectClassName}
                >
                  <option value="All">Tech: All</option>
                  {availableTechnologies.map((tech) => (
                    <option key={tech.name} value={tech.name}>
                      {tech.name} ({tech.count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Dropdown */}
              <div className="sm:col-span-1 xl:col-span-2">
                <label htmlFor="filter-status" className="sr-only">
                  Filter by development status
                </label>
                <select
                  id="filter-status"
                  value={statusFilter}
                  onChange={(e) => {
                    sounds.playNavClick();
                    setStatusFilter(e.target.value as 'All' | ProjectDevelopmentStatus);
                  }}
                  className={selectClassName}
                >
                  <option value="All">Status: All</option>
                  {PROJECT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort Dropdown */}
              <div className="sm:col-span-1 xl:col-span-3">
                <label htmlFor="sort-projects" className="sr-only">
                  Sort projects
                </label>
                <select
                  id="sort-projects"
                  value={sortBy}
                  onChange={(e) => {
                    sounds.playNavClick();
                    setSortBy(e.target.value as SortOption);
                  }}
                  className={selectClassName}
                >
                  <option value="featured">Sort: Featured First</option>
                  <option value="live-first">Sort: Live Preview First</option>
                  <option value="recent">Sort: Recently Updated</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                </select>
              </div>
            </div>

            {/* Category Filter Chips + Account Filter */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-3 border-t border-line">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter projects by category"
              >
                {(['All', ...PROJECT_CATEGORIES] as const).map((cat) => {
                  const isActive = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        sounds.playNavClick();
                        setCategoryFilter(cat);
                      }}
                      className={`min-h-[36px] px-3 py-1 rounded-lg font-mono text-xs border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? 'border-accent-border bg-accent-soft text-ink font-medium'
                          : 'border-line bg-surface-subtle text-ink-muted hover:text-ink hover:border-line-strong'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <span
                  aria-live="polite"
                  className="font-mono text-xs text-ink-secondary whitespace-nowrap"
                >
                  Showing {filteredProjects.length} of {allProjects.length}
                </span>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="min-h-[36px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft text-accent text-xs font-mono hover:bg-accent-strong hover:text-on-accent transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>
            </div>

            {/* Source Owner Quick Chips */}
            <div
              className="flex flex-wrap items-center gap-2 pt-3 border-t border-line"
              role="group"
              aria-label="Filter by GitHub source account"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mr-1">
                GitHub Source:
              </span>
              {sourceOwners.map((owner) => {
                  const countInLibrary = githubRepoProjects.filter(
                    (p) => p.sourceOwner === owner
                  ).length;
                  const isActive = sourceScope === owner;
                  return (
                    <button
                      key={owner}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        sounds.playNavClick();
                        setSourceScope((prev) => (prev === owner ? 'all' : owner));
                      }}
                      className={`min-h-[32px] px-2.5 py-0.5 rounded-md font-mono text-xs border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isActive
                          ? 'border-accent-border bg-accent-soft text-accent'
                          : 'border-line bg-surface-elevated text-ink-muted hover:text-ink'
                      }`}
                    >
                      {owner} ({countInLibrary})
                    </button>
                  );
                })}
            </div>
          </Card>

          {/* Project Grids: items with valid images first, compact text-only items afterwards */}
          {filteredProjects.length > 0 ? (
            <div className="space-y-8">
              {partitionedProjects.withImages.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {partitionedProjects.withImages.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      variant="full"
                      onSelect={onSelectProject}
                      onFilterTech={handleFilterByTechChip}
                    />
                  ))}
                </div>
              )}

              {partitionedProjects.withoutImages.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {partitionedProjects.withoutImages.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      variant="full"
                      onSelect={onSelectProject}
                      onFilterTech={handleFilterByTechChip}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Card variant="default" className="p-10 sm:p-14 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-accent-soft border border-accent-border mx-auto flex items-center justify-center">
                <Search className="w-5 h-5 text-accent" aria-hidden="true" />
              </div>
              <h4 className="text-xl font-semibold text-ink">
                No matching projects found
              </h4>
              <p className="text-sm text-ink-secondary max-w-md mx-auto">
                No projects match your current search and filters. Reset them to view all {allProjects.length} entries, including {githubRepoProjects.length} public repositories.
              </p>
              <div className="pt-2">
                <Button variant="primary" size="sm" onClick={handleClearFilters}>
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Clear All Filters</span>
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};
