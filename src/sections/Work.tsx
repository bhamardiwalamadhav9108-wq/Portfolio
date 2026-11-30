import React, { useState } from 'react';
import '../styles/editorial.css';
import type { Project, ProjectCategory, ProjectDevelopmentStatus } from '../data/projects';
import {
  featuredWorkEntries,
  secondaryWorkEntries,
  type FeaturedWorkEntry,
  type SecondaryWorkEntry,
} from '../data/editorialContent';
import { Reveal } from '../components/editorial/Reveal';
import { SectionIntro } from '../components/editorial/SectionIntro';
import { GitHubIcon } from '../components/Icons';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

interface WorkProps {
  onSelectProject: (project: Project) => void;
}

const statusToneMap: Record<ProjectDevelopmentStatus, string> = {
  Live: 'text-[#34D399] border-[#34D399]/35 bg-[#34D399]/10',
  'Active Prototype': 'text-[#A66BFF] border-[#A66BFF]/35 bg-[#A66BFF]/10',
  'In Development': 'text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10',
  'Research & Concept': 'text-[#B8B8C8] border-white/20 bg-white/[0.04]',
  'Archived / Reference': 'text-[#8E92A8] border-white/15 bg-white/[0.02]',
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
  liveUrl: string;
  liveLabel: string;
  repoUrl: string;
  repoLabel: string;
  onOpenBrief: () => void;
}> = ({ liveUrl, liveLabel, repoUrl, repoLabel, onOpenBrief }) => (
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
      <span>Open Case Brief</span>
      <ArrowUpRight className="w-3.5 h-3.5" />
    </button>

    <a
      href={liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => sounds.playNavClick()}
      onMouseEnter={() => sounds.playNavHover()}
      className="editorial-link text-xs font-mono text-[#B8B8C8] hover:text-white transition-colors"
    >
      <ExternalLink className="w-3.5 h-3.5 text-[#347DFF]" />
      <span>{liveLabel}</span>
    </a>

    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => sounds.playNavClick()}
      onMouseEnter={() => sounds.playNavHover()}
      className="editorial-link text-xs font-mono text-[#B8B8C8] hover:text-white transition-colors"
    >
      <GitHubIcon className="w-3.5 h-3.5 text-[#A66BFF]" />
      <span>{repoLabel}</span>
    </a>
  </div>
);

