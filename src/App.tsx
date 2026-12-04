import { useState, useEffect, useMemo, useCallback } from 'react';
import { BinaryBackground } from './components/BinaryBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ImpactStats } from './components/ImpactStats';
import { FeaturedProjects } from './components/FeaturedProjects';
import { CurrentFocus } from './components/CurrentFocus';
import { About } from './sections/About';
import { Work } from './sections/Work';
import { Research } from './sections/Research';
import { VentureLab } from './sections/VentureLab';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { projectsData } from './data/projects';
import {
  allProjects,
  type ShowcaseProject,
} from './data/editorialContent';
import { sounds } from './utils/soundEffects';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ShowcaseProject | null>(null);
  const [showcaseGroup, setShowcaseGroup] = useState<'home' | 'work'>('work');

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
    const sectionIds = ['home', 'about', 'work', 'research', 'venture-lab', 'contact'];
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
        rootMargin: '-10% 0px -40% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-canvas text-ink selection:bg-accent/25 selection:text-ink">
      {/* Background layer */}
      <BinaryBackground />

      {/* Persistent Navigation */}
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
        <Work onSelectProject={handleSelectWorkProject} />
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
