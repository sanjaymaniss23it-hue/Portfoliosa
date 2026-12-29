import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playSpaceLaunchSound } from '../utils/spaceSound';

/* Minimalist glowing vector SVG satellite with solar wings & blinking beacon */
function SatelliteGlyph({ beaconColor = '#7DD3FC', size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_0_12px_rgba(125,211,252,0.65)]"
    >
      <rect x="2" y="19" width="14" height="10" rx="1.5" fill="rgba(125,211,252,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />
      <line x1="6.5" y1="19" x2="6.5" y2="29" stroke="rgba(125,211,252,0.5)" strokeWidth="0.9" />
      <line x1="11" y1="19" x2="11" y2="29" stroke="rgba(125,211,252,0.5)" strokeWidth="0.9" />
      <rect x="32" y="19" width="14" height="10" rx="1.5" fill="rgba(125,211,252,0.22)" stroke="#7DD3FC" strokeWidth="1.2" />
      <line x1="36.5" y1="19" x2="36.5" y2="29" stroke="rgba(125,211,252,0.5)" strokeWidth="0.9" />
      <line x1="41" y1="19" x2="41" y2="29" stroke="rgba(125,211,252,0.5)" strokeWidth="0.9" />
      <line x1="16" y1="24" x2="32" y2="24" stroke="#E0F2FE" strokeWidth="1.4" />
      <rect x="19" y="17" width="10" height="14" rx="2" fill="#0B1120" stroke="#FFFFFF" strokeWidth="1.3" />
      <path d="M24 31v4M20.5 36.5a4 4 0 007 0" stroke="#7DD3FC" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="24" cy="13.5" r="2.2" fill={beaconColor}>
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="24" cy="13.5" r="5" fill={beaconColor} opacity="0.32">
        <animate attributeName="r" values="2.2;6.4;2.2" dur="1.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.55;0;0.55" dur="1.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/* Full-viewport Horizontal Rolling Multi-Galaxy Space Canvas:
   - Parallax starfield streaming horizontally across the screen
   - 5 spinning spiral galaxies rolling smoothly right -> left (wrapping seamlessly)
   - Shooting meteors & radial warp streaks on launch */
function GalaxySpaceCanvas({ warpActive, flashActive }) {
  const canvasRef = useRef(null);
  const warpRef = useRef(0);
  const flashRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // 280 multi-depth background stars streaming horizontally right -> left
    const stars = Array.from({ length: 280 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.65 + 0.35,
      z: Math.random() * 0.9 + 0.2,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 2 + 0.7,
      color: Math.random() > 0.8 ? '#BAE6FD' : Math.random() > 0.65 ? '#E0E7FF' : '#FFFFFF',
    }));

    const makeGalaxy = ({ x, y, scale, arms, count, tilt, squash, spinSpeed, driftSpeed, coreColors, armColors }) => {
      const particles = Array.from({ length: count }, (_, i) => {
        const r = Math.pow(Math.random(), 1.32);
        const arm = i % arms;
        const baseAngle = (arm / arms) * Math.PI * 2 + r * 3.85;
        const scatter = (Math.random() - 0.5) * (0.28 + r * 0.56);
        const color =
          r < 0.2
            ? coreColors[0]
            : r < 0.42
              ? coreColors[1]
              : armColors[i % armColors.length];
        return {
          r,
          angle: baseAngle + scatter,
          size: (1 - r * 0.52) * (Math.random() * 1.7 + 0.6) * (scale > 0.2 ? 1 : 0.85),
          alpha: (1 - r * 0.64) * (Math.random() * 0.62 + 0.34),
          color,
          twinkle: Math.random() * Math.PI * 2,
        };
      });
      return { x, y, scale, tilt, squash, spinSpeed, driftSpeed, coreColors, armColors, particles };
    };

    // 5 distinct spiral galaxies rolling smoothly horizontally right -> left with parallax depth
    const galaxies = [
      makeGalaxy({
        x: 0.52, y: 0.48, scale: 0.42, arms: 3, count: 1050, tilt: -0.22, squash: 0.46,
        spinSpeed: 0.45, driftSpeed: 0.036,
        coreColors: ['#FFFFFF', '#E0F2FE'],
        armColors: ['#7DD3FC', '#818CF8', '#A5B4FC', '#C084FC'],
      }),
      makeGalaxy({
        x: 0.16, y: 0.22, scale: 0.21, arms: 3, count: 360, tilt: 0.38, squash: 0.5,
        spinSpeed: -0.68, driftSpeed: 0.058,
        coreColors: ['#FFF1F2', '#FBCFE8'],
        armColors: ['#E879F9', '#C084FC', '#A78BFA', '#F472B6'],
      }),
      makeGalaxy({
        x: 0.85, y: 0.78, scale: 0.22, arms: 3, count: 340, tilt: -0.45, squash: 0.44,
        spinSpeed: 0.6, driftSpeed: 0.05,
        coreColors: ['#ECFDF5', '#CCFBF1'],
        armColors: ['#34D399', '#2DD4BF', '#38BDF8', '#67E8F9'],
      }),
      makeGalaxy({
        x: 0.88, y: 0.21, scale: 0.15, arms: 2, count: 230, tilt: 0.26, squash: 0.42,
        spinSpeed: -0.82, driftSpeed: 0.072,
        coreColors: ['#FFFBEB', '#FEF08A'],
        armColors: ['#FCD34D', '#FDBA74', '#FB923C', '#FDE68A'],
      }),
      makeGalaxy({
        x: 0.14, y: 0.79, scale: 0.145, arms: 2, count: 210, tilt: -0.32, squash: 0.46,
        spinSpeed: 0.75, driftSpeed: 0.044,
        coreColors: ['#EEF2FF', '#C7D2FE'],
        armColors: ['#60A5FA', '#818CF8', '#7DD3FC', '#A5B4FC'],
      }),
    ];

    const meteors = [];
    let nextMeteorAt = 1.2;
    let lastNow = performance.now();
    const start = lastNow;

    const render = (now) => {
      const dt = Math.min((now - lastNow) / 1000, 0.05);
      lastNow = now;
      const t = (now - start) * 0.001;

      const targetWarp = warpActive ? 1 : 0;
      warpRef.current += (targetWarp - warpRef.current) * 0.09;
      const warp = warpRef.current;

      const targetFlash = flashActive ? 1 : 0;
      flashRef.current += (targetFlash - flashRef.current) * 0.28;
      const flash = flashRef.current;

      ctx.clearRect(0, 0, w, h);
      const minDim = Math.min(w, h);
      const cxScreen = w / 2;
      const cyScreen = h / 2;

      // Subtle deep cosmic nebula cloud drifting horizontally
      const nebX = cxScreen + Math.sin(t * 0.18) * (w * 0.12);
      const neb = ctx.createRadialGradient(nebX, cyScreen, 0, nebX, cyScreen, Math.max(w, h) * 0.68);
      neb.addColorStop(0, `rgba(99, 102, 241, ${0.15 + flash * 0.14})`);
      neb.addColorStop(0.45, `rgba(30, 27, 75, ${0.24 + flash * 0.12})`);
      neb.addColorStop(1, 'rgba(5, 5, 8, 0)');
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, w, h);

      // Horizontal rolling parallax stars (accelerate into streaks on warp)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x -= (0.018 + warp * 0.42) * s.z * dt;
        if (s.x < -0.04) s.x = 1.04;

        const px = s.x * w;
        const py = s.y * h;
        const twinkle = 0.32 + 0.68 * (0.5 + 0.5 * Math.sin(t * s.twinkleSpeed + s.phase));

        if (warp > 0.05) {
          const streak = (35 + 140 * warp) * s.z;
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = Math.min(1, twinkle * (0.65 + warp * 0.35));
          ctx.lineWidth = s.size * (0.85 + warp * 0.6);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + streak, py);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.globalAlpha = twinkle * (0.45 + 0.5 * s.z);
          ctx.beginPath();
          ctx.arc(px, py, s.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render all 5 spinning + horizontally rolling spiral galaxies
      ctx.globalCompositeOperation = 'lighter';
      for (let gIdx = 0; gIdx < galaxies.length; gIdx++) {
        const g = galaxies[gIdx];
        g.x -= (g.driftSpeed + warp * 0.35) * dt;
        // Seamless wrap off left edge -> re-enter smoothly from right edge
        const margin = g.scale * 0.72;
        if (g.x < -margin) g.x = 1 + margin;

        const gx = g.x * w;
        const gy = g.y * h + Math.sin(t * 0.45 + gIdx * 1.3) * 14;
        const gRadius = minDim * g.scale * (1 + warp * (gIdx === 0 ? 1.0 : 0.65));

        // Luminous galaxy core halo
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(g.tilt + Math.sin(t * 0.25 + gIdx) * 0.06);
        ctx.scale(1, g.squash + 0.14);
        const core = ctx.createRadialGradient(0, 0, 0, 0, 0, gRadius * 0.34);
        core.addColorStop(0, g.coreColors[0]);
        core.addColorStop(0.28, g.coreColors[1]);
        core.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = (gIdx === 0 ? 0.56 : 0.44) * (1 + flash * 0.35) * (1 - warp * 0.42);
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, gRadius * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Revolving spiral arm stars
        const spin = t * (g.spinSpeed + (g.spinSpeed > 0 ? warp * 1.1 : -warp * 1.1));
        const cosT = Math.cos(g.tilt);
        const sinT = Math.sin(g.tilt);

        for (let i = 0; i < g.particles.length; i++) {
          const p = g.particles[i];
          const a = p.angle + spin * (1.15 - p.r * 0.42);
          const lx = Math.cos(a) * p.r * gRadius;
          const ly = Math.sin(a) * p.r * gRadius * g.squash;
          const rx = gx + lx * cosT - ly * sinT;
          const ry = gy + lx * sinT + ly * cosT;

          const pulse = 0.76 + 0.24 * Math.sin(t * 2.2 + p.twinkle);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.min(1, p.alpha * pulse * (1 + flash * 0.42) * (1 - warp * 0.52));
          ctx.beginPath();
          ctx.arc(rx, ry, p.size * (1 + warp * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting meteors sweeping diagonally across the cosmos
      if (warp < 0.1 && t >= nextMeteorAt) {
        meteors.push({
          x: w * (0.35 + Math.random() * 0.7),
          y: Math.random() * h * 0.45 - 20,
          vx: -(8 + Math.random() * 5),
          vy: 3.5 + Math.random() * 3,
          life: 1,
        });
        nextMeteorAt = t + 2.2 + Math.random() * 2.6;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.02;
        if (m.life <= 0) {
          meteors.splice(i, 1);
          continue;
        }
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
        grad.addColorStop(0, `rgba(224,242,254,${m.life * 0.92})`);
        grad.addColorStop(1, 'rgba(125,211,252,0)');
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [warpActive, flashActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

/* Horizontal Rolling SVG Planets + Rolling/Spinning Satellites */
function HorizontalCosmosBodies({ warping }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let rafId;
    const start = performance.now();
    const tick = (now) => {
      setTime((now - start) * 0.001);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Seamless horizontal wrap helper (returns X across [-820..820] inside viewBox)
  const wrapX = (startX, speed, span = 1660) => {
    const raw = (((startX - time * speed) % span) + span) % span;
    return raw - span / 2;
  };

  // 4 distinct planets rolling horizontally right -> left AND spinning on their own axes
  const planets = [
    { id: 'saturn', startX: -190, y: 215, speed: 62, spin: 26, r: 30, wave: 16, waveF: 0.55 },
    { id: 'ocean', startX: 280, y: 120, speed: 84, spin: -38, r: 24, wave: 22, waveF: 0.45 },
    { id: 'crimson', startX: -410, y: -195, speed: 52, spin: 32, r: 20, wave: 14, waveF: 0.65 },
    { id: 'moon', startX: 50, y: -72, speed: 112, spin: 56, r: 12, wave: 18, waveF: 0.8 },
  ];

  // 4 satellites gliding horizontally right -> left AND rolling/tumbling continuously
  const satellites = [
    { startX: 460, y: -120, speed: 96, roll: 54, beacon: '#7DD3FC', size: 38, wave: 26, waveF: 0.7 },
    { startX: -90, y: 85, speed: 128, roll: -72, beacon: '#F87171', size: 33, wave: 20, waveF: 0.9 },
    { startX: 640, y: 155, speed: 78, roll: 44, beacon: '#7DD3FC', size: 30, wave: 24, waveF: 0.55 },
    { startX: -460, y: -35, speed: 142, roll: -88, beacon: '#F87171', size: 25, wave: 18, waveF: 1.05 },
  ];

  return (
    <motion.div
      aria-hidden="true"
      animate={warping ? { scale: 2.35, opacity: 0 } : { scale: 1, opacity: 1 }}
      transition={{ duration: warping ? 0.88 : 0.35, ease: [0.64, 0, 0.78, 0] }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <svg
        viewBox="-720 -450 1440 900"
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full max-w-[1680px] overflow-visible"
      >
        <defs>
          <radialGradient id="plSaturn" cx="35%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="48%" stopColor="#D97706" />
            <stop offset="88%" stopColor="#451A03" />
            <stop offset="100%" stopColor="#0F0702" />
          </radialGradient>
          <radialGradient id="plOcean" cx="32%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="40%" stopColor="#0284C7" />
            <stop offset="82%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#080D1F" />
          </radialGradient>
          <radialGradient id="plCrimson" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#FDBA74" />
            <stop offset="46%" stopColor="#C2410C" />
            <stop offset="86%" stopColor="#431407" />
            <stop offset="100%" stopColor="#0B0402" />
          </radialGradient>
          <radialGradient id="plMoon" cx="34%" cy="30%" r="74%">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="55%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#1E1B4B" />
          </radialGradient>
          <filter id="planetHalo" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint horizontal orbital drift tracks */}
        <g stroke="rgba(125,211,252,0.12)" strokeWidth="1" strokeDasharray="5 10" fill="none">
          <line x1="-820" y1="-195" x2="820" y2="-195" />
          <line x1="-820" y1="120" x2="820" y2="120" />
          <line x1="-820" y1="215" x2="820" y2="215" />
        </g>

        {/* 4 Rolling Planets */}
        {planets.map((p, idx) => {
          const x = wrapX(p.startX + 830, p.speed);
          const y = p.y + Math.sin(time * p.waveF + idx * 1.4) * p.wave;
          const roll = time * p.spin;

          return (
            <g key={p.id} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}>
              {p.id === 'saturn' && (
                <g filter="url(#planetHalo)">
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={p.r * 2.15}
                    ry={p.r * 0.54}
                    transform={`rotate(${(-18 + Math.sin(time * 0.5) * 6).toFixed(1)})`}
                    fill="none"
                    stroke="rgba(253,230,138,0.52)"
                    strokeWidth="6"
                  />
                  <g transform={`rotate(${roll.toFixed(1)})`}>
                    <circle cx="0" cy="0" r={p.r} fill="url(#plSaturn)" />
                    <ellipse cx="0" cy="5" rx={p.r * 0.92} ry="3.5" fill="rgba(254,243,199,0.24)" />
                    <ellipse cx="0" cy="-8" rx={p.r * 0.78} ry="2.6" fill="rgba(120,53,15,0.32)" />
                  </g>
                  <path
                    d={`M ${-p.r * 2.12} 0 A ${p.r * 2.15} ${p.r * 0.54} 0 0 0 ${p.r * 2.12} 0`}
                    transform={`rotate(${(-18 + Math.sin(time * 0.5) * 6).toFixed(1)})`}
                    fill="none"
                    stroke="rgba(254,243,199,0.72)"
                    strokeWidth="2.4"
                  />
                </g>
              )}

              {p.id === 'ocean' && (
                <g filter="url(#planetHalo)">
                  <circle cx="0" cy="0" r={p.r + 3.5} fill="rgba(56,189,248,0.22)" />
                  <g transform={`rotate(${roll.toFixed(1)})`}>
                    <circle cx="0" cy="0" r={p.r} fill="url(#plOcean)" />
                    <ellipse cx="-3" cy="-5" rx={p.r * 0.68} ry="4" fill="rgba(224,242,254,0.34)" />
                    <ellipse cx="4" cy="7" rx={p.r * 0.55} ry="3" fill="rgba(255,255,255,0.24)" />
                  </g>
                </g>
              )}

              {p.id === 'crimson' && (
                <g filter="url(#planetHalo)">
                  <circle cx="0" cy="0" r={p.r + 2.5} fill="rgba(251,146,60,0.18)" />
                  <g transform={`rotate(${roll.toFixed(1)})`}>
                    <circle cx="0" cy="0" r={p.r} fill="url(#plCrimson)" />
                    <circle cx="-5" cy="-4" r="3.6" fill="rgba(67,20,7,0.42)" />
                    <circle cx="6" cy="5" r="2.4" fill="rgba(67,20,7,0.32)" />
                    <circle cx="1" cy="8" r="1.8" fill="rgba(253,186,116,0.32)" />
                  </g>
                </g>
              )}

              {p.id === 'moon' && (
                <g transform={`rotate(${roll.toFixed(1)})`}>
                  <circle cx="0" cy="0" r={p.r + 2} fill="rgba(196,181,253,0.2)" />
                  <circle cx="0" cy="0" r={p.r} fill="url(#plMoon)" />
                  <circle cx="-3" cy="2.5" r="2.2" fill="rgba(30,27,75,0.32)" />
                  <circle cx="3" cy="-3" r="1.4" fill="rgba(255,255,255,0.42)" />
                </g>
              )}
            </g>
          );
        })}

        {/* 4 Rolling Satellites sweeping horizontally across space */}
        {satellites.map((s, idx) => {
          const x = wrapX(s.startX + 830, s.speed);
          const y = s.y + Math.sin(time * s.waveF + idx * 1.9) * s.wave;
          const roll = time * s.roll;
          const half = s.size / 2;

          return (
            <g
              key={`sat-${idx}`}
              transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${roll.toFixed(1)})`}
            >
              <g transform={`translate(${-half}, ${-half})`}>
                <SatelliteGlyph beaconColor={s.beacon} size={s.size} />
              </g>
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}

/* Cinematic electric-cyan & white branching lightning arcs */
function LightningArcs({ flashKey, dramatic, side = 0 }) {
  const paths = dramatic
    ? [
        {
          main: 'M1270 -10 L1160 150 L1200 185 L1030 355 L1075 388 L825 560 L868 590 L590 740 L440 910',
          branches: [
            'M1160 150 L1085 215 L1038 206',
            'M1030 355 L920 385 L882 435',
            'M825 560 L710 538 L668 572',
            'M590 740 L638 820',
          ],
        },
      ]
    : [
        {
          main: 'M1160 15 L1110 112 L1138 138 L1048 258 L1068 286 L992 375',
          branches: ['M1110 112 L1052 150', 'M1048 258 L985 280'],
        },
        {
          main: 'M240 10 L292 106 L262 136 L345 262 L322 292 L396 382',
          branches: ['M292 106 L348 142', 'M345 262 L408 285'],
        },
      ];

  const bolt = paths[side % paths.length];

  return (
    <AnimatePresence>
      {flashKey > 0 && (
        <motion.svg
          key={flashKey}
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          initial={{ opacity: 0 }}
          animate={{
            opacity: dramatic
              ? [0, 1, 0.42, 0.96, 0.15, 0]
              : [0, 0.78, 0.18, 0.56, 0],
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: dramatic ? 0.48 : 0.4, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 w-full h-full z-10"
        >
          <defs>
            <filter id="galaxyBoltGlow" x="-45%" y="-45%" width="190%" height="190%">
              <feGaussianBlur stdDeviation={dramatic ? '6' : '4'} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#galaxyBoltGlow)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={bolt.main} stroke="#7DD3FC" strokeWidth={dramatic ? 5.5 : 3} opacity="0.72" />
            <path d={bolt.main} stroke="#FFFFFF" strokeWidth={dramatic ? 2.2 : 1.2} />
            {bolt.branches.map((d, i) => (
              <path key={i} d={d} stroke="#7DD3FC" strokeWidth={dramatic ? 1.8 : 1.1} opacity="0.82" />
            ))}
          </g>
        </motion.svg>
      )}
    </AnimatePresence>
  );
}

export default function SpaceIntro({ active, muted, onStartReveal, onComplete }) {
  const [stage, setStage] = useState('idle');
  const [ambientFlash, setAmbientFlash] = useState(0);
  const [launchFlash, setLaunchFlash] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (!active) return;
    setStage('idle');
    setLaunchFlash(0);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const first = setTimeout(() => setAmbientFlash((n) => n + 1), 1300);
    timersRef.current.push(first);
    const intervalId = setInterval(() => {
      setAmbientFlash((n) => n + 1);
    }, 3400);

    return () => {
      document.body.style.overflow = prev;
      clearInterval(intervalId);
      clearTimers();
    };
  }, [active]);

  const handleLaunch = () => {
    if (stage !== 'idle') return;
    clearTimers();

    if (!muted) {
      playSpaceLaunchSound();
    }

    setStage('flash');
    setLaunchFlash((n) => n + 1);
    timersRef.current.push(setTimeout(() => setStage('warp'), 380));
    timersRef.current.push(
      setTimeout(() => {
        setStage('reveal');
        onStartReveal();
      }, 1000)
    );
    timersRef.current.push(setTimeout(onComplete, 1800));
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleLaunch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    if (!active || muted || stage !== 'idle') return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        const probe = new AC();
        if (probe.state === 'running') {
          probe.close().catch(() => {});
          playSpaceLaunchSound();
        } else {
          probe.close().catch(() => {});
        }
      }
    } catch {
      // Browser requires user gesture for audio — handled by click/keydown
    }
  }, [active, muted, stage]);

  const isLaunching = stage === 'flash' || stage === 'warp' || stage === 'reveal';
  const isWarping = stage === 'warp' || stage === 'reveal';

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="space-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Enter portfolio"
          onClick={handleLaunch}
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'reveal' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: stage === 'reveal' ? 0.78 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050508] cursor-pointer select-none"
        >
          {/* 5 Spinning + Horizontally Rolling Spiral Galaxies + Parallax Stars + Meteors */}
          <GalaxySpaceCanvas warpActive={isWarping} flashActive={stage === 'flash'} />

          {/* Subtle Cyan Lightning Cloud Flash */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: stage === 'flash' ? [0, 0.26, 0.08, 0.22, 0] : 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 bg-[#7DD3FC]"
          />

          {/* 4 Horizontally Rolling Planets + 4 Rolling/Spinning Satellites */}
          <HorizontalCosmosBodies warping={isWarping} />

          {/* Ambient alternating distant lightning arcs */}
          {!isLaunching && <LightningArcs flashKey={ambientFlash} dramatic={false} side={ambientFlash} />}

          {/* Dramatic diagonal thunder strike on launch */}
          <LightningArcs flashKey={launchFlash} dramatic />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
