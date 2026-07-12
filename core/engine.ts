import { S_AI } from '../ai/sai-core.js';
import { MusicGenerator } from '../audio/music-generator.js';
import { CodingInterface } from '../coding/coding-interface.js';
import { PhysicsEngine } from './physics.js';
import { S_Renderer } from '../rendering/renderer.js';

export class S_Engine {
  ai: S_AI;
  music: MusicGenerator;
  coding: CodingInterface;
  physics: PhysicsEngine;
  renderer: S_Renderer;
  language: string;
  physicsProfile: string;
  renderMode: string;
  targetFps: number;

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

  async runCommand(command: string, input: string): Promise<string> {
    return this.ai.processCommand(command, input);
  }

  toggleCodingMode(): string {
    this.coding.toggleMode();
    return this.coding.mode;
  }

  createMusic(): string {
    this.music.generateMelody(16, 120);
    return 'Music generation started';
  }

  setLanguage(language: string): string {
    this.language = language;
    return this.language;
  }

  setPhysicsProfile(profile: string): string {
    this.physicsProfile = profile;
    this.physics.applyProfile(profile);
    return this.physicsProfile;
  }

  setRenderMode(mode: string): string {
    this.renderMode = mode;
    this.renderer.setMode(mode);
    return this.renderMode;
  }

  setTargetFps(fps: number): number {
    this.targetFps = fps;
    return this.targetFps;
  }
}

export const engine = new S_Engine();
