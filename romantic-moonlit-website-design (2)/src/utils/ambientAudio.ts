// Gentle romantic ambient piano/pad synthesizer using Web Audio API
// No external MP3 URLs or API keys required — guaranteed to play anywhere!

class MoonlightAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private customAudio: HTMLAudioElement | null = null;
  private chordIndex = 0;

  // Romantic moonlight chords in Hz (Dmaj7 -> Bm9 -> Gmaj7 -> A6sus4)
  private chords = [
    [146.83, 220.0, 277.18, 369.99, 440.0], // Dmaj7
    [123.47, 185.0, 220.0, 293.66, 369.99], // Bm7
    [98.0, 196.0, 246.94, 293.66, 369.99],  // Gmaj7
    [110.0, 220.0, 277.18, 329.63, 493.88], // Aadd9
  ];

  // Delicate high lullaby melody notes
  private melodies = [
    [554.37, 659.25, 739.99, 659.25],
    [587.33, 554.37, 440.0, 493.88],
    [587.33, 739.99, 880.0, 739.99],
    [659.25, 554.37, 493.88, 440.0],
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private playPadTone(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.002, startTime); // subtle detune for warmth

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(750, startTime);
    filter.Q.setValueAtTime(0.7, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.exponentialRampToValueAtTime(peakGain, startTime + 1.8);
    env.gain.exponentialRampToValueAtTime(peakGain * 0.7, startTime + duration - 2.0);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }

  private playPianoNote(freq: number, startTime: number, duration: number, peakGain: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    harmonic.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, startTime);
    filter.frequency.exponentialRampToValueAtTime(380, startTime + duration);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.18;

    osc.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.1);
    harmonic.stop(startTime + duration + 0.1);
  }

  private scheduleNextBar() {
    if (!this.isPlaying || !this.ctx) return;

    const now = this.ctx.currentTime + 0.1;
    const chord = this.chords[this.chordIndex % this.chords.length];
    const melody = this.melodies[this.chordIndex % this.melodies.length];
    const barDuration = 6.2;

    // Warm pad chords
    chord.forEach((freq, i) => {
      this.playPadTone(freq, now + i * 0.18, barDuration + 1.2, i === 0 ? 0.08 : 0.038);
    });

    // Soft twinkling piano arpeggio
    melody.forEach((freq, i) => {
      this.playPianoNote(freq, now + 0.6 + i * 1.35, 3.6, 0.055);
    });

    this.chordIndex++;
    this.timerId = window.setTimeout(() => this.scheduleNextBar(), barDuration * 1000);
  }

  public start(customUrl?: string) {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (customUrl) {
      this.customAudio = new Audio(customUrl);
      this.customAudio.loop = true;
      this.customAudio.volume = 0.55;
      this.customAudio.play().catch(() => {
        // Fallback to synth if custom audio blocked
        this.customAudio = null;
        this.ensureContext();
        this.fadeMaster(0.55, 1.5);
        this.scheduleNextBar();
      });
      return;
    }

    this.ensureContext();
    this.fadeMaster(0.55, 2.0);
    this.scheduleNextBar();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.customAudio) {
      this.customAudio.pause();
      this.customAudio = null;
    }
    if (this.ctx && this.masterGain) {
      this.fadeMaster(0.0001, 0.8);
    }
  }

  public playGentleChime() {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const prev = this.masterGain.gain.value;
    if (prev < 0.1) {
      this.masterGain.gain.setValueAtTime(0.4, now);
    }
    // Delicate shimmering chime arpeggio for unlocks & transitions
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, i) => {
      this.playPianoNote(freq, now + i * 0.14, 2.8, 0.08);
    });
    if (!this.isPlaying) {
      window.setTimeout(() => {
        if (!this.isPlaying && this.masterGain && this.ctx) {
          this.fadeMaster(0.0001, 1.0);
        }
      }, 2800);
    }
  }

  private fadeMaster(target: number, seconds: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), now + seconds);
  }

  public getPlayingState() {
    return this.isPlaying;
  }
}

export const moonlightAudio = new MoonlightAudioEngine();
