import { engine } from '../core/engine.js';

export function runDemo() {
  console.log("🚀 Starting The S Engine Demo...");

  engine.createMusic(); // Play music
  engine.runCommand("@problems", "demo scene"); // AI analysis

  engine.renderer.setMode("3d");
  engine.renderer.renderScene("demo", "mainCamera");

  console.log("Demo running. Use engine object to interact.");
}