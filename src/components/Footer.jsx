import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { OWNER } from '../data/portfolio';

export default function Footer({ onOpenResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  return (
    <footer className="no-print bg-transparent text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-12 md:pt-28 md:pb-14">
        {/* Closing High-Impact CTA */}
        <div className="space-y-8 pb-16 border-b border-white/10">
          <p className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#A3A3A3] flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981]" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            Open to UI/UX &amp; Full-Stack Opportunities
          </p>

          <h2 className="font-display font-extrabold tracking-editorial text-white text-[clamp(2.4rem,6vw,4.8rem)] leading-[1.03] max-w-4xl">
            Let’s build something sharp together.
          </h2>

          {/* Large Clickable Email Link with Copy Tooltip */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <div className="relative inline-block">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 text-left font-display text-[clamp(1.25rem,3vw,2.25rem)] font-semibold tracking-tight text-[#D4D4D4] hover:text-white border-b border-[#404040] hover:border-white pb-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-sm"
                title="Click to copy email address"
              >
                <span>{OWNER.email}</span>
                {copied ? (
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 text-[#34D399] shrink-0" />
                ) : (
                  <Copy className="w-5 h-5 sm:w-6 sm:h-6 text-[#737373] group-hover:text-white shrink-0 transition-colors" />
                )}
              </button>

              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 -top-9 px-3 py-1 rounded-full bg-[#10B981] text-[#0A0A0A] font-mono text-[12.5px] font-bold uppercase tracking-[0.1em] shadow-lg"
                  >
                    Email copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Direct Links Row */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <a
              href={OWNER.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/50 text-[15px] font-medium text-white transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A3A3] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={OWNER.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/50 text-[15px] font-medium text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A3A3] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={OWNER.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/50 text-[15px] font-medium text-white transition-colors"
            >
              <span>Live Portfolio (Netlify)</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#A3A3A3] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="group inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-white text-[#0A0A0A] hover:bg-[#E5E5E5] text-[15px] font-semibold transition-colors"
            >
              <span>View Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Minimal Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[13.5px] text-[#A3A3A3]">
            © 2026 {OWNER.name} · Built with React &amp; Tailwind CSS.
          </p>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.14em] text-[#A3A3A3] hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <span className="w-8 h-8 rounded-full bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/50 flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
