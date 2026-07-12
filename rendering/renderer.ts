import * as THREE from 'three';
import { Scene } from '../core/scene.js';
import { GameObject } from '../core/GameObject.js';

export class S_Renderer {
  mode: string; // '2d' | '3d' | 'ar' | 'vr'
  container: HTMLDivElement | null;
  canvas: HTMLCanvasElement | null;
  
  // Three.js Core
  threeScene: THREE.Scene;
  threeCamera: THREE.PerspectiveCamera;
  threeRenderer: THREE.WebGLRenderer | null;
  meshMap: Map<string, THREE.Mesh>;
  gridHelper: THREE.GridHelper | null;
  lights: THREE.Light[];
  
  // WebRTC camera stream for AR
  videoElement: HTMLVideoElement | null;
  videoTexture: THREE.VideoTexture | null;
  arBackgroundMesh: THREE.Mesh | null;

  constructor() {
    this.mode = '3d';
    this.container = null;
    this.canvas = null;
    this.meshMap = new Map<string, THREE.Mesh>();
    this.lights = [];
    this.gridHelper = null;
    this.videoElement = null;
    this.videoTexture = null;
    this.arBackgroundMesh = null;
    this.threeRenderer = null;

    // Initialize Three.js objects
    this.threeScene = new THREE.Scene();
    this.threeScene.background = new THREE.Color(0x0a0a0a);
    
    this.threeCamera = new THREE.PerspectiveCamera(60, 2, 0.1, 1000);
    this.threeCamera.position.set(0, 5, 10);
    this.threeCamera.lookAt(0, 0, 0);
  }

