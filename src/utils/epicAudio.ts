// Heroic Web Audio API Synthesizer for Tây Sơn Epic Presentation
// Zero external audio dependencies — synthesizes war drums (trống trận), bronze gongs (cồng chiêng),
// war horns (tù và), cannon booms, and heroic pentatonic brass swells.

class EpicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private isEnabled = false;
  private userMuted = false;
  private loopTimer: number | null = null;
  private beatStep = 0;
  private listeners = new Set<(enabled: boolean) => void>();

  public subscribe(fn: (enabled: boolean) => void) {
    this.listeners.add(fn);
    fn(this.isEnabled);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isEnabled));
  }

  public getEnabled() {
    return this.isEnabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.55;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public enable() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.userMuted = false;
    if (!this.isEnabled) {
      this.isEnabled = true;
      this.notify();
      this.startHeroicLoop();
      this.playGong(0.45);
    }
  }

  public enableIfNotMuted() {
    if (!this.userMuted && !this.isEnabled) {
      this.enable();
    }
  }

  public disable() {
    this.userMuted = true;
    this.isEnabled = false;
    this.stopHeroicLoop();
    this.notify();
  }

  public toggle() {
    if (this.isEnabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.isEnabled;
  }

  // Deep resonant War Drum (Trống trận Tây Sơn)
  public playWarDrum(volume = 0.65, pitch = 68) {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;

    // Drum body (low pitch-swept sine)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitch * 1.9, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.58, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.45, now + 0.65);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.75);

    // Drum skin slap transient (bandpass noise)
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(340, now);
      filter.Q.value = 1.6;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(volume * 0.38, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + 0.14);
    }
  }

  // Bronze Gong (Chiêng đồng / Trống đồng ngân vang)
  public playGong(volume = 0.35) {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const partials = [
      { freq: 110, amp: 0.55, dur: 3.4 },
      { freq: 165, amp: 0.32, dur: 2.8 },
      { freq: 238, amp: 0.22, dur: 2.3 },
      { freq: 328, amp: 0.14, dur: 1.8 },
    ];

    partials.forEach((p) => {
      if (!this.masterGain) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.985, now + p.dur);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(volume * p.amp, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.dur);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + p.dur + 0.05);
    });
  }

  // Heroic Pentatonic Brass/String Chord Swell (D - A - F - C)
  public playHeroicSwell(rootFreq = 146.83, volume = 0.16, duration = 2.6) {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const freqs = [rootFreq, rootFreq * 1.5, rootFreq * 2];

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, now);
    filter.frequency.linearRampToValueAtTime(760, now + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(280, now + duration);

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.001, now);
    chordGain.gain.linearRampToValueAtTime(volume, now + duration * 0.35);
    chordGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    filter.connect(chordGain);
    chordGain.connect(this.masterGain);

    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.detune.setValueAtTime((i - 1) * 6, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    });
  }

  // War Horn Call (Tù và xuất quân)
  public playWarHorn(volume = 0.25) {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(1150, now + 0.35);
    filter.frequency.linearRampToValueAtTime(500, now + 1.4);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.16);
    gain.gain.setValueAtTime(volume * 0.88, now + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(146.83, now); // D3
    osc1.frequency.linearRampToValueAtTime(220, now + 0.28); // A3 fifth leap
    osc2.frequency.setValueAtTime(146.83 * 1.005, now);
    osc2.frequency.linearRampToValueAtTime(220 * 0.996, now + 0.28);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.55);
    osc2.stop(now + 1.55);
  }

  // Cannon / Thunder Impact (Đại bác khai hỏa)
  public playCannonImpact(volume = 0.55) {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    this.playWarDrum(volume * 0.9, 52);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(95, now + 0.95);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume * 0.7, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
    noise.stop(now + 1.15);
  }

  // Dramatic Slide Transition Whoosh + Thud
  public playSlideTransition() {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.playWarDrum(0.32, 62);

    if (this.noiseBuffer) {
      const now = ctx.currentTime;
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(280, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.18);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.42);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      noise.start(now);
      noise.stop(now + 0.48);
    }
  }

  // Battle Phase Sound Effects
  public playBattlePhase(phase: number) {
    if (!this.isEnabled) return;
    if (phase === 1) {
      this.playWarHorn(0.24);
      this.playWarDrum(0.45, 70);
    } else if (phase === 2) {
      this.playCannonImpact(0.5);
    } else {
      this.playCannonImpact(0.45);
      window.setTimeout(() => this.playGong(0.4), 180);
      window.setTimeout(() => this.playWarDrum(0.5, 76), 220);
      window.setTimeout(() => this.playWarDrum(0.55, 66), 400);
    }
  }

  // Subtle wooden tap / phách for timeline & card clicks
  public playTap() {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.055);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  // Crisp wooden clapper for flipping secret cards & inspecting items
  public playFlipCard() {
    if (!this.isEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.09);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  // Triumphant gong + drum roll + fifth chime for correct quiz answers
  public playVictoryFanfare() {
    if (!this.isEnabled) return;
    this.playGong(0.42);
    this.playWarDrum(0.5, 74);
    window.setTimeout(() => this.playWarDrum(0.45, 82), 140);
    window.setTimeout(() => this.playHeroicSwell(293.66, 0.18, 1.5), 180);
  }

  // Heroic March Loop (every 420ms step = ~142 BPM eighth-note epic pulse)
  private startHeroicLoop() {
    this.stopHeroicLoop();
    this.beatStep = 0;

    const runStep = () => {
      if (!this.isEnabled) return;
      const step = this.beatStep % 16;

      // Trống trận cadence: Tùng (0) ... Tùng (4) ... Tùng (8) Tùng-Tùng (10, 11) ... Tùng (12)
      if (step === 0) {
        this.playWarDrum(0.48, 64);
        this.playHeroicSwell(146.83, 0.13, 2.8); // D3
      } else if (step === 4) {
        this.playWarDrum(0.36, 72);
      } else if (step === 8) {
        this.playWarDrum(0.46, 64);
        this.playHeroicSwell(130.81, 0.12, 2.6); // C3
      } else if (step === 10) {
        this.playWarDrum(0.28, 82);
      } else if (step === 11) {
        this.playWarDrum(0.32, 76);
      } else if (step === 12) {
        this.playWarDrum(0.44, 68);
        if (this.beatStep % 32 === 12) {
          this.playGong(0.22);
        }
      }

      this.beatStep += 1;
    };

    runStep();
    this.loopTimer = window.setInterval(runStep, 430);
  }

  private stopHeroicLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const epicAudio = new EpicAudioEngine();
