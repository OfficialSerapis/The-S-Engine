export class CodingInterface {
  constructor() {
    this.mode = "line"; // "line" or "block"
  }

  toggleMode() {
    this.mode = this.mode === "line" ? "block" : "line";
    console.log(`Switched to ${this.mode}-by-line mode`);
    // In full version: Switch between Monaco editor and Blockly/Scratch blocks
  }

  executeCode(code) {
    if (this.mode === "line") {
      // Run JavaScript/TypeScript
      try {
        return eval(code);
      } catch (e) {
        return "Error: " + e.message;
      }
    } else {
      // Block mode - convert blocks to code
      return "Executing block code...";
    }
  }
}