const memStore = new Map<string, string>();
const HIGH_SCORE_KEY = 'mystic_wand_duel_ar_highscore';

export async function loadHighScore(): Promise<number> {
  try {
    const pf = window.pillowfort?.storage;
    if (pf?.getItem) {
      const val = await Promise.race([
        Promise.resolve(pf.getItem(HIGH_SCORE_KEY)),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 300)),
      ]);
      if (val) {
        const parsed = parseInt(val, 10);
        return Number.isFinite(parsed) ? parsed : 0;
      }
      return 0;
    }
  } catch {
    // Fall through to local/memory fallback
  }

  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    if (raw) {
      const parsed = parseInt(raw, 10);
      return Number.isFinite(parsed) ? parsed : 0;
    }
  } catch {
    const mem = memStore.get(HIGH_SCORE_KEY);
    return mem ? parseInt(mem, 10) || 0 : 0;
  }
  return 0;
}

export function saveHighScore(score: number): void {
  const str = String(Math.max(0, Math.floor(score)));
  memStore.set(HIGH_SCORE_KEY, str);
  try {
    const pf = window.pillowfort?.storage;
    if (pf?.setItem) {
      void pf.setItem(HIGH_SCORE_KEY, str);
      return;
    }
  } catch {
    // Ignore storage errors
  }
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, str);
  } catch {
    // Sandboxed iframe fallback already stored in memStore
  }
}
