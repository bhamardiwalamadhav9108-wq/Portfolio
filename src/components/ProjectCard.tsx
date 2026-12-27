import React, { useState } from 'react';
import type { Project, ProjectCategory, ProjectDevelopmentStatus } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { GitHubIcon } from './Icons';
import { Card, Tag, type TagTone } from './ui';
import { ArrowUpRight, Clock, ExternalLink, FolderGit2, Globe, Lightbulb } from 'lucide-react';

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

const fallbackMotifs: Record<ProjectCategory, React.ReactNode> = {
  'Business Applications': (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="224" y="114" width="192" height="132" rx="14" />
      <path d="M224 151h192M260 151v95M320 151v95M380 151v95" />
      <path d="M245 132h45M245 174h25M245 196h25M340 174h25M340 196h25" />
    </g>
  ),
  'Web Development': (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m256 139-39 41 39 41M384 139l39 41-39 41M354 122l-32 116" />
      <path d="M228 270h184" strokeOpacity=".35" />
    </g>
  ),
  'E-commerce': (
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M249 162h147l-15 92H264zM249 162l-13-28h-28M275 163v-8a47 47 0 0 1 94 0v8" />
      <circle cx="282" cy="279" r="8" /><circle cx="365" cy="279" r="8" />
    </g>
  ),
  'Artificial Intelligence': (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M320 180 254 132m66 48 80-51m-80 51 12 83m-12-83-77 84m77-84 81 83" />
      <circle cx="320" cy="180" r="25" fill="currentColor" fillOpacity=".13" />
      <circle cx="254" cy="132" r="10" /><circle cx="400" cy="129" r="10" />
      <circle cx="332" cy="263" r="10" /><circle cx="243" cy="264" r="10" /><circle cx="401" cy="263" r="10" />
    </g>
  ),
  'Experimental Projects': (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="320" cy="187" rx="104" ry="42" transform="rotate(-24 320 187)" />
      <ellipse cx="320" cy="187" rx="104" ry="42" transform="rotate(35 320 187)" />
      <circle cx="320" cy="187" r="20" fill="currentColor" fillOpacity=".15" />
      <circle cx="226" cy="144" r="7" fill="currentColor" /><circle cx="398" cy="231" r="7" fill="currentColor" />
    </g>
  ),
};

const RepositoryThumbnailFallback: React.FC<{ project: Project }> = ({ project }) => (
  <svg
    className="block w-full h-full bg-[#080D19] text-accent transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]"
    viewBox="0 0 640 360"
    role="img"
    aria-label={`${project.name}, ${project.category} repository thumbnail illustration`}
    preserveAspectRatio="xMidYMid slice"
  >
    <rect width="640" height="360" fill="#080D19" />
    <circle cx="320" cy="176" r="190" fill={project.accentColor} fillOpacity=".07" />
    <g stroke="#8EA2C8" strokeOpacity=".07">
      <path d="M0 90h640M0 180h640M0 270h640M160 0v360M320 0v360M480 0v360" />
    </g>
    <g color={project.accentColor}>{fallbackMotifs[project.category]}</g>
    <path d="M48 304h544" stroke="#8EA2C8" strokeOpacity=".18" />
    <text x="48" y="329" fill="#F1F4FA" fontFamily="Inter, Arial, sans-serif" fontSize="17" fontWeight="600">
      {project.name.length > 31 ? `${project.name.slice(0, 29)}…` : project.name}
    </text>
    <text x="592" y="329" textAnchor="end" fill={project.accentColor} fontFamily="Consolas, monospace" fontSize="10" letterSpacing="1.2">
      {project.category.toUpperCase()}
    </text>
  </svg>
);

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  onFilterTech,
  variant = 'full',
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const handleSelect = () => {
    sounds.playButtonClick();
    onSelect(project);
  };

  const visualSrc = project.thumbnail || project.image;
  const isPortraitImage = visualSrc.includes('literate-guacamole');
  const hasVisual = (Boolean(visualSrc) && !imageFailed) || project.entryKind === 'github-repo';
  const imageAlt = project.imageAlt || `${project.name} — ${project.tagline}`;

  if (variant === 'featured') {
    return (
      <Card
        as="article"
        variant="interactive"
        onMouseEnter={() => sounds.playCardHover()}
        className="group relative flex flex-col h-full rounded-xl overflow-hidden text-left focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent hover:-translate-y-0.5"
      >
        <div className="relative w-full aspect-[16/8] overflow-hidden bg-surface-elevated border-b border-line">
          {visualSrc && !imageFailed ? (
            <img
              src={visualSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              width={400}
              height={200}
              onError={() => setImageFailed(true)}
              className={`w-full h-full object-cover ${
                isPortraitImage ? 'object-top' : 'object-center'
              } transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-105`}
            />
          ) : (
            <RepositoryThumbnailFallback project={project} />
          )}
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

  return (
    <Card
      as="article"
      variant="interactive"
      onMouseEnter={() => sounds.playCardHover()}
      className="group relative flex flex-col h-full overflow-hidden hover:-translate-y-0.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
    >
      {/* Visual Header: project artwork or a category-based repository fallback */}
      {hasVisual ? (
        <button
          type="button"
          onClick={handleSelect}
          aria-label={`Inspect details for ${project.name}`}
          className="relative w-full aspect-[16/9] overflow-hidden bg-surface-elevated border-b border-line text-left cursor-pointer focus-visible:outline-none"
        >
          {visualSrc && !imageFailed ? (
            <img
              src={visualSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              width={640}
              height={360}
              onError={() => setImageFailed(true)}
              className={`w-full h-full object-cover ${
                isPortraitImage ? 'object-top' : 'object-center'
              } transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]`}
            />
          ) : (
            <RepositoryThumbnailFallback project={project} />
          )}
        </button>
      ) : (
        <button
          type="button"
          onClick={handleSelect}
          aria-label={`Inspect details for ${project.name}`}
          className="relative w-full aspect-[16/9] editorial-placeholder-frame border-b border-line p-5 flex flex-col justify-between text-left cursor-pointer focus-visible:outline-none"
        >
          <div className="flex items-center justify-between gap-2 w-full">
            <span className="font-mono text-xs text-accent tracking-wider uppercase truncate">
              {project.entryKind === 'github-repo'
                ? project.sourceOwner || 'GitHub Repo'
                : project.entryKind === 'live-property'
                  ? 'Live Web Property'
                  : 'Initiative'}
            </span>
            {project.entryKind === 'github-repo' ? (
              <FolderGit2 className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            ) : project.entryKind === 'live-property' ? (
              <Globe className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            ) : (
              <Lightbulb className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            )}
          </div>

          <div className="space-y-1">
            <div className="font-mono text-sm font-semibold text-ink truncate">
              {project.repoFullName || project.name}
            </div>
            <div className="font-mono text-xs text-ink-muted">
              {project.status === 'Placeholder'
                ? 'Initialized repository · No README yet'
                : project.category}
            </div>
          </div>
        </button>
      )}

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
