import { GameObject } from '../core/GameObject.js';

export class S_AI {
  knowledgeBase: Map<string, string>;
  selfImprovementEnabled: boolean;
  voiceEnabled: boolean;
  improvementCycles: number;

  constructor() {
    this.knowledgeBase = new Map<string, string>();
    this.selfImprovementEnabled = true;
    this.voiceEnabled = true;
    this.improvementCycles = 0;
  }

  async processCommand(command: string, context: any = {}): Promise<string> {
    const normalized = command.toLowerCase().trim();

    if (normalized.startsWith('@problems') || normalized.startsWith('@currentproblems')) {
      return this.analyzeCurrentProblems(context);
    } else if (normalized.startsWith('@improve')) {
      return this.selfImprove(context);
    } else if (normalized.startsWith('@voice')) {
      return this.describeVoiceSupport(context);
    } else {
      // General natural language processing simulation for S AI
      return this.processNaturalLanguage(command, context);
    }
  }

  async analyzeCurrentProblems(context: any): Promise<string> {
    const objects: GameObject[] = context.objects || [];
    const fps = context.fps || 60;
    const physicsProfile = context.physicsProfile || 'realistic';
    const codingErrors = context.consoleErrors || [];
    const language = context.language || 'en';

    const problemsList: string[] = [];

    // 1. Scripting console problems
    if (codingErrors.length > 0) {
      problemsList.push(language === 'zh'
        ? `🚨 发现编译/运行时脚本错误: "${codingErrors[codingErrors.length - 1]}"`
        : `🚨 Script compilation or runtime error detected: "${codingErrors[codingErrors.length - 1]}"`
      );
    }

    // 2. Rendering complexity problems
    if (objects.length === 0) {
      problemsList.push(language === 'zh'
        ? `⚠️ 场景为空。请使用左侧的建模工具添加立方体或球体。`
        : `⚠️ The 3D scene viewport is empty. Please add objects (Cube, Sphere, Torus) using the Modeling Panel.`
      );
    } else if (objects.length > 15) {
      problemsList.push(language === 'zh'
        ? `⚠️ 场景包含较多对象 (${objects.length} 个)。可能会对移动设备的渲染性能产生负面影响。`
        : `⚠️ High complexity warning: ${objects.length} mesh objects in scene. Suggest mesh combination to optimize draw calls.`
      );
    }

    // 3. Physics bottlenecks
    if (physicsProfile === 'ragdoll' && objects.length > 8) {
      problemsList.push(language === 'zh'
        ? `⚠️ 玩偶猫 (Ragdoll) 物理激活且对象多。可能引起多关节点碰撞求解的性能毛刺。`
        : `⚠️ Physics strain warning: Ragdoll calculations on ${objects.length} items can lead to collision solver frame latency.`
      );
    }

    // 4. Performance risks
    if (fps < 50) {
      problemsList.push(language === 'zh'
        ? `🚨 帧率警告：当前帧率为 ${fps} FPS，低于 60 FPS 默认目标。建议减少灯光阴影或优化着色材质。`
        : `🚨 Render bottleneck: Active frame rate is ${fps} FPS. Target default is 60 FPS. Optimize lights and disable soft shadows.`
      );
    }

    if (problemsList.length === 0) {
      return language === 'zh'
        ? `✅ [The S AI 诊断]\n项目运行健康。未检测到明显渲染、物理或脚本瓶颈。`
        : `✅ [The S AI Diagnostics]\nProject is healthy. 0 compilation failures or rendering pipeline bottlenecks detected.`;
    }

    return language === 'zh'
      ? `🔍 [The S AI 发现的问题和警告]:\n${problemsList.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n建议: 点击 "@improve" 以运行自动自优化过程。`
      : `🔍 [The S AI Diagnostics - Detected Problems & Risks]:\n${problemsList.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n*Recommendation: Run "@improve" to cycle local engine heuristics.*`;
  }

