import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Reveal, { EDITORIAL_EASE } from './Reveal';

const FILTERS = ['All', 'Full-Stack', 'UI/UX'];

export default function WorkSection({ onOpenCaseStudy }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <section id="work" className="py-20 md:py-28 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Editorial Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 mb-10 border-b border-white/10">
          <div className="max-w-xl">
            <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-3">
              [01] &nbsp;Selected Work
            </p>
            <h2 className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl md:text-[42px] leading-[1.1]">
              Work I designed and engineered.
            </h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-[#A1A1AA]">
              Featured full-stack systems, real-time workspace flows, and product design case
              studies—click any card for the problem, approach, and key decisions.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/10 self-start md:self-auto"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-1.5 rounded-full font-mono text-[13px] uppercase tracking-[0.1em] transition-colors ${
                    isActive ? 'text-[#0A0A0A]' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 2-Column Editorial Bento Showcase Grid (balanced even for odd counts) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={filteredProjects.length % 2 === 1 && idx === 0}
              index={idx}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
