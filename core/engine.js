import { S_AI } from '../ai/sai-core.js';
import { MusicGenerator } from '../audio/music-generator.js';
import { CodingInterface } from '../coding/coding-interface.js';
import { PhysicsEngine } from './physics.js';
import { S_Renderer } from '../rendering/renderer.js';
import { AssetManager } from '../tools/importer-exporter.js';

export class S_Engine {
  constructor() {
    this.ai = new S_AI();
    this.music = new MusicGenerator();
    this.coding = new CodingInterface();
    this.physics = new PhysicsEngine();
    this.renderer = new S_Renderer();
    this.assets = new AssetManager();
  }

  async runCommand(command, input) {
    return this.ai.processCommand(command, input);
  }

  toggleCodingMode() {
    this.coding.toggleMode();
  }

  createMusic() {
    this.music.generateMelody(16, 120);
  }
}

// Global instance
export const engine = new S_Engine();