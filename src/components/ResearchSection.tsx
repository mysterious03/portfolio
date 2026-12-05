import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Trophy,
  Medal,
  Scroll,
  GitBranch,
  Sparkle,
} from '@phosphor-icons/react';
import { PROFILE, RESEARCH_ITEMS } from '../data/portfolio';
import { arcadeSfx } from '../lib/arcadeAudio';
import achievementsSceneUrl from '../assets/scene-achievements.webp';

function getBadgeIcon(rank: string) {
  switch (rank) {
    case 'GOLD TROPHY':
      return Trophy;
    case 'RESEARCH':
      return Scroll;
    case 'BUILDER':
      return GitBranch;
    default:
      return Medal;
  }
}

export function ResearchSection() {
  const [activeBadge, setActiveBadge] = useState<string | null>(null);
  const [claimed, setClaimed] = useState<Record<string, boolean>>({});

  const totalXp = RESEARCH_ITEMS.reduce((sum, item) => sum + item.xp, 0);

  const handleBadgeClick = (title: string) => {
    arcadeSfx.playAchievement();
    setActiveBadge(title);
    setClaimed((prev) => ({ ...prev, [title]: true }));
    window.setTimeout(() => {
      setActiveBadge((curr) => (curr === title ? null : curr));
    }, 900);
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="mx-auto max-w-6xl border-b-2 border-[#1E2028]/15 px-5 py-24 sm:px-8 lg:py-28"
    >
      {/* Header + Hero Scene Card */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#FEF08A] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#422006]">
            LV.04 // Quests &amp; Badges
          </span>
          <h2
            id="research-heading"
            className="font-pixel mt-4 text-3xl font-bold tracking-tight text-[#1E2028] sm:text-4xl"
          >
            Peer-reviewed &amp; <span className="text-[#CA8A04]">battle-tested.</span>
          </h2>
          <p className="mt-3 font-mono text-xs text-[#525665]">
            Click any arcade badge below to trigger its 8-bit trophy fanfare.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#F5F2E8] px-3.5 py-2 shadow-[3px_3px_0px_#1E2028]">
              <Trophy className="h-4 w-4 text-[#CA8A04]" weight="fill" aria-hidden="true" />
              <span className="font-pixel text-[11px] font-bold text-[#1E2028]">
                {RESEARCH_ITEMS.length}/{RESEARCH_ITEMS.length} UNLOCKED
              </span>
              <span className="rounded bg-[#FEF08A] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#713F12]">
                {totalXp.toLocaleString()} XP
              </span>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeSfx.playTick()}
              onClick={() => arcadeSfx.playClick()}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1E2028] bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs font-bold text-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-transform hover:-translate-y-0.5 hover:bg-[#FEF08A]"
            >
              <span>Browse GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Pixel Trophy Artwork Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-3 shadow-[5px_5px_0px_#1E2028]">
            <img
              src={achievementsSceneUrl}
              alt="Pixel-art Suriya holding a golden trophy on a mountain peak"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-xl border-2 border-[#1E2028] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Interactive Arcade Badges Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {RESEARCH_ITEMS.map((item, idx) => {
          const Icon = getBadgeIcon(item.rank);
          const isPopping = activeBadge === item.title;
          const isClaimed = !!claimed[item.title];

          return (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => handleBadgeClick(item.title)}
              onMouseEnter={() => arcadeSfx.playTick()}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              animate={isPopping ? { y: [0, -8, 0], scale: [1, 1.03, 1] } : undefined}
              className="group relative flex w-full items-start gap-4 rounded-2xl border-2 border-[#1E2028] p-5 text-left shadow-[5px_5px_0px_#1E2028] transition-transform duration-150 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2028]"
              style={{ backgroundColor: item.surface }}
            >
              {/* Pixel Medallion */}
              <div
                className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-transform duration-150 group-hover:rotate-[-6deg] group-hover:scale-105"
                style={{ backgroundColor: item.accent }}
              >
                <Icon className="h-7 w-7 text-[#1E2028]" weight="fill" aria-hidden="true" />
                {idx === 0 && (
                  <span className="absolute -top-2 -right-2 rounded border border-[#1E2028] bg-[#EF4444] px-1 py-0.5 font-pixel text-[8px] font-bold text-white">
                    NEW
                  </span>
                )}
              </div>

              {/* Badge Copy */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded border border-[#1E2028] bg-[#1E2028] px-2 py-0.5 font-pixel text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.rank}
                    </span>
                    <span className="rounded border border-[#1E2028]/30 bg-white/80 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E2028]">
                      {item.badge}
                    </span>
                  </div>

                  <span className="font-pixel text-[10px] font-bold text-[#1E2028]/80">
                    +{item.xp} XP
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold leading-snug text-[#1E2028]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#3F4250]">{item.meta}</p>
              </div>

              {/* Pop-up +XP Arcade Toast */}
              <AnimatePresence>
                {isPopping && (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.85 }}
                    animate={{ opacity: 1, y: -10, scale: 1 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute top-2 right-3 inline-flex items-center gap-1 rounded-md border-2 border-[#1E2028] bg-[#FACC15] px-2 py-0.5 font-pixel text-[10px] font-bold text-[#1E2028] shadow-[2px_2px_0px_#1E2028]"
                  >
                    <Sparkle className="h-3 w-3" weight="fill" aria-hidden="true" />
                    +{item.xp} XP!
                  </motion.span>
                )}
              </AnimatePresence>

              {isClaimed && !isPopping && (
                <span className="sr-only">Achievement badge played</span>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
