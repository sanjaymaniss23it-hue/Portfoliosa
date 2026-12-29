import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock, Smartphone, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { renderProjectMockup } from './ProjectMockups';
import { EDITORIAL_EASE } from './Reveal';

export default function CaseStudyModal({ project, onClose, onSelectProject }) {
  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) onSelectProject(prevProject);
      if (e.key === 'ArrowRight' && nextProject) onSelectProject(nextProject);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, prevProject, nextProject, onClose, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#121212]/90 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                <span className="text-white font-semibold">{project.index}</span>
                <span>/</span>
                <span>{project.category}</span>
                <span className="hidden sm:inline text-[#D4D4D4]">·</span>
                <span className="hidden sm:inline text-[#A1A1AA]">{project.year}</span>
              </div>

              <div className="flex items-center gap-2">
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group hidden sm:inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-white text-[#0A0A0A] text-[13px] font-semibold hover:bg-[#E4E4E7] transition-colors"
                  >
                    <span>Open Figma Prototype</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 hover:border-white/25 flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-8 space-y-8">
              {/* Title Block */}
              <div>
                <h2
                  id="case-study-title"
                  className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl leading-tight"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-base text-[#A1A1AA]">{project.subtitle}</p>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 py-5 border-y border-white/10">
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">Role</p>
                  <p className="mt-1 text-[15px] font-semibold text-white">{project.role}</p>
                </div>
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">Platform</p>
                  <p className="mt-1 text-[15px] font-semibold text-white">{project.platform}</p>
                </div>
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">Timeline</p>
                  <p className="mt-1 text-[15px] font-semibold text-white">{project.year}</p>
                </div>
                <div>
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">Key Metric</p>
                  <p className="mt-1 text-[15px] font-semibold text-white">
                    {project.metrics[0].label}: {project.metrics[0].value}
                  </p>
                </div>
              </div>

              {/* Device Mockup Preview */}
              {project.mockupType === 'custom' ? (
                <div className="aspect-[16/9] overflow-hidden rounded-xl border border-[#262626] bg-[#09090B]">
                  {renderProjectMockup(project.id)}
                </div>
              ) : (
                <div className="rounded-xl bg-white/[0.06] border border-white/10 p-3 sm:p-4">
                  <div className="flex items-center justify-between gap-3 px-2 pb-2.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#121212]/70 backdrop-blur-md border border-white/10 font-mono text-[12px] text-[#A1A1AA]">
                      {project.mockupType === 'browser' ? (
                        <Lock className="w-2.5 h-2.5 text-[#A1A1AA]" />
                      ) : (
                        <Smartphone className="w-2.5 h-2.5 text-[#A1A1AA]" />
                      )}
                      <span>{project.urlLabel}</span>
                    </div>
                    <span className="font-mono text-[12px] text-[#A1A1AA] uppercase">Preview</span>
                  </div>
                  <div
                    className={`aspect-[16/9] overflow-hidden rounded-lg border border-white/10 ${
                      project.imageFit === 'contain' ? 'bg-[#0E0E0E]' : 'bg-[#0B0B0D]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className={`w-full h-full ${
                        project.imageFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* Mobile Figma CTA */}
              {project.figmaUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:hidden w-full h-11 rounded-full bg-white text-[#0A0A0A] text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <span>Open Live Figma Prototype</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {/* Narrative: Problem, Process, Decisions, Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-2">
                    01 / Problem Statement
                  </p>
                  <p className="text-[16.5px] leading-[1.7] text-[#E4E4E7]">
                    {project.caseStudy.problem}
                  </p>

                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-2">
                      04 / Outcome
                    </p>
                    <p className="text-[16px] leading-[1.7] text-[#A1A1AA]">
                      {project.caseStudy.outcome}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-6">
                  <div className="p-5 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-3">
                      02 / Approach &amp; Process
                    </p>
                    <ul className="space-y-2.5">
                      {project.caseStudy.approach.map((step, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#E4E4E7]">
                          <span className="font-mono text-[12px] text-[#A1A1AA] mt-1 shrink-0">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-3">
                      03 / Key Design Decisions
                    </p>
                    <ul className="space-y-2.5">
                      {project.caseStudy.decisions.map((decision, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#A1A1AA]">
                          <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 shrink-0" />
                          <span>{decision}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[12.5px] text-[#D4D4D8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Prev / Next Navigation Footer */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => prevProject && onSelectProject(prevProject)}
                  className="group inline-flex items-center gap-2 text-left text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
                  <div>
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Previous
                    </p>
                    <p className="text-[15px] font-semibold text-white line-clamp-1">
                      {prevProject?.title}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  className="group inline-flex items-center gap-2 text-right text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <div>
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                      Next
                    </p>
                    <p className="text-[15px] font-semibold text-white line-clamp-1">
                      {nextProject?.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
