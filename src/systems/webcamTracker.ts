import {
  MediaCheckResult,
  hasActiveUserGesture,
  isEmbeddedIframe,
  isFeatureBlockedByPolicy,
  listMediaInputDevices,
  queryPermissionState,
} from './mediaPermissions';
import { WandMarkerMode } from '../types';

export interface WandTrackEvent {
  ndcX: number; // -1 (left) to 1 (right), mirrored for selfie view
  ndcY: number; // -1 (bottom) to 1 (top)
  speed: number;
  swung: boolean;
  detected: boolean;
  confidence: number; // 0..1
}

export class WebcamWandTracker {
  private video: HTMLVideoElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private stream: MediaStream | null = null;
  private active = false;
  private onUnexpectedStop?: () => void;

  // 160x90 gives ~14.4k pixels: crisp marker localization with <0.3ms JS cost
  private readonly width = 160;
  private readonly height = 90;
  private readonly gridCols = 16;
  private readonly gridRows = 9;
  private readonly cellW = 10;
  private readonly cellH = 10;
  private cellWeights: Float32Array;
  private pixelScores: Float32Array;
  private prevLuma: Uint8Array | null = null;

  private markerMode: WandMarkerMode = 'red';
  private markerDetected = false;
  private lostTimer = 0;
  private confidence = 0;

  // Raw target in NDC (-1..1), updated at ~30Hz by CV
  private targetX = 0;
  private targetY = 0.05;
  private hasLastCell = false;
  private lastCellX = 8;
  private lastCellY = 4;

  // Adaptive smoothed output in NDC, updated every frame (60Hz)
  private smoothX = 0;
  private smoothY = 0.05;
  private prevSmoothX = 0;
  private prevSmoothY = 0.05;
  private velSpeed = 0;

  private swingCooldown = 0;
  private sampleAccum = 0;

  constructor(videoEl: HTMLVideoElement, onUnexpectedStop?: () => void) {
    this.video = videoEl;
    this.onUnexpectedStop = onUnexpectedStop;
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    const context = this.canvas.getContext('2d', { willReadFrequently: true });
    if (!context) {
      throw new Error('Could not create 2D context for webcam tracking');
    }
    this.ctx = context;
    this.cellWeights = new Float32Array(this.gridCols * this.gridRows);
    this.pixelScores = new Float32Array(this.width * this.height);
  }

  public isActive(): boolean {
    return this.active;
  }

  public getVideoElement(): HTMLVideoElement {
    return this.video;
  }

  public getMarkerMode(): WandMarkerMode {
    return this.markerMode;
  }

  public setMarkerMode(mode: WandMarkerMode): void {
    this.markerMode = mode;
    this.hasLastCell = false;
    this.markerDetected = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.prevLuma = null;
  }

  public isMarkerDetected(): boolean {
    return this.active && this.markerDetected;
  }

  public async start(): Promise<MediaCheckResult> {
    if (this.active) {
      return { ok: true, reason: 'ok', messageJa: 'ARカメラ追跡 開始！' };
    }

    if (!window.isSecureContext) {
      return {
        ok: false,
        reason: 'insecure_context',
        messageJa: 'HTTPS環境が必要なためカメラを使用できません',
      };
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (isEmbeddedIframe()) {
        return {
          ok: false,
          reason: 'iframe_policy_blocked',
          messageJa: '埋め込み環境（iframe）の制限によりカメラAPIが利用できません',
        };
      }
      return {
        ok: false,
        reason: 'unsupported',
        messageJa: 'このブラウザはカメラAPIに未対応です（マウス・タッチで操作可能）',
      };
    }

    const gestureAtStart = hasActiveUserGesture();

    // Ensure muted + playsInline before attaching stream so autoplay policy allows playback
    this.video.muted = true;
    this.video.playsInline = true;
    this.video.setAttribute('playsinline', '');
    this.video.setAttribute('muted', '');

    let acquiredStream: MediaStream;
    try {
      // Call getUserMedia immediately without prior awaits to preserve user activation
      acquiredStream = await this.acquireStreamWithFallbacks();
    } catch (err) {
      this.stop();
      return this.classifyCameraError(err, gestureAtStart);
    }

    this.stream = acquiredStream;
    const primaryTrack = this.stream.getVideoTracks()[0];
    if (primaryTrack) {
      primaryTrack.addEventListener('ended', () => {
        if (this.active) {
          this.stop();
          this.onUnexpectedStop?.();
        }
      });
    }

    this.video.srcObject = this.stream;
    try {
      await this.video.play();
    } catch (playErr) {
      const errName = playErr instanceof Error ? playErr.name : '';
      this.stop();
      if (errName === 'NotAllowedError') {
        return {
          ok: false,
          reason: 'gesture_required',
          messageJa: '「カメラ・マイクを再接続」を押してカメラ映像を開始してください',
        };
      }
      return {
        ok: false,
        reason: 'unknown',
        messageJa: 'カメラ映像の再生を開始できませんでした',
      };
    }

    this.active = true;
    this.prevLuma = null;
    this.hasLastCell = false;
    this.markerDetected = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.video.classList.add('active');
    return { ok: true, reason: 'ok', messageJa: 'ARカメラ追跡 開始！' };
  }

