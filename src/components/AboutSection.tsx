import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { arcadeSfx } from '../lib/arcadeAudio';
import suriyaHiUrl from '../assets/suriya-hi.webp';

const THINKING_PRINCIPLES = [
  {
    num: '01',
    title: 'Curiosity Over Credentials',
    body: 'Walking into unfamiliar fields without formal training forces you to question every assumption instead of following a script.',
  },
  {
    num: '02',
    title: 'First Principles First',
    body: 'Before reaching for a framework, look at the raw signal, the constraint, and the exact moment the system breaks.',
  },
  {
    num: '03',
    title: 'Stay Until It Clicks',
    body: 'The interesting part of any problem starts after version one fails. Most ideas work if you stay with them long enough.',
  },
];

const HOW_I_DO_IT = [
  {
    num: '01',
    title: 'Probe the Edge',
    body: 'Start with a blank file and the smallest experiment that proves whether the hunch is real—no heavy setup until the core mechanism works.',
  },
  {
    num: '02',
    title: 'Strip the Noise',
    body: 'Cut every layer, dependency, and interface element that doesn’t earn its place. Local-first, fast, and clear beats over-engineered.',
  },
  {
    num: '03',
    title: 'Ship & Refine',
    body: 'Put it into real hands, watch where it breaks or feels awkward, and keep iterating until the whole interaction feels effortless.',
  },
];

