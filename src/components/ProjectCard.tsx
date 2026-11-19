import React from 'react';
import type { Project } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const handleClick = () => {
    sounds.playButtonClick();
    onSelect(project);
  };

  return (
    <article
      onClick={handleClick}
      onMouseEnter={() => sounds.playCardHover()}
      tabIndex={0}
      role="button"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      className="group relative flex flex-col rounded-2xl bg-[#080D1B]/80 border border-[#A66BFF]/20 hover:border-[#A66BFF]/50 transition-all duration-300 overflow-hidden cursor-pointer shadow-[0_4px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_0_30px_rgba(166,107,255,0.2)] focus:outline-none focus:ring-2 focus:ring-[#A66BFF] focus:ring-offset-2 focus:ring-offset-[#050810]"
    >
      {/* Thumbnail Area */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0a1024]">
        <img
          src={project.image}
          alt={`Visual representation for ${project.name}`}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
        />

        {/* Delicate Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-transparent to-transparent opacity-90" />

        {/* Top Category Badge */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider text-[#F5F2FF] bg-[#050810]/75 backdrop-blur-md border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A66BFF]" />
            {project.category}
          </span>
        </div>

        {/* Floating Arrow Action Indicator */}
        <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#050810]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F5F2FF] group-hover:text-white group-hover:border-[#A66BFF] group-hover:bg-[#A66BFF] transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 sm:p-6 text-left">
        {/* Project Name */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2FF] group-hover:text-white transition-colors">
            {project.name}
          </h3>
          <Sparkles className="w-4 h-4 text-[#A66BFF] opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tag pills */}
        <div className="mt-auto pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] sm:text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-[#8E92A8] group-hover:text-[#B8B8C8] transition-colors"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="text-[10px] font-mono px-1.5 py-0.5 text-[#A66BFF]">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