  private async acquireStreamWithFallbacks(): Promise<MediaStream> {
    try {
      return await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
    } catch (firstErr) {
      const name = firstErr instanceof Error ? firstErr.name : '';
      const retryable =
        name === 'OverconstrainedError' ||
        name === 'ConstraintNotSatisfiedError' ||
        name === 'NotFoundError' ||
        name === 'DevicesNotFoundError' ||
        name === 'AbortError';

      if (!retryable) {
        throw firstErr;
      }

      // Retry with relaxed constraints (handles desktop USB / virtual cameras without facingMode)
      try {
        return await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      } catch (secondErr) {
        const secondName = secondErr instanceof Error ? secondErr.name : '';
        if (
          secondName === 'NotFoundError' ||
          secondName === 'DevicesNotFoundError' ||
          secondName === 'OverconstrainedError' ||
          secondName === 'AbortError'
        ) {
          const devs = await listMediaInputDevices('videoinput');
          for (const id of devs.deviceIds) {
            try {
              return await navigator.mediaDevices.getUserMedia({
                video: { deviceId: { exact: id } },
                audio: false,
              });
            } catch {
              // Try next videoinput device
            }
          }
        }
        throw secondErr;
      }
    }
  }

  private async classifyCameraError(
    err: unknown,
    gestureAtStart: boolean
  ): Promise<MediaCheckResult> {
    const name = err instanceof Error ? err.name : '';
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    const inIframe = isEmbeddedIframe();
    const policyBlocked = isFeatureBlockedByPolicy('camera');
    const permState = await queryPermissionState('camera');
    const devices = await listMediaInputDevices('videoinput');

    if (policyBlocked || msg.includes('permissions policy') || msg.includes('feature policy')) {
      return {
        ok: false,
        reason: 'iframe_policy_blocked',
        messageJa: '埋め込み環境（iframe）の権限設定によりカメラが制限されています',
      };
    }

    if (
      name === 'NotAllowedError' ||
      name === 'PermissionDeniedError' ||
      name === 'SecurityError'
    ) {
      if (permState === 'granted' && inIframe) {
        return {
          ok: false,
          reason: 'iframe_policy_blocked',
          messageJa: 'Chrome権限は許可済みですが、埋め込み環境（iframe）でカメラが制限されています',
        };
      }
      if (permState === 'granted') {
        return {
          ok: false,
          reason: 'permission_denied',
          messageJa: 'Chromeは許可済みですが、OSのプライバシー設定等でカメラがブロックされています',
        };
      }
      if (!gestureAtStart && permState === 'prompt') {
        return {
          ok: false,
          reason: 'gesture_required',
          messageJa: '「カメラ・マイクを再接続」ボタンを押してカメラを許可してください',
        };
      }
      if (inIframe) {
        return {
          ok: false,
          reason: 'iframe_policy_blocked',
          messageJa: 'カメラ権限なし、または埋め込み環境（iframe）で制限されています',
        };
      }
      return {
        ok: false,
        reason: 'permission_denied',
        messageJa: 'カメラの権限がありません。Chrome設定で許可後「再接続」を押してください',
      };
    }

    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return {
        ok: false,
        reason: 'device_in_use',
        messageJa: 'カメラが他のアプリやタブで使用中です（閉じてから再接続してください）',
      };
    }

    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      if (devices.total > 0) {
        return {
          ok: false,
          reason: 'device_in_use',
          messageJa: 'カメラ機器は認識されていますが映像を取得できません（他アプリ使用中など）',
        };
      }
      return {
        ok: false,
        reason: 'not_found',
        messageJa: 'カメラ未検出（接続されているカメラが見つかりません）',
      };
    }

    if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') {
      return {
        ok: false,
        reason: 'unknown',
        messageJa: 'カメラの解像度設定に対応できませんでした',
      };
    }

    return {
      ok: false,
      reason: 'unknown',
      messageJa: 'カメラを起動できませんでした（再接続ボタンで再試行可能）',
    };
  }

  public stop(): void {
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.stop();
      }
      this.stream = null;
    }
    this.video.srcObject = null;
    this.video.classList.remove('active');
    this.active = false;
    this.markerDetected = false;
    this.hasLastCell = false;
    this.lostTimer = 0;
    this.confidence = 0;
    this.prevLuma = null;
  }

  public update(dt: number): WandTrackEvent | null {
    if (!this.active || this.video.readyState < 2) return null;

    if (this.swingCooldown > 0) {
      this.swingCooldown = Math.max(0, this.swingCooldown - dt);
    }

    // Run computer-vision sampling at ~30 Hz
    this.sampleAccum += dt;
    let swung = false;
    if (this.sampleAccum >= 0.033) {
      this.sampleAccum = 0;
      this.sampleFrame();
    }

    // Smooth target every frame (60Hz) using velocity-adaptive low-pass filter (1-Euro style)
    if (this.markerDetected) {
      const errX = this.targetX - this.smoothX;
      const errY = this.targetY - this.smoothY;
      const errDist = Math.hypot(errX, errY);

      // Tiny deadzone to eliminate sub-pixel webcam sensor jitter when holding wand steady
      if (errDist > 0.004) {
        const instSpeed = errDist / Math.max(dt, 0.016);
        this.velSpeed += (instSpeed - this.velSpeed) * Math.min(1, dt * 14);

        // Adaptive cutoff: calm & steady when aiming, fast & crisp when flicking
        const cutoffHz = 2.6 + Math.min(18, this.velSpeed * 4.5);
        const alpha = 1 - Math.exp(-2 * Math.PI * cutoffHz * dt);
        this.smoothX += errX * alpha;
        this.smoothY += errY * alpha;
      } else {
        this.velSpeed *= Math.max(0, 1 - dt * 12);
      }
    } else {
      this.velSpeed *= Math.max(0, 1 - dt * 10);
    }

    const dx = this.smoothX - this.prevSmoothX;
    const dy = this.smoothY - this.prevSmoothY;
    const invDt = 1 / Math.max(dt, 0.016);
    const vx = Math.abs(dx) * invDt;
    const vy = Math.abs(dy) * invDt;
    const speed = Math.hypot(vx, vy);
    this.prevSmoothX = this.smoothX;
    this.prevSmoothY = this.smoothY;

    // Only trigger wand swing on a fast vertical flick (up/down), ignoring horizontal aiming movement
    const verticalSwingThreshold = this.markerMode === 'bright' ? 1.65 : 2.0;
    const isVerticalSwing = vy > verticalSwingThreshold && vy > vx * 1.35;
    if (this.markerDetected && isVerticalSwing && this.swingCooldown <= 0) {
      swung = true;
      this.swingCooldown = 0.44;
    }

    return {
      ndcX: Math.max(-0.94, Math.min(0.94, this.smoothX)),
      ndcY: Math.max(-0.82, Math.min(0.82, this.smoothY)),
      speed,
      swung,
      detected: this.markerDetected,
      confidence: this.confidence,
    };
  }

  private sampleFrame(): void {
    this.ctx.drawImage(this.video, 0, 0, this.width, this.height);
    const frame = this.ctx.getImageData(0, 0, this.width, this.height).data;

    if (this.markerMode === 'bright') {
      this.detectBrightOrMotion(frame);
    } else {
      this.detectColorMarker(frame, this.markerMode);
    }
  }

  /**
   * HSV + normalized RGB color marker detection with coarse-grid cluster locking
   * and local weighted centroid calculation.
   */
  private detectColorMarker(frame: Uint8ClampedArray, mode: 'red' | 'green' | 'blue'): void {
    const w = this.width;
    const h = this.height;
    const cols = this.gridCols;
    const rows = this.gridRows;
    const cellW = this.cellW;
    const cellH = this.cellH;

    this.cellWeights.fill(0);
    this.pixelScores.fill(0);

    let totalWeight = 0;

    for (let y = 0; y < h; y++) {
      const cy = (y / cellH) | 0;
      const rowOffset = y * w;
      const cellRowOffset = cy * cols;

      for (let x = 0; x < w; x++) {
        const pIdx = rowOffset + x;
        const idx = pIdx * 4;
        const r = frame[idx];
        const g = frame[idx + 1];
        const b = frame[idx + 2];

        const max = r > g ? (r > b ? r : b) : (g > b ? g : b);
        if (max < 68) continue; // Too dark
        const min = r < g ? (r < b ? r : b) : (g < b ? g : b);
        const delta = max - min;
        if (delta < 30) continue; // Too unsaturated / gray / white

        const sat = delta / max;
        const val = max / 255;
        let score = 0;

        if (mode === 'red') {
          // Strict red hue window to reject warm skin tones & wooden furniture
          if (r === max && sat >= 0.44 && val >= 0.28) {
            const margin = r - (g > b ? g : b);
            const sum = r + g + b;
            const normR = r / sum;
            if (margin >= 40 && normR >= 0.46) {
              // Hue in degrees: 0 is pure red, 60 is yellow, 300 is magenta
              let hue = ((g - b) / delta) * 60;
              if (hue < 0) hue += 360;
              if (hue <= 16 || hue >= 336) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        } else if (mode === 'green') {
          if (g === max && sat >= 0.36 && val >= 0.24) {
            const margin = g - (r > b ? r : b);
            if (margin >= 30) {
              const hue = (2 + (b - r) / delta) * 60;
              if (hue >= 75 && hue <= 165) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        } else {
          // Blue / Cyan marker
          if ((b === max || (g === max && b > r + 40)) && sat >= 0.38 && val >= 0.24) {
            const margin = b - r;
            if (margin >= 38) {
              let hue: number;
              if (b === max) {
                hue = (4 + (r - g) / delta) * 60;
              } else {
                hue = (2 + (b - r) / delta) * 60;
              }
              if (hue >= 172 && hue <= 258) {
                score = sat * sat * margin * (0.4 + 0.6 * val);
              }
            }
          }
        }

        if (score > 0) {
          this.pixelScores[pIdx] = score;
          const cx = (x / cellW) | 0;
          this.cellWeights[cellRowOffset + cx] += score;
          totalWeight += score;
        }
      }
    }

    // Minimum total score to accept as a real marker rather than sensor noise
    const minTotalWeight = 220;
    if (totalWeight < minTotalWeight) {
      this.handleMarkerLost();
      return;
    }

    // Find best 3x3 neighborhood in coarse grid (cluster locking + temporal continuity bonus)
    let bestCx = 0;
    let bestCy = 0;
    let bestClusterScore = 0;

    for (let cy = 0; cy < rows; cy++) {
      for (let cx = 0; cx < cols; cx++) {
        let cluster = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const ny = cy + dy;
          if (ny < 0 || ny >= rows) continue;
          const rOff = ny * cols;
          for (let dx = -1; dx <= 1; dx++) {
            const nx = cx + dx;
            if (nx < 0 || nx >= cols) continue;
            const centerBoost = dx === 0 && dy === 0 ? 1.35 : 0.75;
            cluster += this.cellWeights[rOff + nx] * centerBoost;
          }
        }
        if (cluster <= 0) continue;

        // Slight continuity bonus near previous tracked cell so background clutter can't steal lock
        if (this.hasLastCell) {
          const dist = Math.hypot(cx - this.lastCellX, cy - this.lastCellY);
          if (dist <= 3.2) {
            cluster *= 1.35;
          } else if (dist <= 6.0) {
            cluster *= 1.12;
          }
        }

        if (cluster > bestClusterScore) {
          bestClusterScore = cluster;
          bestCx = cx;
          bestCy = cy;
        }
      }
    }

    if (bestClusterScore < minTotalWeight) {
      this.handleMarkerLost();
      return;
    }

    // Second pass: compute precise sub-pixel weighted centroid within local window around peak
    const winX0 = Math.max(0, bestCx * cellW - cellW);
    const winX1 = Math.min(w - 1, (bestCx + 1) * cellW + cellW);
    const winY0 = Math.max(0, bestCy * cellH - cellH);
    const winY1 = Math.min(h - 1, (bestCy + 1) * cellH + cellH);

    let sumW = 0;
    let sumX = 0;
    let sumY = 0;
    let matchedPixels = 0;

    for (let y = winY0; y <= winY1; y++) {
      const rOff = y * w;
      for (let x = winX0; x <= winX1; x++) {
        const s = this.pixelScores[rOff + x];
        if (s > 0) {
          sumW += s;
          sumX += x * s;
          sumY += y * s;
          matchedPixels++;
        }
      }
    }

    if (sumW < minTotalWeight || matchedPixels < 3) {
      this.handleMarkerLost();
      return;
    }

    const centroidX = sumX / sumW;
    const centroidY = sumY / sumW;

    this.lastCellX = centroidX / cellW;
    this.lastCellY = centroidY / cellH;
    this.hasLastCell = true;
    this.markerDetected = true;
    this.lostTimer = 0;
    this.confidence = Math.min(1, sumW / 2400);

    // Mirror X for selfie view (+1 right, -1 left) with gentle 1.12x edge gain for comfortable reach
    const rawNdcX = (1.0 - (centroidX / w) * 2.0) * 1.12;
    const rawNdcY = (1.0 - (centroidY / h) * 2.0) * 1.12;

    this.targetX = Math.max(-0.94, Math.min(0.94, rawNdcX));
    this.targetY = Math.max(-0.82, Math.min(0.82, rawNdcY));
  }

  /**
   * Fallback mode: detects a bright light tip (e.g. LED wand / flashlight)
   * or falls back to moving bright/high-contrast centroid.
   */
  private detectBrightOrMotion(frame: Uint8ClampedArray): void {
    const w = this.width;
    const h = this.height;
    const pixelCount = w * h;
    const luma = new Uint8Array(pixelCount);

    let brightStaticW = 0;
    let brightStaticX = 0;
    let brightStaticY = 0;

    let motionW = 0;
    let motionX = 0;
    let motionY = 0;

    for (let i = 0; i < pixelCount; i++) {
      const idx = i * 4;
      const yVal = (frame[idx] * 77 + frame[idx + 1] * 150 + frame[idx + 2] * 29) >> 8;
      luma[i] = yVal;

      const x = i % w;
      const y = (i / w) | 0;

      // Very bright point light (LED / flashlight tip) works even when held still
      if (yVal >= 238) {
        const bw = (yVal - 230) * (yVal - 230);
        brightStaticW += bw;
        brightStaticX += x * bw;
        brightStaticY += y * bw;
      }

      if (this.prevLuma) {
        const diff = Math.abs(yVal - this.prevLuma[i]);
        if (diff > 26) {
          const mw = diff - 20;
          motionW += mw;
          motionX += x * mw;
          motionY += y * mw;
        }
      }
    }

    this.prevLuma = luma;

    let cx = 0;
    let cy = 0;
    let found = false;

    if (brightStaticW > 900 && brightStaticW < 450000) {
      cx = brightStaticX / brightStaticW;
      cy = brightStaticY / brightStaticW;
      found = true;
      this.confidence = Math.min(1, brightStaticW / 12000);
    } else if (motionW > 520) {
      cx = motionX / motionW;
      cy = motionY / motionW;
      found = true;
      this.confidence = Math.min(1, motionW / 4000);
    }

    if (!found) {
      this.handleMarkerLost();
      return;
    }

    this.markerDetected = true;
    this.lostTimer = 0;

    const rawNdcX = (1.0 - (cx / w) * 2.0) * 1.12;
    const rawNdcY = (1.0 - (cy / h) * 2.0) * 1.12;
    this.targetX = Math.max(-0.94, Math.min(0.94, rawNdcX));
    this.targetY = Math.max(-0.82, Math.min(0.82, rawNdcY));
  }

  private handleMarkerLost(): void {
    this.lostTimer += 0.033;
    if (this.lostTimer > 0.22) {
      this.markerDetected = false;
      this.confidence = 0;
    }
    if (this.lostTimer > 0.8) {
      this.hasLastCell = false;
    }
  }
}
