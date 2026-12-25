import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../styles/editorial.css';
import type { ProjectDevelopmentStatus } from '../data/projects';
import type { ShowcaseDetailContent, ShowcaseProject } from '../data/editorialContent';
import { sounds } from '../utils/soundEffects';
import { Button, ButtonLink, Tag, type TagTone } from './ui';
import { GitHubIcon } from './Icons';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Layers,
  X,
} from 'lucide-react';

interface ProjectModalProps {
  project: ShowcaseProject | null;
  projects?: ShowcaseProject[];
  onSelectProject?: (project: ShowcaseProject) => void;
  onReturnToWork?: () => void;
  onClose: () => void;
}

const statusToneMap: Record<ProjectDevelopmentStatus, TagTone> = {
  Live: 'success',
  'In Development': 'info',
  Prototype: 'accent',
  Concept: 'neutral',
};

function buildFallbackShowcase(
  project: ShowcaseProject,
  projectIndex: number
): ShowcaseDetailContent {
  const num = String(projectIndex >= 0 ? projectIndex + 1 : 1).padStart(2, '0');
  const liveUrl = project.liveDeployment?.url;

  return {
    projectNumber: num,
    subtitle: project.tagline,
    shortDescription: project.description,
    overviewHeading: 'Project Overview',
    overviewParagraphs: [project.description],
    contextHeading: 'Problem & Opportunity',
    contextLead: project.caseStudy?.challenge || project.problemOrOpportunity,
    contextParagraphs: [
      project.caseStudy?.solution || project.contribution,
    ].filter(Boolean),
    approachHeading: 'Approach & Scope',
    approachIntro: project.contribution,
    approachPillars: (project.caseStudy?.keyHighlights || []).map((item, idx) => ({
      index: String(idx + 1).padStart(2, '0'),
      title: `Key Focus ${idx + 1}`,
      body: item,
    })),
    galleryHeading: 'Visual Overview',
    galleryItems: [
      {
        label: project.name,
        caption: project.imageAlt || project.tagline,
        aspect: 'wide',
        src: project.image || undefined,
      },
    ],
    additionalHeading: 'Current Status & Notes',
    additionalQuote: `“${project.tagline}”`,
    additionalNotes: [
      project.caseStudy?.sustainabilityAspect ||
        `Current stage: ${project.status} under ${project.category}.`,
    ],
    externalLink: liveUrl ? { url: liveUrl, label: `Visit ${project.name}` } : null,
    statusNote: liveUrl ? undefined : `Stage: ${project.status} (No public URL)`,
  };
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  projects = [],
  onSelectProject,
  onReturnToWork,
  onClose,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const pushedHistoryRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const [isClosing, setIsClosing] = useState(false);

  const clearPendingCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const finalizeClose = useCallback(
    (scrollToWorkAfter: boolean) => {
      clearPendingCloseTimer();
      setIsClosing(true);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = reduced ? 0 : 250;

      if (pushedHistoryRef.current && window.history.state?.projectShowcaseId) {
        pushedHistoryRef.current = false;
        window.history.back();
      }

      closeTimerRef.current = window.setTimeout(() => {
        setIsClosing(false);
        onClose();

        if (scrollToWorkAfter) {
          if (onReturnToWork) {
            onReturnToWork();
          } else {
            document
              .querySelector('#work')
              ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
          }
        } else {
          previousFocusRef.current?.focus();
        }
      }, delay);
    },
    [clearPendingCloseTimer, onClose, onReturnToWork]
  );

  useEffect(() => {
    if (!project) return undefined;

    clearPendingCloseTimer();
    if (!pushedHistoryRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      window.history.pushState({ projectShowcaseId: project.id }, '');
      pushedHistoryRef.current = true;
    } else {
      window.history.replaceState({ projectShowcaseId: project.id }, '');
    }

    const raf = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollContainerRef.current?.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth',
      });
    });

    return () => window.cancelAnimationFrame(raf);
  }, [project, clearPendingCloseTimer]);

  useEffect(() => {
    const handlePopState = () => {
      if (pushedHistoryRef.current) {
        pushedHistoryRef.current = false;
        setIsClosing(true);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        clearPendingCloseTimer();
        closeTimerRef.current = window.setTimeout(() => {
          setIsClosing(false);
          onClose();
          previousFocusRef.current?.focus();
        }, reduced ? 0 : 240);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [clearPendingCloseTimer, onClose]);

  const activeList = projects.length > 0 ? projects : project ? [project] : [];
  const currentIndex = project ? activeList.findIndex((p) => p.id === project.id) : -1;
  const hasMultiple = activeList.length > 1 && currentIndex !== -1 && Boolean(onSelectProject);

  const prevProject = hasMultiple
    ? activeList[(currentIndex - 1 + activeList.length) % activeList.length]
    : null;
  const nextProject = hasMultiple
    ? activeList[(currentIndex + 1) % activeList.length]
    : null;

  const handleNavigateProject = useCallback(
    (target: ShowcaseProject | null) => {
      if (!target || !onSelectProject) return;
      sounds.playNavClick();
      setIsClosing(false);
      onSelectProject(target);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollContainerRef.current?.scrollTo({
        top: 0,
        behavior: reduced ? 'auto' : 'smooth',
      });
    },
    [onSelectProject]
  );

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sounds.playButtonClick();
        finalizeClose(false);
      } else if (e.key === 'ArrowLeft' && prevProject) {
        e.preventDefault();
        handleNavigateProject(prevProject);
      } else if (e.key === 'ArrowRight' && nextProject) {
        e.preventDefault();
        handleNavigateProject(nextProject);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, finalizeClose, prevProject, nextProject, handleNavigateProject]);

  if (!project) return null;

  const detail =
    project.showcase ??
    buildFallbackShowcase(project, currentIndex >= 0 ? currentIndex : 0);
  const externalUrl = detail.externalLink?.url || project.liveDeployment?.url;
  const externalLabel = detail.externalLink?.label || `Visit ${project.name}`;
  const isPortraitHero = project.image.includes('literate-guacamole');

  const hasGallery = Boolean(detail.galleryItems && detail.galleryItems.length > 0);
  const additionalSectionNum = hasGallery ? '05' : '04';

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className={`editorial-showcase-backdrop ${isClosing ? 'is-closing' : ''} fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-[var(--bg-overlay)]`}
    >
      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-20 bg-[var(--bg-header-scrolled)] border-b border-line">
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                sounds.playNavClick();
                finalizeClose(true);
              }}
              onMouseEnter={() => sounds.playNavHover()}
              className="font-mono text-xs px-2 shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Return to Work</span>
            </Button>

            <span className="hidden sm:inline text-ink-muted">|</span>

            <div className="hidden sm:flex items-center gap-2 min-w-0 font-mono text-xs">
              <span className="text-accent font-semibold">{detail.projectNumber}</span>
              <span className="text-ink-muted">/</span>
              <span className="text-ink truncate">{project.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <div className="hidden md:flex items-center gap-1.5 mr-2">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => handleNavigateProject(prevProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  aria-label="Previous project"
                  className="px-2.5"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => handleNavigateProject(nextProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  aria-label="Next project"
                  className="px-2.5"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            )}

            <Button
              ref={closeButtonRef}
              size="sm"
              variant="secondary"
              onClick={() => {
                sounds.playButtonClick();
                finalizeClose(false);
              }}
              onMouseEnter={() => sounds.playNavHover()}
              aria-label="Close project modal"
              className="font-mono text-xs"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Showcase Container */}
      <div className="editorial-showcase-surface relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 pt-10 pb-20 sm:pt-14 sm:pb-24 text-left">
        {/* A. PROJECT HEADER */}
        <section className="pb-12 sm:pb-16 border-b border-line">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.2em] text-accent font-semibold">
              PROJECT {detail.projectNumber}
            </span>
            <span className="text-ink-muted">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-secondary">
              {project.category}
            </span>
            <Tag tone={statusToneMap[project.status]} dot pulseDot={project.status === 'Live'}>
              {project.status}
            </Tag>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10 sm:mb-12">
            <div className="lg:col-span-7 space-y-3">
              <h2
                id="modal-project-title"
                className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-ink leading-[1.06]"
              >
                {project.name}
              </h2>
              <p className="font-serif italic text-xl sm:text-2xl text-accent">
                {detail.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 pl-4 sm:pl-5 border-l-2 border-accent-border">
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {detail.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {externalUrl ? (
                  <ButtonLink href={externalUrl} external variant="primary" size="md" onClick={() => sounds.playButtonClick()}>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </ButtonLink>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono text-ink-secondary bg-surface border border-line">
                    <Layers className="w-4 h-4 text-[var(--color-info)]" aria-hidden="true" />
                    <span>{detail.statusNote || `${project.status} — Local / Internal Build`}</span>
                  </span>
                )}
                {project.repoUrl && project.repoUrl !== externalUrl && (
                  <ButtonLink href={project.repoUrl} external variant="secondary" size="md" onClick={() => sounds.playButtonClick()}>
                    <GitHubIcon className="w-4 h-4 text-accent" />
                    <span>View on GitHub</span>
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>

          {/* Clean Visual Frame (No overlapping text badges over graphic) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4 font-mono text-xs text-ink-muted">
              <span className="text-accent uppercase tracking-[0.18em]">PROJECT VISUAL</span>
              <span>
                {detail.projectNumber} · {project.category}
              </span>
            </div>
            <div className="rounded-2xl border border-line overflow-hidden editorial-placeholder-frame aspect-[16/10] max-h-[560px] w-full relative">
              {project.image && (
                <img
                  src={project.image}
                  alt={project.imageAlt || project.name}
                  width={1200}
                  height={750}
                  className={`w-full h-full object-cover ${
                    isPortraitHero ? 'object-top' : 'object-center'
                  }`}
                />
              )}
            </div>
          </div>
        </section>

        {/* B. STRUCTURED 8-PART CASE STUDY (Featured Systems) OR CLASSIC EDITORIAL SECTIONS */}
        {project.caseStudyDetail ? (
          <section className="py-12 sm:py-16 border-b border-line space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block mb-1">
                  STRUCTURED CASE STUDY
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                  8-Part Engineering &amp; Product Breakdown
                </h3>
              </div>
              <Tag tone="accent" dot>{project.caseStudyDetail.statusLabel}</Tag>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-surface border border-line space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-success)] font-semibold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Implemented / Documented</span>
                </div>
                <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                  {project.caseStudyDetail.implementedScope.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-surface border border-line space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-warning)] font-semibold">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Planned / Pending Evidence</span>
                </div>
                <ul className="space-y-2 text-sm text-ink-secondary leading-relaxed">
                  {project.caseStudyDetail.plannedScope.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[var(--color-warning)] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                ['01 / Problem', project.caseStudyDetail.problem],
                ['02 / Vision', project.caseStudyDetail.vision],
                ['03 / Personal Contribution', project.caseStudyDetail.personalContribution],
                ['04 / Architecture', project.caseStudyDetail.architecture],
                ['05 / Stack Rationale', project.caseStudyDetail.stackRationale],
                ['06 / Challenges', project.caseStudyDetail.challenges],
                ['07 / Validation Evidence', project.caseStudyDetail.validationEvidence],
                ['08 / Results & Future Direction', project.caseStudyDetail.resultsAndFutureDirection],
              ].map(([title, body]) => (
                <div key={title} className="p-5 rounded-xl bg-surface border border-line space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent font-semibold">
                    {title}
                  </h4>
                  <p className="text-sm text-ink-secondary leading-relaxed">{body}</p>
                </div>
              ))}
            </div>

            {project.technologies.length > 0 && (
              <div className="pt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink-muted mr-2">
                  Technologies &amp; Stack:
                </span>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-line text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </section>
        ) : (
        <>
        <section className="py-12 sm:py-16 border-b border-line grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block">
              01 / OVERVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {detail.overviewHeading}
            </h3>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {detail.overviewParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-base lg:text-[17px] text-ink-secondary leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* C. PROJECT CONTEXT */}
        <section className="py-12 sm:py-16 border-b border-line">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-info)] shrink-0">
              02 / PROJECT CONTEXT
            </span>
            <div className="editorial-hairline flex-1" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {detail.contextHeading}
              </h3>
              <blockquote className="pl-4 sm:pl-5 border-l-2 border-accent-border font-serif italic text-lg sm:text-xl text-ink leading-relaxed">
                “{detail.contextLead}”
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {detail.contextParagraphs.map((paragraph, index) => (
                <p key={index} className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* D. APPROACH */}
        <section className="py-12 sm:py-16 border-b border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-12 items-end">
            <div className="lg:col-span-6 space-y-2">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block">
                03 / APPROACH
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {detail.approachHeading}
              </h3>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
              {detail.approachIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-line border-y border-line">
            {detail.approachPillars.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`py-8 lg:py-10 ${
                  idx === 0 ? 'lg:pr-10' : idx === 1 ? 'lg:px-10' : 'lg:pl-10'
                }`}
              >
                <span className="font-mono text-xs tracking-[0.2em] text-accent block mb-3 font-semibold">
                  {pillar.index}
                </span>
                <h4 className="text-lg sm:text-xl font-semibold text-ink mb-2.5">
                  {pillar.title}
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>

          {project.technologies.length > 0 && (
            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted mr-2">
                Technologies &amp; Stack:
              </span>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-surface border border-line text-ink-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* E. VISUAL SHOWCASE */}
        {hasGallery && detail.galleryItems && (
          <section className="py-12 sm:py-16 border-b border-line">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
              <div>
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-info)] block mb-2">
                  04 / VISUAL SHOWCASE
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                  {detail.galleryHeading || 'Visual Showcase'}
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-muted">Visual Overview</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {detail.galleryItems.map((item, idx) => {
                const total = detail.galleryItems!.length;
                const spanClass =
                  total === 1
                    ? 'lg:col-span-12'
                    : idx === 0
                      ? 'lg:col-span-7'
                      : idx === 1
                        ? 'lg:col-span-5'
                        : 'lg:col-span-12';

                const isPortrait = Boolean(item.src?.includes('literate-guacamole'));

                return (
                  <figure key={item.label} className={`${spanClass} space-y-2.5`}>
                    <div className="rounded-2xl border border-line editorial-placeholder-frame overflow-hidden aspect-[16/10] relative">
                      {item.src && (
                        <img
                          src={item.src}
                          alt={item.label}
                          loading="lazy"
                          decoding="async"
                          width={800}
                          height={500}
                          className={`w-full h-full object-cover ${
                            isPortrait ? 'object-top' : 'object-center'
                          }`}
                        />
                      )}
                    </div>
                    <figcaption className="flex items-baseline justify-between gap-4 px-1">
                      <span className="text-sm text-ink-secondary">{item.caption}</span>
                      <span className="font-mono text-xs text-accent shrink-0">
                        0{idx + 1} · {item.label}
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* F. ADDITIONAL NOTES + G. EXTERNAL LINK BAR */}
        <section className="py-12 sm:py-16 border-b border-line">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent block">
                {additionalSectionNum} / ADDITIONAL NOTES
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {detail.additionalHeading}
              </h3>
              <p className="font-serif italic text-lg sm:text-xl text-ink-secondary leading-relaxed">
                {detail.additionalQuote}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                {detail.additionalNotes.map((note, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                    {note}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted block">
                    {externalUrl ? 'LIVE DEPLOYMENT' : 'PROJECT STAGE'}
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-ink mt-1 block break-all">
                    {externalUrl || detail.statusNote || `${project.status} — Internal Build`}
                  </span>
                </div>

                {externalUrl && (
                  <ButtonLink
                    href={externalUrl}
                    external
                    variant="primary"
                    size="md"
                    onClick={() => sounds.playButtonClick()}
                    className="shrink-0"
                  >
                    <span>{externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </section>
        </>
        )}

        {/* H. PROJECT NAVIGATION */}
        <nav aria-label="Project showcase navigation" className="pt-12 sm:pt-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex justify-start">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => handleNavigateProject(prevProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="group min-h-[44px] text-left cursor-pointer space-y-1.5 py-2 px-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted group-hover:text-accent transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                    <span>Previous Project</span>
                  </span>
                  <div className="text-base sm:text-lg font-medium text-ink">
                    {prevProject.showcase?.projectNumber
                      ? `${prevProject.showcase.projectNumber} · `
                      : ''}
                    {prevProject.name}
                  </div>
                </button>
              ) : (
                <div />
              )}
            </div>

            <div className="flex md:justify-center">
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  sounds.playButtonClick();
                  finalizeClose(true);
                }}
                onMouseEnter={() => sounds.playNavHover()}
                className="font-mono text-xs"
              >
                <span>Return to Work</span>
              </Button>
            </div>

            <div className="flex md:justify-end">
              {nextProject ? (
                <button
                  type="button"
                  onClick={() => handleNavigateProject(nextProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="group min-h-[44px] text-left md:text-right cursor-pointer space-y-1.5 py-2 px-1 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted group-hover:text-accent transition-colors">
                    <span>Next Project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <div className="text-base sm:text-lg font-medium text-ink">
                    {nextProject.showcase?.projectNumber
                      ? `${nextProject.showcase.projectNumber} · `
                      : ''}
                    {nextProject.name}
                  </div>
                </button>
              ) : (
                <div />
              )}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};
