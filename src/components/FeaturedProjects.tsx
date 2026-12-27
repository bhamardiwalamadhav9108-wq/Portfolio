import React from 'react';
import { projectsData } from '../data/projects';
import type { Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { partitionByImage, useFailedImages } from '../utils/imageSorting';
import { sounds } from '../utils/soundEffects';
import { TextLink } from './ui';
import { ArrowUpRight } from 'lucide-react';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject }) => {
  const { failedSrcs } = useFailedImages();
  const baseFeatured = projectsData
    .filter((p) => p.isFeatured && p.isVisible)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
  const featuredProjects = partitionByImage(
    baseFeatured,
    (p) => p.thumbnail || p.image,
    failedSrcs
  ).combined.slice(0, 3);

  const handleExploreAll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    sounds.playNavClick();
    const librarySection = document.querySelector('#project-library') || document.querySelector('#work');
    if (librarySection) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      librarySection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section aria-labelledby="featured-projects-heading" className="relative pt-2 pb-12 sm:pt-3 sm:pb-16 overflow-hidden z-10">
      <div className="w-full max-w-[1700px] mx-auto px-5 sm:px-10 lg:px-16 flex justify-end">
        <div className="w-full lg:w-[58%] xl:w-[56%] flex flex-col">
          <div className="flex items-center gap-3.5 mb-3.5 text-left">
            <h2
              id="featured-projects-heading"
              className="font-mono text-xs uppercase tracking-wider text-ink font-semibold whitespace-nowrap"
            >
              FEATURED PROJECTS
            </h2>
            <div className="editorial-hairline flex-1" />
            <TextLink
              href="#project-library"
              onClick={handleExploreAll}
              onMouseEnter={() => sounds.playNavHover()}
              className="min-h-[44px] px-1 text-xs font-mono shrink-0"
            >
              <span>View Library</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </TextLink>
          </div>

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
