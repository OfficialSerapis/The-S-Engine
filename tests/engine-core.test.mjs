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
