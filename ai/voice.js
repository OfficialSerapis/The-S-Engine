export class VoiceSystem {
  constructor() {
    this.synth = window.speechSynthesis;
  }

  speak(text, lang = "en-US") {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    this.synth.speak(utterance);
  }

  speakChinese(text) {
    this.speak(text, "zh-CN");
  }
}

// Integrate into S_AI
// engine.ai.voice = new VoiceSystem();