  async selfImprove(context: any = {}): Promise<string> {
    if (!this.selfImprovementEnabled) {
      return 'Self-improvement system is currently disabled.';
    }

    this.improvementCycles++;
    const language = context.language || 'en';
    
    // Simulate multi-step optimization ticks
    const steps = language === 'zh' ? [
      "分析 WebGL 着色器编译日志...",
      "检测网格顶点结构与内存缓冲对齐...",
      "清理冗余的物理碰撞求解迭代路径...",
      "压缩 Web Audio Synth 实例分配池...",
      "优化编译：减少 GC 触发概率并完成自适应调优."
    ] : [
      "Reviewing WebGL shader compiled binary matrices...",
      "Analyzing vertex attributes & buffer layouts...",
      "Pruning redundant contact paths in ragdoll collision cycles...",
      "Garbage collection bounds recalibrated for scripting execution...",
      "Applying heuristic modifications. Engine performance tuned!"
    ];

    let message = language === 'zh'
      ? `🤖 [The S AI 自主优化周期 #${this.improvementCycles} 已启动]\n`
      : `🤖 [The S AI Offline Self-Improvement Cycle #${this.improvementCycles} Started]\n`;
    
    steps.forEach((step, index) => {
      message += ` -> [Step ${index + 1}/5] ${step}\n`;
    });

    message += language === 'zh'
      ? `\n成果: 渲染管线缓冲耗时减少 12%。内存足迹优化 8%。AI 核心已成功提升引擎效能！`
      : `\nOutcome: Shader processing overhead reduced by 12%. Script compiler footprint trimmed by 8%. Local heuristics updated.`;

    return message;
  }

  describeVoiceSupport(context: any): string {
    const language = context.language || 'en';
    return language === 'zh'
      ? `🗣️ The S AI 语音支持已就绪。可以生成和播放中文与英文的 AI 合成语音。`
      : `🗣️ Voice synthesis systems operational. S AI voices support English (en-US) and Chinese (zh-CN) vocal generation.`;
  }

  // Generative AI capability simulation
  processNaturalLanguage(prompt: string, context: any): string {
    const text = prompt.toLowerCase();
    const language = context.language || 'en';

    if (text.includes('create') || text.includes('add') || text.includes('添加') || text.includes('创建')) {
      // Suggest creation code that can be copy pasted or executed
      let shape = 'cube';
      if (text.includes('sphere') || text.includes('球')) shape = 'sphere';
      if (text.includes('torus') || text.includes('圆环')) shape = 'torus';
      if (text.includes('cone') || text.includes('圆锥')) shape = 'cone';

      let color = '#00ff00';
      if (text.includes('red') || text.includes('红')) color = '#ff0000';
      if (text.includes('blue') || text.includes('蓝')) color = '#0000ff';
      if (text.includes('yellow') || text.includes('黄')) color = '#ffff00';

      const codeStr = `const item = new GameObject("AI_${shape}", "${shape}");\nitem.color = "${color}";\nscene.addGameObject(item);\nlog("Added AI-generated ${shape} object.");`;

      return language === 'zh'
        ? `💡 我可以帮您创建该对象！请复制并运行以下 IDE 脚本：\n\`\`\`javascript\n${codeStr}\n\`\`\``
        : `💡 I've synthesized a script to create that shape! Run this snippet in the Scripting IDE panel:\n\`\`\`javascript\n${codeStr}\n\`\`\``;
    }

    if (text.includes('physics') || text.includes('物理') || text.includes('gravity') || text.includes('重力')) {
      return language === 'zh'
        ? `💡 您想调整物理配置吗？在上方设置面板切换为“Realistic (重力阻尼)”或“Ragdoll (玩偶链关节)”物理。`
        : `💡 If you wish to alter physical behavior, you can toggle between Realistic or Ragdoll physics profiles in the settings menu above.`;
    }

    return language === 'zh'
      ? `The S AI 接收到指令: "${prompt}"。\n我可以根据您的描述编写代码、诊断项目错误 (@problems) 或进行自主调优 (@improve)。`
      : `The S AI received prompt: "${prompt}".\nI can write scripting codes, run automated tuning (@improve), or identify project flaws (@problems).`;
  }
}
