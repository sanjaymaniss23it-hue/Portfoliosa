import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolio';
import { ToolsMarquee } from './Marquee';
import Reveal, { EDITORIAL_EASE } from './Reveal';

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-28 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <Reveal className="max-w-2xl pb-12">
          <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-3">
            [02] &nbsp;Approach
          </p>
          <h2 className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl md:text-[42px] leading-[1.1]">
            How I design &amp; build.
          </h2>
          <p className="mt-4 text-[17px] leading-[1.65] text-[#A1A1AA]">
            A repeatable four-step workflow that keeps design intent intact from early framing all
            the way through deployed code.
          </p>
        </Reveal>

        {/* 4-Step UX Process Grid with tactile hover/tap lift & expanding accent line */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden bg-[#121212]/70 backdrop-blur-md shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              whileTap={{ scale: 0.985 }}
              className={`group p-6 sm:p-7 flex flex-col justify-between min-h-[260px] hover:bg-white/[0.06] transition-colors ${
                idx > 0 ? 'border-t sm:border-t-0 border-white/10' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10' : ''} ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 sm:border-white/10' : ''
              } ${idx > 0 ? 'lg:border-l lg:border-white/10' : ''}`}
            >
              <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[14px] font-semibold tracking-[0.06em] text-white transition-transform duration-300 group-hover:scale-110 origin-left">
                    {step.index}
                  </span>
                  <span
                    className="h-px w-6 bg-white/20 group-hover:w-12 group-hover:bg-white transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-[19.5px] font-bold text-white tracking-tight leading-snug">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                {step.deliverables.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#A1A1AA] group-hover:text-[#D4D4D8] transition-colors"
                  >
                    {item}
                    {item !== step.deliverables[step.deliverables.length - 1] ? ' ·' : ''}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Smooth Infinite Tool Marquee */}
        <Reveal className="mt-14 pt-10 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Tools &amp; Daily Stack
            </p>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Hover to pause
            </p>
          </div>
          <ToolsMarquee />
        </Reveal>
      </div>
    </section>
  );
}
