export class Transform {
  position: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  scale: { x: number; y: number; z: number };

  constructor() {
    this.position = { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.scale = { x: 1, y: 1, z: 1 };
  }

  setPosition(x: number, y: number, z: number): this {
    this.position = { x, y, z };
    return this;
  }

  setRotation(x: number, y: number, z: number): this {
    this.rotation = { x, y, z };
    return this;
  }

  setScale(x: number, y: number, z: number): this {
    this.scale = { x, y, z };
    return this;
  }
}
