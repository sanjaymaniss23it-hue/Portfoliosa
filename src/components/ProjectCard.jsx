import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Lock, Smartphone } from 'lucide-react';
import { renderProjectMockup } from './ProjectMockups';
import { EDITORIAL_EASE } from './Reveal';

function DeviceStage({ project }) {
  if (project.mockupType === 'custom') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#09090B]/80 border border-white/10 transition-colors duration-300 group-hover:border-[#3F3F46]">
        <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          {renderProjectMockup(project.id)}
        </div>
      </div>
    );
  }

  const isBrowser = project.mockupType === 'browser';
  const isDesktopFrame = project.mockupType === 'desktop-frame';

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#09090B]/80 border border-white/10 p-2.5 sm:p-3 flex flex-col transition-colors duration-300 group-hover:border-[#3F3F46]">
      {/* Dark Mini Chrome */}
      <div className="flex items-center justify-between gap-2 px-1.5 pb-2 shrink-0">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
          <span className="w-2 h-2 rounded-full bg-[#3F3F46]" />
        </div>
        <div className="flex-1 max-w-[230px] flex items-center justify-center gap-1 px-2 py-0.5 rounded bg-[#141417] border border-[#262626] font-mono text-[10.5px] text-[#737373] truncate">
          {isBrowser ? (
            <Lock className="w-2.5 h-2.5 shrink-0 text-[#525252]" />
          ) : (
            <Smartphone className="w-2.5 h-2.5 shrink-0 text-[#525252]" />
          )}
          <span className="truncate">{project.urlLabel}</span>
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#525252] shrink-0">
          {isDesktopFrame ? 'Concept' : isBrowser ? 'Web' : 'App'}
        </span>
      </div>

      {/* Screen */}
      <div className="relative flex-1 min-h-0 overflow-hidden rounded-lg border border-[#222227] bg-[#0E0E0E]">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
            project.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
          }`}
        />

        {project.figmaUrl && (
          <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0A]/90 backdrop-blur-md border border-white/15 font-mono text-[11.5px] uppercase tracking-[0.1em] text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            Live Figma
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, featured = false, onOpenCaseStudy, index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.982 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.24), ease: EDITORIAL_EASE }}
      onClick={() => onOpenCaseStudy(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenCaseStudy(project);
        }
      }}
      aria-label={`Open case study for ${project.title}`}
      className={`group cursor-pointer relative rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/30 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_24px_56px_-22px_rgba(0,0,0,0.45)] p-5 sm:p-6 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 ${
        featured
          ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center'
          : 'flex flex-col'
      }`}
    >
      {/* Interactive Device Mockup Stage */}
      <div className={featured ? 'lg:col-span-7' : 'w-full'}>
        <div className="flex items-center justify-between gap-3 mb-4 lg:hidden">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[13px] font-semibold text-[#737373]">
              {project.index}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[12px] uppercase tracking-[0.12em] text-[#E5E5E5] truncate">
              {project.category}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="w-8 h-8 shrink-0 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-white group-hover:border-white flex items-center justify-center text-[#A3A3A3] group-hover:text-[#0A0A0A] transition-all duration-200"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        {!featured && (
          <div className="hidden lg:flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[13px] font-semibold text-[#737373]">
                {project.index}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[12px] uppercase tracking-[0.12em] text-[#E5E5E5] truncate">
                {project.category}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="w-8 h-8 shrink-0 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-white group-hover:border-white flex items-center justify-center text-[#A3A3A3] group-hover:text-[#0A0A0A] transition-all duration-200"
            >
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        )}
        <DeviceStage project={project} />
      </div>

      {/* Title & Summary */}
      <div
        className={`flex flex-col ${
          featured ? 'lg:col-span-5 h-full justify-between py-1' : 'mt-5 flex-grow'
        }`}
      >
        <div>
          {featured && (
            <div className="hidden lg:flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[13px] font-semibold text-[#737373]">
                  {project.index}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[12px] uppercase tracking-[0.12em] text-[#E5E5E5] truncate">
                  {project.category}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="w-8 h-8 shrink-0 rounded-full bg-white/[0.05] border border-white/10 group-hover:bg-white group-hover:border-white flex items-center justify-center text-[#A3A3A3] group-hover:text-[#0A0A0A] transition-all duration-200"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          )}

          <h3
            className={`font-display font-bold tracking-tight text-white leading-snug ${
              featured ? 'text-2xl sm:text-[31px]' : 'text-2xl sm:text-[25px]'
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-2.5 text-[16px] leading-[1.65] text-[#A3A3A3]">
            {project.summary}
          </p>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-[#0A0A0A] border border-[#262626] font-mono text-[11.5px] text-[#A3A3A3]"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.figmaUrl ? (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="shrink-0 inline-flex items-center gap-1 font-mono text-[12px] uppercase tracking-[0.1em] text-[#34D399] hover:text-white transition-colors"
            >
              <span>Figma</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span className="shrink-0 font-mono text-[12px] text-[#737373]">
              {project.year}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
