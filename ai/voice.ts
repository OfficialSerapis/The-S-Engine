export class VoiceSystem {
  synth: SpeechSynthesis | null;

  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  }

  speak(text: string, lang = 'en-US'): boolean {
    if (!this.synth) {
      return false;
    }

    // Cancel active speech before starting new speech
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    this.synth.speak(utterance);
    return true;
  }

  speakChinese(text: string): boolean {
    return this.speak(text, 'zh-CN');
  }
}