export const Work: React.FC<WorkProps> = ({ onSelectProject }) => {
  const [indexFilter, setIndexFilter] = useState<'All' | ProjectCategory>('All');

  const secondaryCategories: Array<'All' | ProjectCategory> = [
    'All',
    'AI & Automation',
    'Business & Ventures',
    'Research & Experimentation',
  ];

  const filteredSecondary =
    indexFilter === 'All'
      ? secondaryWorkEntries
      : secondaryWorkEntries.filter((item) => item.category === indexFilter);

  const renderVitalisSpread = (entry: FeaturedWorkEntry) => (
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
          aria-label={`Inspect ${entry.title} workstation visual`}
          className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#080D1B]/70 editorial-image-reveal cursor-pointer"
        >
          <img
            src={entry.primaryVisual}
            alt={entry.primaryVisualAlt}
            loading="lazy"
            className="w-full h-full min-h-[240px] sm:min-h-[340px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/70 via-transparent to-transparent pointer-events-none" />
          <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F2FF]/80 bg-[#050810]/75 backdrop-blur-sm px-2.5 py-1 rounded border border-white/10">
            Mission Workstation Concept
          </span>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          {entry.secondaryVisual && (
            <div className="flex-1 rounded-2xl border border-white/[0.08] bg-[#080D1B]/70 editorial-image-reveal">
              <img
                src={entry.secondaryVisual}
                alt={entry.secondaryVisualAlt || entry.title}
                loading="lazy"
                className="w-full h-full min-h-[180px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050810]/65 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2FF]/80 bg-[#050810]/75 backdrop-blur-sm px-2.5 py-1 rounded border border-white/10">
                Telemetry UI Study
              </span>
            </div>
          )}

          {entry.emblemVisual && (
            <div className="rounded-2xl border border-white/[0.08] bg-[#080D1B]/50 p-4 flex items-center gap-4">
              <img
                src={entry.emblemVisual}
                alt="Project VITALIS emblem"
                loading="lazy"
                className="w-20 h-14 sm:w-24 sm:h-16 rounded-lg object-cover border border-white/10 shrink-0"
              />
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#00F0FF]">
                  PROJECT IDENTITY
                </div>
                <p className="text-xs text-[#B8B8C8] mt-1 leading-relaxed">
                  Conceptual identity exploring human endurance and calm signal hierarchy in extreme environments.
                </p>
              </div>
            </div>
          )}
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
        repoUrl={entry.repoUrl}
        repoLabel={entry.repoLabel}
        onOpenBrief={() => onSelectProject(entry.modalProject)}
      />
    </article>
  );

  const renderSwaflibsSpread = (entry: FeaturedWorkEntry) => (
    <article key={entry.id} className="group py-14 sm:py-18 border-b border-white/[0.08] text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Narrative Column */}
        <div className="lg:col-span-5 space-y-6">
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
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#347DFF] block mb-1.5">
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
            repoUrl={entry.repoUrl}
            repoLabel={entry.repoLabel}
            onOpenBrief={() => onSelectProject(entry.modalProject)}
          />
        </div>

        {/* Right Procedural Blueprint Visual */}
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
            aria-label={`Inspect ${entry.title} procedural character visual`}
            className="rounded-2xl border border-[#347DFF]/25 bg-[#080D1B]/75 editorial-image-reveal cursor-pointer aspect-[4/3]"
          >
            <img
              src={entry.primaryVisual}
              alt={entry.primaryVisualAlt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#38BDF8] bg-[#050810]/80 px-2.5 py-1 rounded border border-[#347DFF]/30">
              Procedural Vector System
            </span>
          </div>
        </div>
      </div>
    </article>
  );

  const renderKnotiqueSpread = (entry: FeaturedWorkEntry) => (
    <article key={entry.id} className="group py-14 sm:py-18 border-b border-white/[0.08] text-left">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Editorial Craft Visual Composition */}
        <div className="lg:col-span-6 order-2 lg:order-1">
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
              aria-label={`Inspect ${entry.title} bouquet visual`}
              className="col-span-8 rounded-2xl border border-white/[0.1] bg-[#080D1B] editorial-image-reveal cursor-pointer aspect-[3/4]"
            >
              <img
                src={entry.primaryVisual}
                alt={entry.primaryVisualAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {entry.secondaryVisual && (
              <div className="col-span-4 space-y-3">
                <div className="rounded-xl border border-white/[0.1] bg-[#080D1B] editorial-image-reveal aspect-[4/3]">
                  <img
                    src={entry.secondaryVisual}
                    alt={entry.secondaryVisualAlt || entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-mono text-[10px] leading-relaxed text-[#8E92A8] uppercase tracking-wider">
                  Surat · Handcrafted Florals &amp; Made-to-Order Pieces
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Narrative Column */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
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
            repoUrl={entry.repoUrl}
            repoLabel={entry.repoLabel}
            onOpenBrief={() => onSelectProject(entry.modalProject)}
          />
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="work"
      className="editorial-section relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionIntro
          index="02"
          label="WORK"
          titlePrefix="Ideas, experiments and"
          titleEmphasis="things I've built."
          subtitle="Selected initiatives across human-centered exploration, creative software, and made-to-order commerce—followed by a compact index of supporting systems."
          rightMeta={
            <span className="font-mono text-[11px] text-[#8E92A8] tracking-wider uppercase">
              3 Featured · {secondaryWorkEntries.length} Indexed
            </span>
          }
        />

        {/* Featured Asymmetric Spreads */}
        <div>
          {featuredWorkEntries.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 60}>
              {entry.layoutVariant === 'vitalis'
                ? renderVitalisSpread(entry)
                : entry.layoutVariant === 'swaflibs'
                  ? renderSwaflibsSpread(entry)
                  : renderKnotiqueSpread(entry)}
            </Reveal>
          ))}
        </div>

        {/* Curated Compact Secondary Project Index */}
        <Reveal delayMs={80}>
          <div className="pt-16 sm:pt-20 text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#A66BFF] block mb-1">
                  COMPACT PROJECT INDEX
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F2FF] tracking-tight">
                  Supporting explorations &amp;{' '}
                  <span className="font-serif italic font-normal text-[#B8B8C8]">
                    working models
                  </span>
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {secondaryCategories.map((cat) => {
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

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {filteredSecondary.map((item: SecondaryWorkEntry) => (
                <div
                  key={item.id}
                  onMouseEnter={() => sounds.playCardHover()}
                  className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center group"
                >
                  {/* Visual + Title */}
                  <div className="lg:col-span-4 flex items-center gap-4">
                    <div className="w-16 h-12 rounded-lg overflow-hidden border border-white/10 bg-[#080D1B] shrink-0">
                      <img
                        src={item.visual}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] font-mono text-[#8E92A8]">
                        <span className="text-[#A66BFF]">{item.index}</span>
                        <span>·</span>
                        <span className="truncate">{item.category}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-semibold text-[#F5F2FF] group-hover:text-white transition-colors truncate">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  {/* Summary & Contribution */}
                  <div className="lg:col-span-5 space-y-1">
                    <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                      {item.summary}
                    </p>
                    <p className="text-[11px] font-mono text-[#8E92A8]">
                      Contribution: {item.contribution}
                    </p>
                  </div>

                  {/* Status + Links */}
                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end justify-between gap-3">
                    {renderStatusPill(item.status)}

                    <div className="flex items-center gap-4">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Example preview URL for ${item.title}`}
                        onClick={() => sounds.playNavClick()}
                        className="text-xs font-mono text-[#8E92A8] hover:text-white transition-colors inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[#347DFF]" />
                        <span>Demo</span>
                      </a>

                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Example GitHub repository for ${item.title}`}
                        onClick={() => sounds.playNavClick()}
                        className="text-xs font-mono text-[#8E92A8] hover:text-white transition-colors inline-flex items-center gap-1"
                      >
                        <GitHubIcon className="w-3.5 h-3.5 text-[#A66BFF]" />
                        <span>Repo</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          sounds.playButtonClick();
                          onSelectProject(item.modalProject);
                        }}
                        className="editorial-link text-xs font-mono text-[#A66BFF] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Brief</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
