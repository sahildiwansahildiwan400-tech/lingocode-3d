// LingoCode 3D — Procedural Web Audio SFX + Multilingual Speech Pronunciation

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, endFreq, duration, type = 'sine', volume = 0.12, delay = 0) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  click() {
    this.tone(540, 680, 0.07, 'triangle', 0.08);
  }

  coin() {
    this.tone(987, 1318, 0.1, 'sine', 0.12, 0);
    this.tone(1318, 1760, 0.18, 'sine', 0.12, 0.07);
  }

  jump() {
    this.tone(240, 520, 0.16, 'sine', 0.1);
  }

  correct() {
    this.tone(523, 523, 0.12, 'triangle', 0.12, 0);
    this.tone(659, 659, 0.12, 'triangle', 0.12, 0.08);
    this.tone(784, 784, 0.22, 'triangle', 0.14, 0.16);
  }

  wrong() {
    this.tone(220, 170, 0.18, 'sawtooth', 0.08, 0);
    this.tone(175, 135, 0.22, 'sawtooth', 0.07, 0.12);
  }

  portal() {
    this.tone(320, 880, 0.28, 'sine', 0.1, 0);
    this.tone(480, 1080, 0.25, 'triangle', 0.07, 0.08);
  }

  robotStep() {
    this.tone(180, 260, 0.08, 'square', 0.045);
  }

  levelUp() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.tone(n, n * 1.01, 0.28, 'triangle', 0.13, i * 0.09);
    });
    this.tone(1318.5, 1318.5, 0.45, 'sine', 0.1, 0.36);
  }

  certificate() {
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    chord.forEach((n, i) => {
      this.tone(n, n, 0.55, 'triangle', 0.11, i * 0.08);
    });
  }

  // Real multilingual pronunciation using Web Speech API
  speak(text, langCode = 'en-US') {
    if (this.muted || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode;
      utter.rate = 0.92;
      utter.pitch = 1.04;
      const voices = window.speechSynthesis.getVoices();
      const match =
        voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase()) ||
        voices.find(v => v.lang.toLowerCase().startsWith(langCode.slice(0, 2).toLowerCase()));
      if (match) utter.voice = match;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore if speech engine isn't available
    }
  }
}

export const sound = new SoundEngine();
