export type SpellId = 'ignis' | 'glacies' | 'ventus' | 'aegis';
export type EnemyType = 'golem' | 'wisp';
export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';
export type WandMarkerMode = 'red' | 'green' | 'blue' | 'bright';

export interface WandMarkerConfig {
  id: WandMarkerMode;
  labelJa: string;
  shortJa: string;
  swatchCss: string;
}

export const WAND_MARKER_MODES: Record<WandMarkerMode, WandMarkerConfig> = {
  red: {
    id: 'red',
    labelJa: '赤マーカー',
    shortJa: '赤',
    swatchCss: '#ff4252',
  },
  green: {
    id: 'green',
    labelJa: '緑マーカー',
    shortJa: '緑',
    swatchCss: '#38e882',
  },
  blue: {
    id: 'blue',
    labelJa: '青マーカー',
    shortJa: '青',
    swatchCss: '#38c8ff',
  },
  bright: {
    id: 'bright',
    labelJa: '光源・動き',
    shortJa: '光',
    swatchCss: '#fff2b0',
  },
};

export interface SpellConfig {
  id: SpellId;
  nameJa: string;
  roleJa: string;
  colorHex: number;
  cssColor: string;
  cooldown: number;
  keywords: string[];
}

export const SPELLS: Record<SpellId, SpellConfig> = {
  ignis: {
    id: 'ignis',
    nameJa: 'ファイア',
    roleJa: '炎撃',
    colorHex: 0xff6b2b,
    cssColor: '#ff6b2b',
    cooldown: 0.48,
    keywords: [
      'ファイア',
      'ファイアー',
      'ファイヤー',
      'ファイヤ',
      'ふぁいあ',
      'ふぁいあー',
      'ふぁいや',
      'ふぁいやー',
      'ファィア',
      'ふぁぃあ',
      'ファイ',
      'ふぁい',
      'ハイヤー',
      'はいやー',
      'パイア',
      'ぱいあ',
      'バイア',
      'ばいあ',
      '火',
      '炎',
      'ほのお',
      '火炎',
      'かえん',
      '燃えろ',
      'もえろ',
      'fire',
      'イグニス',
      'いぐにす',
      'ignis',
    ],
  },
  glacies: {
    id: 'glacies',
    nameJa: 'アイス',
    roleJa: '氷結',
    colorHex: 0x46d8ff,
    cssColor: '#46d8ff',
    cooldown: 1.6,
    keywords: [
      'アイス',
      'あいす',
      'アイズ',
      'あいず',
      'アイシ',
      'あいし',
      'アイシクル',
      'アイスクリーム',
      'あいつ',
      'アイツ',
      'アリス',
      'ありす',
      '合図',
      '氷',
      'こおり',
      '凍れ',
      'こおれ',
      'フリーズ',
      'ふりーず',
      '止め',
      '止まれ',
      'とまれ',
      'ice',
      'freeze',
      'グラキエス',
      'ぐらきえす',
      'glacies',
    ],
  },
  ventus: {
    id: 'ventus',
    nameJa: 'サンダー',
    roleJa: '雷撃',
    colorHex: 0xb975ff,
    cssColor: '#b975ff',
    cooldown: 1.35,
    keywords: [
      'サンダー',
      'さんだー',
      'サンダ',
      'さんだ',
      'サンダァ',
      'サンダース',
      'さんだーす',
      'サンデー',
      'さんでー',
      'サンデ',
      'さんで',
      '三段',
      'さんだん',
      '散弾',
      'さんだん',
      'サンダル',
      'さんだる',
      'ザンダ',
      'ざんだ',
      '雷',
      'かみなり',
      'いかずち',
      '電撃',
      'でんげき',
      'ライトニング',
      'らいとにんぐ',
      'ボルト',
      'ぼると',
      '吹き飛',
      '吹っ飛',
      'thunder',
      'lightning',
      'bolt',
      'ヴェントゥス',
      'ベントゥス',
      'ventus',
    ],
  },
  aegis: {
    id: 'aegis',
    nameJa: 'シールド',
    roleJa: '防御',
    colorHex: 0xf7d154,
    cssColor: '#f7d154',
    cooldown: 2.6,
    keywords: [
      'シールド',
      'しーるど',
      'シルト',
      'しると',
      'シルド',
      'しるど',
      'シール',
      'しーる',
      'シード',
      'しーど',
      'シュールド',
      'しゅーるど',
      'フィールド',
      'ふぃーるど',
      '盾',
      '防御',
      'ぼうぎょ',
      '守れ',
      'まもれ',
      'バリア',
      'ばりあ',
      'ガード',
      'がーど',
      'shield',
      'guard',
      'barrier',
      'アエギス',
      'あえぎす',
      'aegis',
    ],
  },
};

export const SPELL_ORDER: SpellId[] = ['ignis', 'glacies', 'ventus', 'aegis'];

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  highScore: number;
  lives: number;
  hp: number;
  maxHp: number;
  wave: number;
  maxWaves: number;
  combo: number;
  selectedSpell: SpellId;
  primedSpell: SpellId | null;
  primedTimer: number;
  shieldActive: boolean;
  cameraActive: boolean;
  voiceActive: boolean;
  markerMode: WandMarkerMode;
  markerDetected: boolean;
  cameraStatus?: string;
  voiceStatus?: string;
  enemyCount: number;
  incomingProjectiles: number;
  player: {
    aimX: number;
    aimY: number;
    hp: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  castSpell(spell: SpellId): void;
  selectSpell(spell: SpellId): void;
  setMarkerMode(mode: WandMarkerMode): void;
  setAim(ndcX: number, ndcY: number): void;
  simulateWandSwing?: () => boolean;
  simulateVoiceTranscript?: (text: string) => SpellId | null;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        getItem?(key: string): Promise<string | null> | string | null;
        setItem?(key: string, value: string): Promise<void> | void;
      };
      gamepad?: unknown;
      multiplayer?: unknown;
    };
  }
}
