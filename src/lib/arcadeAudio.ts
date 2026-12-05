class ArcadeSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    if (val) this.playClick();
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  private tone(freq: number, endFreq: number, duration: number, type: OscillatorType = 'square', gainPeak = 0.05) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  /** Crisp 8-bit UI click */
  public playClick(): void {
    this.tone(720, 960, 0.045, 'square', 0.04);
  }

  /** Classic Game Boy two-note confirm chime */
  public playStart(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    this.tone(523.25, 523.25, 0.07, 'square', 0.045);
    window.setTimeout(() => this.tone(783.99, 1046.5, 0.12, 'square', 0.045), 65);
  }

  /** Soft arcade hover/tick */
  public playTick(): void {
    this.tone(440, 520, 0.03, 'triangle', 0.035);
  }

  /** 8-bit achievement / trophy unlock arpeggio */
  public playAchievement(): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      window.setTimeout(() => {
        this.tone(freq, freq * 1.02, i === notes.length - 1 ? 0.16 : 0.07, 'square', 0.045);
      }, i * 60);
    });
  }
}

export const arcadeSfx = new ArcadeSoundEngine();
