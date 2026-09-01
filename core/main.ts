import { engine } from './engine';

export function startS_Engine() {
  console.log('🌟 The S Engine v1.0 IDE Started');
  engine.runCommand('@problems', 'startup').then(res => console.log(`[AI Startup] ${res}`));
  engine.setRenderMode('3d');
  engine.setTargetFps(60);
}

export function showHelp(): string {
  const isZh = engine.language === 'zh';
  const activeTemplate = engine.getActiveTemplate();
  const acceleratorList = engine.getAccelerators()
    .map((item) => `- ${item.name} (${item.category}) :: ${item.purpose}`)
    .join('\n');

  if (isZh) {
    return `
=== The S Engine 帮助菜单 ===
- 在右侧 S AI 输入框输入指令（如: @problems, @improve, @voice）
- 点击左下角的 "Run Script" 按钮执行您的自定义代码。
- 在底部的 Coding Panel，切换 Monaco 文本编辑 与 块拖拽可视化编程。
- 在底部的 Music Studio，构建您的 16 步进音乐旋律，或点击 Pitch 触发单音。
- 改变重力状态：在顶部切换 Realistic (传统重力) 与 Ragdoll (玩偶软绳连结)。
- 支持多国语言：在顶部一键切换 英文 (EN) 与 中文 (ZH) 界面。
- 当前激活模板：${activeTemplate}
- 复用加速器：
${acceleratorList}
- 帮助链接：访问官方文档门户网站 [The S Website](https://the-s-website.com)。
`;
  }
  return `
=== The S Engine Help Manual ===
- Type commands in the S AI Assistant input (e.g., @problems, @improve, @voice).
- Write custom scripts in the bottom workspace and click "Run Script".
- Switch between Monaco text editor (JS/TS/Lua/Py) and drag-and-drop Block Coding.
- In the Music Studio, use the 16-step grid sequencer to construct synth rhythms.
- Toggle physical profiles in the header bar: Realistic (standard gravity) vs. Ragdoll (joint chains).
- Toggle workspace languages between English (EN) and Chinese (ZH).
- Active accelerator template: ${activeTemplate}
- Reuse accelerators:
${acceleratorList}
- Help Portal: Visit the official documentation site at [The S Website](https://the-s-website.com).
`;
}

// Start engine orchestrator loop
startS_Engine();
engine.start();