  initWebGL(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    
    // Create Three.js WebGL renderer
    this.threeRenderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true
    });
    this.threeRenderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    this.threeRenderer.shadowMap.enabled = true;
    this.threeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Clear old lights and helpers
    this.lights.forEach(l => this.threeScene.remove(l));
    this.lights = [];
    if (this.gridHelper) this.threeScene.remove(this.gridHelper);

    // Setup Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.threeScene.add(ambientLight);
    this.lights.push(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 12, 8);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    this.threeScene.add(dirLight);
    this.lights.push(dirLight);

    // Grid Helper
    this.gridHelper = new THREE.GridHelper(30, 30, 0x00ff00, 0x333333);
    this.threeScene.add(this.gridHelper);

    // Reset aspect ratio
    this.resize(canvas.clientWidth, canvas.clientHeight);
  }

  setMode(newMode: string) {
    this.mode = newMode;
    console.log(`[Renderer] Switched mode to: ${newMode}`);

    if (newMode === '2d') {
      // Align camera orthographically (straight top down)
      this.threeCamera.position.set(0, 12, 0.01);
      this.threeCamera.lookAt(0, 0, 0);
      if (this.gridHelper) this.gridHelper.visible = true;
      this.stopARVideo();
    } else if (newMode === '3d') {
      // Angled 3D isometric/perspective look
      this.threeCamera.position.set(5, 7, 10);
      this.threeCamera.lookAt(0, 0, 0);
      if (this.gridHelper) this.gridHelper.visible = true;
      this.stopARVideo();
    } else if (newMode === 'ar') {
      // Web camera backdrop
      this.threeCamera.position.set(0, 1.5, 5);
      this.threeCamera.lookAt(0, 0, 0);
      if (this.gridHelper) this.gridHelper.visible = false;
      this.startARVideo();
    } else if (newMode === 'vr') {
      // Split stereo view setting
      this.threeCamera.position.set(0, 1.5, 5);
      this.threeCamera.lookAt(0, 0, 0);
      if (this.gridHelper) this.gridHelper.visible = true;
      this.stopARVideo();
    }
  }

  resize(width: number, height: number) {
    if (this.threeRenderer) {
      this.threeRenderer.setSize(width, height, false);
    }
    this.threeCamera.aspect = width / height;
    this.threeCamera.updateProjectionMatrix();
  }

  // Hook webcam for Augmented Reality background
  async startARVideo() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) return;
    try {
      this.videoElement = document.createElement('video');
      this.videoElement.autoplay = true;
      this.videoElement.playsInline = true;
      
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      this.videoElement.srcObject = stream;
      this.videoElement.play();

      this.videoTexture = new THREE.VideoTexture(this.videoElement);
      this.videoTexture.colorSpace = THREE.SRGBColorSpace;

      // Plane positioned in background
      const arBgGeo = new THREE.PlaneGeometry(16, 9);
      const arBgMat = new THREE.MeshBasicMaterial({ map: this.videoTexture, depthWrite: false });
      
      if (this.arBackgroundMesh) this.threeScene.remove(this.arBackgroundMesh);
      this.arBackgroundMesh = new THREE.Mesh(arBgGeo, arBgMat);
      this.arBackgroundMesh.position.set(0, 0, -10); // Far behind other items
      this.threeScene.add(this.arBackgroundMesh);
      this.threeScene.background = null; // transparent color to show plane
    } catch (e) {
      console.warn("Camera access denied or unavailable. Using holographic grid background instead.");
      this.threeScene.background = new THREE.Color(0x050c05);
    }
  }

  stopARVideo() {
    this.threeScene.background = new THREE.Color(0x0a0a0a);
    if (this.arBackgroundMesh) {
      this.threeScene.remove(this.arBackgroundMesh);
      this.arBackgroundMesh = null;
    }
    if (this.videoElement && this.videoElement.srcObject) {
      const stream = this.videoElement.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      this.videoElement = null;
    }
    this.videoTexture = null;
  }

  // Maps Texture Presets to THREE.Material
  getMaterialForPreset(colorStr: string, presetName: string, wireframe: boolean): THREE.Material {
    const baseColor = new THREE.Color(colorStr);
    
    switch (presetName) {
      case 'neon':
        return new THREE.MeshBasicMaterial({
          color: baseColor,
          wireframe: wireframe,
        });
      case 'metal':
        return new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.1,
          metalness: 0.9,
          wireframe: wireframe
        });
      case 'plasma':
        // Simulating scrolling plasma shader via custom properties
        return new THREE.MeshPhongMaterial({
          color: baseColor,
          emissive: new THREE.Color(0x5500aa),
          shininess: 80,
          wireframe: wireframe
        });
      case 'glass':
        return new THREE.MeshPhysicalMaterial({
          color: baseColor,
          transparent: true,
          opacity: 0.6,
          roughness: 0.1,
          metalness: 0.1,
          transmission: 0.9,
          ior: 1.5,
          wireframe: wireframe
        });
      default:
        return new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.6,
          metalness: 0.1,
          wireframe: wireframe
        });
    }
  }

  // Renders scene to WebGL canvas
  renderScene(scene: Scene, time: number) {
    if (!this.threeRenderer || !this.canvas) return;

    // Sync GameObjects with Three.js Mesh hierarchy
    const activeIds = new Set<string>();

    scene.objects.forEach((object: GameObject) => {
      activeIds.add(object.id);
      let mesh = this.meshMap.get(object.id);

      if (!mesh) {
        // Create mesh based on shape
        let geometry: THREE.BufferGeometry;
        const normalizedSize = object.size / 20; // scale down for 3D units

        if (object.shape === 'sphere') {
          geometry = new THREE.SphereGeometry(normalizedSize / 2, 32, 32);
        } else if (object.shape === 'torus') {
          geometry = new THREE.TorusGeometry(normalizedSize / 2, normalizedSize / 6, 16, 100);
        } else if (object.shape === 'cone') {
          geometry = new THREE.ConeGeometry(normalizedSize / 2, normalizedSize, 32);
        } else {
          geometry = new THREE.BoxGeometry(normalizedSize, normalizedSize, normalizedSize);
        }

        const material = this.getMaterialForPreset(object.color, object.texture, object.wireframe);
        mesh = new THREE.Mesh(geometry, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        this.threeScene.add(mesh);
        this.meshMap.set(object.id, mesh);
      } else {
        // Update shape if it changed
        const currentGeoType = mesh.geometry.type;
        const expectedGeoType = object.shape === 'sphere' ? 'SphereGeometry' :
                                 object.shape === 'torus' ? 'TorusGeometry' :
                                 object.shape === 'cone' ? 'ConeGeometry' : 'BoxGeometry';
        
        if (!currentGeoType.includes(expectedGeoType)) {
          this.threeScene.remove(mesh);
          mesh.geometry.dispose();
          
          let newGeometry: THREE.BufferGeometry;
          const normalizedSize = object.size / 20;
          if (object.shape === 'sphere') {
            newGeometry = new THREE.SphereGeometry(normalizedSize / 2, 32, 32);
          } else if (object.shape === 'torus') {
            newGeometry = new THREE.TorusGeometry(normalizedSize / 2, normalizedSize / 6, 16, 100);
          } else if (object.shape === 'cone') {
            newGeometry = new THREE.ConeGeometry(normalizedSize / 2, normalizedSize, 32);
          } else {
            newGeometry = new THREE.BoxGeometry(normalizedSize, normalizedSize, normalizedSize);
          }

          mesh.geometry = newGeometry;
          this.threeScene.add(mesh);
        }

        // Update Material
        const mat = mesh.material as THREE.Material;
        mat.dispose();
        mesh.material = this.getMaterialForPreset(object.color, object.texture, object.wireframe);
      }

      // Sync positional properties
      mesh.position.set(
        object.transform.position.x / 40 - 5, // normalize screen coordinates to 3D grid
        object.transform.position.y / 40 - 2.5,
        object.transform.position.z / 40
      );

      // Scale
      mesh.scale.set(
        object.transform.scale.x,
        object.transform.scale.y,
        object.transform.scale.z
      );

      // Basic orientation rotation
      mesh.rotation.set(
        object.transform.rotation.x,
        object.transform.rotation.y,
        object.transform.rotation.z
      );

      // Apply keyframe animation behaviors
      const animSpeed = object.animationSpeed * time * 0.002;
      switch (object.animationPreset) {
        case 'rotate':
          mesh.rotation.y = animSpeed * Math.PI;
          mesh.rotation.x = animSpeed * 0.5 * Math.PI;
          break;
        case 'bounce':
          mesh.position.y += Math.abs(Math.sin(animSpeed * Math.PI * 2)) * 1.5;
          break;
        case 'orbit':
          mesh.position.x = (object.transform.position.x / 40 - 5) + Math.cos(animSpeed * Math.PI) * 3;
          mesh.position.z = (object.transform.position.z / 40) + Math.sin(animSpeed * Math.PI) * 3;
          break;
        default:
          break;
      }
    });

    // Remove deleted objects
    for (const [key, value] of this.meshMap.entries()) {
      if (!activeIds.has(key)) {
        this.threeScene.remove(value);
        value.geometry.dispose();
        if (Array.isArray(value.material)) {
          value.material.forEach(m => m.dispose());
        } else {
          value.material.dispose();
        }
        this.meshMap.delete(key);
      }
    }

    // Render WebGL view
    if (this.mode === 'vr') {
      // Split Screen Stereo Render
      const w = this.canvas.width;
      const h = this.canvas.height;

      // Left Eye
      this.threeRenderer.setViewport(0, 0, w / 2, h);
      this.threeRenderer.setScissor(0, 0, w / 2, h);
      this.threeRenderer.setScissorTest(true);
      
      this.threeCamera.position.x -= 0.15; // Interpupillary offset
      this.threeRenderer.render(this.threeScene, this.threeCamera);

      // Right Eye
      this.threeRenderer.setViewport(w / 2, 0, w / 2, h);
      this.threeRenderer.setScissor(w / 2, 0, w / 2, h);
      this.threeRenderer.setScissorTest(true);

      this.threeCamera.position.x += 0.3; // Offset right
      this.threeRenderer.render(this.threeScene, this.threeCamera);
      
      this.threeCamera.position.x -= 0.15; // Reset camera
    } else {
      // Single fullscreen view
      this.threeRenderer.setViewport(0, 0, this.canvas.width, this.canvas.height);
      this.threeRenderer.setScissorTest(false);
      this.threeRenderer.render(this.threeScene, this.threeCamera);
    }
  }

  enterAR() {
    this.setMode('ar');
  }

  enterVR() {
    this.setMode('vr');
  }
}
