import React from 'react';
import { ArrowRight } from 'lucide-react';
import { EXPERIENCE_LOGOS } from '../data/portfolio';
import Reveal from './Reveal';

function MonochromeMark({ id }) {
  switch (id) {
    case 'cognifyz':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.5 20.5,16.5 12,21.5 3.5,16.5 3.5,7.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M9 21a3 3 0 003-3v-3H9a3 3 0 000 6zM6 12a3 3 0 013-3h3v6H9a3 3 0 01-3-3zM6 6a3 3 0 013-3h3v6H9a3 3 0 01-3-3zM12 3h3a3 3 0 010 6h-3V3z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="15" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="1.9" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'aws':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M6.5 14.5a4 4 0 01.7-7.9A5.5 5.5 0 0118 8.3a3.5 3.5 0 01-.5 6.95H6.5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M5 18.5c4.5 2.3 9.5 2.3 14 0M17.2 17.6l2 .8-.7 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function AboutIntroSection() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-label"
      className="py-16 md:py-24 bg-transparent"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Two-Column Editorial Overview */}
        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <div className="md:col-span-3 pt-1.5">
            <p
              id="about-intro-label"
              className="font-mono text-[13px] font-semibold uppercase tracking-[0.2em] text-[#A1A1AA]"
            >
              About
            </p>
          </div>

          <div className="md:col-span-9 max-w-[66ch]">
            <p className="font-display text-[22px] sm:text-[26px] md:text-[29px] font-medium tracking-[-0.02em] leading-[1.48] text-white">
              I’m Sanjay Mani S, a UI/UX designer and developer based in Tamil Nadu. I bridge
              user-centered Figma systems with production-ready web and mobile code—taking ideas
              from wireframe to deployed product.
            </p>

            <a
              href="#about"
              className="group mt-6 inline-flex items-center gap-2 text-[15.5px] font-semibold text-white border-b border-white/30 hover:border-white pb-0.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 rounded-sm"
            >
              <span>Read the longer version</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        {/* Monochrome Experience & Platforms Logo Strip */}
        <Reveal delay={0.1} className="mt-14 pt-10 border-t border-white/10">
          <p className="font-mono text-[12.5px] font-medium uppercase tracking-[0.2em] text-[#A1A1AA] mb-6">
            Experience &amp; Platforms
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {EXPERIENCE_LOGOS.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col justify-between gap-2.5 px-4 py-3.5 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/25 hover:bg-white/[0.08] transition-colors"
              >
                <div className="flex items-center gap-2 text-[#A1A1AA] group-hover:text-white transition-colors">
                  <MonochromeMark id={item.id} />
                  <span className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    {item.kind}
                  </span>
                </div>
                <p className="font-display text-[14.5px] font-bold tracking-tight text-[#E4E4E7] group-hover:text-white leading-snug transition-colors">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
