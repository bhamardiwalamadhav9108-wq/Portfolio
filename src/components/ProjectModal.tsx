import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../styles/editorial.css';
import type { ProjectDevelopmentStatus } from '../data/projects';
import type { ShowcaseDetailContent, ShowcaseProject } from '../data/editorialContent';
import { sounds } from '../utils/soundEffects';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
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

const getStatusStyle = (status: ProjectDevelopmentStatus) => {
  switch (status) {
    case 'Live':
      return {
        dotClass: 'bg-[#34D399]',
        badgeClass: 'text-[#34D399] bg-[#34D399]/10 border-[#34D399]/35',
      };
    case 'In Development':
      return {
        dotClass: 'bg-[#38BDF8]',
        badgeClass: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/35',
      };
    case 'Prototype':
      return {
        dotClass: 'bg-[#A66BFF]',
        badgeClass: 'text-[#A66BFF] bg-[#A66BFF]/10 border-[#A66BFF]/35',
      };
    case 'Concept':
    default:
      return {
        dotClass: 'bg-[#B8B8C8]',
        badgeClass: 'text-[#B8B8C8] bg-white/[0.04] border-white/20',
      };
  }
};

function buildFallbackShowcase(project: ShowcaseProject, projectIndex: number): ShowcaseDetailContent {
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
      const delay = reduced ? 0 : 280;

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
            document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
          }
        } else {
          previousFocusRef.current?.focus();
        }
      }, delay);
    },
    [clearPendingCloseTimer, onClose, onReturnToWork]
  );

  // Sync focus, history state, and scroll position when project opens or changes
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
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(raf);
  }, [project, clearPendingCloseTimer]);

  // Handle browser Back button closing the showcase gracefully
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
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [onSelectProject]
  );

  // Body scroll lock & keyboard shortcuts (Escape, ArrowLeft, ArrowRight)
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
  const statusStyle = getStatusStyle(project.status);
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
      className={`editorial-showcase-backdrop ${isClosing ? 'is-closing' : ''} fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden bg-[#050810]/[0.98] backdrop-blur-2xl`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#A66BFF]/[0.08] via-[#347DFF]/[0.04] to-transparent"
      />

      {/* Sticky Editorial Top Bar */}
      <header className="sticky top-0 z-20 bg-[#050810]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => {
                sounds.playNavClick();
                finalizeClose(true);
              }}
              onMouseEnter={() => sounds.playNavHover()}
              className="inline-flex items-center gap-2 text-xs font-mono text-[#B8B8C8] hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#A66BFF]" />
              <span>Return to Work</span>
            </button>

            <span className="hidden sm:inline text-white/15">|</span>

            <div className="hidden sm:flex items-center gap-2 min-w-0 font-mono text-xs">
              <span className="text-[#A66BFF]">{detail.projectNumber}</span>
              <span className="text-white/25">/</span>
              <span className="text-[#F5F2FF] truncate">{project.name}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <div className="hidden md:flex items-center gap-1.5 mr-2">
                <button
                  type="button"
                  onClick={() => handleNavigateProject(prevProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  aria-label="Previous project"
                  className="p-2 rounded-lg border border-white/10 text-[#B8B8C8] hover:text-white hover:border-[#A66BFF]/50 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigateProject(nextProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  aria-label="Next project"
                  className="p-2 rounded-lg border border-white/10 text-[#B8B8C8] hover:text-white hover:border-[#A66BFF]/50 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                sounds.playButtonClick();
                finalizeClose(false);
              }}
              onMouseEnter={() => sounds.playNavHover()}
              aria-label="Close project modal"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#080D1B] border border-white/15 text-xs font-mono text-[#F5F2FF] hover:border-[#A66BFF] hover:text-white transition-colors focus:outline-none focus:ring-1 focus:ring-[#A66BFF] cursor-pointer"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Editorial Showcase Container */}
      <div className="editorial-showcase-surface relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-20 sm:pt-16 sm:pb-28 text-left">
        {/* A. PROJECT HEADER */}
        <section className="pb-14 sm:pb-20 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs tracking-[0.22em] text-[#A66BFF]">
              PROJECT {detail.projectNumber}
            </span>
            <span className="text-white/20">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#B8B8C8]">
              {project.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border ${statusStyle.badgeClass}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dotClass}`} />
              {project.status}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end mb-10 sm:mb-14">
            <div className="lg:col-span-7 space-y-3">
              <h2
                id="modal-project-title"
                className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.03em] text-[#F5F2FF] leading-[1.06]"
              >
                {project.name}
              </h2>
              <p className="font-serif italic text-xl sm:text-2xl text-[#A66BFF]">
                {detail.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 pl-4 sm:pl-5 border-l border-[#A66BFF]/50">
              <p className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed">
                {detail.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {externalUrl ? (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playButtonClick()}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-95 transition-opacity shadow-[0_0_24px_rgba(166,107,255,0.28)]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono text-[#B8B8C8] bg-[#080D1B] border border-white/10">
                    <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>{detail.statusNote || `${project.status} — Local / Internal Build`}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Prominent Hero Visual */}
          <div className="rounded-2xl border border-white/[0.1] overflow-hidden editorial-placeholder-frame aspect-[16/10] max-h-[560px] w-full flex flex-col justify-between p-5 sm:p-8 relative">
            {project.image ? (
              <>
                <img
                  src={project.image}
                  alt={project.imageAlt || project.name}
                  className={`absolute inset-0 w-full h-full ${
                    isPortraitHero ? 'object-cover object-top' : 'object-cover object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050810]/35 via-transparent to-[#050810]/30" />
              </>
            ) : null}

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A66BFF] bg-[#050810]/85 px-3 py-1 rounded border border-white/10">
                PROJECT VISUAL
              </span>
              <span className="font-mono text-[11px] text-[#B8B8C8] bg-[#050810]/80 px-2.5 py-1 rounded border border-white/10">
                {detail.projectNumber} · {project.category}
              </span>
            </div>

            {!project.image && (
              <div className="relative z-10 mt-auto pt-12">
                <p className="font-serif italic text-xl sm:text-2xl text-[#F5F2FF]">
                  {project.name}
                </p>
                <p className="font-mono text-xs text-[#B8B8C8] mt-1">
                  {project.tagline}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* B. OVERVIEW */}
        <section className="py-14 sm:py-20 border-b border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block">
              01 / OVERVIEW
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2FF] tracking-tight">
              {detail.overviewHeading}
            </h3>
          </div>

          <div className="lg:col-span-8 space-y-5">
            {detail.overviewParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm sm:text-base lg:text-[17px] text-[#B8B8C8] leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* C. PROJECT CONTEXT */}
        <section className="py-14 sm:py-20 border-b border-white/[0.08]">
          <div className="flex items-center gap-4 mb-10">
            <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#347DFF] shrink-0">
              02 / PROJECT CONTEXT
            </span>
            <div className="editorial-hairline flex-1" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2FF] tracking-tight">
                {detail.contextHeading}
              </h3>
              <blockquote className="pl-4 sm:pl-5 border-l-2 border-[#A66BFF]/60 font-serif italic text-lg sm:text-xl text-[#F5F2FF] leading-relaxed">
                “{detail.contextLead}”
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {detail.contextParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* D. APPROACH */}
        <section className="py-14 sm:py-20 border-b border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mb-12 items-end">
            <div className="lg:col-span-6 space-y-2">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block">
                03 / APPROACH
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2FF] tracking-tight">
                {detail.approachHeading}
              </h3>
            </div>
            <p className="lg:col-span-6 text-sm sm:text-base text-[#B8B8C8] leading-relaxed">
              {detail.approachIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.1] border-y border-white/[0.1]">
            {detail.approachPillars.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`py-8 lg:py-10 ${
                  idx === 0 ? 'lg:pr-10' : idx === 1 ? 'lg:px-10' : 'lg:pl-10'
                }`}
              >
                <span className="font-mono text-xs tracking-[0.2em] text-[#A66BFF] block mb-3">
                  {pillar.index}
                </span>
                <h4 className="text-lg sm:text-xl font-semibold text-[#F5F2FF] mb-2.5">
                  {pillar.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          {project.technologies.length > 0 && (
            <div className="pt-8 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#8E92A8] mr-2">
                Technologies &amp; Stack:
              </span>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-[#080D1B] border border-white/[0.08] text-[#B8B8C8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* E. VISUAL SHOWCASE */}
        {hasGallery && detail.galleryItems && (
          <section className="py-14 sm:py-20 border-b border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#347DFF] block mb-2">
                  04 / VISUAL SHOWCASE
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2FF] tracking-tight">
                  {detail.galleryHeading || 'Visual Showcase'}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#8E92A8]">
                Visual Overview
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {detail.galleryItems.map((item, idx) => {
                const total = detail.galleryItems!.length;
                const spanClass =
                  total === 1
                    ? 'lg:col-span-12 min-h-[280px] sm:min-h-[400px]'
                    : idx === 0
                      ? 'lg:col-span-7 min-h-[260px] sm:min-h-[360px]'
                      : idx === 1
                        ? 'lg:col-span-5 min-h-[260px] sm:min-h-[360px]'
                        : 'lg:col-span-12 min-h-[240px] sm:min-h-[320px]';

                const isPortrait = Boolean(item.src?.includes('literate-guacamole'));

                return (
                  <figure
                    key={item.label}
                    className={`${spanClass} rounded-2xl border border-white/[0.09] editorial-placeholder-frame overflow-hidden flex flex-col justify-between p-6 relative`}
                  >
                    {item.src ? (
                      <>
                        <img
                          src={item.src}
                          alt={item.label}
                          className={`absolute inset-0 w-full h-full object-cover ${
                            isPortrait ? 'object-top' : 'object-center'
                          } opacity-90`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/90 via-[#050810]/20 to-transparent" />
                      </>
                    ) : null}

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A66BFF] bg-[#050810]/85 px-2.5 py-1 rounded border border-white/10">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-[#B8B8C8] bg-[#050810]/75 px-2 py-0.5 rounded">
                        0{idx + 1}
                      </span>
                    </div>

                    <figcaption className="relative z-10 mt-auto pt-12">
                      <p className="text-xs sm:text-sm text-[#E2E8F0] max-w-xl">
                        {item.caption}
                      </p>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </section>
        )}

        {/* F. ADDITIONAL NOTES + G. EXTERNAL LINK BAR */}
        <section className="py-14 sm:py-20 border-b border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block">
                {additionalSectionNum} / ADDITIONAL NOTES
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#F5F2FF] tracking-tight">
                {detail.additionalHeading}
              </h3>
              <p className="font-serif italic text-lg sm:text-xl text-[#B8B8C8] leading-relaxed">
                {detail.additionalQuote}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4">
                {detail.additionalNotes.map((note, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-[#B8B8C8] leading-relaxed"
                  >
                    {note}
                  </p>
                ))}
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block">
                    {externalUrl ? 'LIVE DEPLOYMENT' : 'PROJECT STAGE'}
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-[#F5F2FF] mt-1 block break-all">
                    {externalUrl || detail.statusNote || `${project.status} — Internal Build`}
                  </span>
                </div>

                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => sounds.playButtonClick()}
                    onMouseEnter={() => sounds.playNavHover()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-95 transition-opacity shrink-0"
                  >
                    <span>{externalLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* H. PROJECT NAVIGATION */}
        <nav aria-label="Project showcase navigation" className="pt-12 sm:pt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex justify-start">
              {prevProject ? (
                <button
                  type="button"
                  onClick={() => handleNavigateProject(prevProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="group text-left cursor-pointer space-y-1.5 py-2"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E92A8] group-hover:text-[#A66BFF] transition-colors">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    <span>Previous Project</span>
                  </span>
                  <div className="text-base sm:text-lg font-medium text-[#F5F2FF] group-hover:text-white transition-colors">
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
              <button
                type="button"
                onClick={() => {
                  sounds.playButtonClick();
                  finalizeClose(true);
                }}
                onMouseEnter={() => sounds.playNavHover()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-mono text-[#F5F2FF] bg-[#080D1B] border border-[#A66BFF]/40 hover:border-[#A66BFF] hover:bg-[#A66BFF]/10 transition-all cursor-pointer"
              >
                <span>Return to Work</span>
              </button>
            </div>

            <div className="flex md:justify-end">
              {nextProject ? (
                <button
                  type="button"
                  onClick={() => handleNavigateProject(nextProject)}
                  onMouseEnter={() => sounds.playNavHover()}
                  className="group text-left md:text-right cursor-pointer space-y-1.5 py-2"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8E92A8] group-hover:text-[#A66BFF] transition-colors">
                    <span>Next Project</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="text-base sm:text-lg font-medium text-[#F5F2FF] group-hover:text-white transition-colors">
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
