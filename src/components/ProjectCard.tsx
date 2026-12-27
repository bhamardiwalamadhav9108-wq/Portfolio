import React from 'react';
import type { Project, ProjectDevelopmentStatus } from '../data/projects';
import { hasUsableImage, useFailedImages } from '../utils/imageSorting';
import { sounds } from '../utils/soundEffects';
import { GitHubIcon } from './Icons';
import { Card, Tag, type TagTone } from './ui';
import { ArrowUpRight, Clock, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  onFilterTech?: (tech: string) => void;
  variant?: 'featured' | 'full';
}

const statusToneMap: Record<ProjectDevelopmentStatus, TagTone> = {
  Live: 'success',
  'In Development': 'info',
  Prototype: 'accent',
  Concept: 'neutral',
  Placeholder: 'warning',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  onFilterTech,
  variant = 'full',
}) => {
  const { failedSrcs, markFailed } = useFailedImages();
  const handleSelect = () => {
    sounds.playButtonClick();
    onSelect(project);
  };

  const visualSrc = project.thumbnail || project.image;
  const showImage = hasUsableImage(visualSrc, failedSrcs);
  const isPortraitImage = visualSrc.includes('literate-guacamole');
  const imageAlt = project.imageAlt || `${project.name} — ${project.tagline}`;
  const destinationUrl = project.repositoryUrl || (project.previewAvailable ? project.previewUrl : undefined);

  // -------------------------------------------------------------------------
  // Type B — Compact text-only card (NO image, NO placeholder, NO empty box)
  // Entire card is clickable via a single semantic <a> or <button>.
  // -------------------------------------------------------------------------
  if (!showImage) {
    const inner = (
      <>
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`${
              variant === 'featured' ? 'text-sm' : 'text-base sm:text-lg'
            } font-bold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug`}
          >
            {project.name}
          </h3>
          {destinationUrl ? (
            <ExternalLink
              className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-[var(--duration-fast)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          ) : (
            <ArrowUpRight
              className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-[var(--duration-fast)] shrink-0 mt-0.5"
              aria-hidden="true"
            />
          )}
        </div>

        <p
          className={`${
            variant === 'featured' ? 'text-xs line-clamp-2' : 'text-sm line-clamp-3'
          } text-ink-secondary leading-relaxed`}
        >
          {variant === 'featured'
            ? project.shortDescription || project.description
            : project.description}
        </p>
      </>
    );

    const cardClasses =
      'group flex flex-col justify-between gap-2.5 h-full rounded-xl bg-surface border border-line hover:border-accent-border shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] p-5 text-left transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer';

    if (destinationUrl) {
      return (
        <a
          href={destinationUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sounds.playButtonClick()}
          onMouseEnter={() => sounds.playCardHover()}
          aria-label={`Open ${project.name} (${project.repositoryUrl ? 'GitHub repository' : 'live website'})`}
          className={cardClasses}
        >
          {inner}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={handleSelect}
        onMouseEnter={() => sounds.playCardHover()}
        className={cardClasses}
      >
        {inner}
      </button>
    );
  }

  // -------------------------------------------------------------------------
  // Type A — Existing image-based card design (featured variant)
  // -------------------------------------------------------------------------
  if (variant === 'featured') {
    return (
      <Card
        as="article"
        variant="interactive"
        onMouseEnter={() => sounds.playCardHover()}
        className="group relative flex flex-col h-full rounded-xl overflow-hidden text-left focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent hover:-translate-y-0.5"
      >
        <div className="relative w-full aspect-[16/8] overflow-hidden bg-surface-elevated border-b border-line">
          <img
            src={visualSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            width={400}
            height={200}
            onError={() => markFailed(visualSrc)}
            className={`w-full h-full object-cover ${
              isPortraitImage ? 'object-top' : 'object-center'
            } transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-105`}
          />
        </div>

        <div className="p-3.5 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-bold tracking-tight text-ink leading-snug">
                <button
                  type="button"
                  onClick={handleSelect}
                  className="text-left cursor-pointer focus:outline-none after:absolute after:inset-0"
                >
                  {project.name}
                </button>
              </h3>
              <ArrowUpRight
                className="w-4 h-4 text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-[var(--duration-fast)] shrink-0"
                aria-hidden="true"
              />
            </div>

            <p className="text-xs text-ink-muted leading-relaxed mt-1 line-clamp-2">
              {project.shortDescription || project.description}
            </p>
          </div>
        </div>
      </Card>
    );
  }

  // -------------------------------------------------------------------------
  // Type A — Existing image-based card design (full library variant)
  // -------------------------------------------------------------------------
  return (
    <Card
      as="article"
      variant="interactive"
      onMouseEnter={() => sounds.playCardHover()}
      className="group relative flex flex-col h-full overflow-hidden hover:-translate-y-0.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
    >
      <button
        type="button"
        onClick={handleSelect}
        aria-label={`Inspect details for ${project.name}`}
        className="relative w-full aspect-[16/9] overflow-hidden bg-surface-elevated border-b border-line text-left cursor-pointer focus-visible:outline-none"
      >
        <img
          src={visualSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          width={640}
          height={360}
          onError={() => markFailed(visualSrc)}
          className={`w-full h-full object-cover ${
            isPortraitImage ? 'object-top' : 'object-center'
          } transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]`}
        />
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Tag tone="neutral" className="max-w-full truncate">
            {project.category}
          </Tag>
          <Tag
            tone={statusToneMap[project.status]}
            dot
            pulseDot={project.status === 'Live'}
          >
            {project.status}
          </Tag>
        </div>

        <div className="mb-2">
          <h3 className="text-lg font-bold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
            <button
              type="button"
              onClick={handleSelect}
              className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
            >
              {project.name}
            </button>
          </h3>
          <p className="text-xs font-mono text-ink-muted mt-1 truncate">
            {project.repoFullName
              ? `${project.repoFullName}${project.isFork ? ' · Fork' : ''}`
              : project.entryKind === 'live-property'
                ? 'Live Web Property (No Public Repo)'
                : project.entryKind === 'internal-build'
                  ? 'Internal Build (No Public Repo)'
                  : 'Conceptual Framework'}
          </p>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technology Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech) =>
            onFilterTech ? (
              <button
                key={tech}
                type="button"
                onClick={() => {
                  sounds.playNavClick();
                  onFilterTech(tech);
                }}
                className="text-xs font-mono px-2 py-0.5 rounded bg-surface-elevated text-ink-muted border border-line hover:border-accent-border hover:text-accent transition-colors cursor-pointer"
                title={`Filter by ${tech}`}
              >
                {tech}
              </button>
            ) : (
              <span
                key={tech}
                className="text-xs font-mono px-2 py-0.5 rounded bg-surface-elevated text-ink-muted border border-line"
              >
                {tech}
              </span>
            )
          )}
          {project.technologies.length > 4 && (
            <span className="text-xs font-mono px-1.5 py-0.5 text-accent">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Actions Footer */}
        <div className="mt-auto pt-3.5 border-t border-line space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {project.repositoryUrl ? (
              <a
                href={project.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                aria-label={`View GitHub repository for ${project.name}`}
                className="flex-auto min-h-[40px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-surface-elevated hover:bg-accent-soft text-ink hover:text-accent border border-line-strong hover:border-accent-border text-xs font-mono font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <GitHubIcon className="w-3.5 h-3.5 shrink-0" />
                <span>View Repo</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleSelect}
                className="flex-auto min-h-[40px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-surface-elevated hover:bg-accent-soft text-ink hover:text-accent border border-line-strong hover:border-accent-border text-xs font-mono font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Open Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>
            )}

            {project.previewAvailable && project.previewUrl ? (
              <a
                href={project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                aria-label={`Open live preview for ${project.name}`}
                className="flex-auto min-h-[40px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--color-success-soft)] hover:bg-accent-strong text-[var(--color-success)] hover:text-on-accent border border-[var(--color-success-border)] hover:border-transparent text-xs font-mono font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Live Preview</span>
              </a>
            ) : (
              <span
                title={project.previewNote || 'No live frontend preview available yet'}
                className="flex-auto min-h-[40px] px-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-surface-subtle text-ink-muted border border-line text-xs font-mono whitespace-nowrap select-none"
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Preview Coming Soon</span>
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <span className="text-ink-muted truncate">
              {project.isFork && project.forkParent
                ? `Fork of ${project.forkParent}`
                : project.previewAvailable
                  ? 'Preview available'
                  : project.previewNote
                    ? project.previewNote.split(';')[0]
                    : project.status}
            </span>
            <button
              type="button"
              onClick={handleSelect}
              className="text-accent hover:text-accent-hover inline-flex items-center gap-0.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
            >
              <span>Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};
