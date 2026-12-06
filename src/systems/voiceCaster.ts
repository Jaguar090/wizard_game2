import { SPELL_ORDER, SPELLS, SpellId } from '../types';
import {
  MediaFailReason,
  hasActiveUserGesture,
  isEmbeddedIframe,
  isFeatureBlockedByPolicy,
  listMediaInputDevices,
  queryPermissionState,
} from './mediaPermissions';

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      length?: number;
      [altIndex: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error: string; message?: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

export interface VoiceCallbacks {
  onSpellHeard: (spell: SpellId, transcript: string, isFinal: boolean) => void;
  onTranscript: (transcript: string) => void;
  onStatusChange: (active: boolean, message: string, reason?: MediaFailReason) => void;
}

export class VoiceSpellCaster {
  private recognition: SpeechRecognitionLike | null = null;
  private active = false;
  private shouldRun = false;
  private callbacks: VoiceCallbacks;
  private lastSpellTime = new Map<SpellId, number>();
  private consumedResultLen = new Map<number, number>();
  private restartTimer = 0;
  private retriedAfterMicPrime = false;

  constructor(callbacks: VoiceCallbacks) {
    this.callbacks = callbacks;
  }

  public isSupported(): boolean {
    const win = window as unknown as Record<string, unknown>;
    return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
  }

  public isActive(): boolean {
    return this.active;
  }

  public start(): boolean {
    this.retriedAfterMicPrime = false;
    return this.startInternal(hasActiveUserGesture());
  }

  private startInternal(hadGesture: boolean): boolean {
    if (this.active) return true;
    window.clearTimeout(this.restartTimer);

    if (!window.isSecureContext) {
      this.callbacks.onStatusChange(
        false,
        'HTTPS環境が必要なため音声認識を使用できません',
        'insecure_context'
      );
      return false;
    }

    if (isFeatureBlockedByPolicy('microphone')) {
      this.callbacks.onStatusChange(
        false,
        '埋め込み環境（iframe）の権限設定によりマイクが制限されています',
        'iframe_policy_blocked'
      );
      return false;
    }

    const win = window as unknown as Record<string, new () => SpeechRecognitionLike>;
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) {
      this.callbacks.onStatusChange(
        false,
        'このブラウザは音声認識APIに未対応です（キー1〜4で詠唱可能）',
        'unsupported'
      );
      return false;
    }

    try {
      const rec = new Ctor();
      rec.lang = 'ja-JP';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 5;

      rec.onstart = () => {
        if (this.recognition !== rec) return;
        this.active = true;
        this.consumedResultLen.clear();
        this.callbacks.onStatusChange(
          true,
          '音声詠唱オン：「ファイア」「アイス」「サンダー」「シールド」',
          'ok'
        );
      };

      rec.onresult = (event: SpeechRecognitionEventLike) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          const primaryText = (res[0]?.transcript ?? '').trim();
          if (!primaryText) continue;
          this.callbacks.onTranscript(primaryText);

          const prevLen = this.consumedResultLen.get(i) ?? 0;
          const altCount = typeof res.length === 'number' && res.length > 0 ? res.length : 1;

          let matched: SpellId | null = null;
          let matchedText = primaryText;

          for (let a = 0; a < altCount; a++) {
            const altFull = (res[a]?.transcript ?? '').trim();
            if (!altFull) continue;
            // For an already-matched utterance slot, only inspect newly appended tail text
            const candidate = prevLen > 0 ? altFull.slice(prevLen).trim() : altFull;
            if (!candidate) continue;
            const found = this.matchSpell(candidate);
            if (found) {
              matched = found;
              matchedText = candidate;
              break;
            }
          }

          if (matched) {
            const now = performance.now();
            const last = this.lastSpellTime.get(matched) ?? 0;
            // Deduplicate interim bursts within 550ms
            if (now - last > 550) {
              this.lastSpellTime.set(matched, now);
              this.consumedResultLen.set(i, primaryText.length);
              this.callbacks.onSpellHeard(matched, matchedText, res.isFinal);
            }
          }
        }
      };

      rec.onerror = (ev: { error: string; message?: string }) => {
        if (this.recognition !== rec) return;
        const code = ev.error;

        // Normal silence or intentional stop
        if (code === 'no-speech') {
          return;
        }
        if (code === 'aborted' && !this.shouldRun) {
          return;
        }

        if (code === 'not-allowed' || code === 'service-not-allowed') {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          void this.diagnoseNotAllowed(code, hadGesture);
          return;
        }

        if (code === 'audio-capture') {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          void this.diagnoseAudioCapture();
          return;
        }

        if (code === 'network') {
          this.shouldRun = false;
          this.active = false;
          this.recognition = null;
          this.callbacks.onStatusChange(
            false,
            '音声認識サーバーに接続できません（キー1〜4で詠唱可能）',
            'network_error'
          );
          return;
        }
      };

      rec.onend = () => {
        if (this.recognition !== rec) return;
        if (this.shouldRun) {
          this.restartTimer = window.setTimeout(() => {
            if (!this.shouldRun || this.recognition !== rec) return;
            try {
              rec.start();
            } catch {
              this.active = false;
              this.shouldRun = false;
              this.recognition = null;
              this.callbacks.onStatusChange(false, '音声認識が停止しました（再接続で再開可能）', 'unknown');
            }
          }, 250);
        } else {
          this.active = false;
        }
      };

      this.recognition = rec;
      this.shouldRun = true;
      // Invoke rec.start() synchronously inside user gesture before any await
      rec.start();
      this.active = true;
      this.callbacks.onStatusChange(
        true,
        '音声詠唱オン：「ファイア」「アイス」「サンダー」「シールド」',
        'ok'
      );
      return true;
    } catch (err) {
      this.active = false;
      this.shouldRun = false;
      this.recognition = null;
      const errName = err instanceof Error ? err.name : '';
      if (errName === 'NotAllowedError' || errName === 'SecurityError') {
        void this.diagnoseNotAllowed('not-allowed', hadGesture);
      } else {
        this.callbacks.onStatusChange(false, '音声認識を開始できませんでした', 'unknown');
      }
      return false;
    }
  }

  private async diagnoseAudioCapture(): Promise<void> {
    const devs = await listMediaInputDevices('audioinput');
    if (devs.total === 0) {
      this.callbacks.onStatusChange(
        false,
        'マイク未検出（マイクが接続されていません）',
        'not_found'
      );
      return;
    }
    this.callbacks.onStatusChange(
      false,
      'マイク音声を取得できません（他アプリで使用中か設定を確認してください）',
      'device_in_use'
    );
  }

  private async diagnoseNotAllowed(errorCode: string, hadGesture: boolean): Promise<void> {
    const inIframe = isEmbeddedIframe();
    if (isFeatureBlockedByPolicy('microphone')) {
      this.callbacks.onStatusChange(
        false,
        '埋め込み環境（iframe）の権限設定によりマイクが制限されています',
        'iframe_policy_blocked'
      );
      return;
    }

    const permState = await queryPermissionState('microphone');
    const devs = await listMediaInputDevices('audioinput');

    // If getUserMedia({ audio: true }) is available and not explicitly denied, probe/prime mic permission
    if (
      permState !== 'denied' &&
      navigator.mediaDevices?.getUserMedia &&
      (hadGesture || hasActiveUserGesture())
    ) {
      try {
        const probeStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        for (const track of probeStream.getTracks()) {
          track.stop();
        }
        // Mic permission and hardware actually work!
        if (errorCode === 'not-allowed' && !this.retriedAfterMicPrime) {
          this.retriedAfterMicPrime = true;
          this.startInternal(true);
          return;
        }

        // SpeechRecognition itself is blocked even though mic getUserMedia succeeded
        this.callbacks.onStatusChange(
          false,
          inIframe
            ? 'マイク権限は許可済みですが、埋め込み環境で音声認識APIが制限されています（キー1〜4で詠唱可能）'
            : 'マイク権限は許可済みですが、このブラウザの音声認識サービスが利用できません',
          'service_blocked'
        );
        return;
      } catch (gumErr) {
        const gumName = gumErr instanceof Error ? gumErr.name : '';
        if (gumName === 'NotFoundError' || gumName === 'DevicesNotFoundError') {
          this.callbacks.onStatusChange(
            false,
            'マイク未検出（マイクが接続されていません）',
            'not_found'
          );
          return;
        }
        if (gumName === 'NotReadableError' || gumName === 'TrackStartError') {
          this.callbacks.onStatusChange(
            false,
            'マイクが他のアプリやタブで使用中です',
            'device_in_use'
          );
          return;
        }
        if (permState === 'granted' && inIframe) {
          this.callbacks.onStatusChange(
            false,
            'Chrome権限は許可済みですが、埋め込み環境（iframe）でマイクが制限されています',
            'iframe_policy_blocked'
          );
          return;
        }
        if (permState === 'granted') {
          this.callbacks.onStatusChange(
            false,
            'Chromeは許可済みですが、OS側のプライバシー設定でマイクがブロックされています',
            'permission_denied'
          );
          return;
        }
      }
    }

    if (devs.total === 0) {
      this.callbacks.onStatusChange(
        false,
        'マイク未検出（マイクが接続されていません）',
        'not_found'
      );
      return;
    }

    if (!hadGesture && permState === 'prompt') {
      this.callbacks.onStatusChange(
        false,
        '「カメラ・マイクを再接続」ボタンを押してマイクを許可してください',
        'gesture_required'
      );
      return;
    }

    if (inIframe) {
      this.callbacks.onStatusChange(
        false,
        'マイク権限なし、または埋め込み環境（iframe）で制限されています',
        'iframe_policy_blocked'
      );
      return;
    }

    this.callbacks.onStatusChange(
      false,
      'マイクの権限がありません。Chrome設定で許可後「再接続」を押してください',
      'permission_denied'
    );
  }

  public stop(): void {
    window.clearTimeout(this.restartTimer);
    this.shouldRun = false;
    this.active = false;
    this.consumedResultLen.clear();
    const rec = this.recognition;
    this.recognition = null;
    if (rec) {
      try {
        rec.stop();
      } catch {
        // Ignore
      }
    }
    this.callbacks.onStatusChange(false, '音声詠唱オフ', 'ok');
  }

  /**
   * Public helper for matching and dispatching a transcript string
   * (also useful for deterministic testing without live microphone).
   */
  public processTranscript(transcript: string, isFinal = true): SpellId | null {
    const text = transcript.trim();
    if (!text) return null;
    this.callbacks.onTranscript(text);
    const matched = this.matchSpell(text);
    if (matched) {
      this.callbacks.onSpellHeard(matched, text, isFinal);
    }
    return matched;
  }

  public matchSpell(transcript: string): SpellId | null {
    const normalized = this.normalizeJapanese(transcript);
    if (!normalized) return null;
    for (const id of SPELL_ORDER) {
      const cfg = SPELLS[id];
      for (const kw of cfg.keywords) {
        if (normalized.includes(this.normalizeJapanese(kw))) {
          return id;
        }
      }
    }
    return null;
  }

  private normalizeJapanese(input: string): string {
    // Convert full-width Katakana (ァ-ヶ) to Hiragana (ぁ-ゖ), normalize ヴ/ゔ variants, strip spaces & punctuation
    let out = '';
    const lower = input.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const code = lower.charCodeAt(i);
      if (code >= 0x30a1 && code <= 0x30f6) {
        out += String.fromCharCode(code - 0x60);
      } else {
        out += lower[i];
      }
    }
    return out
      .replace(/ゔぇ/g, 'べ')
      .replace(/ゔぁ/g, 'ば')
      .replace(/ゔぃ/g, 'び')
      .replace(/ゔぉ/g, 'ぼ')
      .replace(/ゔ/g, 'ぶ')
      .replace(/[\s、。,.!！?？・\-]/g, '');
  }
}
