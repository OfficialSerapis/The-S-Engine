export class VoiceSystem {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
  }

  speak(text, lang = 'en-US') {
    if (!this.synth) {
      return false;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    this.synth.speak(utterance);
    return true;
  }

  speakChinese(text) {
    return this.speak(text, 'zh-CN');
  }
}
