import AsyncStorage from '@react-native-async-storage/async-storage';
import { sanitizeBestiary } from '../game/bestiary';
import { REALM_COUNT, type GameSettings, type RealmRecord, type SaveProgress } from '../game/types';

const PROGRESS_KEY = '@reinos_abiertos_rust_progress_v3';
const SETTINGS_KEY = '@reinos_abiertos_rust_settings_v2';
const REALM_SAVE_KEY = '@reinos_abiertos_partida_v1_';

/** Partida en curso de un reino (texto del motor Rust). */
export async function loadRealmSave(idx: number): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(REALM_SAVE_KEY + idx);
  } catch {
    return null;
  }
}

export async function saveRealmSave(idx: number, data: string): Promise<void> {
  try {
    await AsyncStorage.setItem(REALM_SAVE_KEY + idx, data);
  } catch {
    // Sin espacio: se intentará en el próximo autoguardado
  }
}

export async function clearRealmSave(idx: number): Promise<void> {
  try {
    await AsyncStorage.removeItem(REALM_SAVE_KEY + idx);
  } catch {
    // Ignorar
  }
}

export async function listRealmSaves(): Promise<boolean[]> {
  const out: boolean[] = [];
  for (let i = 0; i < REALM_COUNT; i++) out.push((await loadRealmSave(i)) != null);
  return out;
}

function emptyRecord(): RealmRecord {
  return { cleared: false, bestScore: 0, bestTimeFrames: null, bestExploredPct: 0, bestRelics: 0, bestSecrets: 0, medal: 0 };
}

export const DEFAULT_PROGRESS: SaveProgress = {
  achievements: [],
  stats: { chests: 0, blocks: 0, buys: 0, quests: 0, bosses: 0, rings: 0, fish: 0, goldenFish: 0, stars: 0, hooks: 0, freezes: 0, echoOpens: 0, pianoNotes: 0, frozen: 0, eruptions: 0, starKills: 0, goldenKills: 0, brawls: 0, drills: 0, veins: 0, gems: 0, warps: 0, reflects: 0, traps: 0, rides: 0, faroles: 0, shades: 0, cookies: 0, crushes: 0, flipped: 0, meteors: 0, papers: 0, origami: 0, sandDug: 0, buried: 0, sleeps: 0, launches: 0, powder: 0, cannonLaunches: 0, coal: 0, switches: 0, tides: 0, rafts: 0, seasons: 0, leaves: 0, tilts: 0, gifts: 0, waters: 0, cuts: 0 },
  highScore: 0,
  totalOrbs: 0,
  lastRealmIndex: 0,
  realms: Object.fromEntries(Array.from({ length: REALM_COUNT }, (_, i) => [i, emptyRecord()])),
};

export const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
  controlScale: 1.0,
  showCompass: true,
  outfit: 'clasico',
  language: 'en',
};

export function sanitizeProgress(parsed: Partial<SaveProgress> = {}): SaveProgress {
  const realms: SaveProgress['realms'] = { ...DEFAULT_PROGRESS.realms };
  for (let idx = 0; idx < REALM_COUNT; idx++) {
    const r = parsed.realms?.[idx];
    if (r) {
      realms[idx] = {
        cleared: Boolean(r.cleared),
        bestScore: typeof r.bestScore === 'number' ? r.bestScore : 0,
        bestTimeFrames: typeof r.bestTimeFrames === 'number' ? r.bestTimeFrames : null,
        bestExploredPct: typeof r.bestExploredPct === 'number' ? r.bestExploredPct : 0,
        bestRelics: typeof r.bestRelics === 'number' ? r.bestRelics : 0,
        bestSecrets: typeof r.bestSecrets === 'number' ? r.bestSecrets : 0,
        medal: typeof r.medal === 'number' ? Math.max(0, Math.min(3, Math.floor(r.medal))) : 0,
        ...(r.fury === true ? { fury: true } : {}),
      };
    }
  }
  return {
    highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
    totalOrbs: typeof parsed.totalOrbs === 'number' ? parsed.totalOrbs : 0,
    lastRealmIndex:
      typeof parsed.lastRealmIndex === 'number' &&
      Number.isInteger(parsed.lastRealmIndex) &&
      parsed.lastRealmIndex >= 0 &&
      parsed.lastRealmIndex < REALM_COUNT
        ? parsed.lastRealmIndex
        : 0,
    realms,
    achievements: Array.isArray(parsed.achievements) ? parsed.achievements.filter((a) => typeof a === 'string') : [],
    stats: { ...DEFAULT_PROGRESS.stats, ...(parsed.stats ?? {}) },
    bestiary: sanitizeBestiary(parsed.bestiary),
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
    ...prog,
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
        medal: prev.medal ?? 0,
        ...(prev.fury ? { fury: true } : {}),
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
    const merged = { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<GameSettings>) };
    if (typeof merged.outfit !== 'string') merged.outfit = DEFAULT_SETTINGS.outfit;
    if (merged.language !== 'en' && merged.language !== 'es') merged.language = DEFAULT_SETTINGS.language;
    return merged;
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
