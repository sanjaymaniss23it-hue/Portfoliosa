import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_METRICS, OWNER } from '../data/portfolio';
import { CountUp, RollingGreeting, TiltCard } from './MotionEffects';
import { EDITORIAL_EASE } from './Reveal';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll-linked parallax depth between headline and portrait card
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative w-full min-h-[calc(100vh-70px)] flex flex-col justify-between pt-14 pb-10 md:pt-16 md:pb-12 overflow-hidden bg-transparent text-white"
    >

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex-1 flex flex-col justify-center">
        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left High-Impact Typography Column */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-8 flex flex-col items-start"
          >
            {/* Rolling Greeting & Minimalist Monospace Name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="mb-6"
            >
              <RollingGreeting dark />
              <p className="mt-1.5 font-mono text-[14px] sm:text-[15px] font-medium uppercase tracking-[0.24em] text-[#D4D4D8]">
                {OWNER.name}
              </p>
            </motion.div>

            {/* Giant Bold Crisp White Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-display font-extrabold text-white tracking-editorial leading-[1.03] text-[clamp(2.55rem,5.9vw,4.75rem)] max-w-3xl"
            >
              I design interfaces &amp; build systems that ship.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-6 text-[17.5px] sm:text-[19.5px] leading-[1.7] text-[#A1A1AA] max-w-[60ch]"
            >
              Final-year B.Tech IT student, UI/UX designer, and full-stack developer blending{' '}
              <span className="text-white font-medium">Figma</span> craft with{' '}
              <span className="text-white font-medium">React</span>,{' '}
              <span className="text-white font-medium">Node.js</span>,{' '}
              <span className="text-white font-medium">FastAPI</span>, and{' '}
              <span className="text-white font-medium">Java Spring Boot</span>.
            </motion.p>

            {/* Primary CTA + Glassmorphism Availability Chip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#process"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-[#0A0A0A] text-[15px] font-semibold tracking-tight hover:bg-[#E4E4E7] transition-colors shadow-[0_12px_32px_-12px_rgba(255,255,255,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <span>See how I work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 h-11 px-4 sm:px-5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 hover:border-white/35 hover:bg-white/[0.11] text-[14px] sm:text-[14.5px] font-medium text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span>Currently · India · Open to UI/UX &amp; Full-Stack roles</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Portrait Editorial Card — floating crisp studio print over dark fluid waves */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
            className="lg:col-span-4 w-full max-w-[340px] lg:max-w-none mx-auto lg:mx-0"
          >
            <TiltCard maxTilt={6}>
              <div className="relative rounded-2xl bg-[#111114]/90 backdrop-blur-md border border-white/15 group-hover:border-white/30 transition-colors duration-300 overflow-hidden shadow-[0_32px_80px_-24px_rgba(0,0,0,0.9)]">
                {/* Top Card Index Chrome */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                  <span>ID / SM-2027</span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    IN
                  </span>
                </div>

                {/* Portrait Canvas — crisp white studio backdrop */}
                <div className="relative aspect-[4/4.6] bg-white flex items-end justify-center overflow-hidden">
                  <img
                    src={OWNER.portrait}
                    alt="Portrait of Sanjay Mani S"
                    className="relative z-10 w-full h-full object-cover object-top select-none transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    loading="eager"
                  />
                </div>

                {/* Bottom Caption */}
                <div className="px-4 py-3.5 border-t border-white/10 flex items-center justify-between gap-2 bg-[#111114]/95">
                  <div>
                    <p className="text-[15px] font-semibold text-white leading-tight">
                      {OWNER.name}
                    </p>
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#A1A1AA] mt-0.5">
                      B.Tech IT · Final Year
                    </p>
                  </div>
                  <span className="font-mono text-[12px] uppercase tracking-[0.14em] px-2 py-1 rounded bg-white/[0.08] border border-white/15 text-[#E4E4E7]">
                    UX + Dev
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Lower-Third Glassmorphism Metrics Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
          className="mt-14 md:mt-16 grid grid-cols-2 lg:grid-cols-4 rounded-2xl bg-white/[0.035] backdrop-blur-md border border-white/[0.12] overflow-hidden"
        >
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              transition={{ duration: 0.2 }}
              className={`p-5 sm:p-6 ${
                idx % 2 === 1 ? 'border-l border-white/10' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0 border-white/10' : ''} ${
                idx >= 1 ? 'lg:border-l lg:border-white/10' : ''
              }`}
            >
              <p className="font-display text-3xl sm:text-[34px] font-extrabold tracking-tight text-white leading-none tabular-nums">
                <CountUp value={metric.value} />
              </p>
              <p className="mt-2.5 text-[15px] font-medium text-[#B4B4BC] leading-snug">
                {metric.label}
                {metric.detail && (
                  <span className="ml-1.5 font-mono text-[13px] text-[#71717A]">
                    ({metric.detail})
                  </span>
                )}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
