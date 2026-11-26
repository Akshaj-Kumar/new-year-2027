/**
 * Web Audio Synthesizer & Sound FX Engine for New Year 2027
 * Produces warm dreamy ambient chimes and tactile UI sound effects
 * with zero external audio asset dependencies.
 */

class NewYearSoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.convolverDelay = null;
    this.isMuted = false;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.chordIndex = 0;
  }

  init() {
    if (this.ctx) {
      this.resume();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.75, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(0.38, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);

      // Gentle dreamy echo
      const delay = this.ctx.createDelay();
      delay.delayTime.value = 0.36;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.42;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 2200;

      delay.connect(feedback);
      feedback.connect(filter);
      filter.connect(delay);
      delay.connect(this.masterGain);
      this.convolverDelay = delay;
    } catch {
      // AudioContext unavailable
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleMute() {
    this.init();
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.75,
        this.ctx.currentTime,
        0.05
      );
    }
    return this.isMuted;
  }

  playTone(freq, { duration = 1.4, volume = 0.16, type = 'sine', delay = 0, target = 'sfx' } = {}) {
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    const out = target === 'music' ? this.musicGain : this.sfxGain;
    gain.connect(out);
    if (this.convolverDelay) {
      gain.connect(this.convolverDelay);
    }

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  startAmbientMusic() {
    this.init();
    if (this.isPlayingMusic) return;
    this.isPlayingMusic = true;

    // Warm romantic progression (Cmaj9 -> Am9 -> Fmaj7 -> G6)
    const chords = [
      [261.63, 329.63, 392.0, 493.88, 587.33],
      [220.0, 261.63, 329.63, 392.0, 493.88],
      [174.61, 220.0, 261.63, 329.63, 440.0],
      [196.0, 246.94, 293.66, 329.63, 493.88],
    ];

    const playStep = () => {
      if (!this.isPlayingMusic || !this.ctx) return;
      if (!this.isMuted) {
        const chord = chords[this.chordIndex % chords.length];
        chord.forEach((freq, idx) => {
          this.playTone(freq, {
            duration: 2.8,
            volume: idx === 0 ? 0.12 : 0.075,
            type: idx % 2 === 0 ? 'sine' : 'triangle',
            delay: idx * 0.16,
            target: 'music',
          });
        });
      }
      this.chordIndex += 1;
    };

    playStep();
    this.musicTimer = setInterval(playStep, 3200);
  }

  stopAmbientMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  playHoldPulse(progress) {
    this.init();
    const baseFreq = 320 + progress * 380;
    this.playTone(baseFreq, { duration: 0.25, volume: 0.08, type: 'sine' });
  }

  playHoldComplete() {
    this.init();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, { duration: 0.9, volume: 0.16, type: 'triangle', delay: i * 0.07 });
    });
  }

  playCardSwipe() {
    this.init();
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.14);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playGiftReveal() {
    this.init();
    [523.25, 659.25, 783.99, 987.77, 1318.51].forEach((f, i) => {
      this.playTone(f, { duration: 1.2, volume: 0.15, type: 'triangle', delay: i * 0.065 });
    });
  }

  playTicketClaim() {
    this.init();
    [587.33, 739.99, 880.0, 1174.66].forEach((f, i) => {
      this.playTone(f, { duration: 1.0, volume: 0.14, type: 'sine', delay: i * 0.06 });
    });
  }

  playPolaroidFlip() {
    this.init();
    this.playTone(580, { duration: 0.18, volume: 0.09, type: 'sine' });
    this.playTone(760, { duration: 0.22, volume: 0.07, type: 'triangle', delay: 0.05 });
  }

  playCardOpen(opening = true) {
    this.init();
    const notes = opening
      ? [392.0, 493.88, 587.33, 783.99]
      : [659.25, 493.88, 392.0];
    notes.forEach((f, i) => {
      this.playTone(f, { duration: 0.85, volume: 0.12, type: 'triangle', delay: i * 0.07 });
    });
  }
}

export const soundEngine = new NewYearSoundEngine();
