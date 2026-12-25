import { useState, useEffect, useMemo, useCallback } from 'react';
import { BinaryBackground } from './components/BinaryBackground';
import { Navbar } from './components/Navbar';
import { StickySectionNav } from './components/StickySectionNav';
import { Hero } from './components/Hero';
import { ImpactStats } from './components/ImpactStats';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CurrentFocus } from './components/CurrentFocus';
import { About } from './sections/About';
import { Work } from './sections/Work';
import { RepoLab } from './sections/RepoLab';
import { BuildLog } from './sections/BuildLog';
import { Research } from './sections/Research';
import { VentureLab } from './sections/VentureLab';
import { Writing } from './sections/Writing';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import {
  featuredSystems,
  featuredSystemToShowcaseProject,
} from './data/featuredSystems';
import {
  allProjects,
  type ShowcaseProject,
} from './data/editorialContent';
import { sounds } from './utils/soundEffects';

export function App() {
  const featuredSystemProjects = useMemo<ShowcaseProject[]>(
    () => featuredSystems.map(featuredSystemToShowcaseProject),
    []
  );

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(() => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    if (!hash.startsWith('#case-study-')) return null;
    const targetId = hash.replace('#case-study-', '');
    return featuredSystemProjects.find((p) => p.id === targetId) ?? null;
  });
  const [showcaseGroup, setShowcaseGroup] = useState<'featured' | 'work'>('featured');

  const activeShowcaseList =
    showcaseGroup === 'featured' ? featuredSystemProjects : allProjects;

  const handleSelectFeaturedSystem = useCallback((project: ShowcaseProject) => {
    setShowcaseGroup('featured');
    setSelectedProject(project);
  }, []);

  const handleSelectWorkProject = useCallback((project: ShowcaseProject) => {
    setShowcaseGroup('work');
    setSelectedProject(project);
  }, []);

  const handleReturnToWork = useCallback(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelector('#work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    const handleMouseMove = () => {
      sounds.playMouseMove();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#case-study-')) {
        const targetId = hash.replace('#case-study-', '');
        const matched = featuredSystemProjects.find((p) => p.id === targetId);
        if (matched) {
          setShowcaseGroup('featured');
          setSelectedProject(matched);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [featuredSystemProjects]);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'work',
      'repo-lab',
      'build-log',
      'research',
      'venture-lab',
      'writing',
      'experience',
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
      {/* Preserved Background Binary Animation */}
      <BinaryBackground />

      {/* Persistent Primary Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Layout */}
      <main id="main-content" tabIndex={-1} className="relative z-10 flex flex-col focus:outline-none">
        <Hero />
        <ImpactStats />
        <FeaturedProjects onSelectProject={handleSelectFeaturedSystem} />
        <CurrentFocus />

        {/* Sticky Section Quick Navigation */}
        <StickySectionNav activeSection={activeSection} />

        <About />
        <Work
          onSelectProject={handleSelectWorkProject}
          onSelectFeaturedSystem={handleSelectFeaturedSystem}
        />
        <RepoLab />
        <BuildLog />
        <Research />
        <VentureLab />
        <Writing />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Immersive Case Study / Project Showcase Overlay */}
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
