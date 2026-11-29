// Web Audio API Sound Effects Engine
// Synthesized lightweight futuristic sounds with zero external assets

class SoundEffectsEngine {
  private ctx: AudioContext | null = null;
  private lastHoverTime = 0;
  private lastClickTime = 0;

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => { });
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  // Short futuristic click for buttons
  public playButtonClick() {
    const now = performance.now();
    if (now - this.lastClickTime < 60) return;
    this.lastClickTime = now;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1480, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.055);
    } catch {
      // Audio fallback silent
    }
  }

  // Interaction sound for nav links, tabs, and social icons
  public playNavClick() {
    const now = performance.now();
    if (now - this.lastClickTime < 80) return;
    this.lastClickTime = now;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(783.99, ctx.currentTime); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.06); // C6

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.065);
    } catch {
      // Audio fallback silent
    }
  }

  public playNavHover() {
    const now = performance.now();
    if (now - this.lastHoverTime < 60) return;
    this.lastHoverTime = now;

    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } catch {
      // Audio fallback silent
    }
  }

  public playCardHover() {
    this.playNavHover();
  }

  public playMouseMove() {
    // Throttled subtle ambient tracking
  }
}

export const sounds = new SoundEffectsEngine();
