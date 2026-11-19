import React, { useEffect } from 'react';
import type { Project } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { X, CheckCircle2, Cpu, Globe, ArrowUpRight, ShieldCheck, Layers } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sounds.playButtonClick();
        onClose();
      }
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#050810]/85 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={() => {
        sounds.playButtonClick();
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#080D1B] border border-[#A66BFF]/30 shadow-[0_0_50px_rgba(166,107,255,0.2)] overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Area */}
        <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-[#0a1024]">
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080D1B] via-[#080D1B]/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={() => {
              sounds.playButtonClick();
              onClose();
            }}
            aria-label="Close project modal"
            className="absolute top-4 right-4 p-2 rounded-full bg-[#050810]/80 border border-white/20 text-[#F5F2FF] hover:border-[#A66BFF] hover:text-[#A66BFF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#A66BFF]"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Category & Badge */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A66BFF]/20 border border-[#A66BFF]/40 text-[#A66BFF] font-mono text-xs uppercase tracking-wider mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </div>
            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.name}
            </h2>
            <p className="text-sm font-mono text-[#B8B8C8] mt-1">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Executive Overview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#A66BFF] mb-2">
              // EXECUTIVE SUMMARY
            </h3>
            <p className="text-base text-[#F5F2FF] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Challenge & Strategic Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <h4 className="font-mono text-xs text-[#E0E7FF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <Globe className="w-4 h-4 text-[#347DFF]" />
                The Market Challenge
              </h4>
              <p className="text-xs sm:text-sm text-[#8E92A8] leading-relaxed">
                {project.caseStudy.challenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#A66BFF]/[0.03] border border-[#A66BFF]/20">
              <h4 className="font-mono text-xs text-[#A66BFF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <Cpu className="w-4 h-4 text-[#A66BFF]" />
                The Strategic Solution
              </h4>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Sustainability & Impact */}
          <div className="p-4 rounded-xl bg-[#00F0FF]/[0.02] border border-[#00F0FF]/20">
            <h4 className="font-mono text-xs text-[#00F0FF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <ShieldCheck className="w-4 h-4 text-[#00F0FF]" />
              Sustainability &amp; Responsible Impact
            </h4>
            <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
              {project.caseStudy.sustainabilityAspect}
            </p>
          </div>

          {/* Key Highlights */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#A66BFF] mb-3">
              // KEY HIGHLIGHTS &amp; DELIVERABLES
            </h3>
            <ul className="space-y-2.5">
              {project.caseStudy.keyHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F5F2FF]">
                  <CheckCircle2 className="w-4 h-4 text-[#A66BFF] shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech & Architecture Stack */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#8E92A8] mb-2.5">
              // ARCHITECTURE &amp; TECHNOLOGIES
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.caseStudy.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-[#E0E7FF] border border-white/[0.08]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="pt-2 border-t border-white/[0.06] flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[11px] font-mono text-[#8E92A8] bg-white/[0.02]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#050810] border-t border-white/[0.08] flex items-center justify-between flex-wrap gap-4">
          <button
            onClick={() => {
              sounds.playButtonClick();
              onClose();
            }}
            className="px-4 py-2 text-xs font-mono text-[#B8B8C8] hover:text-white transition-colors"
          >
            Close Overview
          </button>

          {project.destinationUrl && (
            <a
              href={project.destinationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playButtonClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(166,107,255,0.3)]"
            >
              <span>{project.destinationLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
