import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { EnemyType, SPELLS, SpellId } from '../types';

export interface EnemyVisual {
  root: THREE.Group;
  model: THREE.Object3D;
  hpBarBg: THREE.Mesh;
  hpBarFill: THREE.Mesh;
  iceCage: THREE.Mesh;
  telegraphOrb: THREE.Mesh;
  hitFlashTimer: number;
  baseY: number;
  type: EnemyType;
}

export interface ProjectileVisual {
  mesh: THREE.Group;
  light: THREE.PointLight;
  trailTimer: number;
}

interface BurstParticle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
}

export class Scene3D {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;

  private archiveGroup = new THREE.Group();
  private arFloorRing: THREE.Mesh;
  private brazierLights: THREE.PointLight[] = [];
  private dustPoints: THREE.Points;

  // Webcam AR background
  private videoTexture: THREE.VideoTexture | null = null;
  private arMode = false;

  // Loaded templates
  private wandTemplate: THREE.Object3D | null = null;
  private golemTemplate: THREE.Object3D | null = null;
  private wispTemplate: THREE.Object3D | null = null;
  private pillarTemplate: THREE.Object3D | null = null;
  private stoneWallTex: THREE.Texture | null = null;
  private stoneWallNorm: THREE.Texture | null = null;
  private stoneWallRough: THREE.Texture | null = null;

  // First-person Wand Viewmodel
  private wandPivot = new THREE.Group();
  private wandCrystalMat: THREE.MeshStandardMaterial | null = null;
  private wandTipLight: THREE.PointLight;
  private wandSwingAnim = 0;
  private wandAimX = 0;
  private wandAimY = 0;
  private wandDisplayAimX = 0;
  private wandDisplayAimY = 0;
  private wandTrailTimer = 0;
  private aimRaycaster = new THREE.Raycaster();
  private aimNdcVec = new THREE.Vector2();

  // Aegis Shield Dome
  private shieldGroup = new THREE.Group();
  private shieldMesh: THREE.Mesh;
  private shieldRing: THREE.Mesh;
  private shieldOpacity = 0;
  private shieldPulse = 0;

  // Camera shake
  private shakeIntensity = 0;

  // Pooled burst particles
  private particles: BurstParticle[] = [];
  private particleGeo = new THREE.OctahedronGeometry(0.11, 0);

