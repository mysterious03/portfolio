import { useCallback, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from '@phosphor-icons/react';
import { RetroPixelSky, type ArcadeInputState } from './ui/RetroPixelSky';
import { arcadeSfx } from '../lib/arcadeAudio';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [padLabel, setPadLabel] = useState('READY');
  const [coins, setCoins] = useState(0);
  const [manualMode, setManualMode] = useState(false);

  const inputRef = useRef<ArcadeInputState>({
    left: false,
    right: false,
    jump: false,
    manual: false,
  });

  const handleCoinCollect = useCallback((total: number) => {
    setCoins(total);
  }, []);

  const handleModeChange = useCallback((isManual: boolean) => {
    setManualMode(isManual);
    if (isManual) setPadLabel('P1 ACTIVE');
  }, []);

  const setControl = (key: 'left' | 'right' | 'jump', pressed: boolean, label?: string) => {
    inputRef.current[key] = pressed;
    if (pressed) {
      inputRef.current.manual = true;
      setManualMode(true);
      if (label) setPadLabel(label);
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="gb-shell-grid relative flex min-h-[100svh] items-center justify-center border-b-2 border-[#1E2028]/15 bg-[#EAE6DA] px-4 py-10 sm:px-8"
    >
      {/* Retro Handheld Console Shell Frame */}
      <motion.div
        style={{ scale, opacity }}
        className="w-full max-w-5xl rounded-[2rem] rounded-br-[4.5rem] border-2 border-[#1E2028] bg-[#DFDACB] p-5 shadow-[8px_8px_0px_#1E2028] sm:p-8 lg:p-10"
      >
        {/* Dark Screen Bezel */}
        <div className="relative overflow-hidden rounded-2xl rounded-br-[3rem] border-2 border-[#1E2028] bg-[#272935] p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between font-pixel text-[10px] tracking-widest text-[#94A3B8]">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F43F5E] shadow-[0_0_6px_#F43F5E]" />
              BATTERY
            </span>
            <span className="hidden sm:inline">
              {manualMode
                ? `P1 CONTROL // COINS × ${coins}`
                : 'USE ← → + SPACE OR D-PAD TO PLAY'}
            </span>
            <span className="text-[#A3E635]">{padLabel}</span>
          </div>

          {/* Retro Mario/Sega Pixel Sky Screen */}
          <div className="relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#1E2028] bg-[#7EC8FF] px-5 pt-8 pb-20 text-center sm:min-h-[430px] sm:px-10">
            <RetroPixelSky
              inputRef={inputRef}
              onCoinCollect={handleCoinCollect}
              onModeChange={handleModeChange}
            />

            <div className="relative z-10 flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#0F172A] drop-shadow-[1px_1px_0px_rgba(255,255,255,0.8)]"
              >
                2nd Year CSE (AI &amp; ML) · Chennai
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="font-pixel mt-4 text-5xl font-bold leading-[0.94] tracking-tight text-[#0F172A] drop-shadow-[2px_2px_0px_rgba(255,255,255,0.9)] sm:text-7xl lg:text-[5.5rem]"
              >
                Suriya <span className="text-[#E11D48]">Prakash</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="mt-4 max-w-[42ch] text-base font-semibold leading-relaxed text-[#0F172A] drop-shadow-[1px_1px_0px_rgba(255,255,255,0.85)] sm:text-lg"
              >
                Curious builder figuring out hard problems by making things from scratch.
              </motion.p>

              <a
                href="#about"
                onClick={() => arcadeSfx.playStart()}
                className="mt-7 inline-flex items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#E11D48] px-5 py-2.5 font-pixel text-xs uppercase tracking-widest text-white shadow-[3px_3px_0px_#1E2028] transition-all hover:bg-[#FB7185] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <span>Press Start · Scroll</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Handheld Console Controls Row */}
        <div className="mt-7 flex items-center justify-between px-2 sm:px-4">
          <div className="flex items-center gap-4">
            <div className="grid grid-cols-3 gap-1" aria-label="Console D-Pad">
              <div />
              <button
                type="button"
                aria-label="D-Pad Up (Jump)"
                onPointerDown={() => {
                  arcadeSfx.playTick();
                  setControl('jump', true, 'JUMP');
                }}
                onPointerUp={() => setControl('jump', false)}
                onPointerLeave={() => setControl('jump', false)}
                onPointerCancel={() => setControl('jump', false)}
                className="h-6 w-6 rounded-t-md border-2 border-[#1E2028] bg-[#272935] active:bg-[#E11D48] touch-none"
              />
              <div />
              <button
                type="button"
                aria-label="D-Pad Left"
                onPointerDown={() => {
                  arcadeSfx.playTick();
                  setControl('left', true, 'LEFT');
                }}
                onPointerUp={() => setControl('left', false)}
                onPointerLeave={() => setControl('left', false)}
                onPointerCancel={() => setControl('left', false)}
                className="h-6 w-6 rounded-l-md border-2 border-[#1E2028] bg-[#272935] active:bg-[#E11D48] touch-none"
              />
              <div className="h-6 w-6 bg-[#272935]" />
              <button
                type="button"
                aria-label="D-Pad Right"
                onPointerDown={() => {
                  arcadeSfx.playTick();
                  setControl('right', true, 'RIGHT');
                }}
                onPointerUp={() => setControl('right', false)}
                onPointerLeave={() => setControl('right', false)}
                onPointerCancel={() => setControl('right', false)}
                className="h-6 w-6 rounded-r-md border-2 border-[#1E2028] bg-[#272935] active:bg-[#E11D48] touch-none"
              />
              <div />
              <button
                type="button"
                aria-label="D-Pad Down"
                onClick={() => {
                  arcadeSfx.playTick();
                  setPadLabel('DOWN');
                }}
                className="h-6 w-6 rounded-b-md border-2 border-[#1E2028] bg-[#272935] active:bg-[#E11D48]"
              />
              <div />
            </div>

            <span className="hidden font-pixel text-xs tracking-widest text-[#525665] sm:inline">
              GAME BOY // ← → MOVE · A JUMP
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center gap-1">
              <button
                type="button"
                aria-label="B Button (Auto Demo)"
                onClick={() => {
                  arcadeSfx.playClick();
                  inputRef.current.manual = false;
                  inputRef.current.left = false;
                  inputRef.current.right = false;
                  inputRef.current.jump = false;
                  setManualMode(false);
                  setPadLabel('AUTO DEMO');
                }}
                className="h-11 w-11 rounded-full border-2 border-[#1E2028] bg-[#E11D48] font-pixel text-xs font-bold text-white shadow-[3px_3px_0px_#1E2028] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                B
              </button>
            </div>
            <div className="-mt-4 flex flex-col items-center gap-1">
              <button
                type="button"
                aria-label="A Button (Jump)"
                onPointerDown={() => setControl('jump', true, 'JUMP!')}
                onPointerUp={() => setControl('jump', false)}
                onPointerLeave={() => setControl('jump', false)}
                onPointerCancel={() => setControl('jump', false)}
                className="h-11 w-11 rounded-full border-2 border-[#1E2028] bg-[#E11D48] font-pixel text-xs font-bold text-white shadow-[3px_3px_0px_#1E2028] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none touch-none"
              >
                A
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
