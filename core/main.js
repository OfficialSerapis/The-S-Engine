import { engine } from './engine.js';
import { S_Renderer } from '../rendering/renderer.js';

export function startS_Engine() {
  console.log("🌟 The S Engine v0.1 Alpha Started");

  // Welcome message from The S AI
  engine.runCommand("@problems", "initial startup").then(console.log);

  // Play startup music
  engine.createMusic();

  // Render basic scene
  engine.renderer.setMode("3d");
  engine.renderer.renderScene("demoScene", "mainCamera");

  console.log("The S Engine is ready. Use engine object or The S AI (@commands).");
}

// Help system
export function showHelp() {
  console.log(`
=== The S Engine Help ===
- Type commands to The S AI (e.g. @problems, @improve)
- Toggle coding mode: engine.toggleCodingMode()
- Create music: engine.createMusic()
- For full documentation, visit The S Website (link below)
  `);
  
  window.open('https://theswebsite.example.com', '_blank'); // Replace with real link later
}

// Auto-start
startS_Engine();