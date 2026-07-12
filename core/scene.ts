import { GameObject } from './GameObject';

export class Scene {
  id: string;
  objects: GameObject[];
  background: string;

  constructor(id = 'default-scene') {
    this.id = id;
    this.objects = [];
    this.background = '#000000';
  }

  addObject(object: GameObject): GameObject {
    this.objects.push(object);
    return object;
  }

  addGameObject(object: GameObject): GameObject {
    return this.addObject(object);
  }

  removeObject(objectId: string): void {
    this.objects = this.objects.filter(obj => obj.id !== objectId);
  }

  update(deltaTime: number): void {
    this.objects.forEach((object) => {
      // Basic 2D kinematic integration
      object.transform.position.x += object.vx * deltaTime;
      object.transform.position.y += object.vy * deltaTime;
      object.transform.position.z += object.vz * deltaTime;
    });
  }
}
