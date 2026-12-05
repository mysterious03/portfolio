import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cursor,
  Eye,
  ShieldCheck,
  SpeakerHigh,
  GitDiff,
  Plus,
  Stack,
} from '@phosphor-icons/react';
import { arcadeSfx } from '../../lib/arcadeAudio';

/* 1. Sentient Cursor (Olive DMG Screen card) */
export function SentientCursorDemo() {
  const [coords, setCoords] = useState({ x: 140, y: 78 });
  const [assisted, setAssisted] = useState(true);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.max(24, Math.min(rect.width - 24, e.clientX - rect.left)),
      y: Math.max(24, Math.min(rect.height - 24, e.clientY - rect.top)),
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      className="relative h-52 w-full overflow-hidden rounded-xl border-2 border-[#1E2028] bg-[#F2F8E3] p-4 text-[#0F380F]"
    >
      <div className="flex items-center justify-between font-mono text-[10px] font-medium text-[#306230]">
        <span>MOVE POINTER TO TEST</span>
        <button
          type="button"
          onClick={() => {
            arcadeSfx.playClick();
            setAssisted((v) => !v);
          }}
          className="rounded-lg border border-[#0F380F]/30 bg-[#0F380F] px-2.5 py-0.5 text-[10px] text-[#D9E8B5]"
        >
          {assisted ? 'Assist: On' : 'Assist: Off'}
        </button>
      </div>

      <motion.div
        animate={{ x: coords.x - 16, y: coords.y - 16 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="pointer-events-none absolute top-0 left-0 flex items-center gap-2"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F380F] bg-[#A3E635]">
          <Cursor className="h-3.5 w-3.5 text-[#0F380F]" weight="fill" />
        </div>
        <AnimatePresence>
          {assisted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: -6 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="rounded-lg border-2 border-[#0F380F] bg-white px-2.5 py-1.5 font-mono text-[10px] text-[#0F380F] shadow-sm"
            >
              <span className="font-bold text-[#4D7C0F]">OCR + LLM:</span> Explain selection
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="mt-28 grid grid-cols-3 gap-2 opacity-30">
        <div className="h-2 rounded bg-[#0F380F]/30" />
        <div className="h-2 rounded bg-[#0F380F]/50" />
        <div className="h-2 rounded bg-[#0F380F]/25" />
      </div>
    </div>
  );
}

/* 2. PIXEL (ODVPA) (Gold Pikachu cartridge) */
export function PixelPrivacyDemo() {
  const [mode, setMode] = useState<'a11y' | 'vision'>('a11y');

  return (
    <div className="flex h-52 w-full flex-col justify-between rounded-xl border-2 border-[#1E2028] bg-[#FEFCE8] p-4 text-[#422006]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold">
          <ShieldCheck className="h-4 w-4 text-[#CA8A04]" weight="fill" />
          PRIVACY GUARD
        </span>
        <div className="flex rounded-lg border border-[#422006]/25 bg-[#FEF08A] p-0.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => {
              arcadeSfx.playClick();
              setMode('a11y');
            }}
            className={`rounded-md px-2.5 py-0.5 transition-colors ${
              mode === 'a11y' ? 'bg-[#422006] text-[#FEF08A]' : 'text-[#854D0E]'
            }`}
          >
            A11y Tree
          </button>
          <button
            type="button"
            onClick={() => {
              arcadeSfx.playClick();
              setMode('vision');
            }}
            className={`rounded-md px-2.5 py-0.5 transition-colors ${
              mode === 'vision' ? 'bg-[#422006] text-[#FEF08A]' : 'text-[#854D0E]'
            }`}
          >
            Vision Crop
          </button>
        </div>
      </div>

      <div className="space-y-2 font-mono text-[11px]">
        {mode === 'a11y' ? (
          <>
            <div className="flex items-center justify-between rounded-lg border border-[#422006]/20 bg-white px-3 py-2">
              <span>&lt;input type=&quot;secret&quot;&gt;</span>
              <span className="font-bold text-[#CA8A04]">masked</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#422006]/30 bg-[#FEF08A]/50 px-3 py-2">
              <span>&lt;button&gt;Confirm&lt;/button&gt;</span>
              <span className="font-bold">targeted</span>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between rounded-lg border border-dashed border-[#CA8A04] bg-white p-3.5">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-[#CA8A04]" />
              <span>Region crop: 180×44px</span>
            </div>
            <span className="text-[10px] text-[#854D0E]">Local VLM</span>
          </div>
        )}
      </div>

      <div className="font-mono text-[10px] text-[#854D0E]">
        On-device grounding before visual inference
      </div>
    </div>
  );
}

/* 3. Payvo UPI (Berry cartridge) */
export function PayvoVoiceDemo() {
  const steps = [
    { label: '01 · Speak', prompt: '"Pay ₹250 to Metro Store"' },
    { label: '02 · Scan', prompt: 'QR verified · Reading recipient aloud' },
    { label: '03 · Confirm', prompt: '"Say Confirm to complete demo transfer"' },
  ];
  const [stepIdx, setStepIdx] = useState(0);

  return (
    <div className="flex h-52 w-full flex-col justify-between rounded-xl border-2 border-[#1E2028] bg-[#FFF1F2] p-4 text-[#881337]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#E11D48]">
          <SpeakerHigh className="h-4 w-4" weight="fill" />
          SPOKEN FLOW
        </span>
        <div className="flex gap-1">
          {steps.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                arcadeSfx.playClick();
                setStepIdx(idx);
              }}
              className={`rounded-lg px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                stepIdx === idx
                  ? 'bg-[#E11D48] font-bold text-white'
                  : 'border border-[#E11D48]/25 bg-white text-[#9F1239]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={stepIdx}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="rounded-lg border border-[#E11D48]/25 bg-white px-4 py-3.5 font-mono text-xs font-medium text-[#881337]"
      >
        {steps[stepIdx].prompt}
      </motion.div>

      <div className="font-mono text-[10px] text-[#9F1239]">
        Web Speech API + Murf AI Voice Confirmation
      </div>
    </div>
  );
}

/* 4. DOM_X (DOMPULSE) (Indigo cartridge) */
export function DomPulseDemo() {
  const [grouped, setGrouped] = useState(true);

  return (
    <div className="flex h-52 w-full flex-col justify-between rounded-xl border-2 border-[#1E2028] bg-[#EEF2FF] p-4 text-[#1E1B4B]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#4F46E5]">
          <GitDiff className="h-4 w-4" />
          MUTATION FILTER
        </span>
        <button
          type="button"
          onClick={() => {
            arcadeSfx.playClick();
            setGrouped((v) => !v);
          }}
          className="rounded-lg bg-[#4F46E5] px-2.5 py-0.5 font-mono text-[10px] font-medium text-white"
        >
          {grouped ? 'Grouped Diff' : 'Raw Stream'}
        </button>
      </div>

      <div className="space-y-2 font-mono text-[11px]">
        {grouped ? (
          <>
            <div className="flex justify-between rounded-lg border border-[#4F46E5]/20 bg-white px-3 py-2">
              <span>+ CartUpdated (3 nodes)</span>
              <span className="font-bold text-[#4F46E5]">semantic</span>
            </div>
            <div className="flex justify-between rounded-lg bg-[#E0E7FF] px-3 py-2 text-[#3730A3]">
              <span>~ 42 style ticks ignored</span>
              <span>filtered</span>
            </div>
          </>
        ) : (
          <div className="space-y-1.5 text-[#3730A3]">
            <div className="truncate rounded bg-white px-2.5 py-1">
              div.spinner attr:class → &quot;active&quot;
            </div>
            <div className="truncate rounded bg-white px-2.5 py-1">
              span.badge text → &quot;2&quot;
            </div>
            <div className="truncate rounded bg-white px-2.5 py-1">
              div.toast mounted → childList
            </div>
          </div>
        )}
      </div>

      <div className="font-mono text-[10px] text-[#3730A3]">
        Compact event deltas for browser agents
      </div>
    </div>
  );
}

/* 5. Matrid (Mint cartridge) */
export function MatridGridDemo() {
  const [expanded, setExpanded] = useState(false);
  const cols = expanded ? 5 : 3;

  return (
    <div className="flex h-52 w-full flex-col justify-between rounded-xl border-2 border-[#1E2028] bg-[#F0FDFA] p-4 text-[#134E4A]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold text-[#0D9488]">
          SPARSE 2D COORDINATE MAP
        </span>
        <button
          type="button"
          onClick={() => {
            arcadeSfx.playClick();
            setExpanded((v) => !v);
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-[#0D9488] px-2.5 py-0.5 font-mono text-[10px] font-bold text-white"
        >
          <Plus className={`h-3 w-3 transition-transform ${expanded ? 'rotate-45' : ''}`} />
          {expanded ? 'Collapse' : 'Expand (-x, +y)'}
        </button>
      </div>

      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: cols * 3 }).map((_, idx) => {
          const isOrigin = idx === Math.floor((cols * 3) / 2);
          return (
            <motion.div
              layout
              key={`${cols}-${idx}`}
              className={`flex h-8 items-center justify-center rounded-md border font-mono text-[10px] ${
                isOrigin
                  ? 'border-[#0D9488] bg-[#0D9488] font-bold text-white'
                  : 'border-[#0D9488]/20 bg-white text-[#0F766E]'
              }`}
            >
              {isOrigin ? '(0,0)' : '·'}
            </motion.div>
          );
        })}
      </div>

      <div className="font-mono text-[10px] text-[#0F766E]">
        Origin (0,0) stays fixed — zero array shifting
      </div>
    </div>
  );
}

/* 6. CASA (Peach cartridge) */
export function CasaLayersDemo() {
  const [focus, setFocus] = useState<'fg' | 'mg' | 'bg'>('fg');
  const planes = [
    { id: 'fg' as const, label: 'Foreground', note: 'Subject anchor · sharp key light' },
    { id: 'mg' as const, label: 'Middle Ground', note: 'Environmental props · depth cues' },
    { id: 'bg' as const, label: 'Background', note: 'Atmospheric falloff · tone' },
  ];

  return (
    <div className="flex h-52 w-full flex-col justify-between rounded-xl border-2 border-[#1E2028] bg-[#FFF7ED] p-4 text-[#7C2D12]">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#EA580C]">
          <Stack className="h-4 w-4" />
          SCENE DEPTH ANCHORS
        </span>
        <span className="font-mono text-[10px] text-[#9A3412]">Select plane</span>
      </div>

      <div className="space-y-1.5">
        {planes.map((plane) => {
          const active = focus === plane.id;
          return (
            <button
              key={plane.id}
              type="button"
              onClick={() => {
                arcadeSfx.playClick();
                setFocus(plane.id);
              }}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                active
                  ? 'border-[#EA580C] bg-[#EA580C] text-white'
                  : 'border-[#EA580C]/20 bg-white text-[#7C2D12]'
              }`}
            >
              <span className="font-semibold">{plane.label}</span>
              <span className="text-[10px] opacity-85">{plane.note}</span>
            </button>
          );
        })}
      </div>

      <div className="font-mono text-[10px] text-[#9A3412]">
        Deterministic spatial emphasis for image generation
      </div>
    </div>
  );
}
