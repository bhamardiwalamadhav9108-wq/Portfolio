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
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0))
    .slice(0, 3);

  const handleExploreAll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sounds.playNavClick();
    const workSection = document.querySelector('#work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-2 pb-12 sm:pt-3 sm:pb-16 overflow-hidden z-10">
      <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-10 lg:px-16 flex justify-end">

        {/* Asymmetric Composition: Positioned toward the right half of the page */}
        <div className="w-full lg:w-[58%] xl:w-[56%] flex flex-col">

          {/* Heading Row: FEATURED PROJECTS ───────────────────────────── View All ↗ */}
          <div className="flex items-center gap-3.5 mb-3 sm:mb-3.5 text-left">
            <span className="font-mono text-xs uppercase tracking-wider text-[#F5F2FF] font-semibold whitespace-nowrap">
              FEATURED PROJECTS
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#A66BFF]/75 via-[#347DFF]/40 to-[#A66BFF]/30 shadow-[0_0_8px_rgba(166,107,255,0.25)]" />
            <a
              href="#work"
              onClick={handleExploreAll}
              onMouseEnter={() => sounds.playNavHover()}
              className="group inline-flex items-center gap-1 text-xs font-mono text-[#8E92A8] hover:text-[#A66BFF] transition-colors shrink-0"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Three Compact Project Cards in ONE Horizontal Row on Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 lg:gap-4">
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

      </div>
    </section>
  );
};
