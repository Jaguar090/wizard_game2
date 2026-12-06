import { Howl, Howler } from 'howler';

export type SfxName =
  | 'swing'
  | 'ignis'
  | 'glacies'
  | 'ventus'
  | 'aegis'
  | 'block'
  | 'hit'
  | 'damage'
  | 'telegraph'
  | 'click';

export class AudioManager {
  private bgm: Howl | null = null;
  private sfx = new Map<SfxName, Howl>();
  private unlocked = false;
  private muted = false;

  constructor() {
    this.bgm = new Howl({
      src: ['assets/audio/bgm_sanctum.mp3'],
      loop: true,
      volume: 0.34,
      preload: true,
    });

    const names: SfxName[] = [
      'swing',
      'ignis',
      'glacies',
      'ventus',
      'aegis',
      'block',
      'hit',
      'damage',
      'telegraph',
      'click',
    ];
    for (const name of names) {
      this.sfx.set(
        name,
        new Howl({
          src: [`assets/audio/sfx_${name}.wav`],
          volume: name === 'swing' ? 0.55 : 0.72,
          preload: true,
        })
      );
    }
  }

  public unlock(): void {
    if (this.unlocked) return;
    this.unlocked = true;
    try {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        void Howler.ctx.resume();
      }
      if (this.bgm && !this.bgm.playing() && !this.muted) {
        this.bgm.play();
      }
    } catch {
      // Headless/audio-unavailable environments
    }
  }

  public play(name: SfxName): void {
    if (!this.unlocked || this.muted) return;
    const sound = this.sfx.get(name);
    if (!sound) return;
    try {
      sound.rate(0.95 + Math.random() * 0.1);
      sound.play();
    } catch {
      // Ignore playback errors
    }
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    Howler.mute(this.muted);
    if (!this.muted && this.unlocked && this.bgm && !this.bgm.playing()) {
      this.bgm.play();
    }
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }
}
