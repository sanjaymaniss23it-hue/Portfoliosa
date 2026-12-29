import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, FileText, Terminal } from 'lucide-react';
import Reveal, { EDITORIAL_EASE } from './Reveal';

const THUMB_MOTION = {
  whileHover: { y: -5, scale: 1.035 },
  whileTap: { scale: 0.95 },
  transition: { type: 'spring', stiffness: 320, damping: 22 },
};

function ResearchThumbnails() {
  return (
    <div className="grid grid-cols-3 gap-2.5 mt-6">
      {/* Thumb 1: Distributed Nodes Diagram */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-[#0B0B0D] border border-[#262626] p-2.5 flex flex-col justify-between overflow-hidden group-hover:border-[#3F3F46] hover:border-[#34D399]/60 transition-colors"
      >
        <span className="font-mono text-[8px] uppercase tracking-wider text-[#A1A1AA]">
          Topology
        </span>
        <svg viewBox="0 0 100 54" className="w-full h-auto" aria-hidden="true">
          <g stroke="#3F3F46" strokeWidth="1.4">
            <line x1="18" y1="27" x2="50" y2="12" />
            <line x1="18" y1="27" x2="50" y2="42" />
            <line x1="50" y1="12" x2="82" y2="27" />
            <line x1="50" y1="42" x2="82" y2="27" />
            <line x1="50" y1="12" x2="50" y2="42" />
          </g>
          <circle cx="18" cy="27" r="6" fill="#10B981" />
          <circle cx="50" cy="12" r="5" fill="#FFFFFF" />
          <circle cx="50" cy="42" r="5" fill="#A3A3A3" />
          <circle cx="82" cy="27" r="6" fill="#34D399" />
        </svg>
        <span className="font-mono text-[7.5px] text-[#A3A3A3]">Cluster Mesh</span>
      </motion.div>

      {/* Thumb 2: Simulation Throughput Curve */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-[#0B0B0D] border border-[#262626] p-2.5 flex flex-col justify-between overflow-hidden group-hover:border-[#3F3F46] hover:border-[#34D399]/60 transition-colors"
      >
        <span className="font-mono text-[8px] uppercase tracking-wider text-[#A1A1AA]">
          Metrics
        </span>
        <svg viewBox="0 0 100 48" className="w-full h-auto" aria-hidden="true">
          <path
            d="M4 40 Q 25 36, 40 26 T 72 16 T 96 8 L96 44 L4 44 Z"
            fill="rgba(16,185,129,0.16)"
          />
          <motion.path
            d="M4 40 Q 25 36, 40 26 T 72 16 T 96 8"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
          />
        </svg>
        <span className="font-mono text-[7.5px] text-[#A3A3A3]">Scale Curve</span>
      </motion.div>

      {/* Thumb 3: IJRPR Manuscript Sheet */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-white border border-white/20 hover:border-white/50 p-2.5 flex flex-col justify-between overflow-hidden transition-colors"
      >
        <div className="flex items-center justify-between">
          <FileText className="w-3 h-3 text-[#0A0A0A]" />
          <span className="font-mono text-[7px] font-bold uppercase text-[#525252]">IJRPR</span>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded-full bg-[#0A0A0A]" />
          <div className="h-1 w-4/5 rounded-full bg-[#D4D4D4]" />
          <div className="h-1 w-full rounded-full bg-[#E5E5E5]" />
          <div className="h-1 w-3/5 rounded-full bg-[#E5E5E5]" />
        </div>
        <span className="font-mono text-[7.5px] text-[#525252]">CascadeX.pdf</span>
      </motion.div>
    </div>
  );
}

function AutomationThumbnails() {
  return (
    <div className="grid grid-cols-3 gap-2.5 mt-6">
      {/* Thumb 1: LeetCode / Languages */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-[#0B0B0D] border border-[#262626] p-2.5 flex flex-col justify-between overflow-hidden group-hover:border-[#3F3F46] hover:border-[#F59E0B]/60 transition-colors"
      >
        <div className="flex items-center justify-between">
          <Code2 className="w-3 h-3 text-[#F59E0B]" />
          <span className="font-mono text-[7px] uppercase text-[#A1A1AA]">DSA</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {['Java', 'Py', 'C'].map((lang) => (
            <span
              key={lang}
              className="px-1.5 py-0.5 rounded bg-[#18181D] border border-[#282830] font-mono text-[7.5px] font-semibold text-white"
            >
              {lang}
            </span>
          ))}
        </div>
        <span className="font-mono text-[7.5px] text-[#A3A3A3]">LC &amp; GFG</span>
      </motion.div>

      {/* Thumb 2: Playwright Test Runner */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-[#0B0B0D] border border-[#262626] p-2.5 flex flex-col justify-between overflow-hidden group-hover:border-[#3F3F46] hover:border-[#34D399]/60 transition-colors"
      >
        <div className="flex items-center justify-between">
          <Terminal className="w-3 h-3 text-[#34D399]" />
          <span className="font-mono text-[7px] uppercase text-[#34D399]">PASS</span>
        </div>
        <div className="space-y-1">
          {['login.spec', 'cart.pom'].map((spec) => (
            <div key={spec} className="flex items-center gap-1 font-mono text-[7.5px] text-[#E5E5E5]">
              <CheckCircle2 className="w-2.5 h-2.5 shrink-0 text-[#10B981]" />
              <span className="truncate">{spec}</span>
            </div>
          ))}
        </div>
        <span className="font-mono text-[7.5px] text-[#A3A3A3]">Playwright</span>
      </motion.div>

      {/* Thumb 3: POM Code Snippet */}
      <motion.div
        {...THUMB_MOTION}
        className="cursor-pointer aspect-[4/3] rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/30 p-2.5 flex flex-col justify-between overflow-hidden transition-colors"
      >
        <div className="flex items-center justify-between">
          <Cpu className="w-3 h-3 text-white" />
          <span className="font-mono text-[7px] font-bold uppercase text-[#A1A1AA]">POM</span>
        </div>
        <div className="font-mono text-[7px] leading-[1.45] text-[#E4E4E7]">
          <p className="text-[#A1A1AA]">class Page {'{'}</p>
          <p className="pl-1.5">async run()</p>
          <p className="text-[#A1A1AA]">{'}'}</p>
        </div>
        <span className="font-mono text-[7.5px] text-[#A1A1AA]">Modular QA</span>
      </motion.div>
    </div>
  );
}

export default function InitiativesSection() {
  return (
    <section
      id="initiatives"
      className="py-20 md:py-24 bg-transparent border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-3">
            [03] &nbsp;Initiatives &amp; Side Experiments
          </p>
          <h2 className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl md:text-[42px] leading-[1.1]">
            Building beyond the brief.
          </h2>
          <p className="mt-3.5 text-[17px] leading-[1.65] text-[#A1A1AA]">
            Systems research, daily algorithmic rigor, and automated quality engineering outside
            standard design briefs.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 01 — CascadeX Research Paper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            whileHover={{ y: -3 }}
            className="group p-6 sm:p-7 rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="font-mono text-[14px] font-semibold text-white">01</span>
                <span className="px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 font-mono text-[12px] uppercase tracking-[0.1em] text-[#34D399]">
                  Published / Submitted · IJRPR
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                CascadeX <span className="text-[#A1A1AA] font-medium">(Research Paper)</span>
              </h3>
              <p className="mt-3 text-[16.5px] leading-[1.68] text-[#A1A1AA]">
                Authored and submitted a research paper on CascadeX, a distributed simulation engine
                exploring scalable system architecture.
              </p>
            </div>

            <ResearchThumbnails />
          </motion.div>

          {/* Card 02 — Automation & Problem Solving */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
            whileHover={{ y: -3 }}
            className="group p-6 sm:p-7 rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/25 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="font-mono text-[14px] font-semibold text-white">02</span>
                <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[12px] uppercase tracking-[0.1em] text-[#D4D4D8]">
                  DSA · Playwright · LeetCode
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                Automation &amp; Problem Solving
              </h3>
              <p className="mt-3 text-[16.5px] leading-[1.68] text-[#A1A1AA]">
                Active practice in Java, Python, and C across LeetCode &amp; GeeksforGeeks, plus
                automated browser testing with Playwright &amp; Page Object Model.
              </p>
            </div>

            <AutomationThumbnails />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
