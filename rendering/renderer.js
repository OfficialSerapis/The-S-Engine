export class S_Renderer {
  constructor() {
    this.mode = "3d"; // 2d, 3d, ar, vr
  }

  setMode(newMode) {
    this.mode = newMode;
    console.log(`Renderer switched to ${newMode} mode`);
  }

  renderScene(scene, camera) {
    // Placeholder for Three.js or Babylon.js integration
    console.log(`Rendering ${this.mode} scene...`);
  }

  enterAR() {
    console.log("Entering Augmented Reality mode...");
  }

  enterVR() {
    console.log("Entering Virtual Reality mode...");
  }
}