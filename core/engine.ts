import { S_AI } from '../ai/sai-core';
import { MusicGenerator } from '../audio/music-generator';
import { CodingInterface } from '../coding/coding-interface';
import { PhysicsEngine } from './physics';
import { S_Renderer } from '../rendering/renderer';
import { Scene } from './scene';
import { GameObject } from './GameObject';
import { TEMPLATE_ACCELERATORS, TemplateAccelerator } from './template-accelerators';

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
  
  scene: Scene;
  isPlaying: boolean;
  lastTickTime: number;
  animFrameId: number | null;
  
  // Real time stats
  fpsCounter: number;
  actualFps: number;
  fpsTimer: number;

  accelerators: TemplateAccelerator[];
  activeTemplate: string;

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
    
    this.scene = new Scene();
    this.isPlaying = false;
    this.lastTickTime = 0;
    this.animFrameId = null;
    
    this.fpsCounter = 0;
    this.actualFps = 60;
    this.fpsTimer = 0;
    this.accelerators = TEMPLATE_ACCELERATORS;
    this.activeTemplate = 'BaseProject_3D';
  }

  setScene(scene: Scene) {
    this.scene = scene;
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.lastTickTime = performance.now();
    this.fpsTimer = performance.now();
    
    const tick = (now: number) => {
      if (!this.isPlaying) return;

      const elapsed = now - this.lastTickTime;
      const interval = 1000 / this.targetFps;

      if (elapsed >= interval) {
        const deltaTime = Math.min(elapsed / 1000, 0.1); // cap delta time to 100ms
        this.lastTickTime = now - (elapsed % interval);

        // Update physics
        this.physics.update(this.scene.objects, deltaTime);

        // Update active meshes, camera, render
        this.renderer.renderScene(this.scene, now);

        // Calculate FPS
        this.fpsCounter++;
        if (now - this.fpsTimer >= 1000) {
          this.actualFps = this.fpsCounter;
          this.fpsCounter = 0;
          this.fpsTimer = now;
        }
      }

      this.animFrameId = requestAnimationFrame(tick);
    };

    this.animFrameId = requestAnimationFrame(tick);
  }

  stop() {
    this.isPlaying = false;
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  // Orchestrator actions
  async runCommand(command: string, input: string): Promise<string> {
    const errorBuffer = [...this.coding.consoleBuffer]
      .filter(log => log.includes("Error:") || log.includes("Runtime Error:"))
      .map(log => log.replace("[Console] ", ""));

    // Provide full project diagnostics context to S AI
    const diagContext = {
      objects: this.scene.objects,
      fps: this.actualFps,
      physicsProfile: this.physicsProfile,
      consoleErrors: errorBuffer,
      language: this.language
    };

    return this.ai.processCommand(command, diagContext);
  }

  toggleCodingMode(): string {
    return this.coding.toggleMode();
  }

  createMusic(): string {
    this.music.generateMelody(16, this.music.bpm);
    return 'Random synth melody started.';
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

  async enterAR(): Promise<boolean> {
    const supported = await this.renderer.enterAR();
    this.renderMode = 'ar';
    return supported;
  }

  async enterVR(): Promise<boolean> {
    const supported = await this.renderer.enterVR();
    this.renderMode = 'vr';
    return supported;
  }

  setTargetFps(fps: number): number {
    this.targetFps = fps;
    return this.targetFps;
  }

  addObject(name = 'Mesh', shape = 'cube'): GameObject {
    const obj = new GameObject(name, shape);
    
    // Position randomly near viewport origin
    obj.transform.position.x = (Math.random() - 0.5) * 160;
    obj.transform.position.y = 50 + Math.random() * 80;
    obj.transform.position.z = (Math.random() - 0.5) * 60;

    // Initial nudge
    obj.vx = (Math.random() - 0.5) * 120;
    obj.vy = Math.random() * 80;

    this.scene.addObject(obj);
    return obj;
  }

  clearObjects() {
    this.scene.objects = [];
  }

  createVRScene(): Scene {
    const vrScene = new Scene('vr-arena');
    this.scene = vrScene;

    const floor = new GameObject('VR_Floor', 'cube');
    floor.transform.setPosition(0, -4, 0);
    floor.transform.setScale(14, 1, 14);
    floor.color = '#0ea5e9';
    floor.texture = 'metal';
    floor.size = 28;
    vrScene.addObject(floor);

    const playerAnchor = new GameObject('VR_Player', 'sphere');
    playerAnchor.transform.setPosition(0, 0, 0);
    playerAnchor.transform.setScale(1.2, 1.2, 1.2);
    playerAnchor.color = '#a855f7';
    playerAnchor.texture = 'plasma';
    playerAnchor.size = 18;
    vrScene.addObject(playerAnchor);

    const leftGoal = new GameObject('VR_Left_Goal', 'cone');
    leftGoal.transform.setPosition(-4, 0, -4);
    leftGoal.transform.setScale(1.2, 1.8, 1.2);
    leftGoal.color = '#10b981';
    leftGoal.texture = 'glass';
    leftGoal.size = 18;
    vrScene.addObject(leftGoal);

    const rightGoal = new GameObject('VR_Right_Goal', 'cone');
    rightGoal.transform.setPosition(4, 0, -4);
    rightGoal.transform.setScale(1.2, 1.8, 1.2);
    rightGoal.color = '#f59e0b';
    rightGoal.texture = 'neon';
    rightGoal.size = 18;
    vrScene.addObject(rightGoal);

    this.setRenderMode('vr');
    return vrScene;
  }

  getAccelerators(): TemplateAccelerator[] {
    return [...this.accelerators];
  }

  setTemplateAccelerator(name: string): string {
    const match = this.accelerators.find(item => item.name === name);
    if (match) {
      this.activeTemplate = match.name;
      if (match.defaultMode) {
        this.setRenderMode(match.defaultMode);
      }
      return this.activeTemplate;
    }
    this.activeTemplate = name;
    return this.activeTemplate;
  }

  getActiveTemplate(): string {
    return this.activeTemplate;
  }
}

export const engine = new S_Engine();
export default engine;
