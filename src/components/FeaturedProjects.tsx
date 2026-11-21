import React from 'react';
import { projectsData } from '../data/projects';
import type { Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { sounds } from '../utils/soundEffects';
import { ArrowUpRight } from 'lucide-react';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const featuredProjects = projectsData
    .filter((p) => p.isFeatured && p.isVisible)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));

  const handleExploreAll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sounds.playNavClick();
    const workSection = document.querySelector('#work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-8 pb-10 sm:pt-10 sm:pb-14 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Inspired by Image 1: Minimalist bar with horizontal glow line & View All) */}
        <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8 text-left">
          <div className="flex items-center gap-3 sm:gap-4 flex-1">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-widest text-[#F5F2FF] font-semibold whitespace-nowrap">
              FEATURED PROJECTS
            </span>
            <div className="h-[1px] flex-1 max-w-xs sm:max-w-md bg-gradient-to-r from-[#A66BFF]/60 via-[#347DFF]/40 to-transparent" />
          </div>

          <a
            href="#work"
            onClick={handleExploreAll}
            onMouseEnter={() => sounds.playNavHover()}
            className="group inline-flex items-center gap-1.5 text-xs font-mono text-[#8E92A8] hover:text-[#A66BFF] transition-colors shrink-0"
          >
            <span>View All</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 3 Featured Project Cards in One Row on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {featuredProjects.map((project: Project) => (
            <ProjectCard
              key={project.id}
              project={project}
              variant="featured"
              onSelect={onSelectProject}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
