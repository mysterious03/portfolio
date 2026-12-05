import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, List, SpeakerHigh, SpeakerSlash, X } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';
import { arcadeSfx } from '../lib/arcadeAudio';

const SECTIONS = [
  { id: 'top', label: 'Start' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Loadout' },
  { id: 'research', label: 'Quests' },
  { id: 'experience', label: 'Log' },
  { id: 'contact', label: 'Link' },
];

export function DynamicIslandNav() {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState('top');
  const [soundOn, setSoundOn] = useState(true);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 200, damping: 28 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 },
    );

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeLabel = SECTIONS.find((s) => s.id === activeId)?.label ?? 'Start';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-3">
      <motion.nav
        layout
        aria-label="Dynamic navigation"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="pointer-events-auto relative max-w-[95vw] overflow-hidden rounded-2xl border-2 border-[#1E2028] bg-[#272935]/95 text-[#F5F2E8] shadow-[4px_4px_0px_#1E2028] backdrop-blur-xl"
      >
        <AnimatePresence mode="wait" initial={false}>
          {!expanded ? (
            <motion.div
              key="compact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              className="flex items-center gap-3 px-4 py-2.5"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635]" aria-hidden="true" />
              <span className="font-pixel text-xs font-semibold tracking-wider text-[#F5F2EB]">
                {activeLabel}
              </span>

              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
                  className="h-full w-full bg-[#A3E635]"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = arcadeSfx.toggle();
                  setSoundOn(next);
                }}
                aria-label={soundOn ? 'Mute arcade sound' : 'Unmute arcade sound'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#A3E635] transition-colors hover:bg-[#A3E635] hover:text-[#1E2028]"
              >
                {soundOn ? (
                  <SpeakerHigh className="h-3.5 w-3.5" />
                ) : (
                  <SpeakerSlash className="h-3.5 w-3.5 text-[#94A3B8]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  arcadeSfx.playClick();
                  setExpanded(true);
                }}
                aria-expanded={expanded}
                aria-label="Expand navigation"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#F5F2EB] transition-colors hover:bg-[#A3E635] hover:text-[#1E2028]"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="flex flex-wrap items-center justify-center gap-1 p-2 sm:flex-nowrap sm:gap-1.5"
            >
              {SECTIONS.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => {
                      arcadeSfx.playClick();
                      setActiveId(sec.id);
                      setExpanded(false);
                    }}
                    className={`relative rounded-xl px-3 py-1.5 font-pixel text-xs transition-colors ${
                      isActive ? 'text-[#1E2028] font-bold' : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="island-active-pill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-[#A3E635]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{sec.label}</span>
                  </a>
                );
              })}

              <span className="mx-1 hidden h-4 w-px bg-white/15 sm:inline-block" aria-hidden="true" />

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => arcadeSfx.playStart()}
                className="inline-flex items-center gap-1 rounded-xl bg-[#E11D48] px-3 py-1.5 font-pixel text-xs font-bold text-white transition-colors hover:bg-[#FB7185]"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Collapse navigation"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[#94A3B8] hover:text-white sm:hidden"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
