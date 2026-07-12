export class S_Renderer {
  constructor() {
    this.mode = "3d"; // 2d, 3d, ar, vr
  }

  setMode(newMode) {
    this.mode = newMode;
    console.log(`Renderer switched to ${newMode} mode`);
  }

  renderScene(scene, camera) {
    if (!scene) {
      return;
    }

    const objectCount = Array.isArray(scene.objects) ? scene.objects.length : 0;
    if (typeof process === 'undefined' || !process.env.TEST_MODE) {
      console.log(`Rendering ${this.mode} scene with ${objectCount} object(s)...`);
    }
  }

  enterAR() {
    console.log("Entering Augmented Reality mode...");
  }

  enterVR() {
    console.log("Entering Virtual Reality mode...");
  }
}