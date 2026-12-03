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
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';

interface WorkProps {
  onSelectProject: (project: ShowcaseProject) => void;
}

const statusToneMap: Record<ProjectDevelopmentStatus, string> = {
  Live: 'text-[#34D399] border-[#34D399]/35 bg-[#34D399]/10',
  'In Development': 'text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10',
  Prototype: 'text-[#A66BFF] border-[#A66BFF]/35 bg-[#A66BFF]/10',
  Concept: 'text-[#B8B8C8] border-white/20 bg-white/[0.04]',
};

const renderStatusPill = (status: ProjectDevelopmentStatus) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono tracking-wider border ${statusToneMap[status]}`}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-current" />
    {status}
  </span>
);

const ProjectLinksBar: React.FC<{
  liveUrl?: string;
  liveLabel?: string;
  statusNote?: string;
  onOpenBrief: () => void;
}> = ({ liveUrl, liveLabel, statusNote, onOpenBrief }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-white/[0.08]">
    <button
      type="button"
      onClick={() => {
        sounds.playButtonClick();
        onOpenBrief();
      }}
      onMouseEnter={() => sounds.playNavHover()}
      className="editorial-link text-xs sm:text-sm font-mono text-[#F5F2FF] hover:text-[#A66BFF] transition-colors cursor-pointer"
    >
      <span>Open Project Overview</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>

    {liveUrl ? (
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => sounds.playNavClick()}
        onMouseEnter={() => sounds.playNavHover()}
        className="editorial-link text-xs font-mono text-[#B8B8C8] hover:text-white transition-colors"
      >
        <ExternalLink className="w-3.5 h-3.5 text-[#347DFF]" />
        <span>{liveLabel || 'Visit Live Site'}</span>
      </a>
    ) : (
      statusNote && (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8E92A8]">
          <Layers className="w-3.5 h-3.5 text-[#38BDF8]/80" />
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
    <article key={entry.id} className="group py-14 sm:py-18 border-b border-white/[0.08] text-left">
      {/* Header Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono text-xs text-[#A66BFF] tracking-[0.2em]">
              {entry.index}
            </span>
            <span className="text-white/20">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#8E92A8]">
              {entry.category}
            </span>
            {renderStatusPill(entry.status)}
          </div>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2FF]">
            {entry.title}
          </h3>
          <p className="font-serif italic text-lg sm:text-xl text-[#B8B8C8] mt-1">
            {entry.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {entry.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded border border-white/[0.08] text-[#8E92A8]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Distinct Asymmetric Dual Visual Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
        <div
          onClick={() => {
            sounds.playButtonClick();
            onSelectProject(entry.modalProject);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }
          }}
          aria-label={`Open overview for ${entry.title}`}
          className="lg:col-span-7 rounded-2xl border border-white/[0.08] editorial-placeholder-frame editorial-image-reveal cursor-pointer min-h-[260px] sm:min-h-[360px] flex flex-col justify-between p-6 transition-colors hover:border-[#A66BFF]/45 relative overflow-hidden"
        >
          <img
            src={entry.image}
            alt={entry.imageAlt}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/85 via-[#050810]/20 to-transparent" />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8] bg-[#050810]/80 backdrop-blur-sm px-2.5 py-1 rounded border border-white/10">
              {entry.index} // ARCHITECTURE
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#F5F2FF] bg-[#050810]/70 rounded-full p-0.5" />
          </div>

          <span className="relative z-10 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2FF] bg-[#050810]/85 backdrop-blur-sm px-3 py-1.5 rounded border border-white/15">
            Inspect Pipeline Details
          </span>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div
            onClick={() => {
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sounds.playButtonClick();
                onSelectProject(entry.modalProject);
              }
            }}
            aria-label={`Open topology view for ${entry.title}`}
            className="flex-1 rounded-2xl border border-white/[0.08] editorial-placeholder-frame editorial-image-reveal cursor-pointer min-h-[200px] flex flex-col justify-between p-5 transition-colors hover:border-[#A66BFF]/45 relative overflow-hidden"
          >
            {entry.secondaryImage && (
              <>
                <img
                  src={entry.secondaryImage}
                  alt={entry.secondaryLabel || entry.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/85 via-[#050810]/20 to-transparent" />
              </>
            )}
            <span className="relative z-10 self-start font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2FF] bg-[#050810]/80 px-2.5 py-1 rounded border border-white/10">
              WORKFLOW VIEW
            </span>
            <span className="relative z-10 font-mono text-xs text-[#E2E8F0]">
              {entry.secondaryLabel || 'Sequential Agent Roles'}
            </span>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#080D1B]/65 p-4 flex items-center gap-4">
            <div className="w-16 h-14 rounded-lg border border-[#38BDF8]/30 bg-[#050810] flex items-center justify-center shrink-0">
              <span className="font-mono text-sm font-semibold text-[#38BDF8]">{entry.index}</span>
            </div>
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#38BDF8]">
                IMPLEMENTATION SCOPE
              </div>
              <p className="text-xs text-[#B8B8C8] mt-1 leading-relaxed">
                {entry.identityCaption || entry.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Part Editorial Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-2">
            OVERVIEW
          </span>
          <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
            {entry.overview}
          </p>
        </div>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-2">
            PROBLEM / OPPORTUNITY
          </span>
          <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
            {entry.problemOrOpportunity}
          </p>
        </div>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A66BFF] block mb-2">
            MY CONTRIBUTION
          </span>
          <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
            {entry.contribution}
          </p>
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
    <article key={entry.id} className="group py-14 sm:py-18 border-b border-white/[0.08] text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Narrative Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#A66BFF] tracking-[0.2em]">
              {entry.index}
            </span>
            <span className="text-white/20">/</span>
            <span className="font-mono text-xs uppercase tracking-wider text-[#8E92A8]">
              {entry.category}
            </span>
            {renderStatusPill(entry.status)}
          </div>

          <div>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2FF]">
              {entry.title}
            </h3>
            <p className="font-serif italic text-lg sm:text-xl text-[#B8B8C8] mt-1">
              {entry.subtitle}
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-white/[0.08]">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-1.5">
                OVERVIEW
              </span>
              <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                {entry.overview}
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-1.5">
                PROBLEM / OPPORTUNITY
              </span>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                {entry.problemOrOpportunity}
              </p>
            </div>

            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A66BFF] block mb-1.5">
                MY CONTRIBUTION
              </span>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                {entry.contribution}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {entry.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2.5 py-1 rounded border border-white/[0.08] text-[#8E92A8]"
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

        {/* Right Visual Stage */}
        <div className="lg:col-span-7">
          <div
            onClick={() => {
              sounds.playButtonClick();
              onSelectProject(entry.modalProject);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sounds.playButtonClick();
                onSelectProject(entry.modalProject);
              }
            }}
            aria-label={`Open overview for ${entry.title}`}
            className="rounded-2xl border border-[#A66BFF]/25 editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[16/10] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#A66BFF]/55 relative overflow-hidden"
          >
            <img
              src={entry.image}
              alt={entry.imageAlt}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/80 via-transparent to-[#050810]/30" />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A66BFF] bg-[#050810]/85 backdrop-blur-sm px-2.5 py-1 rounded border border-[#A66BFF]/30">
                {entry.category}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#F5F2FF]" />
            </div>

            <span className="relative z-10 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2FF] bg-[#050810]/85 backdrop-blur-sm px-3 py-1.5 rounded border border-white/15">
              Click to Explore Project
            </span>
          </div>
        </div>
      </div>
    </article>
  );

  const renderSpreadThree = (entry: FeaturedWorkEntry) => {
    const isPortraitPrimary = entry.image.includes('literate-guacamole');
    return (
      <article key={entry.id} className="group py-14 sm:py-18 border-b border-white/[0.08] text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            {entry.secondaryImage ? (
              <div className="grid grid-cols-12 gap-4 items-end">
                <div
                  onClick={() => {
                    sounds.playButtonClick();
                    onSelectProject(entry.modalProject);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      sounds.playButtonClick();
                      onSelectProject(entry.modalProject);
                    }
                  }}
                  aria-label={`Open overview for ${entry.title}`}
                  className="col-span-8 rounded-2xl border border-white/[0.1] editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[3/4] p-5 sm:p-6 flex flex-col justify-between transition-colors hover:border-[#347DFF]/50 relative overflow-hidden"
                >
                  <img
                    src={entry.image}
                    alt={entry.imageAlt}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover ${
                      isPortraitPrimary ? 'object-top' : 'object-center'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/85 via-transparent to-[#050810]/30" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#347DFF] bg-[#050810]/80 px-2 py-0.5 rounded border border-white/10">
                      {entry.index}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#F5F2FF]" />
                  </div>

                  <span className="relative z-10 self-start font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2FF] bg-[#050810]/85 px-2.5 py-1 rounded border border-white/15">
                    Open Overview
                  </span>
                </div>

                <div className="col-span-4 space-y-3">
                  <div
                    onClick={() => {
                      sounds.playButtonClick();
                      onSelectProject(entry.modalProject);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        sounds.playButtonClick();
                        onSelectProject(entry.modalProject);
                      }
                    }}
                    aria-label={`Open lookbook detail for ${entry.title}`}
                    className="rounded-xl border border-white/[0.1] editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[4/3] p-3 flex items-end relative overflow-hidden"
                  >
                    <img
                      src={entry.secondaryImage}
                      alt={entry.secondaryLabel || entry.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/80 via-transparent to-transparent" />
                    <span className="relative z-10 font-mono text-[10px] text-[#F5F2FF]">
                      Lookbook
                    </span>
                  </div>
                  <p className="font-mono text-[10px] leading-relaxed text-[#8E92A8] tracking-wider">
                    {entry.identityCaption || entry.subtitle}
                  </p>
                </div>
              </div>
            ) : (
              <div
                onClick={() => {
                  sounds.playButtonClick();
                  onSelectProject(entry.modalProject);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    sounds.playButtonClick();
                    onSelectProject(entry.modalProject);
                  }
                }}
                aria-label={`Open overview for ${entry.title}`}
                className="rounded-2xl border border-white/[0.1] editorial-placeholder-frame editorial-image-reveal cursor-pointer aspect-[4/4] sm:aspect-[5/4] max-w-[540px] p-5 sm:p-6 flex flex-col justify-between transition-colors hover:border-[#347DFF]/50 relative overflow-hidden"
              >
                <img
                  src={entry.image}
                  alt={entry.imageAlt}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover ${
                    isPortraitPrimary ? 'object-top' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/80 via-transparent to-[#050810]/30" />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#347DFF] bg-[#050810]/85 px-2.5 py-1 rounded border border-white/10">
                    {entry.index}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5F2FF]" />
                </div>

                <span className="relative z-10 self-start font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2FF] bg-[#050810]/85 px-3 py-1.5 rounded border border-white/15">
                  Open Overview
                </span>
              </div>
            )}
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-[#347DFF] tracking-[0.2em]">
                {entry.index}
              </span>
              <span className="text-white/20">/</span>
              <span className="font-mono text-xs uppercase tracking-wider text-[#8E92A8]">
                {entry.category}
              </span>
              {renderStatusPill(entry.status)}
            </div>

            <div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#F5F2FF]">
                {entry.title}
              </h3>
              <p className="font-serif italic text-lg sm:text-xl text-[#B8B8C8] mt-1">
                {entry.subtitle}
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/[0.08]">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-1.5">
                  OVERVIEW
                </span>
                <p className="text-xs sm:text-sm text-[#F5F2FF] leading-relaxed">
                  {entry.overview}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8E92A8] block mb-1.5">
                  PROBLEM / OPPORTUNITY
                </span>
                <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                  {entry.problemOrOpportunity}
                </p>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A66BFF] block mb-1.5">
                  MY CONTRIBUTION
                </span>
                <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                  {entry.contribution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {entry.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 rounded border border-white/[0.08] text-[#8E92A8]"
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
      className="editorial-section relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionIntro
          index="02"
          label="WORK"
          titlePrefix="Projects, ventures and"
          titleEmphasis="systems I've built."
          subtitle="Selected software builds, live digital properties, apparel commerce, and early technical experiments—organized transparently by category and current stage."
          rightMeta={
            <span className="font-mono text-[11px] text-[#8E92A8] tracking-wider uppercase">
              {featuredWorkEntries.length} Featured · {directoryProjects.length} Directory
            </span>
          }
        />

        {/* Featured Editorial Spreads */}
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

        {/* Complete Project Directory */}
        <Reveal delayMs={80}>
          <div className="pt-16 sm:pt-20 text-left">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block mb-1">
                  COMPLETE PROJECT DIRECTORY
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F2FF] tracking-tight">
                  Ventures, web properties &amp;{' '}
                  <span className="font-serif italic font-normal text-[#B8B8C8]">
                    experiments by category
                  </span>
                </h3>
                <p className="text-xs font-mono text-[#8E92A8] mt-1">
                  {indexFilter === 'All'
                    ? `Showing ${directoryProjects.length} additional ventures & prototypes (${allProjects.length} total across categories)`
                    : `Showing all ${displayedDirectoryProjects.length} project${displayedDirectoryProjects.length === 1 ? '' : 's'} in ${indexFilter}`}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {projectCategories.map((cat) => {
                  const isActive = indexFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        sounds.playNavClick();
                        setIndexFilter(cat);
                      }}
                      onMouseEnter={() => sounds.playNavHover()}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-[#080D1B] text-[#F5F2FF] border-[#A66BFF]/60'
                          : 'bg-transparent text-[#8E92A8] border-white/[0.08] hover:text-[#F5F2FF] hover:border-white/20'
                      }`}
                    >
                      {cat}
                    </button>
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
