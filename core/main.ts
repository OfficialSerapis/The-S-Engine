import { engine } from './engine.js';

export function startS_Engine() {
  console.log('🌟 The S Engine v0.2 Alpha Started');
  engine.runCommand('@problems', 'initial startup').then(console.log);
  engine.createMusic();
  engine.setRenderMode('3d');
  engine.setTargetFps(60);
  console.log('The S Engine is ready. Use engine object or The S AI (@commands).');
}

export function showHelp() {
  return `
=== The S Engine Help ===
- Type commands to The S AI (e.g. @problems, @improve, @voice)
- Toggle coding mode: engine.toggleCodingMode()
- Change language: engine.setLanguage('zh')
- Change physics: engine.setPhysicsProfile('ragdoll')
- Set render mode: engine.setRenderMode('vr')
`;
}

startS_Engine();
