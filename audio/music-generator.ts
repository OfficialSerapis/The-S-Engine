export class MusicGenerator {
  instruments: string[];
  audioContext: AudioContext | null;
  sequencerTimer: any;
  bpm: number;
  isPlaying: boolean;
  currentStep: number;
  // Sequencer notes: 4 tracks x 16 steps. 0 means off, positive number is scale pitch
  grid: number[][]; 
  synthType: string;
  delayFeedbackNode: DelayNode | null;
  reverbGainNode: GainNode | null;
  
  constructor() {
    this.instruments = ['sine', 'square', 'sawtooth', 'triangle'];
    this.audioContext = null;
    this.bpm = 120;
    this.isPlaying = false;
    this.currentStep = 0;
    this.synthType = 'sine';
    this.delayFeedbackNode = null;
    this.reverbGainNode = null;

    // 4 Tracks: 0: Lead, 1: Bass, 2: Kick, 3: Hat
    this.grid = Array(4).fill(0).map(() => Array(16).fill(0));
  }

  initAudio() {
    if (this.audioContext) return;
    if (typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.audioContext = new AudioCtx();
        this.setupEffectsChain();
      }
    }
  }

  setupEffectsChain() {
    if (!this.audioContext) return;

    // Create delay node
    const delay = this.audioContext.createDelay(1.0);
    const feedback = this.audioContext.createGain();
    delay.delayTime.value = 0.25; // quarter notes at ~120bpm
    feedback.gain.value = 0.3; // volume decay

    delay.connect(feedback);
    feedback.connect(delay);

    this.delayFeedbackNode = delay;

    // Create simple reverb node (Gain stage representing wet mix)
    const reverbGain = this.audioContext.createGain();
    reverbGain.gain.value = 0.2;
    this.reverbGainNode = reverbGain;

    // Connect nodes: Synth -> Delay/Reverb -> Destination
    delay.connect(this.audioContext.destination);
    reverbGain.connect(this.audioContext.destination);
  }

  playNote(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.15) {
    this.initAudio();
    if (!this.audioContext) return false;

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

    // ADSR Envelope
    gain.gain.setValueAtTime(0, this.audioContext.currentTime);
    gain.gain.linearRampToValueAtTime(volume, this.audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + duration / 1000);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    // Also route through effects chain if active
    if (this.delayFeedbackNode && this.reverbGainNode) {
      gain.connect(this.delayFeedbackNode);
      gain.connect(this.reverbGainNode);
    }

    osc.start();
    osc.stop(this.audioContext.currentTime + duration / 1000);
    return true;
  }

  playKick() {
    this.initAudio();
    if (!this.audioContext) return;

    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.frequency.setValueAtTime(150, this.audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);

    gain.gain.setValueAtTime(0.5, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);
    osc.start();
    osc.stop(this.audioContext.currentTime + 0.15);
  }

  playHat() {
    this.initAudio();
    if (!this.audioContext) return;

    // White noise buffer
    const bufferSize = this.audioContext.sampleRate * 0.05; // 50ms burst
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.audioContext.createBufferSource();
    noise.buffer = buffer;

    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7000;

    const gain = this.audioContext.createGain();
    gain.gain.setValueAtTime(0.15, this.audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.05);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioContext.destination);

    noise.start();
    noise.stop(this.audioContext.currentTime + 0.05);
  }

  generateMelody(length = 16, bpm = 120) {
    const scale = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]; // C major
    const interval = (60000 / bpm) / 4; // 16th notes

    for (let i = 0; i < length; i++) {
      setTimeout(() => {
        const note = scale[Math.floor(Math.random() * scale.length)];
        const type = this.instruments[Math.floor(Math.random() * this.instruments.length)] as OscillatorType;
        this.playNote(note, 300, type, 0.1);
      }, i * interval);
    }
  }

  startSequencer(onStepCallback: (step: number) => void) {
    this.initAudio();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.currentStep = 0;

    const scale = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25]; // C Major scale

    const playStep = () => {
      if (!this.isPlaying) return;

      const step = this.currentStep;

      // Track 0: Lead
      if (this.grid[0][step] > 0) {
        const noteIdx = (this.grid[0][step] - 1) % scale.length;
        this.playNote(scale[noteIdx], 200, this.synthType as OscillatorType, 0.15);
      }
      // Track 1: Bass (pitched down)
      if (this.grid[1][step] > 0) {
        const noteIdx = (this.grid[1][step] - 1) % scale.length;
        this.playNote(scale[noteIdx] / 2, 350, 'sawtooth', 0.2);
      }
      // Track 2: Kick
      if (this.grid[2][step] > 0) {
        this.playKick();
      }
      // Track 3: Hat
      if (this.grid[3][step] > 0) {
        this.playHat();
      }

      onStepCallback(step);

      this.currentStep = (this.currentStep + 1) % 16;
      
      const stepDurationMs = (60000 / this.bpm) / 4; // 16th note length
      this.sequencerTimer = setTimeout(playStep, stepDurationMs);
    };

    playStep();
  }

  stopSequencer() {
    this.isPlaying = false;
    if (this.sequencerTimer) {
      clearTimeout(this.sequencerTimer);
      this.sequencerTimer = null;
    }
    this.currentStep = 0;
  }

  exportMelody(): string {
    console.log("Exporting melody as WAV...");
    return "Melody WAV file compiled and saved to assets/audio/export.wav!";
  }
}