  private canvas: HTMLCanvasElement;
  private onResizeBound: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x120d1c);
    this.scene.fog = new THREE.FogExp2(0x140e20, 0.026);

    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(58, w / Math.max(h, 1), 0.08, 90);
    this.camera.position.set(0, 1.65, 0);
    this.scene.add(this.camera);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    // Post-processing pipeline (consistent across desktop & software WebGL)
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.52, 0.45, 0.72);
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    // Lighting — warm candlelit archive with clear silhouette readability
    const hemi = new THREE.HemisphereLight(0xd8c8ff, 0x4a3426, 1.35);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffe0b2, 2.4);
    dir.position.set(5, 11, 6);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 36;
    dir.shadow.camera.left = -12;
    dir.shadow.camera.right = 12;
    dir.shadow.camera.top = 12;
    dir.shadow.camera.bottom = -12;
    this.scene.add(dir);

    // Subtle cool rim light from deep end of hall
    const rim = new THREE.DirectionalLight(0x7aa2ff, 1.1);
    rim.position.set(-4, 6, -24);
    this.scene.add(rim);

    // Subtle AR floor rune ring (visible in both AR & Archive modes for 3D depth)
    const ringGeo = new THREE.RingGeometry(2.6, 2.95, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe6c278,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    this.arFloorRing = new THREE.Mesh(ringGeo, ringMat);
    this.arFloorRing.rotation.x = -Math.PI / 2;
    this.arFloorRing.position.set(0, 0.03, -10);
    this.scene.add(this.arFloorRing);

    // Ambient magical dust motes
    this.dustPoints = this.createDustMotes();
    this.scene.add(this.dustPoints);

    // Wand Viewmodel container attached to camera
    this.wandPivot.position.set(0.36, -0.30, -0.52);
    this.camera.add(this.wandPivot);

    this.wandTipLight = new THREE.PointLight(SPELLS.ignis.colorHex, 2.5, 4.5, 2);
    this.wandTipLight.position.set(0, 0.02, -0.52);
    this.wandPivot.add(this.wandTipLight);

    // Aegis Shield Dome attached to camera
    const shieldGeo = new THREE.IcosahedronGeometry(0.92, 2);
    const shieldMat = new THREE.MeshStandardMaterial({
      color: 0xf7d154,
      emissive: 0xe8b530,
      emissiveIntensity: 1.8,
      transparent: true,
      opacity: 0,
      wireframe: true,
      depthWrite: false,
    });
    this.shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    this.shieldMesh.scale.set(1.25, 0.95, 0.45);
    this.shieldGroup.add(this.shieldMesh);

    const sRingGeo = new THREE.TorusGeometry(0.82, 0.016, 12, 48);
    const sRingMat = new THREE.MeshBasicMaterial({
      color: 0xfff0b0,
      transparent: true,
      opacity: 0,
    });
    this.shieldRing = new THREE.Mesh(sRingGeo, sRingMat);
    this.shieldGroup.add(this.shieldRing);

    this.shieldGroup.position.set(0, -0.02, -1.68);
    this.shieldGroup.visible = false;
    this.camera.add(this.shieldGroup);

    this.scene.add(this.archiveGroup);

    this.onResizeBound = () => this.handleResize();
    window.addEventListener('resize', this.onResizeBound);

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  }

  public async loadAssets(): Promise<void> {
    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();

    const loadTex = (url: string, isSRGB: boolean, repeatX = 1, repeatY = 1) =>
      texLoader.loadAsync(url).then((tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
        if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      });

    const [
      floorCol,
      floorNorm,
      floorRough,
      wallCol,
      wallNorm,
      wallRough,
      wandGltf,
      golemGltf,
      wispGltf,
      pillarGltf,
    ] = await Promise.all([
      loadTex('assets/textures/stone_floor.png', true, 7, 14),
      loadTex('assets/textures/stone_floor_normal.png', false, 7, 14),
      loadTex('assets/textures/stone_floor_roughness.png', false, 7, 14),
      loadTex('assets/textures/stone_wall.png', true, 3, 2),
      loadTex('assets/textures/stone_wall_normal.png', false, 3, 2),
      loadTex('assets/textures/stone_wall_roughness.png', false, 3, 2),
      gltfLoader.loadAsync('assets/models/wand.glb'),
      gltfLoader.loadAsync('assets/models/stone_golem.glb'),
      gltfLoader.loadAsync('assets/models/shadow_wisp.glb'),
      gltfLoader.loadAsync('assets/models/archive_pillar.glb'),
    ]);

    this.stoneWallTex = wallCol;
    this.stoneWallNorm = wallNorm;
    this.stoneWallRough = wallRough;

    this.wandTemplate = wandGltf.scene;
    this.golemTemplate = golemGltf.scene;
    this.wispTemplate = wispGltf.scene;
    this.pillarTemplate = pillarGltf.scene;

    // Apply PBR stone textures to golem & pillar stone meshes
    this.applyStoneTexture(this.golemTemplate, 'GolemStone');
    this.applyStoneTexture(this.pillarTemplate, 'PillarStone');

    this.buildArchiveEnvironment(floorCol, floorNorm, floorRough, wallCol, wallNorm, wallRough);
    this.attachWandViewmodel();
  }

  private applyStoneTexture(root: THREE.Object3D, matName: string): void {
    if (!this.stoneWallTex) return;
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        if (obj.material.name.includes(matName)) {
          obj.material.map = this.stoneWallTex;
          obj.material.normalMap = this.stoneWallNorm;
          obj.material.roughnessMap = this.stoneWallRough;
          obj.material.needsUpdate = true;
        }
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }

  private buildArchiveEnvironment(
    floorCol: THREE.Texture,
    floorNorm: THREE.Texture,
    floorRough: THREE.Texture,
    wallCol: THREE.Texture,
    wallNorm: THREE.Texture,
    wallRough: THREE.Texture
  ): void {
    // Stone floor
    const floorGeo = new THREE.PlaneGeometry(24, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorCol,
      normalMap: floorNorm,
      roughnessMap: floorRough,
      roughness: 0.85,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -18);
    floor.receiveShadow = true;
    this.archiveGroup.add(floor);

    // Side & back archive masonry walls
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallCol,
      normalMap: wallNorm,
      roughnessMap: wallRough,
      roughness: 0.88,
      metalness: 0.06,
    });

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 11), wallMat);
    backWall.position.set(0, 5.2, -32);
    this.archiveGroup.add(backWall);

    for (const sx of [-9.5, 9.5]) {
      const sideWall = new THREE.Mesh(new THREE.PlaneGeometry(42, 11), wallMat);
      sideWall.position.set(sx, 5.2, -16);
      sideWall.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2;
      this.archiveGroup.add(sideWall);
    }

    // Enclosed dark stone archive ceiling
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0x1a1422,
      roughness: 0.95,
      metalness: 0.05,
    });
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(24, 48), ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 9.8, -18);
    this.archiveGroup.add(ceiling);

    // Glowing arcane seal on the back sanctum wall
    const backSeal = new THREE.Mesh(
      new THREE.RingGeometry(2.4, 2.75, 48),
      new THREE.MeshBasicMaterial({ color: 0xe6c278, transparent: true, opacity: 0.55 })
    );
    backSeal.position.set(0, 4.2, -31.8);
    this.archiveGroup.add(backSeal);

    // Line the corridor with carved archive pillars and flickering warm brazier lights
    if (this.pillarTemplate) {
      const zPositions = [-6, -13, -20, -27];
      for (const z of zPositions) {
        for (const side of [-1, 1]) {
          const p = this.pillarTemplate.clone(true);
          p.position.set(side * 6.8, 0, z);
          p.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
          this.archiveGroup.add(p);

          if (z === -6 || z === -13 || z === -20) {
            const pt = new THREE.PointLight(0xff9c42, 9.5, 14, 2);
            pt.position.set(side * 5.9, 2.75, z);
            this.archiveGroup.add(pt);
            this.brazierLights.push(pt);
          }
        }
      }
    }
  }

  private attachWandViewmodel(): void {
    if (!this.wandTemplate) return;
    const wand = this.wandTemplate.clone(true);
    wand.scale.setScalar(1.35);
    // Blender -Z shaft exports as glTF -Y; rotate +90 deg X so crystal tip points forward (-Z)
    wand.rotation.set(Math.PI / 2, 0.12, 0);
    wand.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        if (obj.material.name.includes('WandCrystal') || obj.material.name.includes('WandRune')) {
          obj.material = obj.material.clone();
          if (obj.material.name.includes('WandCrystal')) {
            this.wandCrystalMat = obj.material;
          }
        }
      }
    });
    this.wandPivot.add(wand);
    this.setWandSpellColor('ignis');
  }

  private createDustMotes(): THREE.Points {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.4 + Math.random() * 5.2;
      positions[i * 3 + 2] = -2 - Math.random() * 26;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xf7d88b,
      size: 0.08,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return new THREE.Points(geo, mat);
  }

  public setARWebcamMode(active: boolean, videoEl?: HTMLVideoElement): void {
    this.arMode = active;
    this.archiveGroup.visible = !active;

    if (active && videoEl) {
      if (!this.videoTexture) {
        this.videoTexture = new THREE.VideoTexture(videoEl);
        this.videoTexture.colorSpace = THREE.SRGBColorSpace;
        // Mirror horizontally to match player's natural reflection
        this.videoTexture.wrapS = THREE.RepeatWrapping;
        this.videoTexture.repeat.x = -1;
        this.videoTexture.offset.x = 1;
      } else {
        this.videoTexture.needsUpdate = true;
      }
      this.scene.background = this.videoTexture;
      this.scene.fog = null;
    } else {
      this.scene.background = new THREE.Color(0x120d1c);
      this.scene.fog = new THREE.FogExp2(0x140e20, 0.026);
    }
  }

  public setWandSpellColor(spell: SpellId): void {
    const color = SPELLS[spell].colorHex;
    this.wandTipLight.color.setHex(color);
    if (this.wandCrystalMat) {
      this.wandCrystalMat.color.setHex(color);
      this.wandCrystalMat.emissive.setHex(color);
      this.wandCrystalMat.emissiveIntensity = 3.2;
    }
  }

  public setAim(ndcX: number, ndcY: number): void {
    this.wandAimX = ndcX;
    this.wandAimY = ndcY;
  }

  public triggerWandSwing(): void {
    this.wandSwingAnim = 1.0;
  }

  public getWandTipWorldPosition(): THREE.Vector3 {
    this.camera.updateMatrixWorld(true);
    this.wandPivot.updateMatrixWorld(true);
    const localTip = new THREE.Vector3(0, 0.01, -0.62);
    return this.wandPivot.localToWorld(localTip);
  }

  public getAimRayDirection(ndcX: number, ndcY: number): THREE.Vector3 {
    this.aimNdcVec.set(ndcX, ndcY);
    this.aimRaycaster.setFromCamera(this.aimNdcVec, this.camera);
    return this.aimRaycaster.ray.direction.clone().normalize();
  }

  public setShieldActive(active: boolean): void {
    if (active) {
      this.shieldGroup.visible = true;
      this.shieldOpacity = 1.0;
    } else {
      this.shieldOpacity = 0.0;
    }
  }

  public pulseShieldBlock(): void {
    this.shieldPulse = 1.0;
    this.addCameraShake(0.14);
    const front = new THREE.Vector3(0, 1.55, -1.5);
    this.spawnBurst(front, 0xf7d154, 24, 5.5);
  }

  public addCameraShake(amount: number): void {
    this.shakeIntensity = Math.min(0.35, this.shakeIntensity + amount);
  }

  public createEnemyVisual(type: EnemyType): EnemyVisual {
    const root = new THREE.Group();
    const template = type === 'golem' ? this.golemTemplate : this.wispTemplate;
    let model: THREE.Object3D;

    if (template) {
      model = template.clone(true);
      model.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          obj.material = obj.material.clone();
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
    } else {
      model = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 2.2, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x666677 })
      );
    }

    // Normalize ground & facing (+Z toward player at z=0)
    const box = new THREE.Box3().setFromObject(model);
    const size = new THREE.Vector3();
    box.getSize(size);
    const targetH = type === 'golem' ? 2.75 : 1.95;
    const scale = targetH / Math.max(size.y, 0.1);
    model.scale.setScalar(scale);

    const box2 = new THREE.Box3().setFromObject(model);
    const baseY = type === 'wisp' ? 0.55 - box2.min.y : -box2.min.y;
    model.position.y = baseY;
    root.add(model);

    // Floating Diegetic HP Bar
    const barY = targetH + (type === 'wisp' ? 0.85 : 0.42);
    const hpBarBg = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 0.16),
      new THREE.MeshBasicMaterial({ color: 0x100c18, transparent: true, opacity: 0.85 })
    );
    hpBarBg.position.set(0, barY, 0);
    root.add(hpBarBg);

    const hpBarFill = new THREE.Mesh(
      new THREE.PlaneGeometry(1.44, 0.10),
      new THREE.MeshBasicMaterial({ color: type === 'golem' ? 0xff6b3d : 0xb86bff })
    );
    hpBarFill.position.set(0, barY, 0.01);
    root.add(hpBarFill);

    // Ice Crystal Cage (shown when frozen by Glacies)
    const iceGeo = new THREE.OctahedronGeometry(type === 'golem' ? 1.55 : 1.05, 1);
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0x7ae8ff,
      emissive: 0x2299cc,
      emissiveIntensity: 0.9,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.58,
    });
    const iceCage = new THREE.Mesh(iceGeo, iceMat);
    iceCage.scale.set(0.95, 1.35, 0.95);
    iceCage.position.set(0, targetH * 0.52, 0);
    iceCage.visible = false;
    root.add(iceCage);

    // Telegraph Attack Charge Orb
    const telOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 16, 12),
      new THREE.MeshBasicMaterial({
        color: type === 'golem' ? 0xff5226 : 0xc652ff,
        transparent: true,
        opacity: 0.92,
      })
    );
    telOrb.position.set(0, targetH * 0.65, 0.72);
    telOrb.visible = false;
    root.add(telOrb);

    this.scene.add(root);
    return {
      root,
      model,
      hpBarBg,
      hpBarFill,
      iceCage,
      telegraphOrb: telOrb,
      hitFlashTimer: 0,
      baseY,
      type,
    };
  }

  public removeEnemyVisual(vis: EnemyVisual): void {
    this.scene.remove(vis.root);
  }

  public updateEnemyVisual(
    vis: EnemyVisual,
    hpRatio: number,
    frozen: boolean,
    telegraphProgress: number,
    time: number,
    dt: number
  ): void {
    // Update HP bar width & alignment
    const clamped = Math.max(0.001, Math.min(1, hpRatio));
    vis.hpBarFill.scale.x = clamped;
    vis.hpBarFill.position.x = -0.72 * (1 - clamped);
    vis.hpBarBg.lookAt(this.camera.position);
    vis.hpBarFill.lookAt(this.camera.position);

    // Ice cage
    vis.iceCage.visible = frozen;
    if (frozen) {
      vis.iceCage.rotation.y += dt * 0.5;
    } else if (vis.type === 'wisp') {
      vis.model.position.y = vis.baseY + Math.sin(time * 3.4 + vis.root.position.x) * 0.22;
      vis.model.rotation.y = Math.sin(time * 1.8) * 0.25;
    } else {
      // Heavy stone golem lumbering walk bob
      vis.model.position.y = vis.baseY + Math.abs(Math.sin(time * 3.2)) * 0.08;
      vis.model.rotation.z = Math.sin(time * 3.2) * 0.04;
    }

    // Telegraph orb scales up as enemy prepares to shoot
    if (telegraphProgress > 0) {
      vis.telegraphOrb.visible = true;
      const s = 0.4 + telegraphProgress * 1.35 + Math.sin(time * 24) * 0.1;
      vis.telegraphOrb.scale.setScalar(s);
    } else {
      vis.telegraphOrb.visible = false;
    }

    // Hit flash tint
    if (vis.hitFlashTimer > 0) {
      vis.hitFlashTimer = Math.max(0, vis.hitFlashTimer - dt);
      const flash = vis.hitFlashTimer / 0.14;
      vis.model.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
          if (!obj.material.name.includes('Core') && !obj.material.name.includes('Glow')) {
            obj.material.emissive.setRGB(flash * 0.9, flash * 0.5, flash * 0.2);
          }
        }
      });
    }
  }

  public createProjectileVisual(kind: SpellId | 'enemy_golem' | 'enemy_wisp'): ProjectileVisual {
    const group = new THREE.Group();
    let color = 0xff6b2b;
    let radius = 0.22;

    if (kind === 'ignis') {
      color = SPELLS.ignis.colorHex;
      radius = 0.24;
    } else if (kind === 'glacies') {
      color = SPELLS.glacies.colorHex;
      radius = 0.22;
    } else if (kind === 'ventus') {
      color = SPELLS.ventus.colorHex;
      radius = 0.34;
    } else if (kind === 'enemy_golem') {
      color = 0xff3b2f;
      radius = 0.32;
    } else if (kind === 'enemy_wisp') {
      color = 0xc94bff;
      radius = 0.25;
    }

    if (kind === 'ventus') {
      // Swirling wind rings
      for (let i = 0; i < 2; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.45 + i * 0.24, 0.045, 10, 24),
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.88 })
        );
        ring.position.z = i * 0.22;
        group.add(ring);
      }
    } else if (kind === 'glacies') {
      // Faceted ice spear
      const spear = new THREE.Mesh(
        new THREE.ConeGeometry(0.16, 0.95, 6),
        new THREE.MeshStandardMaterial({
          color: 0xbff5ff,
          emissive: color,
          emissiveIntensity: 2.8,
          roughness: 0.1,
        })
      );
      spear.rotation.x = -Math.PI / 2;
      group.add(spear);
    } else {
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(radius, 1),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 1.55, 14, 10),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55 })
      );
      group.add(core, aura);
    }

    const light = new THREE.PointLight(color, 4.0, 6.5, 2);
    group.add(light);

    this.scene.add(group);
    return { mesh: group, light, trailTimer: 0 };
  }

  public removeProjectileVisual(vis: ProjectileVisual): void {
    this.scene.remove(vis.mesh);
  }

  public spawnBurst(
    pos: THREE.Vector3,
    colorHex: number,
    count = 16,
    speed = 4.2,
    scaleMul = 1.0
  ): void {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.particleGeo, mat.clone());
      mesh.position.copy(pos);
      const scale = (0.45 + Math.random() * 0.95) * scaleMul;
      mesh.scale.setScalar(scale);
      this.scene.add(mesh);

      const dir = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.35,
        Math.random() - 0.5
      ).normalize();
      const spd = speed * (0.45 + Math.random() * 0.85);
      this.particles.push({
        mesh,
        vel: dir.multiplyScalar(spd),
        life: 0.32 + Math.random() * 0.35,
        maxLife: 0.65,
        startScale: scale,
      });
    }
  }

  public update(dt: number, elapsed: number, selectedSpell: SpellId): void {
    // Flicker archive brazier lights
    for (let i = 0; i < this.brazierLights.length; i++) {
      this.brazierLights[i].intensity = 8.5 + Math.sin(elapsed * 7.2 + i * 2.1) * 1.6;
    }

    // Rotate arcane floor ring gently
    this.arFloorRing.rotation.z = elapsed * 0.22;

    // Gentle floating dust motes
    this.dustPoints.rotation.y = elapsed * 0.025;

    // First-person wand aim + swing animation: smoothly tilt and point toward 3D reticle ray
    if (this.wandSwingAnim > 0) {
      this.wandSwingAnim = Math.max(0, this.wandSwingAnim - dt * 3.8);
    }
    const aimAlpha = 1 - Math.exp(-18 * dt);
    this.wandDisplayAimX += (this.wandAimX - this.wandDisplayAimX) * aimAlpha;
    this.wandDisplayAimY += (this.wandAimY - this.wandDisplayAimY) * aimAlpha;

    const swingArc = Math.sin(this.wandSwingAnim * Math.PI);
    const idleBob = Math.sin(elapsed * 2.4) * 0.012;

    const px = 0.34 + this.wandDisplayAimX * 0.18 - swingArc * 0.08;
    const py = -0.28 + this.wandDisplayAimY * 0.14 + idleBob + swingArc * 0.07;
    const pz = -0.50 - swingArc * 0.14;
    this.wandPivot.position.set(px, py, pz);

    // Compute camera-space target along the reticle ray at 12m so wand tip points at the reticle
    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov * 0.5));
    const aimDist = 12.0;
    const targetLocalX = this.wandDisplayAimX * aimDist * halfFovTan * this.camera.aspect;
    const targetLocalY = this.wandDisplayAimY * aimDist * halfFovTan;
    const targetLocalZ = -aimDist;

    const dx = targetLocalX - px;
    const dy = targetLocalY - py;
    const forwardDist = Math.max(0.5, -(targetLocalZ - pz));

    const yaw = THREE.MathUtils.clamp(Math.atan2(-dx, forwardDist), -0.82, 0.82);
    const pitch = THREE.MathUtils.clamp(Math.atan2(dy, Math.hypot(dx, forwardDist)), -0.62, 0.68);

    this.wandPivot.rotation.order = 'YXZ';
    this.wandPivot.rotation.set(
      pitch - swingArc * 0.48,
      yaw + swingArc * 0.20,
      -this.wandDisplayAimX * 0.12 + swingArc * 0.30
    );

    // Emit subtle sparkles from wand tip when swinging
    this.wandTrailTimer += dt;
    if (this.wandSwingAnim > 0.15 && this.wandTrailTimer > 0.028) {
      this.wandTrailTimer = 0;
      const tipPos = this.getWandTipWorldPosition();
      this.spawnBurst(tipPos, SPELLS[selectedSpell].colorHex, 3, 0.75, 0.16);
    }

    // Aegis shield dome fade & spin
    const sMat = this.shieldMesh.material as THREE.MeshStandardMaterial;
    const rMat = this.shieldRing.material as THREE.MeshBasicMaterial;
    const targetOp = this.shieldOpacity;
    const curOp = sMat.opacity;
    const nextOp = curOp + (targetOp * 0.38 - curOp) * Math.min(1, dt * 10);
    sMat.opacity = nextOp;
    rMat.opacity = Math.min(0.9, nextOp * 2.1);

    if (this.shieldPulse > 0) {
      this.shieldPulse = Math.max(0, this.shieldPulse - dt * 4);
      sMat.emissiveIntensity = 1.8 + this.shieldPulse * 4.5;
    } else {
      sMat.emissiveIntensity = 1.8;
    }

    this.shieldMesh.rotation.z += dt * 0.6;
    this.shieldRing.rotation.z -= dt * 1.1;
    this.shieldGroup.visible = nextOp > 0.015;

    // Camera shake
    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 1.4);
      this.camera.position.set(
        (Math.random() - 0.5) * this.shakeIntensity,
        1.65 + (Math.random() - 0.5) * this.shakeIntensity,
        0
      );
    } else {
      this.camera.position.set(0, 1.65, 0);
    }

    // Update burst particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.mesh.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(0.95);
      const ratio = p.life / p.maxLife;
      p.mesh.scale.setScalar(p.startScale * ratio);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = ratio;
    }
  }

  public render(): void {
    this.composer.render();
  }

  public handleResize(): void {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }

  public dispose(): void {
    window.removeEventListener('resize', this.onResizeBound);
    this.renderer.dispose();
  }
}
