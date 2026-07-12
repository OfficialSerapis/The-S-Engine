export class CodingInterface {
  mode: string; // 'line' or 'block'
  consoleBuffer: string[];

  constructor() {
    this.mode = 'line';
    this.consoleBuffer = [];
  }

  toggleMode(): string {
    this.mode = this.mode === 'line' ? 'block' : 'line';
    this.logConsole(`Switched IDE to ${this.mode} mode.`);
    return this.mode;
  }

  setMode(newMode: 'line' | 'block'): string {
    this.mode = newMode;
    this.logConsole(`IDE mode set to ${newMode}.`);
    return this.mode;
  }

  logConsole(message: string) {
    this.consoleBuffer.push(`[Console] ${message}`);
    console.log(`[The S IDE] ${message}`);
  }

  clearConsole() {
    this.consoleBuffer = [];
  }

  // Executes scripting code on engine context
  executeCode(code: string, context: { engine: any; scene: any }): string {
    if (this.mode === 'line') {
      try {
        // Create an isolated context execution environment
        const runFn = new Function('engine', 'scene', 'log', `
          try {
            ${code}
          } catch(e) {
            return "Runtime Error: " + e.message;
          }
        `);
        
        const res = runFn(context.engine, context.scene, (msg: any) => this.logConsole(String(msg)));
        if (res && res.startsWith("Runtime Error:")) {
          this.logConsole(res);
          return res;
        }
        this.logConsole("Code executed successfully.");
        return "Executed successfully.";
      } catch (e: any) {
        this.logConsole("Compilation Error: " + e.message);
        return "Compilation Error: " + e.message;
      }
    } else {
      // In block mode, we compile block JSON metadata to JavaScript code and run it
      try {
        const compiledCode = this.compileBlocksToJS(code);
        this.logConsole("Compiled block structure to JavaScript successfully.");
        
        const runFn = new Function('engine', 'scene', 'log', `
          try {
            ${compiledCode}
          } catch(e) {
            return "Block Runtime Error: " + e.message;
          }
        `);

        runFn(context.engine, context.scene, (msg: any) => this.logConsole(String(msg)));
        return "Block structures executed.";
      } catch (e: any) {
        this.logConsole("Block Compile Error: " + e.message);
        return "Block Compile Error: " + e.message;
      }
    }
  }

  // Translates custom visual block configurations into runnable JavaScript string
  compileBlocksToJS(blockJsonStr: string): string {
    try {
      const blocks = JSON.parse(blockJsonStr);
      let jsCode = "";
      
      blocks.forEach((block: any) => {
        switch (block.type) {
          case 'rotate_object':
            jsCode += `
              const obj = scene.objects.find(o => o.id === "${block.values.objectId}");
              if (obj) {
                obj.animationPreset = "rotate";
                obj.animationSpeed = ${block.values.speed || 1};
                log("Applied rotate animation to " + obj.name);
              }
            `;
            break;
          case 'bounce_object':
            jsCode += `
              const obj = scene.objects.find(o => o.id === "${block.values.objectId}");
              if (obj) {
                obj.animationPreset = "bounce";
                obj.animationSpeed = ${block.values.speed || 1};
                log("Applied bounce animation to " + obj.name);
              }
            `;
            break;
          case 'change_color':
            jsCode += `
              const obj = scene.objects.find(o => o.id === "${block.values.objectId}");
              if (obj) {
                obj.color = "${block.values.color}";
                log("Changed " + obj.name + " color to ${block.values.color}");
              }
            `;
            break;
          case 'play_sound':
            jsCode += `
              engine.music.playNote(${block.values.frequency || 440}, 300, "${block.values.oscType || 'sine'}");
              log("Played synth note ${block.values.frequency}Hz");
            `;
            break;
          case 'set_physics':
            jsCode += `
              engine.setPhysicsProfile("${block.values.profile}");
              log("Physics profile set to ${block.values.profile}");
            `;
            break;
          case 'change_fps':
            jsCode += `
              engine.setTargetFps(${block.values.fps});
              log("Target FPS set to ${block.values.fps}");
            `;
            break;
          default:
            jsCode += `// Unrecognized block ${block.type}\n`;
        }
      });
      return jsCode;
    } catch (e) {
      return `// Failed to compile blocks: ${e}\n`;
    }
  }
}
