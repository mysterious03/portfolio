import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GameController,
  PaintBrush,
  Robot,
  Heart,
  Gear,
  CheckCircle,
  Code,
} from '@phosphor-icons/react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';
import { arcadeSfx } from '../lib/arcadeAudio';
import experienceSceneUrl from '../assets/scene-experience.webp';

function getStageIcon(stage: string) {
  switch (stage) {
    case 'STG-01':
      return PaintBrush;
    case 'STG-02':
      return Code;
    case 'STG-03':
      return Robot;
    case 'STG-04':
      return Heart;
    default:
      return Gear;
  }
}

export function ExperienceSection() {
  const [poppedStage, setPoppedStage] = useState<string | null>(null);

  const handleStageClick = (stage: string) => {
    arcadeSfx.playStart();
    setPoppedStage(stage);
    window.setTimeout(() => {
      setPoppedStage((curr) => (curr === stage ? null : curr));
    }, 900);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-28"
    >
      {/* Header + Workstation Scene Card */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#FECDD3] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#881337]">
            LV.05 // Arcade Log
          </span>
          <h2
            id="experience-heading"
            className="font-pixel mt-4 text-3xl font-bold tracking-tight text-[#1E2028] sm:text-4xl"
          >
            Experience <span className="text-[#E11D48]">(Quests)</span>
          </h2>
          <p className="mt-2 font-mono text-xs text-[#525665]">
            Shipping across AI &amp; design. Select any stage cartridge below to play its clear chime.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#F5F2E8] px-3.5 py-2 shadow-[3px_3px_0px_#1E2028]">
            <GameController className="h-4 w-4 text-[#E11D48]" weight="fill" aria-hidden="true" />
            <span className="font-pixel text-[11px] font-bold text-[#1E2028]">
              {EXPERIENCE_ITEMS.length} STAGES CLEARED
            </span>
          </div>
        </div>

        {/* Pixel Workstation Artwork Card */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-3 shadow-[5px_5px_0px_#1E2028]">
            <img
              src={experienceSceneUrl}
              alt="Pixel-art Suriya coding at a desktop workstation"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-xl border-2 border-[#1E2028] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Stage Cartridge Cards */}
      <div className="mt-12 grid grid-cols-1 gap-5">
        {EXPERIENCE_ITEMS.map((item, idx) => {
          const Icon = getStageIcon(item.stage);
          const isPopping = poppedStage === item.stage;

          return (
            <motion.button
              key={`${item.org}-${item.role}`}
              type="button"
              onClick={() => handleStageClick(item.stage)}
              onMouseEnter={() => arcadeSfx.playTick()}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              animate={isPopping ? { x: [0, 4, 0], scale: [1, 1.015, 1] } : undefined}
              className="group relative flex w-full flex-col gap-4 rounded-2xl border-2 border-[#1E2028] p-5 text-left shadow-[5px_5px_0px_#1E2028] transition-transform duration-150 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2028] sm:flex-row sm:items-center sm:justify-between"
              style={{ backgroundColor: item.surface }}
            >
              <div className="flex items-start gap-4 sm:items-center">
                {/* Pixel Stage Emblem */}
                <div
                  className="flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-xl border-2 border-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-transform duration-150 group-hover:-rotate-3 group-hover:scale-105"
                  style={{ backgroundColor: item.accent }}
                >
                  <Icon className="h-5 w-5 text-[#1E2028]" weight="fill" aria-hidden="true" />
                  <span className="mt-0.5 font-pixel text-[8px] font-bold text-[#1E2028]">
                    {item.stage}
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-[#1E2028] bg-[#1E2028] px-2 py-0.5 font-pixel text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.mode}
                    </span>
                    <span className="rounded border border-[#1E2028]/30 bg-white/85 px-2 py-0.5 font-mono text-[11px] font-bold text-[#1E2028]">
                      {item.org}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#525665]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#1E2028] sm:text-lg">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#3F4250]">{item.detail}</p>
                </div>
              </div>

              {/* Right-side Status Pill */}
              <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                <span className="inline-flex items-center gap-1 rounded-lg border-2 border-[#1E2028] bg-white/90 px-2.5 py-1 font-pixel text-[10px] font-bold text-[#15803D] shadow-[2px_2px_0px_#1E2028]">
                  <CheckCircle className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
                  CLEARED
                </span>
              </div>

              {/* Stage Clear Pop-up Toast */}
              <AnimatePresence>
                {isPopping && (
                  <motion.span
                    initial={{ opacity: 0, y: 6, scale: 0.85 }}
                    animate={{ opacity: 1, y: -10, scale: 1 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.45 }}
                    className="pointer-events-none absolute top-2 right-3 rounded-md border-2 border-[#1E2028] bg-[#A3E635] px-2 py-0.5 font-pixel text-[10px] font-bold text-[#1E2028] shadow-[2px_2px_0px_#1E2028]"
                  >
                    STAGE CLEAR!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
