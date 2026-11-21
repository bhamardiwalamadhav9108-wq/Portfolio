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
    <section className="relative py-20 lg:py-28 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
              <span>// FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
              Selected Ventures &amp;{' '}
              <span className="italic font-serif font-normal text-[#A66BFF]">Creations</span>
            </h2>
          </div>

          <a
            href="#work"
            onClick={handleExploreAll}
            onMouseEnter={() => sounds.playNavHover()}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-[#B8B8C8] hover:text-[#A66BFF] transition-colors"
          >
            <span>View Full Portfolio Gallery</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 3 Featured Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProjects.map((project: Project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
