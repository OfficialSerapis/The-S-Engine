import { GameObject } from './GameObject.js';

export class PhysicsEngine {
  gravity: number;
  friction: number;
  profile: string; // 'realistic' | 'ragdoll'
  
  constructor() {
    this.gravity = 9.81;
    this.friction = 0.98;
    this.profile = 'realistic';
  }

  applyProfile(profile: string): string {
    this.profile = profile;
    return `Physics profile set to ${profile}`;
  }

  // Iterates through all game objects in the scene and applies forces/collisions
  update(objects: GameObject[], deltaTime: number) {
    const isRagdoll = this.profile === 'ragdoll';
    const localGravity = isRagdoll ? 3.0 : 9.81;
    const drag = isRagdoll ? 0.92 : 0.99;

    // Apply basic falling and wall bouncing to each object
    objects.forEach((object, index) => {
      // 1. Gravity (acceleration down)
      object.vy -= localGravity * deltaTime * 60; // scale up gravity force

      // 2. Drag / Dampen velocity
      object.vx *= drag;
      object.vy *= drag;
      object.vz *= drag;

      // 3. Update Position values
      object.transform.position.x += object.vx * deltaTime;
      object.transform.position.y += object.vy * deltaTime;
      object.transform.position.z += object.vz * deltaTime;

      // 4. Bound limits (simulate floor / wall collisions in 3D grid space)
      // Screen space limits mapped back: X: [-200, 200], Y: [-100, 200]
      const boundaryX = 180;
      const boundaryYBottom = -80;
      const boundaryYTop = 180;

      // Floor bounce
      if (object.transform.position.y < boundaryYBottom) {
        object.transform.position.y = boundaryYBottom;
        object.vy = -object.vy * (isRagdoll ? 0.2 : 0.7); // ragdoll is floppy/no bounce
        object.vx *= 0.8; // friction on floor
      }
      
      // Ceiling bounce
      if (object.transform.position.y > boundaryYTop) {
        object.transform.position.y = boundaryYTop;
        object.vy = -object.vy * 0.5;
      }

      // Walls bounce
      if (Math.abs(object.transform.position.x) > boundaryX) {
        object.transform.position.x = Math.sign(object.transform.position.x) * boundaryX;
        object.vx = -object.vx * (isRagdoll ? 0.2 : 0.7);
      }

      // 5. Ragdoll Joint Linkage Simulation
      // In Ragdoll mode, objects are interconnected in a floppy skeletal chain.
      // We pull each object towards its predecessor's coordinates with loose spring constraints.
      if (isRagdoll && index > 0) {
        const prev = objects[index - 1];
        
        // Target distance vector
        const dx = prev.transform.position.x - object.transform.position.x;
        const dy = prev.transform.position.y - object.transform.position.y;
        const dz = prev.transform.position.z - object.transform.position.z;
        
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
        const targetDist = 40; // joint link distance
        const difference = dist - targetDist;
        
        // Spring pull factor
        const spring = 4.5 * deltaTime;
        const pullX = (dx / dist) * difference * spring;
        const pullY = (dy / dist) * difference * spring;
        const pullZ = (dz / dist) * difference * spring;

        // Apply spring pull to velocities (floppy ragdoll links)
        object.vx += pullX;
        object.vy += pullY;
        object.vz += pullZ;
        
        // Also pull previous object slightly back (equal & opposite action)
        prev.vx -= pullX * 0.5;
        prev.vy -= pullY * 0.5;
        prev.vz -= pullZ * 0.5;
      }
    });
  }
}
