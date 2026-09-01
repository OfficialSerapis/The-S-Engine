import test from 'node:test';
import assert from 'node:assert/strict';
import { S_Engine } from '../core/engine.js';

test('engine toggles coding mode between line and block', () => {
  const engine = new S_Engine();
  assert.equal(engine.coding.mode, 'line');

  engine.toggleCodingMode();

  assert.equal(engine.coding.mode, 'block');
});

test('engine supports language and physics profile changes', () => {
  const engine = new S_Engine();

  engine.setLanguage('zh');
  engine.setPhysicsProfile('ragdoll');

  assert.equal(engine.language, 'zh');
  assert.equal(engine.physicsProfile, 'ragdoll');
});

test('engine exposes render modes and fps controls', () => {
  const engine = new S_Engine();

  engine.setRenderMode('vr');
  engine.setTargetFps(120);

  assert.equal(engine.renderMode, 'vr');
  assert.equal(engine.targetFps, 120);
});

test('engine can start a scene loop with a scene object', () => {
  const engine = new S_Engine();
  const scene = {
    id: 'demo',
    objects: [{ id: 'player', x: 0, y: 0, vx: 1, vy: 0, size: 20, color: '#0f0' }]
  };

  engine.setScene(scene);
  const started = engine.start();

  assert.equal(started, true);
  assert.equal(engine.scene.id, 'demo');
});

test('engine exposes a status snapshot for runtime monitoring', () => {
  const engine = new S_Engine();
  const status = engine.getStatus();

  assert.equal(status.running, false);
  assert.equal(status.settings.language, 'en');
  assert.equal(status.targetFps, 60);
});

test('engine can select a workspace template accelerator from the live registry', () => {
  const engine = new S_Engine();

  const selected = engine.setTemplateAccelerator('BaseProject_2D');
  const activeTemplate = engine.getActiveTemplate();
  const accelerators = engine.getAccelerators();

  assert.equal(selected, 'BaseProject_2D');
  assert.equal(activeTemplate, 'BaseProject_2D');
  assert.ok(accelerators.some((item) => item.name === 'BaseProject_3D'));
});

test('template selection switches the engine into the matching renderer profile', () => {
  const engine = new S_Engine();

  engine.setTemplateAccelerator('unity-project-template-ar-main');
  assert.equal(engine.getActiveTemplate(), 'unity-project-template-ar-main');
  assert.equal(engine.getStatus().settings.renderMode, 'ar');
});

test('engine exposes a browser-safe VR entry routine for immersive mode', async () => {
  const engine = new S_Engine();

  assert.equal(typeof engine.enterVR, 'function');
  const result = await engine.enterVR();

  assert.equal(typeof result, 'boolean');
  assert.equal(engine.getStatus().settings.renderMode, 'vr');
});

test('engine can bootstrap a scene-ready VR arena for immersive gameplay', () => {
  const engine = new S_Engine();

  const scene = engine.createVRScene();

  assert.equal(scene.id, 'vr-arena');
  assert.ok(scene.objects.length >= 4);
  assert.equal(engine.getStatus().settings.renderMode, 'vr');
});
