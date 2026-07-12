import { S_Engine as Engine } from './core/engine';
import { Scene } from './core/scene';
import { GameObject } from './core/GameObject';
import { Transform } from './math/Transform';

// Initialize the engine
const engine = new Engine();

// Create a new scene
const scene = new Scene();
engine.setScene(scene);

// Create a simple cube object
const cube = new GameObject('Cube');
cube.getTransform().setScale(1, 1, 1);

// Add the cube to the scene
scene.addGameObject(cube);

// Start the engine
engine.start();
