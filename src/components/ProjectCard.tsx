import React from 'react';
import type { Project, ProjectDevelopmentStatus } from '../data/projects';
import { sounds } from '../utils/soundEffects';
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

  // Compact Featured Homepage Variant
  if (variant === 'featured') {
    const isPortraitImage = project.image.includes('literate-guacamole');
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
        <div className="relative w-full aspect-[16/8] overflow-hidden bg-[#050810]">
          <img
            src={project.image}
            alt={project.imageAlt || project.name}
            loading="lazy"
            className={`w-full h-full object-cover ${
              isPortraitImage ? 'object-top' : 'object-center'
            } transition-transform duration-500 group-hover:scale-105`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent opacity-70" />
        </div>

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

  // Full Directory Variant
  const getStatusBadge = (status: ProjectDevelopmentStatus) => {
    switch (status) {
      case 'Live':
        return {
          dotClass: 'bg-[#10B981] animate-pulse',
          badgeClass: 'text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30',
          label: 'Live',
        };
      case 'In Development':
        return {
          dotClass: 'bg-[#38BDF8]',
          badgeClass: 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30',
          label: 'In Development',
        };
      case 'Prototype':
        return {
          dotClass: 'bg-[#A66BFF]',
          badgeClass: 'text-[#A66BFF] bg-[#A66BFF]/10 border-[#A66BFF]/30',
          label: 'Prototype',
        };
      case 'Concept':
      default:
        return {
          dotClass: 'bg-[#B8B8C8]',
          badgeClass: 'text-[#B8B8C8] bg-[#050810]/80 border-white/20',
          label: 'Concept',
        };
    }
  };

  const statusConfig = getStatusBadge(project.status);
  const isPortraitImage = project.image.includes('literate-guacamole');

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
          alt={project.imageAlt || `${project.name} — ${project.tagline}`}
          loading="lazy"
          className={`w-full h-full object-cover ${
            isPortraitImage ? 'object-top' : 'object-center'
          } transition-transform duration-500 group-hover:scale-[1.02] group-hover:brightness-105`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent opacity-85" />

        {/* Top Badges Row */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider text-[#F5F2FF] bg-[#050810]/85 backdrop-blur-md border border-white/10 truncate max-w-[65%]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF] shrink-0" />
            <span className="truncate">{project.category}</span>
          </span>

          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider border backdrop-blur-md shrink-0 ${statusConfig.badgeClass}`}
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
        <div className="mb-2">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
              {project.name}
            </h3>
            <Sparkles className="w-4 h-4 text-[#A66BFF] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
          </div>
          <p className="text-xs font-mono text-[#A66BFF] mt-1">
            {project.tagline}
          </p>
        </div>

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

        {/* Bottom Actions Row */}
        <div className="mt-auto pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {project.liveDeployment && (
              <a
                href={project.liveDeployment.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playButtonClick();
                }}
                title={`Visit ${project.name}`}
                aria-label={`Open live website for ${project.name}`}
                className="p-1.5 rounded-lg bg-[#10B981]/10 hover:bg-[#10B981]/25 text-[#10B981] border border-[#10B981]/30 hover:border-[#10B981]/60 transition-colors shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            <span className="text-[11px] font-mono text-[#8E92A8] truncate">
              {project.liveDeployment ? project.liveDeployment.provider : project.status}
            </span>
          </div>

          <span className="text-xs font-mono font-medium text-[#A66BFF] group-hover:text-white transition-colors flex items-center gap-1 shrink-0">
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};
