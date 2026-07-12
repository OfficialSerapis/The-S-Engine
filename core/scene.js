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
      if (object.vx || object.vy) {
        object.x += object.vx * deltaTime;
        object.y += object.vy * deltaTime;

        if (object.x > 720 || object.x < 40) {
          object.vx *= -1;
          object.x = Math.max(40, Math.min(720, object.x));
        }

        if (object.y > 320 || object.y < 50) {
          object.vy *= -1;
          object.y = Math.max(50, Math.min(320, object.y));
        }
      }
    });
  }
}
