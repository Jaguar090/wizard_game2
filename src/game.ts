import * as THREE from 'three';
import EventEmitter from 'eventemitter3';
import {
  EnemyType,
  GameScreen,
  GameStateSnapshot,
  SPELL_ORDER,
  SPELLS,
  SpellId,
  WAND_MARKER_MODES,
  WandMarkerMode,
} from './types';
import { loadHighScore, saveHighScore } from './platform';
import { MediaCheckResult } from './systems/mediaPermissions';
import { AudioManager } from './systems/audio';
import { EnemyVisual, ProjectileVisual, Scene3D } from './systems/scene3d';
import { WebcamWandTracker } from './systems/webcamTracker';
import { VoiceSpellCaster } from './systems/voiceCaster';

interface EnemyEntity {
  id: number;
  type: EnemyType;
  pos: THREE.Vector3;
  velZ: number;
  baseX: number;
  hp: number;
  maxHp: number;
  speed: number;
  weaveSpeed: number;
  frozenTimer: number;
  staggerTimer: number;
  attackCooldown: number;
  attackInterval: number;
  telegraphTimer: number;
  telegraphDuration: number;
  projectileSpeed: number;
  projectileDamage: number;
  meleeDamage: number;
  meleeCooldown: number;
  vis: EnemyVisual;
}

interface ProjectileEntity {
  id: number;
  fromPlayer: boolean;
  kind: SpellId | 'enemy_golem' | 'enemy_wisp';
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  damage: number;
  radius: number;
  life: number;
  vis: ProjectileVisual;
  hitEnemyIds?: Set<number>;
}

interface WaveDef {
  titleJa: string;
  spawns: Array<{ type: EnemyType; x: number; z: number; delay: number }>;
}

interface WaveDifficulty {
  speedMul: number;
  hpMul: number;
  cooldownMul: number;
  telegraphMul: number;
  projSpeedMul: number;
  damageMul: number;
  weaveSpeed: number;
}

const WAVE_DIFFICULTY: WaveDifficulty[] = [
  // Wave 1: Gentle onboarding — slow golem, long windup, plenty of time to aim & cast
  { speedMul: 0.60, hpMul: 0.78, cooldownMul: 1.45, telegraphMul: 1.42, projSpeedMul: 0.68, damageMul: 0.70, weaveSpeed: 1.05 },
  // Wave 2: Introduce Arcane Wisp with generous spacing
  { speedMul: 0.72, hpMul: 0.85, cooldownMul: 1.32, telegraphMul: 1.30, projSpeedMul: 0.76, damageMul: 0.78, weaveSpeed: 1.20 },
  // Wave 3: Moderate ramp-up
  { speedMul: 0.84, hpMul: 0.94, cooldownMul: 1.18, telegraphMul: 1.15, projSpeedMul: 0.86, damageMul: 0.88, weaveSpeed: 1.38 },
  // Wave 4: Tense arcane duel
  { speedMul: 0.94, hpMul: 1.00, cooldownMul: 1.06, telegraphMul: 1.05, projSpeedMul: 0.95, damageMul: 0.95, weaveSpeed: 1.52 },
  // Wave 5: Climactic finale
  { speedMul: 1.02, hpMul: 1.05, cooldownMul: 0.98, telegraphMul: 1.00, projSpeedMul: 1.00, damageMul: 1.00, weaveSpeed: 1.65 },
];

const WAVES: WaveDef[] = [
  {
    titleJa: '第1波・装甲石ゴーレム',
    spawns: [
      { type: 'golem', x: 0, z: -21, delay: 0.6 },
    ],
  },
  {
    titleJa: '第2波・秘術の亡霊襲来',
    spawns: [
      { type: 'wisp', x: -2.6, z: -20, delay: 0.8 },
      { type: 'golem', x: 2.0, z: -23, delay: 4.8 },
    ],
  },
  {
    titleJa: '第3波・双頭の石巨人',
    spawns: [
      { type: 'golem', x: -2.8, z: -21, delay: 0.6 },
      { type: 'wisp', x: 0.4, z: -20, delay: 4.2 },
      { type: 'golem', x: 2.8, z: -23, delay: 8.0 },
    ],
  },
  {
    titleJa: '第4波・魔導の包囲網',
    spawns: [
      { type: 'wisp', x: -3.4, z: -19, delay: 0.6 },
      { type: 'golem', x: 0, z: -23, delay: 3.2 },
      { type: 'wisp', x: 3.4, z: -20, delay: 6.4 },
      { type: 'golem', x: -2.8, z: -25, delay: 9.6 },
    ],
  },
  {
    titleJa: '最終波・古代守護者軍団',
    spawns: [
      { type: 'golem', x: -3.2, z: -22, delay: 0.6 },
      { type: 'wisp', x: 0, z: -19, delay: 2.8 },
      { type: 'golem', x: 3.2, z: -22, delay: 5.4 },
      { type: 'wisp', x: -3.6, z: -20, delay: 8.0 },
      { type: 'golem', x: 0, z: -25, delay: 10.6 },
    ],
  },
];

