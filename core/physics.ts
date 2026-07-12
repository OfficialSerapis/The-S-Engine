type PhysicsObject = {
  id: string;
  velocityY: number;
  positionY: number;
  [key: string]: unknown;
};

type PhysicsModifiers = {
  gravityMultiplier?: number;
};

export class PhysicsEngine {
  gravity: number;
  friction: number;
  userModifiers: Map<string, PhysicsModifiers>;
  profile: string;

  constructor() {
    this.gravity = 9.81;
    this.friction = 0.8;
    this.userModifiers = new Map<string, PhysicsModifiers>();
    this.profile = 'realistic';
  }

  updatePhysics(object: PhysicsObject, deltaTime: number): PhysicsObject {
    const profile = this.profile;
    const gravityMultiplier = profile === 'ragdoll' ? 0.35 : 1;
    const damping = profile === 'ragdoll' ? 0.8 : 0.2;

    object.velocityY += this.gravity * gravityMultiplier * deltaTime;
    object.positionY += object.velocityY * deltaTime;
    object.velocityY *= 1 - damping * deltaTime;

    if (this.userModifiers.has(object.id)) {
      const mod = this.userModifiers.get(object.id);
      object.velocityY *= mod?.gravityMultiplier || 1;
    }

    return object;
  }

  setUserPhysics(objectId: string, modifiers: PhysicsModifiers): string {
    this.userModifiers.set(objectId, modifiers);
    return `Physics modified for ${objectId}`;
  }

  applyProfile(profile: string): string {
    this.profile = profile;
    return `${profile} physics profile active`;
  }
}
