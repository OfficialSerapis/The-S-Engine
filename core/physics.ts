export class PhysicsEngine {
  constructor() {
    this.gravity = 9.81;
    this.friction = 0.8;
    this.userModifiers = new Map();
    this.profile = 'realistic';
  }

  updatePhysics(object, deltaTime) {
    const profile = this.profile;
    const gravityMultiplier = profile === 'ragdoll' ? 0.35 : 1;
    const damping = profile === 'ragdoll' ? 0.8 : 0.2;

    object.velocityY += this.gravity * gravityMultiplier * deltaTime;
    object.positionY += object.velocityY * deltaTime;
    object.velocityY *= 1 - damping * deltaTime;

    if (this.userModifiers.has(object.id)) {
      const mod = this.userModifiers.get(object.id);
      object.velocityY *= mod.gravityMultiplier || 1;
    }
  }

  setUserPhysics(objectId, modifiers) {
    this.userModifiers.set(objectId, modifiers);
    return `Physics modified for ${objectId}`;
  }

  applyProfile(profile) {
    this.profile = profile;
    return `${profile} physics profile active`;
  }
}
