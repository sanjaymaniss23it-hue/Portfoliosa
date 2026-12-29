import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { OWNER } from '../data/portfolio';
import { EDITORIAL_EASE } from './Reveal';

const NAV_LINKS = [
  { id: 'about', label: 'About', type: 'anchor' },
  { id: 'work', label: 'Work', type: 'anchor' },
  { id: 'contact', label: 'Contact', type: 'anchor' },
  { id: 'resume', label: 'View Resume', type: 'resume' },
];

const WHATSAPP_URL = `https://wa.me/${OWNER.phone.replace(/\D/g, '')}`;

export default function Navbar({ onOpenResume, muted, onToggleMute, onReplayIntro }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sectionIds = ['about', 'work', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!contactOpen) return;
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setContactOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setContactOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [contactOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-white focus:text-[#0A0A0A] focus:text-xs focus:font-semibold focus:shadow-lg focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={`no-print sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-300 border-b border-white/10 ${
          scrolled || menuOpen || contactOpen ? 'bg-[#121212]/80' : 'bg-[#121212]/55'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 md:h-[70px] flex items-center justify-between gap-4">
          {/* Left: Minimal Wordmark / Monogram */}
          <a
            href="#top"
            className="group inline-flex items-baseline font-display text-[19px] font-extrabold tracking-tight text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-md"
          >
            <span>Sanjay</span>
            <span className="text-[#10B981] transition-transform duration-200 group-hover:scale-125">
              .
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = item.type === 'anchor' && activeId === item.id;
              if (item.type === 'resume') {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={onOpenResume}
                    className="px-3.5 py-2 rounded-full text-[15px] font-medium text-[#B4B4BC] hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                  >
                    {item.label}
                  </button>
                );
              }
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 rounded-full text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
                    isActive ? 'text-white' : 'text-[#B4B4BC] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 border border-white/15"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Sound Toggle + Replay + Quick Contact CTA Dropdown + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'Unmute sound' : 'Mute sound'}
              title={muted ? 'Sound muted — click to unmute' : 'Sound on — click to mute'}
              className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-white/35 hover:bg-white/[0.12] flex items-center justify-center text-[#E4E4E7] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              aria-label="Replay intro experience"
              title="Replay intro"
              className="hidden sm:flex w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-white/35 hover:bg-white/[0.12] items-center justify-center text-[#A1A1AA] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <div ref={dropdownRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setContactOpen((prev) => !prev)}
                aria-expanded={contactOpen}
                aria-haspopup="menu"
                className="group inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-[#0A0A0A] hover:bg-[#E4E4E7] text-[14px] font-semibold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
              >
                <span>Get in touch</span>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    contactOpen
                      ? 'rotate-90'
                      : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                  }`}
                />
              </button>

              <AnimatePresence>
                {contactOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Quick contact options"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="absolute right-0 mt-2.5 w-80 rounded-2xl bg-[#121212]/92 backdrop-blur-xl border border-white/15 p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.85)]"
                  >
                    <div className="px-3 pt-2 pb-2.5 mb-1 border-b border-white/10 flex items-center justify-between">
                      <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                        Quick Contact
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#34D399]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        {OWNER.status}
                      </span>
                    </div>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleCopyEmail}
                      className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors text-left"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 shrink-0 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-white">
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-[#34D399]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[14.5px] font-semibold text-white">
                            {copied ? 'Email copied!' : 'Copy email'}
                          </span>
                          <span className="block text-[13px] text-[#A1A1AA] truncate">
                            {OWNER.email}
                          </span>
                        </span>
                      </span>
                    </button>

                    <a
                      href={`mailto:${OWNER.email}`}
                      role="menuitem"
                      onClick={() => setContactOpen(false)}
                      className="group/item w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-8 h-8 shrink-0 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-white">
                          <Mail className="w-3.5 h-3.5" />
                        </span>
                        <span>
                          <span className="block text-[14.5px] font-semibold text-white">
                            Send an email
                          </span>
                          <span className="block text-[13px] text-[#A1A1AA]">
                            Opens default mail app
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover/item:text-white" />
                    </a>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setContactOpen(false)}
                      className="group/item w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-8 h-8 shrink-0 rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 flex items-center justify-center text-[#34D399]">
                          <MessageCircle className="w-3.5 h-3.5" />
                        </span>
                        <span>
                          <span className="block text-[14.5px] font-semibold text-white">
                            WhatsApp
                          </span>
                          <span className="block text-[13px] text-[#A1A1AA]">
                            {OWNER.phone}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover/item:text-white" />
                    </a>

                    <a
                      href={OWNER.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      role="menuitem"
                      onClick={() => setContactOpen(false)}
                      className="group/item w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="w-8 h-8 shrink-0 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center text-white">
                          <Linkedin className="w-3.5 h-3.5" />
                        </span>
                        <span>
                          <span className="block text-[14.5px] font-semibold text-white">
                            LinkedIn
                          </span>
                          <span className="block text-[13px] text-[#A1A1AA]">
                            Connect professionally
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover/item:text-white" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:border-white/35 transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Menu Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="md:hidden overflow-hidden border-t border-white/10 bg-[#121212]/95 backdrop-blur-xl"
            >
              <div className="px-6 py-5 flex flex-col">
                {NAV_LINKS.map((item) =>
                  item.type === 'resume' ? (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenResume();
                      }}
                      className="flex items-center justify-between py-3.5 border-b border-white/10 text-base font-medium text-white text-left"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
                    </button>
                  ) : (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-3.5 border-b border-white/10 text-base font-medium text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
                    </a>
                  )
                )}

                <div className="pt-5 space-y-2.5">
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    Quick Contact
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="w-full h-11 rounded-full bg-white text-[#0A0A0A] text-[15px] font-semibold flex items-center justify-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#059669]" />
                        <span>Email copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy {OWNER.email}</span>
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="h-10 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[#34D399] text-[14.5px] font-semibold flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={OWNER.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="h-10 rounded-full bg-white/[0.08] border border-white/15 text-white text-[14.5px] font-semibold flex items-center justify-center gap-1.5"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onReplayIntro();
                    }}
                    className="w-full h-9 rounded-full bg-transparent border border-white/15 text-[#A1A1AA] hover:text-white text-[13px] font-mono uppercase tracking-[0.1em] flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay intro</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
