import React, { useCallback, useState } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { DisciplineMarquee } from './components/Marquee';
import AboutIntroSection from './components/AboutIntroSection';
import WorkSection from './components/WorkSection';
import ProcessSection from './components/ProcessSection';
import InitiativesSection from './components/InitiativesSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import ResumeModal from './components/ResumeModal';
import SpaceIntro from './components/SpaceIntro';
import { ScrollProgress } from './components/MotionEffects';
import BackgroundAnimation from './components/BackgroundAnimation';
import { playToggleChime } from './utils/spaceSound';

const INTRO_SESSION_KEY = 'spaceIntroSeen';
const MUTE_STORAGE_KEY = 'sanjay_portfolio_muted';

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function getInitialMuted() {
  try {
    return window.localStorage.getItem(MUTE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Plays once per browsing session; replayable from the navbar
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntro());
  const [portfolioRevealed, setPortfolioRevealed] = useState(() => hasSeenIntro());
  const [muted, setMuted] = useState(() => getInitialMuted());

  const handleStartReveal = useCallback(() => {
    setPortfolioRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    setPortfolioRevealed(true);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setPortfolioRevealed(false);
    setShowIntro(true);
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MUTE_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      if (!next) {
        playToggleChime();
      }
      return next;
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-transparent text-white font-sans relative">
        <BackgroundAnimation />

        {/* Cinematic Space, Thunder & Satellites Intro Overlay */}
        <SpaceIntro
          active={showIntro}
          muted={muted}
          onStartReveal={handleStartReveal}
          onComplete={handleIntroComplete}
        />

        {/* Scroll progress stays outside transformed wrapper for true fixed positioning */}
        {!showIntro && <ScrollProgress />}

        {/* Portfolio smoothly reveals (scale 0.96 -> 1, opacity 0 -> 1); clears transform on end */}
        <motion.div
          initial={false}
          animate={
            portfolioRevealed
              ? { opacity: 1, scale: 1, transitionEnd: { transform: 'none' } }
              : { opacity: 0, scale: 0.96 }
          }
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="origin-center"
        >
          <Navbar
            onOpenResume={() => setResumeOpen(true)}
            muted={muted}
            onToggleMute={handleToggleMute}
            onReplayIntro={handleReplayIntro}
          />

          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Hero />
            <DisciplineMarquee />
            <AboutIntroSection />
            <WorkSection onOpenCaseStudy={setSelectedProject} />
            <ProcessSection />
            <InitiativesSection />
            <AboutSection onOpenResume={() => setResumeOpen(true)} />
            <ContactSection />
          </main>

          <Footer onOpenResume={() => setResumeOpen(true)} />
        </motion.div>

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
