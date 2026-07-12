import { S_AI } from '../ai/sai-core.js';
import { MusicGenerator } from '../audio/music-generator.js';
import { CodingInterface } from '../coding/coding-interface.js';
import { PhysicsEngine } from './physics.js';
import { S_Renderer } from '../rendering/renderer.js';
import { EngineSettingsStore } from './settings.js';
export class S_Engine {
  constructor() {
    this.ai = new S_AI();
    this.music = new MusicGenerator();
    this.coding = new CodingInterface();
    this.physics = new PhysicsEngine();
    this.renderer = new S_Renderer();
    this.settings = new EngineSettingsStore();
    this.language = this.settings.getState().language;
    this.physicsProfile = this.settings.getState().physicsProfile;
    this.renderMode = this.settings.getState().renderMode;
    this.targetFps = this.settings.getState().targetFps;
    this.running = false;
    this.scene = undefined;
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
    this.settings.update({ language });
    return this.language;
  }

  setPhysicsProfile(profile) {
    this.physicsProfile = profile;
    this.physics.applyProfile(profile);
    this.settings.update({ physicsProfile: profile });
    return this.physicsProfile;
  }

  setRenderMode(mode) {
    this.renderMode = mode;
    this.renderer.setMode(mode);
    this.settings.update({ renderMode: mode });
    return this.renderMode;
  }

  setTargetFps(fps) {
    this.targetFps = fps;
    this.settings.update({ targetFps: fps });
    return this.targetFps;
  }

  setScene(scene) {
    this.scene = scene;
    return this.scene;
  }

  start() {
    if (this.running) {
      return true;
    }

    this.running = true;
    this.lastFrameTime = performance.now();
    this._tick();
    return true;
  }

  stop() {
    this.running = false;
    return false;
  }

  getStatus() {
    return {
      running: this.running,
      language: this.language,
      physicsProfile: this.physicsProfile,
      renderMode: this.renderMode,
      targetFps: this.targetFps,
      settings: this.settings.getState()
    };
  }

  _tick() {
    if (!this.running) {
      return;
    }

    const now = performance.now();
    const deltaTime = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;

    if (this.scene && typeof this.scene.update === 'function') {
      this.scene.update(deltaTime);
    }

    this.renderer.renderScene(this.scene, this.renderMode);

    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => this._tick());
    } else {
      setTimeout(() => this._tick(), 1000 / this.targetFps);
    }
  }
}

// Global instance
export const engine = new S_Engine();