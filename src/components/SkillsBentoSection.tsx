import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CAPABILITY_COLUMNS } from '../data/portfolio';
import { arcadeSfx } from '../lib/arcadeAudio';

const LOOT_COLORS = [
  { bg: 'bg-[#E9F5CE]', accent: '#4D7C0F', text: '#0F380F' },
  { bg: 'bg-[#E0F2FE]', accent: '#0284C7', text: '#0C4A6E' },
  { bg: 'bg-[#FFE4E6]', accent: '#E11D48', text: '#881337' },
  { bg: 'bg-[#FEF3C7]', accent: '#D97706', text: '#78350F' },
  { bg: 'bg-[#F3E8FF]', accent: '#7E22CE', text: '#581C87' },
];

export function SkillsBentoSection() {
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const allOpened = CAPABILITY_COLUMNS.every((col) => opened[col.index]);

  const toggleBox = (index: string) => {
    setOpened((prev) => {
      const next = !prev[index];
      if (next) {
        arcadeSfx.playStart();
      } else {
        arcadeSfx.playClick();
      }
      return { ...prev, [index]: next };
    });
  };

  const toggleAll = () => {
    if (allOpened) {
      arcadeSfx.playClick();
      setOpened({});
    } else {
      arcadeSfx.playStart();
      const all: Record<string, boolean> = {};
      for (const col of CAPABILITY_COLUMNS) all[col.index] = true;
      setOpened(all);
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl border-b-2 border-[#1E2028]/15 px-5 py-24 sm:px-8 lg:py-28"
    >
      <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#FEF08A] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#78350F]">
            LV.03 // Mystery Loadout
          </span>
          <h2
            id="skills-heading"
            className="font-pixel mt-4 text-3xl font-bold tracking-tight text-[#1E2028] sm:text-5xl"
          >
            Hit a <span className="text-[#CA8A04]">? Block</span> to reveal skills.
          </h2>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-2 self-start rounded-xl border-2 border-[#1E2028] bg-[#FACC15] px-4 py-2 font-pixel text-xs font-bold text-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-all hover:bg-[#FDE047] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:self-auto"
        >
          <span>{allOpened ? 'Reset Boxes' : 'Open All Boxes'}</span>
        </button>
      </div>

      {/* 5 Golden Mystery Boxes */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CAPABILITY_COLUMNS.map((col, idx) => {
          const isOpen = !!opened[col.index];
          const loot = LOOT_COLORS[idx % LOOT_COLORS.length];
          const isLastFull = idx === CAPABILITY_COLUMNS.length - 1;

          return (
            <div
              key={col.index}
              className={`flex flex-col ${isLastFull ? 'md:col-span-2' : ''}`}
            >
              {/* Golden Mystery Block Button */}
              <motion.button
                type="button"
                onClick={() => toggleBox(col.index)}
                whileHover={{ y: -3 }}
                whileTap={{ y: -12, scale: 0.98 }}
                animate={isOpen ? { y: [0, -10, 0] } : { y: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                aria-expanded={isOpen}
                className={`group relative flex w-full items-center justify-between rounded-2xl border-2 border-[#1E2028] p-5 text-left transition-colors sm:p-6 ${
                  isOpen
                    ? 'bg-[#D6D3C9] text-[#525665] shadow-[4px_4px_0px_#1E2028]'
                    : 'bg-[#FACC15] text-[#422006] shadow-[6px_6px_0px_#1E2028] hover:bg-[#FDE047]'
                }`}
              >
                {/* 4 Corner Pixel Rivets */}
                <span aria-hidden="true" className="absolute top-2 left-2 h-1.5 w-1.5 bg-[#1E2028]/35" />
                <span aria-hidden="true" className="absolute top-2 right-2 h-1.5 w-1.5 bg-[#1E2028]/35" />
                <span aria-hidden="true" className="absolute bottom-2 left-2 h-1.5 w-1.5 bg-[#1E2028]/35" />
                <span aria-hidden="true" className="absolute bottom-2 right-2 h-1.5 w-1.5 bg-[#1E2028]/35" />

                <div className="flex items-center gap-4 pl-2">
                  {/* Classic '?' Icon Box */}
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E2028] font-pixel text-2xl font-bold shadow-[2px_2px_0px_#1E2028] ${
                      isOpen
                        ? 'bg-[#EAE6DA] text-[#525665]'
                        : 'bg-[#FEF08A] text-[#78350F]'
                    }`}
                  >
                    {isOpen ? '✓' : '?'}
                  </span>

                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-75">
                      Box {col.index}
                    </span>
                    <h3 className="font-pixel text-lg font-bold tracking-tight sm:text-xl">
                      {col.title}
                    </h3>
                  </div>
                </div>

                <span
                  className={`rounded-lg border-2 border-[#1E2028] px-3 py-1 font-pixel text-[11px] font-bold uppercase ${
                    isOpen ? 'bg-[#EAE6DA] text-[#525665]' : 'bg-white text-[#1E2028]'
                  }`}
                >
                  {isOpen ? 'Opened' : 'Hit ?'}
                </span>
              </motion.button>

              {/* Pop-Out Loot Drawer */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                    className="overflow-hidden"
                  >
                    <div
                      style={{ boxShadow: `5px 5px 0px ${loot.accent}` }}
                      className={`mt-3 rounded-2xl border-2 border-[#1E2028] ${loot.bg} p-5 sm:p-6`}
                    >
                      <div className="flex flex-wrap gap-2.5">
                        {col.items.map((item, itemIdx) => {
                          const isHovered = hoveredSkill === item;
                          return (
                            <motion.button
                              key={item}
                              type="button"
                              initial={{ opacity: 0, scale: 0.85, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{
                                type: 'spring',
                                stiffness: 300,
                                damping: 20,
                                delay: itemIdx * 0.04,
                              }}
                              whileHover={{ y: -3 }}
                              whileTap={{ scale: 0.97 }}
                              onMouseEnter={() => {
                                if (hoveredSkill !== item) {
                                  setHoveredSkill(item);
                                  arcadeSfx.playTick();
                                }
                              }}
                              onMouseLeave={() => setHoveredSkill(null)}
                              onClick={() => arcadeSfx.playClick()}
                              style={
                                isHovered
                                  ? { boxShadow: `3px 3px 0px ${loot.accent}` }
                                  : undefined
                              }
                              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#1E2028] transition-all sm:text-sm"
                            >
                              <span
                                aria-hidden="true"
                                className="h-2.5 w-2.5 rounded-sm border border-[#1E2028]/40 transition-colors"
                                style={{
                                  backgroundColor: isHovered ? loot.accent : '#EAE6DA',
                                }}
                              />
                              <span>{item}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
