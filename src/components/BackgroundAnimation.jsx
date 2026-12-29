import React from 'react';

/* Single fixed global Fluid Noise & Grain background running smoothly
   behind every section (Hero, About, Work, Process, Initiatives, Contact, Footer). */
export default function BackgroundAnimation() {
  return (
    <div
      aria-hidden="true"
      className="no-print fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#0A0A0A]"
    >
      {/* Large Soft Organic Fluid Gradient Blobs */}
      <div
        className="animate-fluid-slow-a absolute -top-[22%] -left-[16%] w-[72vw] h-[72vw] max-w-[1100px] max-h-[1100px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #2a2a35 0%, #1c1c24 42%, rgba(10,10,10,0) 72%)',
          filter: 'blur(120px)',
          willChange: 'transform',
        }}
      />

      <div
        className="animate-fluid-slow-b absolute top-[18%] -right-[18%] w-[68vw] h-[68vw] max-w-[1050px] max-h-[1050px] rounded-full opacity-85"
        style={{
          background:
            'radial-gradient(circle at 55% 45%, #1c1c24 0%, #111118 48%, rgba(10,10,10,0) 74%)',
          filter: 'blur(120px)',
          willChange: 'transform',
        }}
      />

      <div
        className="animate-fluid-slow-c absolute -bottom-[24%] left-[18%] w-[76vw] h-[76vw] max-w-[1150px] max-h-[1150px] rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, #2a2a35 0%, #111118 46%, rgba(10,10,10,0) 72%)',
          filter: 'blur(120px)',
          willChange: 'transform',
        }}
      />

      {/* Very Faint Smooth Topographic Contour Curves (opacity-[0.06]) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="animate-contour-drift absolute inset-0 w-full h-full opacity-[0.06]"
        style={{ willChange: 'transform' }}
      >
        <g fill="none" stroke="#FFFFFF" strokeWidth="1">
          <path d="M-120 180 C 180 60, 440 310, 760 200 C 1080 90, 1280 290, 1560 160" />
          <path d="M-120 235 C 200 115, 460 365, 780 255 C 1100 145, 1300 345, 1560 215" />
          <path d="M-120 290 C 220 170, 480 420, 800 310 C 1120 200, 1320 400, 1560 270" />
          <path d="M-120 530 C 170 420, 490 660, 840 500 C 1160 360, 1320 590, 1560 445" />
          <path d="M-120 590 C 190 480, 510 720, 860 560 C 1180 420, 1340 650, 1560 505" />
          <path d="M-120 650 C 210 540, 530 780, 880 620 C 1200 480, 1360 710, 1560 565" />
          <ellipse cx="1090" cy="240" rx="260" ry="135" transform="rotate(-14 1090 240)" />
          <ellipse cx="1090" cy="240" rx="185" ry="92" transform="rotate(-14 1090 240)" />
          <ellipse cx="1090" cy="240" rx="110" ry="52" transform="rotate(-14 1090 240)" />
          <ellipse cx="290" cy="690" rx="290" ry="145" transform="rotate(11 290 690)" />
          <ellipse cx="290" cy="690" rx="200" ry="96" transform="rotate(11 290 690)" />
        </g>
      </svg>

      {/* Microscopic Analog Film Grain Layer (opacity-[0.05] mix-blend-overlay) */}
      <div
        className="fixed inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}
