import React, { useState } from 'react';
import { projectsData } from '../data/projects';
import type { Project, ProjectCategory } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { sounds } from '../utils/soundEffects';
import { Filter } from 'lucide-react';

interface WorkProps {
  onSelectProject: (project: Project) => void;
}

type CategoryType = 'All' | ProjectCategory;

const categories: CategoryType[] = [
  'All',
  'Business & Ventures',
  'AI & Automation',
  'Software & Open Source',
  'Sustainable Innovation',
  'Research & Experimentation',
];

export const Work: React.FC<WorkProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');

  const visibleProjects = projectsData.filter((p) => p.isVisible);

  const filteredProjects = selectedCategory === 'All'
    ? visibleProjects
    : visibleProjects.filter((p) => p.category === selectedCategory);

  const handleCategoryChange = (category: CategoryType) => {
    sounds.playNavClick();
    setSelectedCategory(category);
  };

  return (
    <section id="work" className="relative py-24 lg:py-32 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#080D1B] border border-[#A66BFF]/30 text-xs font-mono text-[#A66BFF] uppercase tracking-wider mb-3">
              <span>// PORTFOLIO DIRECTORY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#F5F2FF]">
              Work, Ventures &amp;{' '}
              <span className="italic font-serif font-normal text-[#A66BFF]">Systems</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#B8B8C8] max-w-xl">
              An interdisciplinary portfolio spanning consumer ventures, intelligent automation, and open technology.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#8E92A8]">
            <Filter className="w-4 h-4 text-[#A66BFF]" />
            <span>Showing {filteredProjects.length} of {visibleProjects.length} initiatives</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                onMouseEnter={() => sounds.playNavHover()}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#A66BFF] text-white shadow-[0_0_20px_rgba(166,107,255,0.4)] border border-[#A66BFF]'
                    : 'bg-[#080D1B] text-[#B8B8C8] hover:text-[#F5F2FF] border border-white/10 hover:border-[#A66BFF]/30'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project: Project) => (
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
