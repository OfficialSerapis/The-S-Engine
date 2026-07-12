export class Scene {
  constructor(id = 'default-scene') {
    this.id = id;
    this.objects = [];
    this.background = '#000';
  }

  addObject(object) {
    this.objects.push(object);
    return object;
  }

  update(deltaTime) {
    this.objects.forEach((object) => {
      object.x += object.vx * deltaTime;
      object.y += object.vy * deltaTime;
    });
  }
}
