export class EngineSettingsStore {
  constructor(initial = {}) {
    this.settings = {
      language: initial.language ?? 'en',
      physicsProfile: initial.physicsProfile ?? 'realistic',
      renderMode: initial.renderMode ?? '3d',
      targetFps: initial.targetFps ?? 60,
      codingMode: initial.codingMode ?? 'line'
    };
  }

  getState() {
    return { ...this.settings };
  }

  update(partial) {
    this.settings = { ...this.settings, ...partial };
    return this.getState();
  }
}
