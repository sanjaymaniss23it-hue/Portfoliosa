import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/* Fixed 2px spring-smoothed reading progress bar across the top edge */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="no-print fixed top-0 inset-x-0 h-[2px] bg-white mix-blend-difference origin-left z-[65] pointer-events-none"
    />
  );
}

/* Smooth pointer-tracking 3D tilt & sheen card with tactile mobile tap */
export function TiltCard({ children, className = '', maxTilt = 6 }) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(rawY, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(rawX, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 24,
  });
  const sheenBg = useTransform(
    [rawX, rawY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 65%)`
  );

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)));
    rawY.set(Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)));
  };

  const handleReset = () => {
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <motion.div
        ref={cardRef}
        onPointerMove={(e) => {
          if (e.pointerType === 'mouse') handleMove(e);
        }}
        onPointerLeave={handleReset}
        whileTap={{ scale: 0.975 }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative group"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
        />
      </motion.div>
    </div>
  );
}

/* Smooth numeric count-up for hero stats (handles values like "1", "10+", "2027") */
export function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const startVal = target && target >= 1000 ? target - 24 : 0;

  const [display, setDisplay] = useState(() =>
    target !== null ? `${startVal}${suffix}` : String(value)
  );

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(startVal, target, {
      duration: target >= 1000 ? 0.9 : 1.0,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, startVal, target, suffix]);

  return <span ref={ref}>{display}</span>;
}

const GREETINGS = [
  { word: 'வணக்கம்', lang: 'ta', font: '"Noto Sans Tamil", Inter, sans-serif' },
  { word: 'Hello', lang: 'en', font: 'Inter, sans-serif' },
  { word: 'Namaste', lang: 'en', font: 'Inter, sans-serif' },
  { word: 'Bonjour', lang: 'fr', font: 'Inter, sans-serif' },
  { word: 'Hola', lang: 'es', font: 'Inter, sans-serif' },
];

/* Smooth vertical rolling greeting cycling one by one */
export function RollingGreeting({ dark = false }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 2300);
    return () => clearInterval(timer);
  }, [paused]);

  const current = GREETINGS[index];

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`inline-flex items-baseline text-[16.5px] sm:text-[18px] font-medium leading-snug select-none ${
        dark ? 'text-[#A3A3A3]' : 'text-[#525252]'
      }`}
      aria-label="Hello, Vanakkam, I am"
    >
      <motion.span
        layout
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative inline-flex overflow-hidden h-[1.4em] align-bottom"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={current.word}
            lang={current.lang}
            style={{ fontFamily: current.font }}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-110%', opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className={`inline-block font-semibold whitespace-nowrap ${
              dark ? 'text-white' : 'text-[#0A0A0A]'
            }`}
          >
            {current.word}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <motion.span layout transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
        , I’m
      </motion.span>
    </span>
  );
}
