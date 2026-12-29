import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { EDUCATION, OWNER, PROJECTS, RESUME_TEXT } from '../data/portfolio';
import { EDITORIAL_EASE } from './Reveal';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const handleDownloadTxt = () => {
    const blob = new Blob([RESUME_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'SANJAY_MANI_S_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="resume-print-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            id="resume-print-dialog"
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#121212]/95 backdrop-blur-xl border border-white/15 p-5 sm:p-8 shadow-2xl"
          >
            {/* Modal Controls (hidden when printing) */}
            <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-white"
                >
                  Official Curriculum Vitae
                </h2>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#A1A1AA] mt-0.5">
                  {OWNER.name} · {OWNER.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-[#0A0A0A] text-[12px] font-semibold hover:bg-[#E4E4E7] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white/[0.08] border border-white/15 hover:border-white/35 text-white text-[12px] font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.TXT</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 hover:border-white/35 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Sheet */}
            <article
              id="resume-sheet"
              className="bg-white border border-[#E5E5E5] text-[#111111] rounded-xl p-6 sm:p-10 space-y-5 text-[12.5px] leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <header className="text-center pb-4 border-b border-neutral-200">
                <h1 className="font-display text-2xl font-extrabold tracking-tight uppercase text-[#0A0A0A]">
                  {OWNER.name}
                </h1>
                <p className="text-neutral-700 font-medium text-[13px] mt-0.5">
                  {OWNER.role} · {OWNER.location}
                </p>
                <p className="text-neutral-600 text-[11.5px] mt-1.5">
                  {OWNER.email} &nbsp;|&nbsp; {OWNER.academicEmail} &nbsp;|&nbsp; {OWNER.phone}
                </p>
                <p className="text-neutral-500 text-[11px] mt-0.5">
                  {OWNER.portfolioDisplay} &nbsp;|&nbsp; linkedin.com/in/sanjay-mani-s-08160b373 &nbsp;|&nbsp; github.com/sanjaymaniss23it-hue
                </p>
              </header>

              <section>
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-neutral-200 pb-1 mb-2">
                  Professional Summary
                </h3>
                <p className="text-neutral-700">
                  Final-year Information Technology student and aspiring UI/UX Designer &amp;
                  Full-Stack Developer skilled in Figma, wireframing, user flows, and clickable
                  prototypes, with hands-on experience in React, HTML, CSS, JavaScript, Java, MySQL,
                  and MongoDB. Focused on applying design thinking, user research, and engineering
                  discipline to build clean, accessible digital products.
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-neutral-200 pb-1 mb-2">
                  Core Skills
                </h3>
                <p className="text-neutral-700">
                  <strong className="text-[#0A0A0A]">Design:</strong> Figma, UI/UX Design,
                  Wireframing, User Flows, Clickable Prototyping, High-Fidelity Mockups, Responsive
                  Design, Design Thinking, User Research, Usability Testing, Accessibility (WCAG)
                </p>
                <p className="text-neutral-700 mt-1">
                  <strong className="text-[#0A0A0A]">Engineering:</strong> React, HTML, CSS,
                  JavaScript, Java, MongoDB, MySQL, Problem Solving
                </p>
                <p className="text-neutral-700 mt-1">
                  <strong className="text-[#0A0A0A]">Tools &amp; AI Workflow:</strong> Framer,
                  Sketch, Canva, GitHub, Cursor AI, Claude, Gemini, Codex, Stitch, Lovable,
                  Antigravity
                </p>
              </section>

              <section>
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-neutral-200 pb-1 mb-2">
                  Education
                </h3>
                <div className="space-y-2.5">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="flex justify-between items-start gap-4">
                      <div>
                        <p className="font-bold text-[#0A0A0A]">{edu.degree}</p>
                        <p className="text-neutral-600">{edu.institution}, {edu.location}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-semibold text-neutral-800">{edu.period}</p>
                        <p className="font-bold text-[#0A0A0A]">{edu.score}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-neutral-200 pb-1 mb-2">
                  Selected Projects
                </h3>
                <div className="space-y-1.5">
                  {PROJECTS.map((project) => (
                    <p key={project.id} className="text-neutral-700">
                      <strong className="text-[#0A0A0A]">
                        {project.index}. {project.title} ({project.category}):
                      </strong>{' '}
                      {project.summary}
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A] border-b border-neutral-200 pb-1 mb-2">
                  Achievements &amp; Interests
                </h3>
                <ul className="list-disc pl-4 space-y-1 text-neutral-700">
                  <li>Regularly solve algorithmic problems on LeetCode.</li>
                  <li>
                    Interests: UI/UX Design, Product Design, User Experience Research, Full-Stack
                    Front-End Development.
                  </li>
                </ul>
              </section>
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
