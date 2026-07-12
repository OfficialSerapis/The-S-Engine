export class MusicGenerator {
  constructor() {
    this.instruments = ['sine', 'square', 'sawtooth', 'triangle'];

    if (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } else {
      this.audioContext = null;
    }
  }

  playNote(frequency, duration, type = 'sine', volume = 0.3) {
    if (!this.audioContext) {
      return false;
    }

    const oscillator = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();
    
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.value = volume;

    oscillator.connect(gain);
    gain.connect(this.audioContext.destination);

    oscillator.start();
    setTimeout(() => oscillator.stop(), duration);
    return true;
  }

  generateMelody(length = 16, bpm = 120) {
    const scale = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
    const interval = 60000 / bpm / 4; // 16th notes

    for (let i = 0; i < length; i++) {
      setTimeout(() => {
        const note = scale[Math.floor(Math.random() * scale.length)];
        const type = this.instruments[Math.floor(Math.random() * this.instruments.length)];
        this.playNote(note, 300, type);
      }, i * interval);
    }
  }

  // Export melody as simple WAV (basic implementation)
  exportMelody() {
    console.log("Exporting melody as WAV...");
    // Full implementation would use libraries like Tone.js
  }
}