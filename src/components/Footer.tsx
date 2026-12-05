import { useState } from 'react';
import { ArrowUpRight, Check, Copy, EnvelopeSimple } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolio';
import { arcadeSfx } from '../lib/arcadeAudio';
import connectSceneUrl from '../assets/scene-connect.webp';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    arcadeSfx.playStart();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="mx-auto max-w-6xl border-t-2 border-[#1E2028]/15 px-5 pt-16 pb-28 sm:px-8 lg:pt-20"
    >
      <div className="grid grid-cols-1 gap-8 rounded-2xl border-2 border-[#1E2028] bg-[#F5F2E8] p-8 shadow-[6px_6px_0px_#1E2028] lg:grid-cols-12 lg:items-center lg:gap-12 sm:p-10">
        {/* Pixel Connect Scene */}
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-xl border-2 border-[#1E2028] bg-[#EAE6DA] p-2.5 shadow-[4px_4px_0px_#1E2028]">
            <img
              src={connectSceneUrl}
              alt="Pixel-art Suriya coding on the grass next to an AI robot"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-lg border-2 border-[#1E2028] object-contain"
            />
          </div>
        </div>

        {/* Connect Copy + Actions */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-block rounded-md border-2 border-[#1E2028] bg-[#D9E8B5] px-2.5 py-1 font-pixel text-xs uppercase tracking-widest text-[#0F380F]">
              Player Link // Connect With Me
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#525665]">
              <span className="h-2 w-2 rounded-full bg-[#84CC16]" aria-hidden="true" />
              ONLINE
            </span>
          </div>

          <h2 className="font-pixel mt-4 text-3xl font-bold tracking-tight text-[#1E2028] sm:text-4xl">
            Let&apos;s build something <span className="text-[#E11D48]">worth playing.</span>
          </h2>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              onMouseEnter={() => arcadeSfx.playTick()}
              onClick={() => arcadeSfx.playStart()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#A3E635] px-5 py-2.5 font-pixel text-xs font-bold text-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-all hover:-translate-y-0.5 hover:bg-[#BEF264] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <EnvelopeSimple className="h-4 w-4" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeSfx.playTick()}
              onClick={() => arcadeSfx.playStart()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#1E2028] px-5 py-2.5 font-pixel text-xs font-bold text-white shadow-[3px_3px_0px_#1E2028] transition-all hover:-translate-y-0.5 hover:bg-[#2F3341] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => arcadeSfx.playTick()}
              onClick={() => arcadeSfx.playStart()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-[#0A66C2] px-5 py-2.5 font-pixel text-xs font-bold text-white shadow-[3px_3px_0px_#1E2028] transition-all hover:-translate-y-0.5 hover:bg-[#004182] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            </a>

            <button
              type="button"
              onMouseEnter={() => arcadeSfx.playTick()}
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#1E2028] bg-white px-4 py-2.5 font-mono text-xs font-semibold text-[#1E2028] shadow-[3px_3px_0px_#1E2028] transition-all hover:-translate-y-0.5 hover:bg-[#EAE6DA] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#059669]" aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#525665]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-[#1E2028]/10 pt-4 font-mono text-xs font-medium text-[#525665]">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <span>Open to AI / Full-Stack internships &amp; collaborations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
