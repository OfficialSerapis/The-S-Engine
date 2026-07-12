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
