import { Transform } from '../math/Transform';

export class GameObject {
  id: string;
  name: string;
  transform: Transform;
  
  // Physics and kinematics properties
  vx: number;
  vy: number;
  vz: number;
  velocityY: number; // compatible with physics.ts
  positionY: number; // compatible with physics.ts

  // Appearance
  size: number;
  color: string;
  texture: string;
  shape: string;
  wireframe: boolean;

  // Animation
  animationPreset: string; // 'rotate', 'bounce', 'orbit', 'none'
  animationSpeed: number;

  constructor(name = 'GameObject', shape = 'cube') {
    this.id = Math.random().toString(36).substring(2, 9);
    this.name = name;
    this.transform = new Transform();
    
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.velocityY = 0;
    this.positionY = 0;

    this.size = 24;
    this.color = '#00ff00';
    this.texture = 'none';
    this.shape = shape;
    this.wireframe = false;

    this.animationPreset = 'none';
    this.animationSpeed = 1;
  }

  getTransform(): Transform {
    return this.transform;
  }
}
