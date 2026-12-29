import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DISCIPLINE_TICKER, TOOL_MARQUEE } from '../data/portfolio';
import ToolIcon from './ToolIcon';

/* Guaranteed smooth 60fps horizontal infinite marquee using requestAnimationFrame.
   Supports hover-to-pause and seamless looping without jumps. */
function InfiniteMarquee({ children, speed = 50, className = '', trackClassName = '' }) {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let rafId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += speed * dt;
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          el.style.transform = `translate3d(-${offsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [speed]);

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
      onTouchEnd={() => {
        pausedRef.current = false;
      }}
      className={`marquee-mask overflow-hidden w-full select-none ${className}`}
    >
      <div
        ref={trackRef}
        style={{ willChange: 'transform' }}
        className={`flex w-max items-center ${trackClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export function DisciplineMarquee() {
  // 4 repeats = exact 2x2 halves for seamless wrap on ultra-wide screens
  const items = [
    ...DISCIPLINE_TICKER,
    ...DISCIPLINE_TICKER,
    ...DISCIPLINE_TICKER,
    ...DISCIPLINE_TICKER,
  ];

  return (
    <div
      aria-label="Core disciplines"
      className="border-y border-white/10 bg-transparent py-4"
    >
      <InfiniteMarquee speed={46} trackClassName="gap-8 pr-8">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="font-mono text-[13px] uppercase tracking-[0.22em] text-[#A1A1AA] font-medium whitespace-nowrap">
              {item}
            </span>
            <span className="text-[14px] text-[#52525B] leading-none" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </InfiniteMarquee>
    </div>
  );
}

function ToolChip({ tool }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
      className="group/chip cursor-pointer shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#121212]/70 backdrop-blur-md border border-white/10 hover:border-white/30 hover:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.65)] transition-colors duration-200"
    >
      <span className="transition-transform duration-300 ease-out group-hover/chip:scale-[1.15] group-hover/chip:-rotate-6">
        <ToolIcon id={tool.id} className="w-5 h-5 shrink-0" />
      </span>
      <span className="text-[15px] font-medium text-white whitespace-nowrap">
        {tool.label}
      </span>
    </motion.div>
  );
}

export function ToolsMarquee() {
  // 2 exact halves (12 + 12 = 24 chips) for seamless continuous horizontal glide
  const items = [...TOOL_MARQUEE, ...TOOL_MARQUEE];

  return (
    <InfiniteMarquee speed={56} className="py-3" trackClassName="gap-3.5 pr-3.5">
      {items.map((tool, idx) => (
        <ToolChip key={`t-${tool.id}-${idx}`} tool={tool} />
      ))}
    </InfiniteMarquee>
  );
}
