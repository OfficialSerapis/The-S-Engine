export const HelpSystem = {
  showHelp(topic = "general") {
    const helpTexts = {
      general: "The S Engine - Full game engine with AI, coding tools, and multi-reality support.",
      coding: "Use line-by-line or block mode. Toggle with engine.toggleCodingMode()",
      ai: "Talk to The S AI with @commands like @problems or @improve",
      music: "Call engine.createMusic() for procedural music",
      physics: "Modify physics with engine.physics.setUserPhysics()"
    };
    console.log(helpTexts[topic] || helpTexts.general);
  }
};