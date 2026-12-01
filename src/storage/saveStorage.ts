import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GameSettings, SaveProgress } from '../game/types';

const PROGRESS_KEY = '@reinos_abiertos_rust_progress_v3';
const SETTINGS_KEY = '@reinos_abiertos_rust_settings_v2';

export const DEFAULT_PROGRESS: SaveProgress = {
  highScore: 0,
  totalOrbs: 0,
  lastRealmIndex: 0,
  realms: {
    0: { cleared: false, bestScore: 0, bestTimeFrames: null, bestExploredPct: 0, bestRelics: 0, bestSecrets: 0 },
    1: { cleared: false, bestScore: 0, bestTimeFrames: null, bestExploredPct: 0, bestRelics: 0, bestSecrets: 0 },
    2: { cleared: false, bestScore: 0, bestTimeFrames: null, bestExploredPct: 0, bestRelics: 0, bestSecrets: 0 },
  },
};

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
  controlScale: 1.0,
  showCompass: true,
};

export function sanitizeProgress(parsed: Partial<SaveProgress> = {}): SaveProgress {
  const realms: SaveProgress['realms'] = { ...DEFAULT_PROGRESS.realms };
  for (const idx of [0, 1, 2]) {
    const r = parsed.realms?.[idx];
    if (r) {
      realms[idx] = {
        cleared: Boolean(r.cleared),
        bestScore: typeof r.bestScore === 'number' ? r.bestScore : 0,
        bestTimeFrames: typeof r.bestTimeFrames === 'number' ? r.bestTimeFrames : null,
        bestExploredPct: typeof r.bestExploredPct === 'number' ? r.bestExploredPct : 0,
        bestRelics: typeof r.bestRelics === 'number' ? r.bestRelics : 0,
        bestSecrets: typeof r.bestSecrets === 'number' ? r.bestSecrets : 0,
      };
    }
  }
  return {
    highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
    totalOrbs: typeof parsed.totalOrbs === 'number' ? parsed.totalOrbs : 0,
    lastRealmIndex:
      parsed.lastRealmIndex === 0 || parsed.lastRealmIndex === 1 || parsed.lastRealmIndex === 2
        ? parsed.lastRealmIndex
        : 0,
    realms,
  };
}

export function recordRealmClear(
  prog: SaveProgress,
  realmIndex: number,
  score: number,
  orbs: number,
  relics: number,
  exploredPct: number,
  timeFrames: number,
  secrets = 0
): SaveProgress {
  const prev = prog.realms[realmIndex] ?? DEFAULT_PROGRESS.realms[0];
  return {
    highScore: Math.max(prog.highScore, score),
    totalOrbs: prog.totalOrbs + orbs,
    lastRealmIndex: realmIndex,
    realms: {
      ...prog.realms,
      [realmIndex]: {
        cleared: true,
        bestScore: Math.max(prev.bestScore, score),
        bestTimeFrames: prev.bestTimeFrames == null ? timeFrames : Math.min(prev.bestTimeFrames, timeFrames),
        bestExploredPct: Math.max(prev.bestExploredPct, exploredPct),
        bestRelics: Math.max(prev.bestRelics, relics),
        bestSecrets: Math.max(prev.bestSecrets ?? 0, secrets),
      },
    },
  };
}

export async function loadProgress(): Promise<SaveProgress> {
  try {
    const raw = await AsyncStorage.getItem(PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return sanitizeProgress(JSON.parse(raw) as Partial<SaveProgress>);
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export async function saveProgress(progress: SaveProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadSettings(): Promise<GameSettings> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<GameSettings>) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: GameSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}
