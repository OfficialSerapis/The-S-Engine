import { S_AI } from '../ai/sai-core.js';
import { MusicGenerator } from '../audio/music-generator.js';
import { CodingInterface } from '../coding/coding-interface.js';
import { PhysicsEngine } from './physics.js';
import { S_Renderer } from '../rendering/renderer.js';
export class S_Engine {
  constructor() {
    this.ai = new S_AI();
    this.music = new MusicGenerator();
    this.coding = new CodingInterface();
    this.physics = new PhysicsEngine();
    this.renderer = new S_Renderer();
    this.language = 'en';
    this.physicsProfile = 'realistic';
    this.renderMode = '3d';
    this.targetFps = 60;
  }

  async runCommand(command, input) {
    return this.ai.processCommand(command, input);
  }

  toggleCodingMode() {
    this.coding.toggleMode();
    return this.coding.mode;
  }

  createMusic() {
    this.music.generateMelody(16, 120);
    return 'Music generation started';
  }

  setLanguage(language) {
    this.language = language;
    return this.language;
  }

  setPhysicsProfile(profile) {
    this.physicsProfile = profile;
    this.physics.applyProfile(profile);
    return this.physicsProfile;
  }

  setRenderMode(mode) {
    this.renderMode = mode;
    this.renderer.setMode(mode);
    return this.renderMode;
  }

  setTargetFps(fps) {
    this.targetFps = fps;
    return this.targetFps;
  }
}

// Global instance
export const engine = new S_Engine();