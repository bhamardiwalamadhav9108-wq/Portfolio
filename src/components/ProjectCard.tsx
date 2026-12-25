import React from 'react';
import type { Project, ProjectDevelopmentStatus } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { Card, Tag, type TagTone } from './ui';
import { GitHubIcon } from './Icons';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  variant?: 'featured' | 'full';
}

const statusToneMap: Record<ProjectDevelopmentStatus, TagTone> = {
  Live: 'success',
  'In Development': 'info',
  Prototype: 'accent',
  Concept: 'neutral',
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  variant = 'full',
}) => {
  const handleClick = () => {
    sounds.playButtonClick();
    onSelect(project);
  };

  const isPortraitImage = project.image.includes('literate-guacamole');

  if (variant === 'featured') {
    return (
      <Card
        as="article"
        variant="interactive"
        onMouseEnter={() => sounds.playCardHover()}
        className="gradient-border-card group relative flex flex-col h-full rounded-xl overflow-hidden text-left focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
      >
        <div className="relative w-full aspect-[16/8] overflow-hidden bg-surface-elevated">
          <img
            src={project.image}
            alt={project.imageAlt || project.name}
            width={400}
            height={200}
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
                  onClick={handleClick}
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
      className="gradient-border-card group relative flex flex-col overflow-hidden focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
    >
      {/* Thumbnail Area */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-elevated border-b border-line">
        <img
          src={project.image}
          alt={project.imageAlt || `${project.name} — ${project.tagline}`}
          loading="lazy"
          decoding="async"
          width={640}
          height={400}
          className={`w-full h-full object-cover ${
            isPortraitImage ? 'object-top' : 'object-center'
          } transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.03]`}
        />
      </div>

      {/* Card Content Area */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <Tag tone="neutral" dot className="max-w-full truncate">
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
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold tracking-tight text-ink group-hover:text-accent transition-colors">
              <button
                type="button"
                onClick={handleClick}
                className="text-left cursor-pointer focus:outline-none after:absolute after:inset-0"
              >
                {project.name}
              </button>
            </h3>
            <Sparkles
              className="w-4 h-4 text-accent opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
              aria-hidden="true"
            />
          </div>
          <p className="text-xs font-mono text-accent mt-1">{project.tagline}</p>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technology Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-0.5 rounded bg-surface-elevated text-ink-muted border border-line"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs font-mono px-1.5 py-0.5 text-accent">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Bottom Actions Row */}
        <div className="mt-auto pt-3.5 border-t border-line flex items-center justify-between gap-2">
          <div className="relative z-10 flex items-center gap-2 min-w-0">
            {project.liveDeployment && (
              <a
                href={project.liveDeployment.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                title={`Visit ${project.name}`}
                aria-label={`Open live website for ${project.name}`}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[var(--color-success-soft)] hover:bg-accent-soft text-[var(--color-success)] border border-[var(--color-success-border)] hover:border-accent-border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                title={`View ${project.name} source on GitHub`}
                aria-label={`View ${project.name} source repository on GitHub`}
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-surface-elevated hover:bg-accent-soft text-ink-secondary hover:text-accent border border-line hover:border-accent-border transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            )}

            <span className="text-xs font-mono text-ink-muted truncate">
              {project.liveDeployment ? project.liveDeployment.provider : project.repoUrl ? 'GitHub' : project.status}
            </span>
          </div>

          <span className="text-xs font-mono font-medium text-accent inline-flex items-center gap-1 shrink-0">
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Card>
  );
};
