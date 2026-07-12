export type EngineSettings = {
  language: string;
  physicsProfile: string;
  renderMode: string;
  targetFps: number;
  codingMode: string;
};

export class EngineSettingsStore {
  private settings: EngineSettings;

  constructor(initial: Partial<EngineSettings> = {}) {
    this.settings = {
      language: initial.language ?? 'en',
      physicsProfile: initial.physicsProfile ?? 'realistic',
      renderMode: initial.renderMode ?? '3d',
      targetFps: initial.targetFps ?? 60,
      codingMode: initial.codingMode ?? 'line'
    };
  }

  getState(): EngineSettings {
    return { ...this.settings };
  }

  update(partial: Partial<EngineSettings>): EngineSettings {
    this.settings = { ...this.settings, ...partial };
    return this.getState();
  }
}
