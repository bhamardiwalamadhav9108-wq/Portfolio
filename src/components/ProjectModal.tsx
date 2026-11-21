import React, { useEffect } from 'react';
import type { Project, ProjectDevelopmentStatus } from '../data/projects';
import { sounds } from '../utils/soundEffects';
import { GitHubIcon } from './Icons';
import {
  X,
  CheckCircle2,
  Cpu,
  Globe,
  ArrowUpRight,
  ShieldCheck,
  Layers,
  ExternalLink,
  Activity,
  Code2
} from 'lucide-react';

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

  const getStatusBadge = (status: ProjectDevelopmentStatus) => {
    switch (status) {
      case 'Live':
        return {
          dotClass: 'bg-[#10B981] animate-pulse',
          badgeClass: 'text-[#10B981] bg-[#10B981]/15 border-[#10B981]/40',
          label: 'Live Deployed',
        };
      case 'Active Prototype':
        return {
          dotClass: 'bg-[#A66BFF]',
          badgeClass: 'text-[#A66BFF] bg-[#A66BFF]/15 border-[#A66BFF]/40',
          label: 'Active Prototype',
        };
      case 'In Development':
        return {
          dotClass: 'bg-[#347DFF]',
          badgeClass: 'text-[#347DFF] bg-[#347DFF]/15 border-[#347DFF]/40',
          label: 'In Development',
        };
      case 'Research & Concept':
      default:
        return {
          dotClass: 'bg-[#00F0FF]',
          badgeClass: 'text-[#00F0FF] bg-[#00F0FF]/15 border-[#00F0FF]/40',
          label: 'Research & Concept',
        };
    }
  };

  const statusConfig = getStatusBadge(project.status);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-[#050810]/85 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={() => {
        sounds.playButtonClick();
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#080D1B] border border-[#A66BFF]/30 shadow-[0_0_50px_rgba(166,107,255,0.22)] overflow-hidden my-6 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero Area */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#0a1024]">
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

          {/* Category & Status Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050810]/80 border border-white/15 text-[#F5F2FF] font-mono text-xs backdrop-blur-md">
              <Layers className="w-3.5 h-3.5 text-[#A66BFF]" />
              <span>{project.category}</span>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs border backdrop-blur-md ${statusConfig.badgeClass}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotClass}`} />
              <span>{statusConfig.label}</span>
            </div>
          </div>

          {/* Title and Tagline */}
          <div className="absolute bottom-6 left-6 right-6">
            <h2 id="modal-project-title" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.name}
            </h2>
            <p className="text-xs sm:text-sm font-mono text-[#A66BFF] mt-1">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Action Bar (When GitHub or Live Deployment is present) */}
        {(project.github || project.liveDeployment) && (
          <div className="px-6 py-3.5 bg-[#050810]/70 border-b border-white/[0.08] flex items-center gap-3 flex-wrap">
            {project.liveDeployment && (
              <a
                href={project.liveDeployment.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-white bg-[#10B981]/20 hover:bg-[#10B981]/30 border border-[#10B981]/40 transition-colors shadow-sm"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Visit Live Deployment ({project.liveDeployment.provider})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {project.github && (
              <a
                href={project.github.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playButtonClick()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium text-[#F5F2FF] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 transition-colors"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub: {project.github.repoName}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          {/* Executive Overview */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#A66BFF] mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5" />
              <span>// EXECUTIVE SUMMARY</span>
            </h3>
            <p className="text-sm sm:text-base text-[#F5F2FF] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Challenge & Strategic Solution Grid (if provided) */}
          {project.caseStudy && (project.caseStudy.challenge || project.caseStudy.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.caseStudy.challenge && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                  <h4 className="font-mono text-xs text-[#E0E7FF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <Globe className="w-4 h-4 text-[#347DFF]" />
                    The Market Challenge
                  </h4>
                  <p className="text-xs sm:text-sm text-[#8E92A8] leading-relaxed">
                    {project.caseStudy.challenge}
                  </p>
                </div>
              )}

              {project.caseStudy.solution && (
                <div className="p-4 rounded-xl bg-[#A66BFF]/[0.03] border border-[#A66BFF]/20">
                  <h4 className="font-mono text-xs text-[#A66BFF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                    <Cpu className="w-4 h-4 text-[#A66BFF]" />
                    The Strategic Solution
                  </h4>
                  <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                    {project.caseStudy.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Sustainability & Impact (if provided) */}
          {project.caseStudy?.sustainabilityAspect && (
            <div className="p-4 rounded-xl bg-[#00F0FF]/[0.02] border border-[#00F0FF]/20">
              <h4 className="font-mono text-xs text-[#00F0FF] uppercase tracking-wider flex items-center gap-1.5 mb-2">
                <ShieldCheck className="w-4 h-4 text-[#00F0FF]" />
                Sustainability &amp; Responsible Impact
              </h4>
              <p className="text-xs sm:text-sm text-[#B8B8C8] leading-relaxed">
                {project.caseStudy.sustainabilityAspect}
              </p>
            </div>
          )}

          {/* Key Highlights */}
          {project.caseStudy?.keyHighlights && project.caseStudy.keyHighlights.length > 0 && (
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
          )}

          {/* Tech & Architecture Stack */}
          {project.technologies.length > 0 && (
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8E92A8] mb-2.5 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                <span>// ARCHITECTURE &amp; TECHNOLOGIES</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] text-[#E0E7FF] border border-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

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
            Close Summary
          </button>

          {project.liveDeployment ? (
            <a
              href={project.liveDeployment.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playButtonClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(166,107,255,0.3)]"
            >
              <span>Open Live Application</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : project.github ? (
            <a
              href={project.github.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playButtonClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-white bg-gradient-to-r from-[#A66BFF] to-[#347DFF] hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(166,107,255,0.3)]"
            >
              <span>View Repository Code</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <span className="text-xs font-mono text-[#8E92A8]">
              {statusConfig.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