export class DuelGame extends EventEmitter {
  public readonly scene3d: Scene3D;
  public readonly audio: AudioManager;
  public readonly webcam: WebcamWandTracker;
  public readonly voice: VoiceSpellCaster;

  private timer = new THREE.Timer();
  private rafId = 0;
  private paused = false;
  private elapsed = 0;

  private screen: GameScreen = 'title';
  private hp = 100;
  private readonly maxHp = 100;
  private score = 0;
  private highScore = 0;
  private combo = 0;
  private waveIndex = 0;
  private waveBannerTimer = 0;
  private nextWaveTimer = 0;

  private selectedSpell: SpellId = 'ignis';
  private primedSpell: SpellId | null = null;
  private primedSpellTimer = 0;
  private readonly primeWindowSec = 3.0;
  private recentSwingTimer = 0;
  private readonly swingWindowSec = 1.5;
  private lastSwingWarnTime = 0;
  private cooldowns: Record<SpellId, number> = {
    ignis: 0,
    glacies: 0,
    ventus: 0,
    aegis: 0,
  };
  private shieldTimer = 0;

  private aimX = 0;
  private aimY = 0.05;
  private targetLocked = false;
  private lastMarkerDetected = false;
  private keysHeld = new Set<string>();
  private gamepadCastLatch = false;

  private nextEntityId = 1;
  private enemies: EnemyEntity[] = [];
  private projectiles: ProjectileEntity[] = [];
  private pendingSpawns: Array<{ type: EnemyType; x: number; z: number; timeLeft: number }> = [];

  private lastCameraDiagnostic: MediaCheckResult | null = null;
  private lastVoiceDiagnostic: MediaCheckResult | null = null;

  // Preview golem on title screen
  private titlePreviewGolem: EnemyVisual | null = null;

  constructor(canvas: HTMLCanvasElement, videoEl: HTMLVideoElement) {
    super();
    this.scene3d = new Scene3D(canvas);
    this.audio = new AudioManager();
    this.webcam = new WebcamWandTracker(videoEl, () => {
      this.scene3d.setARWebcamMode(false);
      this.lastCameraDiagnostic = {
        ok: false,
        reason: 'device_in_use',
        messageJa: 'カメラ接続が切断されました。「再接続」で再開できます',
      };
      this.emitMediaDiagnostics();
      this.emitState();
    });
    this.voice = new VoiceSpellCaster({
      onSpellHeard: (spell, transcript, _isFinal) => {
        this.selectSpell(spell);
        if (this.screen !== 'playing') {
          this.emit('voiceText', `詠唱認識：「${transcript}」 → ${SPELLS[spell].nameJa}`);
          return;
        }

        if (this.webcam.isActive()) {
          // Dual activation: requires BOTH voice incantation AND wand swing
          if (this.recentSwingTimer > 0) {
            this.recentSwingTimer = 0;
            this.primedSpell = null;
            this.primedSpellTimer = 0;
            this.emit('voiceText', `詠唱発動：「${transcript}」 → ${SPELLS[spell].nameJa}！`);
            this.castSpell(spell);
          } else {
            this.primedSpell = spell;
            this.primedSpellTimer = this.primeWindowSec;
            this.audio.unlock();
            this.audio.play('click');
            this.emit('voiceText', `✨ 詠唱チャージ：「${SPELLS[spell].nameJa}」— 杖を縦に振って発動！`);
            this.emitState();
          }
        } else {
          // Fallback when camera is off: cast immediately on voice recognition
          this.emit('voiceText', `詠唱認識：「${transcript}」 → ${SPELLS[spell].nameJa}`);
          this.castSpell(spell);
        }
      },
      onTranscript: (text) => {
        this.emit('voiceText', `音声：「${text}」`);
      },
      onStatusChange: (active, message, reason) => {
        if (active || !reason || reason === 'ok') {
          this.lastVoiceDiagnostic = null;
        } else {
          this.lastVoiceDiagnostic = {
            ok: false,
            reason,
            messageJa: message,
          };
        }
        this.emit('voiceStatus', active, message);
        this.emitMediaDiagnostics();
        this.emitState();
      },
    });
  }

  public async init(): Promise<void> {
    this.highScore = await loadHighScore();
    await this.scene3d.loadAssets();

    // Place a dramatic Armored Stone Golem in the distance on the title screen
    this.titlePreviewGolem = this.scene3d.createEnemyVisual('golem');
    this.titlePreviewGolem.root.position.set(0, 0, -11.5);
    this.titlePreviewGolem.hpBarBg.visible = false;
    this.titlePreviewGolem.hpBarFill.visible = false;

    this.registerWindowHandle();
    this.emitState();

    this.timer.reset();
    const loop = (now: number) => {
      this.rafId = requestAnimationFrame(loop);
      this.timer.update(now);
      const dt = Math.min(this.timer.getDelta(), 0.05);
      if (!this.paused) {
        this.step(dt);
      }
      this.scene3d.render();
    };
    this.rafId = requestAnimationFrame(loop);
  }

