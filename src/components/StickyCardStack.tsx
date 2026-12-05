import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { STACK_PROJECTS, type StackProject } from '../data/portfolio';
import {
  CasaLayersDemo,
  DomPulseDemo,
  MatridGridDemo,
  PayvoVoiceDemo,
  PixelPrivacyDemo,
  SentientCursorDemo,
} from './ui/ProjectDemos';

function renderDemo(type: StackProject['demoType']) {
  switch (type) {
    case 'sentient-cursor':
      return <SentientCursorDemo />;
    case 'pixel-privacy':
      return <PixelPrivacyDemo />;
    case 'payvo-voice':
      return <PayvoVoiceDemo />;
    case 'dom-pulse':
      return <DomPulseDemo />;
    case 'matrid-grid':
      return <MatridGridDemo />;
    case 'casa-layers':
      return <CasaLayersDemo />;
  }
}

const CARTRIDGE_THEMES: Record<
  StackProject['theme'],
  { card: string; muted: string; tag: string; badge: string; grip: string }
> = {
  olive: {
    card: 'bg-[#D9E8B5] text-[#0F380F] border-[#1E2028] shadow-[7px_7px_0px_#4D7C0F]',
    muted: 'text-[#306230]',
    tag: 'border-[#0F380F]/25 bg-[#F2F8E3] text-[#0F380F]',
    badge: 'bg-[#0F380F] text-[#D9E8B5]',
    grip: 'bg-[#4D7C0F]/25',
  },
  gold: {
    card: 'bg-[#FEF08A] text-[#422006] border-[#1E2028] shadow-[7px_7px_0px_#CA8A04]',
    muted: 'text-[#854D0E]',
    tag: 'border-[#422006]/25 bg-[#FEFCE8] text-[#422006]',
    badge: 'bg-[#422006] text-[#FEF08A]',
    grip: 'bg-[#CA8A04]/25',
  },
  berry: {
    card: 'bg-[#FFE4E6] text-[#881337] border-[#1E2028] shadow-[7px_7px_0px_#E11D48]',
    muted: 'text-[#9F1239]',
    tag: 'border-[#881337]/20 bg-[#FFF1F2] text-[#881337]',
    badge: 'bg-[#E11D48] text-white',
    grip: 'bg-[#E11D48]/20',
  },
  indigo: {
    card: 'bg-[#E0E7FF] text-[#1E1B4B] border-[#1E2028] shadow-[7px_7px_0px_#4F46E5]',
    muted: 'text-[#3730A3]',
    tag: 'border-[#1E1B4B]/20 bg-[#EEF2FF] text-[#1E1B4B]',
    badge: 'bg-[#4F46E5] text-white',
    grip: 'bg-[#4F46E5]/20',
  },
  mint: {
    card: 'bg-[#CCFBF1] text-[#134E4A] border-[#1E2028] shadow-[7px_7px_0px_#0D9488]',
    muted: 'text-[#0F766E]',
    tag: 'border-[#134E4A]/20 bg-[#F0FDFA] text-[#134E4A]',
    badge: 'bg-[#0D9488] text-white',
    grip: 'bg-[#0D9488]/20',
  },
  peach: {
    card: 'bg-[#FFEDD5] text-[#7C2D12] border-[#1E2028] shadow-[7px_7px_0px_#EA580C]',
    muted: 'text-[#9A3412]',
    tag: 'border-[#7C2D12]/20 bg-[#FFF7ED] text-[#7C2D12]',
    badge: 'bg-[#EA580C] text-white',
    grip: 'bg-[#EA580C]/20',
  },
};

interface CardProps {
  project: StackProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StackedProjectCard({ project, index, total, progress }: CardProps) {
  const style = CARTRIDGE_THEMES[project.theme];
  const stackEnd = 0.86;
  const steps = total - 1;

  const enterStart = index === 0 ? 0 : ((index - 1) / steps) * stackEnd;
  const enterEnd = index === 0 ? 0 : (index / steps) * stackEnd;

  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, enterEnd],
    index === 0 ? [0, 0] : [520, index * 12],
  );

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [enterStart, Math.min(1, enterStart + 0.04)],
    index === 0 ? [1, 1] : [0, 1],
  );

  const scaleStart = (index / steps) * stackEnd;
  const targetScale = 1 - (steps - index) * 0.024;
  const scale = useTransform(
    progress,
    index === steps ? [0, 1] : [scaleStart, stackEnd],
    index === steps ? [1, 1] : [1, targetScale],
  );

  return (
    <motion.article
      style={{ y, scale, opacity, zIndex: index + 1 }}
      className={`absolute inset-x-0 top-0 flex min-h-[470px] w-full origin-top flex-col justify-between rounded-2xl border-2 ${style.card} p-5 sm:min-h-[420px] sm:p-10 lg:h-[400px] lg:min-h-[400px]`}
    >
      {/* Cartridge Top Grip Ridges */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-pixel text-xs uppercase tracking-widest">
          <span
            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${style.badge} text-xs font-bold`}
          >
            {project.index}
          </span>
          <span className={style.muted}>{project.domain}</span>
        </div>

        <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
          <span className={`h-2 w-8 rounded-full ${style.grip}`} />
          <span className={`h-2 w-8 rounded-full ${style.grip}`} />
          <span className={`h-2 w-8 rounded-full ${style.grip}`} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-6">
          <h3 className="font-pixel text-2xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          <p className={`mt-1 font-mono text-sm font-semibold sm:text-base ${style.muted}`}>
            {project.subtitle}
          </p>

          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed opacity-90 sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className={`rounded-lg border px-3 py-1 font-mono text-[11px] font-medium ${style.tag}`}
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">{renderDemo(project.demoType)}</div>
      </div>
    </motion.article>
  );
}

export function StickyCardStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    mass: 0.7,
  });

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl border-b-2 border-[#1E2028]/15 px-5 py-24 sm:px-8 lg:py-28"
    >
      <div className="mb-10">
        <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#D9E8B5] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#0F380F]">
          LV.02 // Cartridges
        </span>
        <h2
          id="work-heading"
          className="font-pixel mt-4 text-3xl font-bold tracking-tight text-[#1E2028] sm:text-5xl"
        >
          Projects <span className="text-[#E11D48]">(Missions)</span>
        </h2>
        <p className="mt-2 font-mono text-sm text-[#525665]">
          Six systems, stacked by craft.
        </p>
      </div>

      {/* Unified Scroll Track + Pinned Sticky Deck */}
      <div ref={containerRef} className="relative h-[360vh] min-h-[2600px]">
        <div className="sticky top-16 pt-2 sm:top-20">
          <div className="relative h-[580px] w-full sm:h-[520px] lg:h-[480px]">
            {STACK_PROJECTS.map((project, index) => (
              <StackedProjectCard
                key={project.id}
                project={project}
                index={index}
                total={STACK_PROJECTS.length}
                progress={smoothProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
