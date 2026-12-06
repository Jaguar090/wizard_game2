import { DuelGame } from './game';
import {
  MediaCheckResult,
  isFeatureBlockedByPolicy,
} from './systems/mediaPermissions';
import {
  GameStateSnapshot,
  SPELL_ORDER,
  SPELLS,
  SpellId,
  WAND_MARKER_MODES,
  WandMarkerMode,
} from './types';

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing required element #${id}`);
  return el as T;
}

async function bootstrap(): Promise<void> {
  const canvas = byId<HTMLCanvasElement>('game-canvas');
  const video = byId<HTMLVideoElement>('webcam-video');
  const hud = byId<HTMLDivElement>('hud');
  const reticle = byId<HTMLDivElement>('reticle');
  const screenFx = byId<HTMLDivElement>('screen-fx');

  const hpText = byId<HTMLSpanElement>('hp-text');
  const hpFill = byId<HTMLDivElement>('hp-fill');
  const scoreVal = byId<HTMLSpanElement>('score-val');
  const comboVal = byId<HTMLSpanElement>('combo-val');
  const waveBadge = byId<HTMLDivElement>('wave-badge');
  const voiceBanner = byId<HTMLDivElement>('voice-banner');
  const incomingAlert = byId<HTMLDivElement>('incoming-alert');
  const callout = byId<HTMLDivElement>('callout');
  const modeHint = byId<HTMLDivElement>('mode-hint');

  const mediaAlert = byId<HTMLDivElement>('media-alert');
  const mediaAlertText = byId<HTMLDivElement>('media-alert-text');
  const btnReconnect = byId<HTMLButtonElement>('btn-reconnect');
  const btnDismissAlert = byId<HTMLButtonElement>('btn-dismiss-alert');

  const btnCam = byId<HTMLButtonElement>('btn-cam');
  const btnMic = byId<HTMLButtonElement>('btn-mic');
  const btnMute = byId<HTMLButtonElement>('btn-mute');
  const markerPanel = byId<HTMLDivElement>('marker-panel');
  const markerStatus = byId<HTMLSpanElement>('marker-status');
  const markerButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.marker-btn'));

  const titleScreen = byId<HTMLDivElement>('title-screen');
  const btnStart = byId<HTMLButtonElement>('btn-start');
  const btnStartAR = byId<HTMLButtonElement>('btn-start-ar');
  const titlePolicyNote = byId<HTMLDivElement>('title-policy-note');

  const endScreen = byId<HTMLDivElement>('end-screen');
  const endSubtitle = byId<HTMLDivElement>('end-subtitle');
  const endTitle = byId<HTMLHeadingElement>('end-title');
  const endDesc = byId<HTMLParagraphElement>('end-desc');
  const finalScore = byId<HTMLElement>('final-score');
  const finalWave = byId<HTMLElement>('final-wave');
  const bestScore = byId<HTMLElement>('best-score');
  const btnRetry = byId<HTMLButtonElement>('btn-retry');

  const spellButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.spell-btn'));

  // Passive read-only policy check (never triggers permission prompts without user gesture)
  const camBlocked = isFeatureBlockedByPolicy('camera');
  const micBlocked = isFeatureBlockedByPolicy('microphone');
  if (!window.isSecureContext) {
    titlePolicyNote.textContent =
      '※ HTTPS環境ではないためカメラ・音声機能は制限されています（マウス・タッチ・キー操作でプレイ可能）';
    titlePolicyNote.classList.add('visible');
  } else if (camBlocked || micBlocked) {
    const parts: string[] = [];
    if (camBlocked) parts.push('カメラ');
    if (micBlocked) parts.push('マイク');
    titlePolicyNote.textContent = `※ 現在の埋め込み環境（iframe）の権限設定により${parts.join('・')}が制限されています。別タブで開くか、「決闘を開始」からマウス・タッチ・キー操作で遊べます。`;
    titlePolicyNote.classList.add('visible');
  }

  const game = new DuelGame(canvas, video);

  let calloutTimer = 0;
  let voiceTimer = 0;
  let fxTimer = 0;

  game.on('state', (s: GameStateSnapshot) => {
    const playing = s.screen === 'playing';
    hud.classList.toggle('visible', playing);
    reticle.classList.toggle('visible', playing);
    reticle.classList.toggle('wand-locked', s.cameraActive && s.markerDetected);
    reticle.classList.toggle('primed', Boolean(s.primedSpell));
    reticle.style.setProperty(
      '--reticle-color',
      SPELLS[s.primedSpell ?? s.selectedSpell].cssColor
    );

    titleScreen.classList.toggle('hidden', s.screen !== 'title');
    endScreen.classList.toggle('hidden', s.screen !== 'gameover' && s.screen !== 'victory');

    hpText.textContent = `${Math.ceil(s.hp)} / ${s.maxHp}`;
    hpFill.style.width = `${Math.max(0, (s.hp / s.maxHp) * 100)}%`;
    scoreVal.textContent = String(s.score);
    comboVal.textContent = String(s.combo);

    btnCam.textContent = s.cameraActive ? '📷 ARカメラ: オン' : '📷 ARカメラ: オフ';
    btnCam.classList.toggle('active', s.cameraActive);

    btnMic.textContent = s.voiceActive ? '🎙️ 音声詠唱: オン' : '🎙️ 音声詠唱: オフ';
    btnMic.classList.toggle('active', s.voiceActive);

    // Marker calibration bar (shown while AR camera is active)
    markerPanel.classList.toggle('visible', s.cameraActive);
    markerStatus.textContent = s.markerDetected ? '● 杖先捕捉中' : '○ マーカー探索中';
    markerStatus.classList.toggle('locked', s.markerDetected);
    for (const mBtn of markerButtons) {
      mBtn.classList.toggle('selected', mBtn.dataset.marker === s.markerMode);
    }

    if (s.primedSpell) {
      modeHint.textContent = `✨「${SPELLS[s.primedSpell].nameJa}」詠唱チャージ中！ 杖を縦に振って発動！`;
    } else if (s.cameraActive) {
      if (s.voiceActive) {
        modeHint.textContent = s.markerDetected
          ? '呪文を唱えて杖を縦に振ると発動！（ファイア / アイス / サンダー / シールド）'
          : `杖の先の${WAND_MARKER_MODES[s.markerMode].labelJa}をカメラに向けて照準操作（呪文詠唱＋杖を縦振りで発動）`;
      } else {
        modeHint.textContent =
          '音声詠唱をオンにして「呪文詠唱＋杖を縦振り」で発動 ・ またはクリック / [1〜4] で発動';
      }
    } else {
      modeHint.textContent =
        '画面クリック・ドラッグで杖を振って詠唱 ・ [1〜4] 呪文切替 / [Space] 発動';
    }

    for (const btn of spellButtons) {
      const id = btn.dataset.spell as SpellId;
      btn.classList.toggle('selected', id === s.selectedSpell);
      btn.classList.toggle('primed', id === s.primedSpell);
    }

    if (s.screen === 'gameover' || s.screen === 'victory') {
      const won = s.screen === 'victory';
      endSubtitle.textContent = won ? 'SANCTUM DEFENDED' : 'DUEL DEFEATED';
      endTitle.textContent = won ? '防衛成功！' : '力尽きた…';
      endDesc.textContent = won
        ? 'すべての魔導構築物を撃退し、古代書庫を守り抜きました！'
        : '魔導構築物の猛攻に敗れました。アイスとシールドを駆使して再挑戦しよう！';
      finalScore.textContent = String(s.score);
      finalWave.textContent = `${s.wave} / ${s.maxWaves}`;
      bestScore.textContent = String(s.highScore);
    }
  });

  game.on(
    'mediaDiagnostics',
    (diag: { camera: MediaCheckResult | null; voice: MediaCheckResult | null }) => {
      const lines: string[] = [];
      if (diag.camera && !diag.camera.ok) {
        lines.push(`📷 ${diag.camera.messageJa}`);
      }
      if (diag.voice && !diag.voice.ok) {
        lines.push(`🎙️ ${diag.voice.messageJa}`);
      }
      mediaAlertText.textContent = '';
      if (lines.length > 0) {
        for (const line of lines) {
          const row = document.createElement('div');
          row.textContent = line;
          mediaAlertText.appendChild(row);
        }
        mediaAlert.classList.add('visible');
      } else {
        mediaAlert.classList.remove('visible');
      }
    }
  );

  game.on('waveBanner', (title: string) => {
    waveBadge.textContent = title;
  });

  game.on('incomingAlert', (show: boolean) => {
    incomingAlert.classList.toggle('show', show);
  });

  game.on('callout', (text: string, color = '#e6c278') => {
    callout.textContent = text;
    callout.style.color = color;
    callout.classList.add('show');
    window.clearTimeout(calloutTimer);
    calloutTimer = window.setTimeout(() => {
      callout.classList.remove('show');
    }, 1150);
  });

  game.on('voiceText', (text: string) => {
    voiceBanner.textContent = text;
    voiceBanner.classList.add('show');
    window.clearTimeout(voiceTimer);
    voiceTimer = window.setTimeout(() => {
      voiceBanner.classList.remove('show');
    }, 2600);
  });

  game.on('voiceStatus', (_active: boolean, message: string) => {
    voiceBanner.textContent = message;
    voiceBanner.classList.add('show');
    window.clearTimeout(voiceTimer);
    voiceTimer = window.setTimeout(() => {
      voiceBanner.classList.remove('show');
    }, 3400);
  });

  game.on('screenFx', (kind: 'damage' | 'block') => {
    screenFx.classList.remove('damage', 'block');
    screenFx.classList.add(kind);
    window.clearTimeout(fxTimer);
    fxTimer = window.setTimeout(() => {
      screenFx.classList.remove('damage', 'block');
    }, 260);
  });

  game.on('aim', (ndcX: number, ndcY: number, targetLocked = false) => {
    const px = ((ndcX + 1) * 0.5) * 100;
    const py = ((1 - ndcY) * 0.5) * 100;
    reticle.style.left = `${px}%`;
    reticle.style.top = `${py}%`;
    reticle.classList.toggle('target-lock', Boolean(targetLocked));
  });

  game.on('cooldowns', (cds: Record<SpellId, number>) => {
    for (const btn of spellButtons) {
      const id = btn.dataset.spell as SpellId;
      const overlay = btn.querySelector<HTMLDivElement>('.spell-cd-overlay');
      if (!overlay) continue;
      const ratio = Math.min(1, cds[id] / SPELLS[id].cooldown);
      overlay.style.transform = `scaleY(${ratio})`;
    }
  });

  // Title & Retry CTA
  btnStart.addEventListener('click', () => {
    void game.startGame(false);
  });
  btnStartAR.addEventListener('click', () => {
    void game.startGame(true);
  });
  btnRetry.addEventListener('click', () => {
    void game.startGame(false);
  });

  // Reconnect & Dismiss Media Alert
  btnReconnect.addEventListener('click', (e) => {
    e.stopPropagation();
    void game.reconnectMedia();
  });
  btnDismissAlert.addEventListener('click', (e) => {
    e.stopPropagation();
    mediaAlert.classList.remove('visible');
  });

  // Top HUD toggles
  btnCam.addEventListener('click', () => {
    void game.toggleCamera();
  });
  btnMic.addEventListener('click', () => {
    game.toggleVoice();
  });
  btnMute.addEventListener('click', () => {
    game.audio.unlock();
    const muted = game.audio.toggleMute();
    btnMute.textContent = muted ? '🔇 ミュート' : '🔊 音声';
  });

  // Marker color preset toggles
  for (const mBtn of markerButtons) {
    mBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      game.audio.unlock();
      game.audio.play('click');
      const mode = mBtn.dataset.marker as WandMarkerMode;
      game.setMarkerMode(mode);
    });
  }

  // Bottom Spell Medallions
  for (const btn of spellButtons) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.spell as SpellId;
      game.audio.unlock();
      const prev = game.getStateSnapshot().selectedSpell;
      game.selectSpell(id);
      if (id === 'aegis' || prev === id) {
        game.castSpell(id);
      } else {
        game.audio.play('click');
      }
    });
  }

  // Pointer aim + click/drag-flick wand swing on canvas
  let pointerDown = false;
  let downX = 0;
  let downY = 0;
  let flicked = false;

  const updatePointerAim = (clientX: number, clientY: number) => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    game.setAimNDC(nx, ny);
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (game.getStateSnapshot().screen !== 'playing') return;
    pointerDown = true;
    flicked = false;
    downX = e.clientX;
    downY = e.clientY;
    if (!game.isWandMarkerLocked()) {
      updatePointerAim(e.clientX, e.clientY);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (game.getStateSnapshot().screen !== 'playing') return;
    // Do not let passive mouse hover fight active physical wand-tip marker lock
    if (!game.isWandMarkerLocked()) {
      updatePointerAim(e.clientX, e.clientY);
    }
    if (pointerDown && !flicked) {
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist > 44) {
        flicked = true;
        game.castSpell();
      }
    }
  });

  window.addEventListener('pointerup', () => {
    if (pointerDown && !flicked && game.getStateSnapshot().screen === 'playing') {
      game.castSpell();
    }
    pointerDown = false;
    flicked = false;
  });

  // Keyboard shortcuts (1-4 select & cast, Space/Enter cast, Arrows/WASD aim)
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    game.setKeyHeld(e.code, true);
    const screen = game.getStateSnapshot().screen;
    if (screen !== 'playing') {
      if (e.code === 'Space' || e.code === 'Enter') {
        void game.startGame(false);
      }
      return;
    }

    const numMap: Record<string, SpellId> = {
      Digit1: SPELL_ORDER[0],
      Digit2: SPELL_ORDER[1],
      Digit3: SPELL_ORDER[2],
      Digit4: SPELL_ORDER[3],
    };
    const spell = numMap[e.code];
    if (spell) {
      game.selectSpell(spell);
      game.castSpell(spell);
      return;
    }

    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      game.castSpell();
    }
  });

  window.addEventListener('keyup', (e) => {
    game.setKeyHeld(e.code, false);
  });

  await game.init();
}

void bootstrap();