  public getStateSnapshot(): GameStateSnapshot {
    const incoming = this.projectiles.filter((p) => !p.fromPlayer).length;
    return {
      screen: this.screen,
      score: this.score,
      highScore: this.highScore,
      lives: this.hp > 0 ? 1 : 0,
      hp: this.hp,
      maxHp: this.maxHp,
      wave: this.waveIndex + 1,
      maxWaves: WAVES.length,
      combo: this.combo,
      selectedSpell: this.selectedSpell,
      primedSpell: this.primedSpell,
      primedTimer: Number(this.primedSpellTimer.toFixed(2)),
      shieldActive: this.shieldTimer > 0,
      cameraActive: this.webcam.isActive(),
      voiceActive: this.voice.isActive(),
      markerMode: this.webcam.getMarkerMode(),
      markerDetected: this.webcam.isMarkerDetected(),
      cameraStatus: this.webcam.isActive()
        ? 'active'
        : (this.lastCameraDiagnostic?.reason ?? 'off'),
      voiceStatus: this.voice.isActive()
        ? 'active'
        : (this.lastVoiceDiagnostic?.reason ?? 'off'),
      enemyCount: this.enemies.length + this.pendingSpawns.length,
      incomingProjectiles: incoming,
      player: {
        aimX: this.aimX,
        aimY: this.aimY,
        hp: this.hp,
      },
    };
  }

  public setMarkerMode(mode: WandMarkerMode): void {
    this.webcam.setMarkerMode(mode);
    this.lastMarkerDetected = false;
    const cfg = WAND_MARKER_MODES[mode];
    this.emit('callout', `追跡モード：${cfg.labelJa}`, cfg.swatchCss);
    this.emitState();
  }

  private emitMediaDiagnostics(): void {
    this.emit('mediaDiagnostics', {
      camera: this.lastCameraDiagnostic,
      voice: this.lastVoiceDiagnostic,
    });
  }