const STAGES = [
  { id: '01', label: 'ABOUT' },
  { id: '02', label: 'THINK' },
  { id: '03', label: 'BUILD' },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [activeThink, setActiveThink] = useState(0);
  const [activeDo, setActiveDo] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
  });

  const barScaleX = useTransform(smoothProgress, [0, 1], [0.05, 1]);
  const runnerLeft = useTransform(smoothProgress, [0, 1], ['2%', '94%']);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const next = latest < 0.38 ? 0 : latest < 0.72 ? 1 : 2;
    if (next !== stage) {
      setStage(next);
    }
  });

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl border-b-2 border-[#1E2028]/15 px-5 py-24 sm:px-8 lg:py-32"
    >
      {/* Scroll-Driven Game Boy Quest Bar */}
      <div className="mb-14 rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-5 shadow-[5px_5px_0px_#1E2028]">
        <div className="flex flex-wrap items-center justify-between gap-2 font-pixel text-xs">
          <span className="rounded-md bg-[#1E2028] px-2.5 py-1 text-[#A3E635]">
            LV.01 // ABOUT ME
          </span>
          <div className="flex items-center gap-4">
            {STAGES.map((s, idx) => (
              <span
                key={s.id}
                className={`transition-colors ${
                  stage >= idx ? 'font-bold text-[#1E2028]' : 'text-[#525665]/45'
                }`}
              >
                {s.id}·{s.label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mt-4 h-3.5 w-full overflow-hidden rounded-full border-2 border-[#1E2028] bg-[#DFDACB]">
          <motion.div
            style={{ scaleX: barScaleX, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#84CC16]"
          />
          <motion.span
            style={{ left: runnerLeft }}
            aria-hidden="true"
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-sm border border-[#1E2028] bg-[#F5F2E8]"
          />
        </div>
      </div>

      {/* Who I Am Narrative */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2
          id="about-heading"
          className="font-pixel max-w-5xl text-3xl font-bold leading-[1.06] tracking-tight text-[#1E2028] sm:text-5xl lg:text-[3.5rem]"
        >
          I&apos;m Suriya Prakash—I don&apos;t wait for a syllabus.{' '}
          <span className="text-[#E11D48]">I follow the question.</span>
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-6 shadow-[5px_5px_0px_#1E2028] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Player Card with Suriya Pixel Character */}
          <div className="lg:col-span-4">
            <motion.button
              type="button"
              onClick={() => arcadeSfx.playStart()}
              onMouseEnter={() => arcadeSfx.playTick()}
              whileTap={{ y: -6 }}
              className="group flex w-full flex-col items-center rounded-xl border-2 border-[#1E2028] bg-[#EAE6DA] p-4 text-center shadow-[4px_4px_0px_#1E2028] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E2028]"
            >
              <div className="flex w-full items-center justify-between font-pixel text-[10px] text-[#525665]">
                <span className="rounded bg-[#1E2028] px-1.5 py-0.5 text-[#A3E635]">P1</span>
                <span>HP ♥♥♥</span>
              </div>

              <div className="relative mt-3 flex w-full items-end justify-center overflow-hidden rounded-lg border-2 border-[#1E2028] bg-[#DFDACB] px-3 pt-4">
                <img
                  src={suriyaHiUrl}
                  alt="Pixel-art Suriya Prakash saying Hi!"
                  loading="lazy"
                  decoding="async"
                  className="block max-h-52 w-full object-contain object-bottom transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </div>

              <p className="mt-3 font-pixel text-xs font-bold text-[#1E2028]">
                Suriya Prakash
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#525665]">
                AI/ML Student · Builder
              </p>
            </motion.button>
          </div>

          {/* Bio Narrative */}
          <div className="space-y-5 lg:col-span-8">
            <p className="text-lg leading-relaxed text-[#1E2028] sm:text-xl">
              Second-year CS &amp; AI student at B. S. Abdur Rahman Crescent Institute (NIAT
              Collaboration Program) in Chennai. Outside of class, I explore browser
              intelligence, local-first AI tools, voice accessibility, and hardware-software
              prototypes.
            </p>

            <p className="text-base leading-relaxed text-[#525665] sm:text-lg">
              When something catches my attention—how a cursor hesitates, how a webpage
              mutates underneath an interface, or how a vibration carries hidden data—I open a
              blank file and test what happens. Build version one ugly, watch where it
              breaks, strip away the noise, and wrestle with questions bigger than today.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Side-by-Side Interactive Arcade Lists: How I Think + How I Do It */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-6 shadow-[5px_5px_0px_#1E2028]">
          <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#1E2028] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#A3E635]">
            01 // How I Think
          </span>
          <div className="mt-5 divide-y divide-[#1E2028]/15 border-t-2 border-[#1E2028]">
            {THINKING_PRINCIPLES.map((item, idx) => {
              const active = activeThink === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onMouseEnter={() => {
                    if (activeThink !== idx) {
                      setActiveThink(idx);
                      arcadeSfx.playTick();
                    }
                  }}
                  onClick={() => {
                    setActiveThink(idx);
                    arcadeSfx.playClick();
                  }}
                  className={`group block w-full rounded-lg px-2 py-5 text-left transition-colors ${
                    active ? 'bg-[#EAE6DA]/70' : 'hover:bg-[#EAE6DA]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-pixel text-sm transition-colors ${
                          active ? 'font-bold text-[#1E2028]' : 'text-[#525665]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#1E2028] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-sm border border-[#1E2028] transition-colors ${
                        active ? 'bg-[#A3E635]' : 'bg-[#DFDACB]'
                      }`}
                    />
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#525665] sm:text-base">
                    {item.body}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-6 shadow-[5px_5px_0px_#1E2028]">
          <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#1E2028] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#A3E635]">
            02 // How I Do It
          </span>
          <div className="mt-5 divide-y divide-[#1E2028]/15 border-t-2 border-[#1E2028]">
            {HOW_I_DO_IT.map((item, idx) => {
              const active = activeDo === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onMouseEnter={() => {
                    if (activeDo !== idx) {
                      setActiveDo(idx);
                      arcadeSfx.playTick();
                    }
                  }}
                  onClick={() => {
                    setActiveDo(idx);
                    arcadeSfx.playClick();
                  }}
                  className={`group block w-full rounded-lg px-2 py-5 text-left transition-colors ${
                    active ? 'bg-[#EAE6DA]/70' : 'hover:bg-[#EAE6DA]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-pixel text-sm transition-colors ${
                          active ? 'font-bold text-[#1E2028]' : 'text-[#525665]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#1E2028] sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-3 w-3 rounded-sm border border-[#1E2028] transition-colors ${
                        active ? 'bg-[#A3E635]' : 'bg-[#DFDACB]'
                      }`}
                    />
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-[#525665] sm:text-base">
                    {item.body}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
