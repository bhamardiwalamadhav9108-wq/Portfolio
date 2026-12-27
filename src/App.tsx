import { useState, useEffect, useMemo, useCallback } from 'react';
import { BinaryBackground } from './components/BinaryBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactStats } from './components/ImpactStats';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CurrentFocus } from './components/CurrentFocus';
import { About } from './sections/About';
import { SkillsAndCapabilities } from './sections/SkillsAndCapabilities';
import { Work, type ProjectLibraryFilterState } from './sections/Work';
import { Experience } from './sections/Experience';
import { Research } from './sections/Research';
import { VentureLab } from './sections/VentureLab';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { projectsData, type ProjectCategory } from './data/projects';
import { allProjects, type ShowcaseProject } from './data/editorialContent';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const [showcaseGroup, setShowcaseGroup] = useState<'home' | 'work'>('work');
  const [externalFilter, setExternalFilter] = useState<ProjectLibraryFilterState | null>(null);

  const homepageFeaturedProjects = useMemo<ShowcaseProject[]>(
    () =>
      projectsData
        .filter((p) => p.isFeatured && p.isVisible)
        .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0))
        .slice(0, 3),
    []
  );

  const activeShowcaseList =
    showcaseGroup === 'home' ? homepageFeaturedProjects : allProjects;

  const scrollToLibrary = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById('project-library')
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const handleFilterByCategory = useCallback(
    (category: ProjectCategory) => {
      setExternalFilter((prev) => ({
        category,
        technology: 'All',
        revision: (prev?.revision ?? 0) + 1,
      }));
      scrollToLibrary();
    },
    [scrollToLibrary]
  );

  const handleFilterByTechnology = useCallback(
    (technology: string) => {
      setExternalFilter((prev) => ({
        category: 'All',
        technology,
        revision: (prev?.revision ?? 0) + 1,
      }));
      scrollToLibrary();
    },
    [scrollToLibrary]
  );

  const handleSelectWorkProject = useCallback((project: ShowcaseProject) => {
    setShowcaseGroup('work');
    setSelectedProject(project);
  }, []);

  const handleReturnToWork = useCallback(() => {
    scrollToLibrary();
  }, [scrollToLibrary]);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'capabilities',
      'work',
      'experience',
      'research',
      'venture-lab',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '-12% 0px -45% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink selection:bg-accent/25 selection:text-ink">
      {/* Preserved Binary Background Animation */}
      <BinaryBackground />

      {/* Persistent Single-Row Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Layout */}
      <main id="main-content" tabIndex={-1} className="relative z-10 flex flex-col focus:outline-none">
        <Hero />
        <ImpactStats />
        <FeaturedProjects
          onSelectProject={(project) => {
            setShowcaseGroup('home');
            setSelectedProject(project);
          }}
        />
        <CurrentFocus />
        <About />
        <SkillsAndCapabilities
          onFilterByCategory={handleFilterByCategory}
          onFilterByTechnology={handleFilterByTechnology}
        />
        <Work
          onSelectProject={handleSelectWorkProject}
          externalFilter={externalFilter}
        />
        <Experience />
        <Research />
        <VentureLab />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Immersive Project Showcase Overlay */}
      <ProjectModal
        project={selectedProject}
        projects={activeShowcaseList}
        onSelectProject={setSelectedProject}
        onReturnToWork={handleReturnToWork}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;