  private registerWindowHandle(): void {
    const self = this;
    window.game = {
      get state() {
        return self.getStateSnapshot();
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          self.step(dt);
        }
        self.scene3d.render();
      },
      pause() {
        self.paused = true;
      },
      resume() {
        self.paused = false;
      },
      castSpell(spell: SpellId) {
        self.selectSpell(spell);
        self.castSpell(spell);
      },
      selectSpell(spell: SpellId) {
        self.selectSpell(spell);
      },
      setMarkerMode(mode: WandMarkerMode) {
        self.setMarkerMode(mode);
      },
      setAim(ndcX: number, ndcY: number) {
        self.setAimNDC(ndcX, ndcY);
      },
      simulateWandSwing() {
        return self.handleWandSwing();
      },
      simulateVoiceTranscript(text: string) {
        return self.voice.processTranscript(text, true);
      },
    };
  }

  public async toggleCamera(): Promise<boolean> {
    this.audio.unlock();
    if (this.webcam.isActive()) {
      this.webcam.stop();
      this.primedSpell = null;
      this.primedSpellTimer = 0;
      this.recentSwingTimer = 0;
      this.lastCameraDiagnostic = null;
      this.scene3d.setARWebcamMode(false);
      this.emit('callout', '魔導書庫モードに切替', '#e6c278');
      this.emitMediaDiagnostics();
      this.emitState();
      return false;
    }
    const res = await this.webcam.start();
    if (res.ok) {
      this.lastCameraDiagnostic = null;
      this.scene3d.setARWebcamMode(true, this.webcam.getVideoElement());
      this.emit('callout', res.messageJa, '#42e89d');
    } else {
      this.lastCameraDiagnostic = res;
      this.emit('callout', this.shortMediaCallout(res), '#e6c278');
    }
    this.emitMediaDiagnostics();
    this.emitState();
    return res.ok;
  }

  private shortMediaCallout(res: MediaCheckResult): string {
    switch (res.reason) {
      case 'iframe_policy_blocked':
        return 'カメラ制限中（埋め込み設定）';
      case 'permission_denied':
        return 'カメラ権限が必要です';
      case 'gesture_required':
        return '再接続ボタンで開始';
      case 'device_in_use':
        return 'カメラが他で使用中';
      case 'not_found':
        return 'カメラ未検出';
      default:
        return 'カメラに接続できません';
    }
  }

  public toggleVoice(): boolean {
    this.audio.unlock();
    if (this.voice.isActive()) {
      this.voice.stop();
      return false;
    }
    return this.voice.start();
  }

  public async reconnectMedia(): Promise<{ cameraOk: boolean; voiceOk: boolean }> {
    this.audio.unlock();
    this.lastCameraDiagnostic = null;
    this.lastVoiceDiagnostic = null;

    // Trigger both synchronously within the active user gesture
    const voiceStarted = this.voice.isActive() ? true : this.voice.start();
    const camPromise = this.webcam.isActive()
      ? Promise.resolve<MediaCheckResult>({ ok: true, reason: 'ok', messageJa: 'ARカメラ追跡 開始！' })
      : this.webcam.start();

    const camRes = await camPromise;
    if (camRes.ok) {
      this.lastCameraDiagnostic = null;
      this.scene3d.setARWebcamMode(true, this.webcam.getVideoElement());
    } else {
      this.lastCameraDiagnostic = camRes;
    }

    if (camRes.ok && (this.voice.isActive() || voiceStarted)) {
      this.emit('callout', 'ARカメラ・音声認識 接続完了！', '#42e89d');
    } else if (camRes.ok) {
      this.emit('callout', 'ARカメラ追跡 開始！', '#42e89d');
    } else {
      this.emit('callout', this.shortMediaCallout(camRes), '#e6c278');
    }

    this.emitMediaDiagnostics();
    this.emitState();
    return { cameraOk: camRes.ok, voiceOk: this.voice.isActive() || voiceStarted };
  }

  public async startGame(enableARAndVoice = false): Promise<void> {
    this.audio.unlock();
    this.audio.play('click');

    if (this.titlePreviewGolem) {
      this.scene3d.removeEnemyVisual(this.titlePreviewGolem);
      this.titlePreviewGolem = null;
    }

    this.clearCombatEntities();

    this.screen = 'playing';
    this.hp = this.maxHp;
    this.score = 0;
    this.combo = 0;
    this.waveIndex = 0;
    this.nextWaveTimer = 0;
    this.shieldTimer = 0;
    this.primedSpell = null;
    this.primedSpellTimer = 0;
    this.recentSwingTimer = 0;
    this.lastSwingWarnTime = 0;
    this.scene3d.setShieldActive(false);

    for (const id of SPELL_ORDER) {
      this.cooldowns[id] = 0;
    }
    this.selectSpell('ignis');
    this.startWave(0);

    if (enableARAndVoice) {
      void this.reconnectMedia();
    } else {
      this.lastCameraDiagnostic = null;
      this.lastVoiceDiagnostic = null;
      this.emitMediaDiagnostics();
    }

    this.emitState();
  }

  public selectSpell(spell: SpellId): void {
    this.selectedSpell = spell;
    this.scene3d.setWandSpellColor(spell);
    this.emit('spellSelected', spell);
    this.emitState();
  }

  public setAimNDC(ndcX: number, ndcY: number): void {
    this.aimX = Math.max(-0.94, Math.min(0.94, ndcX));
    this.aimY = Math.max(-0.82, Math.min(0.82, ndcY));
    this.scene3d.setAim(this.aimX, this.aimY);
    this.emit('aim', this.aimX, this.aimY, this.targetLocked);
  }

  public isWandMarkerLocked(): boolean {
    return this.webcam.isMarkerDetected();
  }

  public setKeyHeld(code: string, down: boolean): void {
    if (down) this.keysHeld.add(code);
    else this.keysHeld.delete(code);
  }

  /**
   * Handles a physical wand swing detected by the webcam tracker.
   * Never auto-fires Ignis (or any spell) on wand swing alone: requires a primed
   * voice incantation, or buffers the swing briefly for simultaneous speech latency.
   */
  public handleWandSwing(): boolean {
    if (this.screen !== 'playing') return false;

    if (this.primedSpell && this.primedSpellTimer > 0) {
      const spell = this.primedSpell;
      this.primedSpell = null;
      this.primedSpellTimer = 0;
      this.recentSwingTimer = 0;
      const fired = this.castSpell(spell);
      this.emitState();
      return fired;
    }

    // No voice incantation primed: animate swing & buffer briefly for speech latency
    this.recentSwingTimer = this.swingWindowSec;
    this.scene3d.triggerWandSwing();
    this.audio.unlock();
    this.audio.play('swing');

    if (this.elapsed - this.lastSwingWarnTime > 1.4) {
      this.lastSwingWarnTime = this.elapsed;
      if (this.voice.isActive()) {
        this.emit('voiceText', '杖振り検出 — 呪文を唱えながら振ると発動！');
      } else {
        this.emit('voiceText', '音声詠唱がオフです — マイクをオンにして呪文を唱えよう（クリック / 1〜4キーも可）');
      }
    }
    return false;
  }

  public castSpell(spell: SpellId = this.selectedSpell): boolean {
    if (this.screen !== 'playing') return false;
    if (this.cooldowns[spell] > 0) return false;

    this.primedSpell = null;
    this.primedSpellTimer = 0;
    this.recentSwingTimer = 0;

    this.audio.unlock();
    const cfg = SPELLS[spell];
    this.cooldowns[spell] = cfg.cooldown;
    this.scene3d.triggerWandSwing();
    this.audio.play('swing');
    this.audio.play(spell);

    if (spell === 'aegis') {
      this.shieldTimer = 2.4;
      this.scene3d.setShieldActive(true);
      this.emit('callout', 'シールド展開！', cfg.cssColor);
      this.emitState();
      return true;
    }

    // Compute spell origin from wand tip and aim direction with gentle AR aim-assist
    const startPos = this.scene3d.getWandTipWorldPosition();
    const rayDir = this.scene3d.getAimRayDirection(this.aimX, this.aimY);
    const targetPoint = this.cameraTargetWithAssist(rayDir);
    const dir = targetPoint.sub(startPos).normalize();

    const speed = spell === 'ignis' ? 28 : spell === 'glacies' ? 26 : 24;
    // Fire (ignis) is primary damage (35); Ice (glacies) freezes (12); Thunder (ventus) knocks back with lower damage (10)
    const damage = spell === 'ignis' ? 35 : spell === 'glacies' ? 12 : 10;
    const radius = spell === 'ventus' ? 1.55 : 0.95;

    const vis = this.scene3d.createProjectileVisual(spell);
    vis.mesh.position.copy(startPos);
    vis.mesh.lookAt(startPos.clone().add(dir));

    this.projectiles.push({
      id: this.nextEntityId++,
      fromPlayer: true,
      kind: spell,
      pos: startPos.clone(),
      vel: dir.multiplyScalar(speed),
      damage,
      radius,
      life: 2.2,
      vis,
      hitEnemyIds: spell === 'ventus' ? new Set<number>() : undefined,
    });

    this.emit('callout', `${cfg.nameJa}！`, cfg.cssColor);
    this.emitState();
    return true;
  }

  private findEnemyUnderRay(rayDir: THREE.Vector3): EnemyEntity | null {
    const camPos = this.scene3d.camera.position;
    let bestEnemy: EnemyEntity | null = null;
    let bestPerpDist = 1.65; // generous aim-assist cone for webcam & touch

    for (const enemy of this.enemies) {
      const center = enemy.pos.clone().add(new THREE.Vector3(0, enemy.type === 'golem' ? 1.5 : 1.35, 0));
      const toEnemy = center.clone().sub(camPos);
      const proj = toEnemy.dot(rayDir);
      if (proj <= 1.0) continue;
      const closestOnRay = camPos.clone().addScaledVector(rayDir, proj);
      const perp = closestOnRay.distanceTo(center);
      if (perp < bestPerpDist) {
        bestPerpDist = perp;
        bestEnemy = enemy;
      }
    }
    return bestEnemy;
  }

  private cameraTargetWithAssist(rayDir: THREE.Vector3): THREE.Vector3 {
    const bestEnemy = this.findEnemyUnderRay(rayDir);
    if (bestEnemy) {
      return bestEnemy.pos.clone().add(new THREE.Vector3(0, bestEnemy.type === 'golem' ? 1.55 : 1.35, 0));
    }
    return this.scene3d.camera.position.clone().addScaledVector(rayDir, 22);
  }

  private startWave(index: number): void {
    this.waveIndex = index;
    const def = WAVES[index];
    this.pendingSpawns = def.spawns.map((s) => ({
      type: s.type,
      x: s.x,
      z: s.z,
      timeLeft: s.delay,
    }));
    this.waveBannerTimer = 2.6;
    this.emit('waveBanner', def.titleJa);
    this.emit('callout', def.titleJa, '#e6c278');
    this.emitState();
  }

  private spawnEnemy(type: EnemyType, x: number, z: number): void {
    const vis = this.scene3d.createEnemyVisual(type);
    const pos = new THREE.Vector3(x, 0, z);
    vis.root.position.copy(pos);

    const diff = WAVE_DIFFICULTY[Math.min(this.waveIndex, WAVE_DIFFICULTY.length - 1)];
    const isGolem = type === 'golem';
    const maxHp = Math.round((isGolem ? 135 : 62) * diff.hpMul);
    const baseSpeed = isGolem ? 1.12 : 1.95;
    const baseAttackInterval = isGolem ? 3.8 : 3.0;
    const baseTelegraph = isGolem ? 1.45 : 1.18;
    const baseProjSpeed = isGolem ? 9.2 : 11.4;

    const enemy: EnemyEntity = {
      id: this.nextEntityId++,
      type,
      pos,
      velZ: 0,
      baseX: x,
      hp: maxHp,
      maxHp,
      speed: baseSpeed * diff.speedMul,
      weaveSpeed: diff.weaveSpeed,
      frozenTimer: 0,
      staggerTimer: 0,
      attackCooldown: (isGolem ? 3.1 + Math.random() * 1.1 : 2.6 + Math.random() * 1.1) * diff.cooldownMul,
      attackInterval: baseAttackInterval * diff.cooldownMul,
      telegraphTimer: 0,
      telegraphDuration: baseTelegraph * diff.telegraphMul,
      projectileSpeed: baseProjSpeed * diff.projSpeedMul,
      projectileDamage: Math.round((isGolem ? 20 : 14) * diff.damageMul),
      meleeDamage: Math.round(18 * diff.damageMul),
      meleeCooldown: 0,
      vis,
    };

    this.enemies.push(enemy);
    this.scene3d.spawnBurst(pos.clone().add(new THREE.Vector3(0, 1.4, 0)), isGolem ? 0xff7733 : 0xb452ff, 14, 3.6);
  }

  private step(dt: number): void {
    this.elapsed += dt;

    // Keyboard aim nudging & hardware gamepad polling
    this.updateAimControls(dt);

    // Webcam wand tip marker tracking (drives reticle smoothly every frame)
    const track = this.webcam.update(dt);
    if (track) {
      if (track.detected !== this.lastMarkerDetected) {
        this.lastMarkerDetected = track.detected;
        this.emitState();
      }
      if (this.screen === 'playing' && track.detected) {
        this.setAimNDC(track.ndcX, track.ndcY);
        if (track.swung) {
          this.handleWandSwing();
        }
      }
    }

    if (this.screen === 'title' && this.titlePreviewGolem) {
      this.titlePreviewGolem.root.rotation.y = Math.sin(this.elapsed * 0.55) * 0.35;
      this.scene3d.updateEnemyVisual(this.titlePreviewGolem, 1, false, 0, this.elapsed, dt);
    }

    if (this.screen === 'playing') {
      this.stepCombat(dt);

      // Update reticle target-lock indicator against live enemy positions
      const rayDir = this.scene3d.getAimRayDirection(this.aimX, this.aimY);
      const locked = this.findEnemyUnderRay(rayDir) !== null;
      if (locked !== this.targetLocked) {
        this.targetLocked = locked;
        this.emit('aim', this.aimX, this.aimY, this.targetLocked);
      }
    }

    this.scene3d.update(dt, this.elapsed, this.selectedSpell);
  }

  private updateAimControls(dt: number): void {
    if (this.screen !== 'playing') return;

    let dx = 0;
    let dy = 0;
    if (this.keysHeld.has('ArrowLeft') || this.keysHeld.has('KeyA')) dx -= 1;
    if (this.keysHeld.has('ArrowRight') || this.keysHeld.has('KeyD')) dx += 1;
    if (this.keysHeld.has('ArrowUp') || this.keysHeld.has('KeyW')) dy += 1;
    if (this.keysHeld.has('ArrowDown') || this.keysHeld.has('KeyS')) dy -= 1;

    // Hardware Gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      const lx = Math.abs(pad.axes[0] ?? 0) > 0.18 ? pad.axes[0] : 0;
      const ly = Math.abs(pad.axes[1] ?? 0) > 0.18 ? -(pad.axes[1]) : 0;
      dx += lx;
      dy += ly;
      const firePressed = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
      if (firePressed && !this.gamepadCastLatch) {
        this.castSpell(this.selectedSpell);
      }
      this.gamepadCastLatch = firePressed;
      if (pad.buttons[2]?.pressed) this.selectSpell('ignis');
      if (pad.buttons[3]?.pressed) this.selectSpell('glacies');
      if (pad.buttons[1]?.pressed) this.selectSpell('ventus');
      if (pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) {
        this.selectSpell('aegis');
        this.castSpell('aegis');
      }
    }

    if (dx !== 0 || dy !== 0) {
      this.setAimNDC(this.aimX + dx * dt * 1.45, this.aimY + dy * dt * 1.25);
    }
  }

  private stepCombat(dt: number): void {
    // Cooldowns
    for (const id of SPELL_ORDER) {
      if (this.cooldowns[id] > 0) {
        this.cooldowns[id] = Math.max(0, this.cooldowns[id] - dt);
      }
    }
    this.emit('cooldowns', this.cooldowns);

    // Dual-activation voice prime & recent wand swing windows
    if (this.primedSpellTimer > 0) {
      this.primedSpellTimer = Math.max(0, this.primedSpellTimer - dt);
      if (this.primedSpellTimer <= 0 && this.primedSpell !== null) {
        this.primedSpell = null;
        this.emitState();
      }
    }
    if (this.recentSwingTimer > 0) {
      this.recentSwingTimer = Math.max(0, this.recentSwingTimer - dt);
    }

    // Shield timer
    if (this.shieldTimer > 0) {
      this.shieldTimer = Math.max(0, this.shieldTimer - dt);
      if (this.shieldTimer <= 0) {
        this.scene3d.setShieldActive(false);
        this.emitState();
      }
    }

    if (this.waveBannerTimer > 0) {
      this.waveBannerTimer = Math.max(0, this.waveBannerTimer - dt);
    }

    // Pending wave spawns
    for (let i = this.pendingSpawns.length - 1; i >= 0; i--) {
      const sp = this.pendingSpawns[i];
      sp.timeLeft -= dt;
      if (sp.timeLeft <= 0) {
        this.spawnEnemy(sp.type, sp.x, sp.z);
        this.pendingSpawns.splice(i, 1);
      }
    }

    // Update enemies
    for (const enemy of this.enemies) {
      if (enemy.frozenTimer > 0) {
        enemy.frozenTimer = Math.max(0, enemy.frozenTimer - dt);
      }
      if (enemy.staggerTimer > 0) {
        enemy.staggerTimer = Math.max(0, enemy.staggerTimer - dt);
      }
      if (enemy.meleeCooldown > 0) {
        enemy.meleeCooldown = Math.max(0, enemy.meleeCooldown - dt);
      }

      // Knockback velocity damping (Ventus pushes enemy deeper into -Z)
      if (Math.abs(enemy.velZ) > 0.05) {
        enemy.pos.z += enemy.velZ * dt;
        enemy.velZ *= Math.pow(0.08, dt);
        enemy.pos.z = Math.max(-28, Math.min(-2.2, enemy.pos.z));
      }

      const isFrozen = enemy.frozenTimer > 0;
      const isStaggered = enemy.staggerTimer > 0;

      if (!isFrozen && !isStaggered) {
        // Advance toward player (camera at z=0)
        if (enemy.pos.z < -2.6) {
          enemy.pos.z += enemy.speed * dt;
        } else if (enemy.meleeCooldown <= 0) {
          // Melee slam if enemy gets right in player's face!
          enemy.meleeCooldown = 2.4;
          enemy.velZ = -4.8; // Recoil slightly
          this.damagePlayer(enemy.meleeDamage, '敵の近接強打！サンダーで吹き飛ばせ！');
        }

        // Lateral weaving for Arcane Wisp (gentler in early waves)
        if (enemy.type === 'wisp') {
          enemy.pos.x = enemy.baseX + Math.sin(this.elapsed * enemy.weaveSpeed + enemy.id) * 1.65;
        }

        // Ranged attack telegraph & launch
        if (enemy.telegraphTimer > 0) {
          enemy.telegraphTimer -= dt;
          if (enemy.telegraphTimer <= 0) {
            this.fireEnemyProjectile(enemy);
            enemy.attackCooldown = enemy.attackInterval;
          }
        } else {
          enemy.attackCooldown -= dt;
          if (enemy.attackCooldown <= 0 && enemy.pos.z < -4.2) {
            enemy.telegraphTimer = enemy.telegraphDuration;
            this.audio.play('telegraph');
          }
        }
      } else {
        // Frozen or staggered cancels active charge
        enemy.telegraphTimer = 0;
      }

      enemy.vis.root.position.copy(enemy.pos);
      const telProg =
        enemy.telegraphTimer > 0
          ? 1 - enemy.telegraphTimer / enemy.telegraphDuration
          : 0;

      this.scene3d.updateEnemyVisual(
        enemy.vis,
        enemy.hp / enemy.maxHp,
        isFrozen,
        telProg,
        this.elapsed,
        dt
      );
    }

    // Update projectiles
    let hasIncoming = false;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.pos.addScaledVector(p.vel, dt);
      p.vis.mesh.position.copy(p.pos);
      p.vis.mesh.rotation.z += dt * 7;

      if (!p.fromPlayer) {
        hasIncoming = true;
        // Check arrival at player / Shield barrier
        if (p.pos.z >= -1.45) {
          if (this.shieldTimer > 0) {
            // Blocked by Shield!
            this.audio.play('block');
            this.scene3d.pulseShieldBlock();
            this.score += 150;
            this.combo += 1;
            this.emit('screenFx', 'block');
            this.emit('callout', '完璧防御！ +150', '#f7d154');
            this.emitState();
          } else {
            this.damagePlayer(p.damage, '魔弾を受けた！「シールド」で防ごう！');
          }
          this.scene3d.removeProjectileVisual(p.vis);
          this.projectiles.splice(i, 1);
          continue;
        }
      } else {
        // Player spell collision with enemies
        let hitSomething = false;
        for (let j = this.enemies.length - 1; j >= 0; j--) {
          const e = this.enemies[j];
          if (p.hitEnemyIds?.has(e.id)) continue;
          const center = e.pos.clone().add(new THREE.Vector3(0, e.type === 'golem' ? 1.45 : 1.35, 0));
          const hitRadius = (e.type === 'golem' ? 1.35 : 0.95) + p.radius;
          if (p.pos.distanceTo(center) <= hitRadius) {
            p.hitEnemyIds?.add(e.id);
            this.applySpellHit(e, p);
            hitSomething = true;
            // Thunder (ventus) pierces / knocks back multiple clustered enemies once each; others stop on first hit
            if (p.kind !== 'ventus') break;
          }
        }
        if (hitSomething && p.kind !== 'ventus') {
          this.scene3d.removeProjectileVisual(p.vis);
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      if (p.life <= 0 || p.pos.z < -36 || p.pos.z > 2) {
        this.scene3d.removeProjectileVisual(p.vis);
        this.projectiles.splice(i, 1);
      }
    }

    this.emit('incomingAlert', hasIncoming);

    // Check wave completion (generous breather between waves)
    if (this.enemies.length === 0 && this.pendingSpawns.length === 0) {
      if (this.nextWaveTimer <= 0) {
        this.nextWaveTimer = 2.6;
        if (this.waveIndex + 1 >= WAVES.length) {
          this.finishGame(true);
        } else {
          this.emit('callout', `第${this.waveIndex + 1}波 撃破！`, '#42e89d');
        }
      } else {
        this.nextWaveTimer -= dt;
        if (this.nextWaveTimer <= 0 && this.waveIndex + 1 < WAVES.length) {
          this.startWave(this.waveIndex + 1);
        }
      }
    }
  }

  private fireEnemyProjectile(enemy: EnemyEntity): void {
    const start = enemy.pos.clone().add(new THREE.Vector3(0, enemy.type === 'golem' ? 1.85 : 1.5, 0.75));
    const target = new THREE.Vector3(0, 1.45, 0);
    const dir = target.sub(start).normalize();
    const speed = enemy.projectileSpeed;
    const kind = enemy.type === 'golem' ? 'enemy_golem' : 'enemy_wisp';
    const vis = this.scene3d.createProjectileVisual(kind);
    vis.mesh.position.copy(start);

    this.projectiles.push({
      id: this.nextEntityId++,
      fromPlayer: false,
      kind,
      pos: start,
      vel: dir.multiplyScalar(speed),
      damage: enemy.projectileDamage,
      radius: 0.45,
      life: 5.5,
      vis,
    });
  }

  private applySpellHit(enemy: EnemyEntity, proj: ProjectileEntity): void {
    const spell = proj.kind as SpellId;
    const hitPos = proj.pos.clone();
    enemy.vis.hitFlashTimer = 0.14;
    this.audio.play('hit');

    let dmg = proj.damage;
    if (spell === 'ignis' && enemy.frozenTimer > 0) {
      // Shatter combo!
      dmg = 55;
      enemy.frozenTimer = 0;
      this.emit('callout', '氷炎粉砕コンボ！ +200', '#ff8c42');
      this.score += 200;
    }

    if (spell === 'glacies') {
      enemy.frozenTimer = 4.6;
      enemy.telegraphTimer = 0;
      this.emit('callout', 'アイス・行動停止！', '#46d8ff');
    } else if (spell === 'ventus') {
      // Blast deep into 3D space!
      enemy.velZ = enemy.type === 'golem' ? -15.5 : -22.0;
      enemy.staggerTimer = 0.85;
      enemy.telegraphTimer = 0;
      this.emit('callout', 'サンダー・後方撃退！', '#b975ff');
    }

    enemy.hp -= dmg;
    this.combo += 1;
    this.score += 40 + this.combo * 10;
    this.scene3d.spawnBurst(hitPos, SPELLS[spell].colorHex, 18, 5.2);

    if (enemy.hp <= 0) {
      const idx = this.enemies.indexOf(enemy);
      if (idx !== -1) {
        this.enemies.splice(idx, 1);
      }
      this.scene3d.spawnBurst(
        enemy.pos.clone().add(new THREE.Vector3(0, 1.4, 0)),
        enemy.type === 'golem' ? 0xff9442 : 0xc66bff,
        30,
        6.8
      );
      this.scene3d.removeEnemyVisual(enemy.vis);
      this.score += enemy.type === 'golem' ? 350 : 200;
      this.scene3d.addCameraShake(0.12);
    }

    this.emitState();
  }

  private damagePlayer(amount: number, msg: string): void {
    this.hp = Math.max(0, this.hp - amount);
    this.combo = 0;
    this.audio.play('damage');
    this.scene3d.addCameraShake(0.24);
    this.emit('screenFx', 'damage');
    this.emit('callout', msg, '#ff4d6d');

    if (this.hp <= 0) {
      this.finishGame(false);
    } else {
      this.emitState();
    }
  }

  private finishGame(victory: boolean): void {
    this.screen = victory ? 'victory' : 'gameover';
    if (this.score > this.highScore) {
      this.highScore = this.score;
      saveHighScore(this.highScore);
    }
    this.scene3d.setShieldActive(false);
    this.emit('incomingAlert', false);
    this.emitState();
  }

  private clearCombatEntities(): void {
    for (const e of this.enemies) {
      this.scene3d.removeEnemyVisual(e.vis);
    }
    this.enemies = [];
    for (const p of this.projectiles) {
      this.scene3d.removeProjectileVisual(p.vis);
    }
    this.projectiles = [];
    this.pendingSpawns = [];
  }

  private emitState(): void {
    this.emit('state', this.getStateSnapshot());
  }

  public dispose(): void {
    cancelAnimationFrame(this.rafId);
    this.webcam.stop();
    this.voice.stop();
    this.scene3d.dispose();
  }
}
