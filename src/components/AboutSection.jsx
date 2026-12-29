import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown, GraduationCap, Wrench } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CORE_TOOLS_LIST,
  EXPERIENCE_TIMELINE,
  OUTSIDE_THE_BRIEF,
  OWNER,
} from '../data/portfolio';
import Reveal, { EDITORIAL_EASE } from './Reveal';

export default function AboutSection({ onOpenResume }) {
  const [openExpId, setOpenExpId] = useState(EXPERIENCE_TIMELINE[0].id);
  const galleryRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  });

  // Alternating scroll-linked vertical parallax offsets across the 5 staggered frames
  const yUp = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const yDown = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  const galleryFrames = [
    {
      src: OWNER.portrait,
      alt: 'Sanjay Mani S studio portrait',
      cls: 'aspect-[3/4] bg-white/[0.06] border-white/10',
      imgCls: 'object-cover object-top',
      style: { y: yUp },
      rotate: -1.5,
    },
    {
      src: './assets/project2.png',
      alt: 'Coffee Shop Menu UI mobile and kiosk screens',
      cls: 'aspect-[4/5] bg-[#121212] border-[#262626]',
      imgCls: 'object-cover',
      style: { y: yDown },
      rotate: 1.5,
    },
    {
      src: './assets/project3.png',
      alt: 'Spotify UI/UX concept redesign',
      cls: 'aspect-[4/5] bg-[#0E0E0E] border-[#262626] p-2 hidden sm:block',
      imgCls: 'object-contain',
      style: { y: yUp },
      rotate: -1,
    },
    {
      src: './assets/project1.png',
      alt: 'AI Resume Builder web interface',
      cls: 'aspect-[4/5] bg-[#121212] border-[#262626] hidden lg:block',
      imgCls: 'object-cover',
      style: { y: yDown },
      rotate: 1.5,
    },
    {
      src: './assets/pulsecare.svg',
      alt: 'PulseCare telehealth portal mockup',
      cls: 'aspect-[3/4] bg-white/[0.06] border-white/10 hidden lg:block',
      imgCls: 'object-cover',
      style: { y: yUp },
      rotate: -1.5,
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {/* Section Micro Header */}
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-[#A1A1AA] mb-2">
              [04] &nbsp;About Me
            </p>
            <h2 className="font-display font-bold tracking-editorial text-white text-3xl sm:text-4xl leading-[1.1]">
              Extended profile &amp; experience.
            </h2>
          </div>
          <p className="font-mono text-[13px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            {OWNER.location}
          </p>
        </Reveal>

        {/* Top Grid: 5 Staggered Scroll-Parallax Photo / Mockup Frames with Touch & Hover Motion */}
        <Reveal className="relative rounded-3xl bg-[#121212]/70 backdrop-blur-md border border-white/10 p-4 sm:p-6 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div
            ref={galleryRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 items-center py-2"
          >
            {galleryFrames.map((frame) => (
              <motion.div key={frame.src} style={frame.style} className={frame.cls.includes('hidden') ? frame.cls.split(' ').filter(c => c.startsWith('hidden') || c.includes(':block')).join(' ') : ''}>
                <motion.div
                  initial={{ opacity: 0, rotate: frame.rotate }}
                  whileInView={{ opacity: 1, rotate: frame.rotate }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ scale: 1.06, rotate: 0, y: -6, zIndex: 20 }}
                  whileTap={{ scale: 0.95, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className={`group relative cursor-pointer rounded-2xl border overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 ${frame.cls.replace(/hidden|sm:block|lg:block/g, '').trim()}`}
                >
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className={`w-full h-full select-none transition-transform duration-700 ease-out group-hover:scale-105 ${frame.imgCls}`}
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Bold Editorial Overlay Statement Bar */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
            className="relative z-20 mt-5 sm:mt-6 lg:-mt-20 lg:mx-6 rounded-2xl bg-[#121212]/75 backdrop-blur-md border border-white/10 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl"
          >
            <div className="max-w-2xl">
              <p className="font-display text-xl sm:text-2xl md:text-[30px] font-bold tracking-tight text-white leading-[1.25]">
                “I design interfaces, and write the code that brings them to life.”
              </p>

              {/* 4-Stat Pill Row */}
              <div className="mt-5 flex flex-wrap gap-2">
                {ABOUT_HIGHLIGHTS.map((stat) => (
                  <motion.span
                    key={stat.label}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/12 font-mono text-[12.5px] text-[#E5E5E5]"
                  >
                    <span className="text-[#A3A3A3]">{stat.label}:</span>
                    <span className="font-semibold text-white">{stat.value}</span>
                  </motion.span>
                ))}
              </div>
            </div>

            <motion.button
              type="button"
              onClick={onOpenResume}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group shrink-0 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-white text-[#0A0A0A] text-[15px] font-semibold hover:bg-[#E4E4E7] transition-colors self-start lg:self-center"
            >
              <span>View Resume</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </motion.div>
        </Reveal>

        {/* Experience Timeline Accordion */}
        <Reveal delay={0.08}>
          <div className="flex items-center justify-between gap-4 mb-6">
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]">
              Experience Timeline
            </p>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A3A3A3]">
              Click row to expand
            </p>
          </div>

          <div className="rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 overflow-hidden divide-y divide-white/10">
            {EXPERIENCE_TIMELINE.map((exp) => {
              const isOpen = openExpId === exp.id;
              return (
                <div key={exp.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenExpId(isOpen ? null : exp.id)}
                    className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left hover:bg-white/[0.06] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/30"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-[14px] font-semibold text-[#A1A1AA] mt-1 sm:mt-0 shrink-0">
                        {exp.index}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                            {exp.company}
                          </h3>
                          <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#A1A1AA]">
                            {exp.mode}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[15.5px] font-medium text-[#A1A1AA]">
                          {exp.role} ({exp.mode})
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#A1A1AA] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-1 pl-12 sm:pl-[68px] space-y-3 bg-white/[0.03]">
                          <p className="text-[16.5px] font-medium text-[#E4E4E7] leading-relaxed">
                            {exp.summary}
                          </p>
                          <ul className="space-y-1.5">
                            {exp.details.map((d, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-[15.5px] leading-[1.6] text-[#A1A1AA]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-white/70 mt-2 shrink-0" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Education & Tools Strip + Outside the Brief */}
        <Reveal delay={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Education Strip */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-4 h-4 text-[#A1A1AA]" />
              <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                Education
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white leading-snug">
                B.Tech in Information Technology
              </h3>
              <p className="mt-1.5 text-[16px] text-[#A1A1AA] leading-relaxed">
                Sri Shakthi Institute of Engineering and Technology, Coimbatore.
              </p>
            </div>
            <p className="mt-4 pt-3 border-t border-white/10 font-mono text-[12.5px] uppercase tracking-[0.12em] text-[#A1A1AA]">
              Class of 2027 · Final Year
            </p>
          </div>

          {/* Core Tools + Outside the Brief */}
          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#121212]/70 backdrop-blur-md border border-white/10 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3.5">
                <Wrench className="w-4 h-4 text-[#A1A1AA]" />
                <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA]">
                  Core Tools
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CORE_TOOLS_LIST.map((tool) => (
                  <motion.span
                    key={tool}
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-default px-3 py-1.5 rounded-lg bg-white/[0.08] border border-white/15 text-white font-mono text-[13px] font-medium"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/10">
              <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#A1A1AA] mb-3.5">
                Outside the brief
              </p>
              <div className="flex flex-wrap gap-2">
                {OUTSIDE_THE_BRIEF.map((interest) => (
                  <motion.span
                    key={interest}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-default px-3 py-1.5 rounded-full bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/25 text-[14.5px] font-medium text-[#E4E4E7] transition-colors"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
