import React from 'react';
import type { Project, ProjectDevelopmentStatus } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { GitHubIcon } from './Icons';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  variant?: 'featured' | 'full';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, variant = 'full' }) => {
  const handleClick = () => {
    sounds.playButtonClick();
    onSelect(project);
  };

  // Compact Featured Homepage Variant (matching Image 2)
  if (variant === 'featured') {
    return (
      <article
        onClick={handleClick}
        onMouseEnter={() => sounds.playCardHover()}
        tabIndex={0}
        role="button"
        aria-label={`View details for ${project.name}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
        className="group relative flex flex-col h-full rounded-xl bg-[#080D1B]/90 border border-[#A66BFF]/25 hover:border-[#A66BFF]/60 transition-all duration-300 overflow-hidden cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_25px_rgba(166,107,255,0.22)] focus:outline-none focus:ring-1 focus:ring-[#A66BFF] text-left"
      >
        {/* Landscape Image (~16:9 ratio) */}
        <div className="relative w-full aspect-[16/5] overflow-hidden bg-[#050810]">
          <img
            src={project.image}
            alt={project.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          {/* Subtle Bottom Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent opacity-70" />
        </div>

        {/* Compact Content Area */}
        <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between gap-1.5">
              <h3 className="text-xs sm:text-sm font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
                {project.name}
              </h3>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8E92A8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </div>

            <p className="text-[10px] sm:text-[11px] text-[#8E92A8] leading-relaxed mt-0.5 line-clamp-2">
              {project.shortDescription || project.description}
            </p>
          </div>
        </div>
      </article>
    );
  }

  // Full Directory Variant (used in Work section with all tags, status badges, & actions)
  const getStatusBadge = (status: ProjectDevelopmentStatus) => {
    switch (status) {
      case 'Live':
        return {
          dotClass: 'bg-[#10B981] animate-pulse',
          badgeClass: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30',
          label: 'Live Deployed',
        };
      case 'Active Prototype':
        return {
          dotClass: 'bg-[#A66BFF]',
          badgeClass: 'text-[#A66BFF] bg-[#A66BFF]/10 border-[#A66BFF]/30',
          label: 'Active Prototype',
        };
      case 'In Development':
        return {
          dotClass: 'bg-[#347DFF]',
          badgeClass: 'text-[#347DFF] bg-[#347DFF]/10 border-[#347DFF]/30',
          label: 'In Development',
        };
      case 'Research & Concept':
      default:
        return {
          dotClass: 'bg-[#00F0FF]',
          badgeClass: 'text-[#00F0FF] bg-[#00F0FF]/10 border-[#00F0FF]/30',
          label: 'Research & Concept',
        };
    }
  };

  const statusConfig = getStatusBadge(project.status);

  return (
    <article
      onClick={handleClick}
      onMouseEnter={() => sounds.playCardHover()}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.name}: ${project.tagline}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      className="group relative flex flex-col rounded-2xl bg-[#080D1B]/85 border border-[#A66BFF]/20 hover:border-[#A66BFF]/50 transition-all duration-300 overflow-hidden cursor-pointer shadow-[0_4px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(166,107,255,0.18)] focus:outline-none focus:ring-2 focus:ring-[#A66BFF] focus:ring-offset-2 focus:ring-offset-[#050810]"
    >
      {/* Thumbnail Area */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0a1024]">
        <img
          src={project.image}
          alt={`Visual schematic for ${project.name}`}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] group-hover:brightness-105"
        />

        {/* Delicate Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent opacity-90" />

        {/* Top Badges Row */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          {/* Category */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider text-[#F5F2FF] bg-[#050810]/80 backdrop-blur-md border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF]" />
            {project.category}
          </span>

          {/* Development Status */}
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider border backdrop-blur-md ${statusConfig.badgeClass}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotClass}`} />
            {statusConfig.label}
          </span>
        </div>

        {/* Hover Arrow Indicator */}
        <div className="absolute bottom-3.5 right-3.5 w-8 h-8 rounded-full bg-[#050810]/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F5F2FF] group-hover:text-white group-hover:border-[#A66BFF] group-hover:bg-[#A66BFF] transition-all duration-300 shadow-md">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Card Content Area */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 text-left">
        {/* Project Name & Subtitle */}
        <div className="mb-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
              {project.name}
            </h3>
            <Sparkles className="w-4 h-4 text-[#A66BFF] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
          </div>
          <p className="text-xs font-mono text-[#A66BFF] mt-1">
            {project.tagline}
          </p>
        </div>

        {/* Short Executive Description */}
        <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Technology Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-[#8E92A8] border border-white/[0.05]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 text-[#A66BFF]">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Bottom Actions Row: Direct GitHub / Live Links & Summary CTA */}
        <div className="mt-auto pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playButtonClick();
                }}
                title={`GitHub Repository: ${project.github.repoName}`}
                aria-label={`Open GitHub repository for ${project.name}`}
                className="p-1.5 rounded-lg bg-white/[0.03] hover:bg-[#A66BFF]/20 text-[#B8B8C8] hover:text-white border border-white/10 hover:border-[#A66BFF]/40 transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            )}

            {project.liveDeployment && (
              <a
                href={project.liveDeployment.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playButtonClick();
                }}
                title={`Live ${project.liveDeployment.provider} Deployment`}
                aria-label={`Open live deployment for ${project.name}`}
                className="p-1.5 rounded-lg bg-[#10B981]/10 hover:bg-[#10B981]/25 text-[#10B981] border border-[#10B981]/30 hover:border-[#10B981]/60 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            <span className="text-[11px] font-mono text-[#8E92A8]">
              {project.status === 'Live' ? 'Verified Live' : project.status}
            </span>
          </div>

          <span className="text-xs font-mono font-medium text-[#A66BFF] group-hover:text-white transition-colors flex items-center gap-1">
            <span>Explore Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
