// ============================================================================
// REINOS ABIERTOS 2.0 (Rust Edition) - Tipos Compartidos
// ============================================================================

export type RealmId = 'roots' | 'ink' | 'magnet';

export const LOGICAL_HEIGHT = 360;
export const REALM_TILE = 32;
export const EXPLORE_CELL = 4;

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  jump: boolean; // A: Saltar / Nadar / Planear / Doble Salto
  run: boolean;  // B: Correr / Dash Táctico (tap)
  fire: boolean; // X: Herramienta (Taladro / Pintar / Pulso)
  spin: boolean; // Y: Secundaria (Semilla / Color / Polo) — mantener: volver al santuario
}

export type BgmTrackId =
  | 'overworld'
  | 'underground'
  | 'athletic'
  | 'fortress'
  | 'starman'
  | 'smw_overworld'
  | 'smw_athletic'
  | 'exp_overworld'
  | 'exp_cave'
  | 'dim_theme'
  | 'dim_core';

export type SfxId =
  | 'jump'
  | 'jump_big'
  | 'spin_jump'
  | 'skid'
  | 'coin'
  | 'dragon_coin'
  | 'bump'
  | 'break_block'
  | 'stomp'
  | 'kick'
  | 'powerup_spawn'
  | 'powerup_collect'
  | 'feather_get'
  | 'cape_spin'
  | 'yoshi_mount'
  | 'yoshi_tongue'
  | 'yoshi_swallow'
  | 'yoshi_spit'
  | 'one_up'
  | 'fireball'
  | 'power_down'
  | 'checkpoint'
  | 'spring'
  | 'boss_hit'
  | 'boss_roar'
  | 'bridge_collapse'
  | 'stage_clear'
  | 'die'
  | 'gameover'
  | 'wind_gust'
  | 'icicle_crack'
  | 'crumble'
  | 'key_get'
  | 'vault_open'
  | 'treasure'
  | 'portal'
  | 'wrench_throw'
  | 'wrench_catch'
  | 'wall_jump'
  | 'slide'
  | 'gem'
  | 'clock'
  | 'chase_growl'
  | 'lava_rise'
  | 'goal_locked'
  | 'pipe_warp'
  | 'gravity_flip'
  | 'switch_toggle'
  | 'arena_wave';

export type HapticKind =
  | 'tick'
  | 'light'
  | 'medium'
  | 'heavy'
  | 'rigid'
  | 'success'
  | 'warning'
  | 'error';

export type GameEvent =
  | { type: 'sfx'; id: SfxId }
  | { type: 'bgm'; track: BgmTrackId | null }
  | { type: 'haptic'; kind: HapticKind }
  | {
      type: 'realm_cleared';
      realmIndex: number;
      score: number;
      orbs: number;
      relics: number;
      exploredPct: number;
      timeFrames: number;
    };

export const T = {
  AIR: 0,
  DIRT: 1,
  STONE: 2,
  BEDROCK: 3,
  GRASS: 4,
  ORE: 5,
  CRYSTAL: 6,
  NIGHT_PLAT: 7,
  VINE: 8,
  CLOUD: 9,
  ROCK: 10,
  WATER: 11,
  MAGNET_RED: 12,
  MAGNET_BLUE: 13,
  SPIKES: 14,
  METAL: 15,
  PLANK: 16,
  CORAL: 17,
  INK_SEA: 18,
  ROOT: 19,
} as const;
export type TileCode = (typeof T)[keyof typeof T];

export const PAINT = {
  NONE: 0,
  BLUE: 1,
  ORANGE: 2,
  GREEN: 3,
} as const;
export type PaintColor = 1 | 2 | 3;

export type RealmEnemyKind =
  | 'mole'
  | 'shade'
  | 'gull'
  | 'eraser'
  | 'jelly'
  | 'crab'
  | 'drone';

export interface RealmEnemy {
  id: number;
  kind: RealmEnemyKind;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  alive: boolean;
  dir: number;
  homeX: number;
  homeY: number;
  tick: number;
  hurtTimer: number;
  nightOnly?: boolean;
}

export type RealmGuardianKind = 'king_mole' | 'chroma_kraken' | 'magnet_leviathan';

export interface RealmGuardian {
  kind: RealmGuardianKind;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  active: boolean;
  defeated: boolean;
  phase: 1 | 2;
  stateTimer: number;
  hurtTimer: number;
  polarity: 1 | -1; // para Leviatán
  neededColor: PaintColor; // para Kraken Cromático
}

export type RealmPickupKind =
  | 'orb'
  | 'heart'
  | 'seed'
  | 'relic'
  | 'up_double_jump'
  | 'up_diamond_drill'
  | 'up_paint_orange'
  | 'up_paint_green'
  | 'up_oxygen'
  | 'up_magnet_boots';

export interface RealmPickup {
  id: number;
  kind: RealmPickupKind;
  x: number;
  y: number;
  taken: boolean;
  respawn: number;
  respawnTimer: number;
  bob: number;
}

export interface RealmFragment {
  id: number;
  x: number;
  y: number;
  taken: boolean;
  hint: string;
}

export interface RealmShrine {
  id: number;
  x: number;
  y: number;
  active: boolean;
  name: string;
}

export interface RealmBeacon {
  id: number;
  x: number;
  y: number;
  color: PaintColor;
  lit: boolean;
}

export interface RealmZone {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'updraft' | 'bubbles';
  force: number;
}

export interface RealmSunflower {
  id: number;
  x: number;
  y: number;
}

export type RealmProjectileKind = 'paint' | 'pulse' | 'spark' | 'shockwave' | 'boss_orb';

export interface RealmProjectile {
  id: number;
  kind: RealmProjectileKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: PaintColor;
  life: number;
  owner: 'player' | 'enemy';
}

export interface RealmParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
}

export interface RealmFloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

export interface RealmUpgrades {
  doubleJump: boolean;
  diamondDrill: boolean;
  paintOrange: boolean;
  paintGreen: boolean;
  oxygenTank: boolean;
  magnetBoots: boolean;
}

export interface RealmPlayer {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: number;
  onGround: boolean;
  coyote: number;
  jumpBuffer: number;
  airJumps: number;
  jumpRising: boolean;
  hp: number;
  maxHp: number;
  invuln: number;
  climbing: boolean;
  swimming: boolean;
  gliding: boolean;
  stuck: 'none' | 'wall_left' | 'wall_right' | 'ceiling';
  magnetCling: boolean;
  oxygen: number;
  maxOxygen: number;
  polarity: 1 | -1;
  polarityCooldown: number;
  paintColor: PaintColor;
  seeds: number;
  toolCooldown: number;
  drilling: number;
  dashTimer: number;
  dashCooldown: number;
  slamming: boolean;
  anim: number;
  lastSafeX: number;
  lastSafeY: number;
  deathTimer: number;
}

export interface RealmWorld {
  realm: RealmId;
  levelIndex: number;
  name: string;
  code: string;
  tileSize: number;
  cols: number;
  rows: number;
  tiles: Uint8Array;
  paint: Uint8Array;
  damage: Map<number, number>;
  explored: Uint8Array;
  exploredCols: number;
  exploredRows: number;
  exploredVersion: number;
  player: RealmPlayer;
  upgrades: RealmUpgrades;
  enemies: RealmEnemy[];
  guardian: RealmGuardian | null;
  pickups: RealmPickup[];
  fragments: RealmFragment[];
  fragmentsNeeded: number;
  relicsTotal: number;
  relicsCollected: number;
  shrines: RealmShrine[];
  beacons: RealmBeacon[];
  zones: RealmZone[];
  sunflowers: RealmSunflower[];
  projectiles: RealmProjectile[];
  particles: RealmParticle[];
  floatTexts: RealmFloatText[];
  portal: { x: number; y: number; open: boolean };
  respawnShrine: number;
  orbs: number;
  score: number;
  clock: number;
  dayLength: number;
  hasDayNight: boolean;
  isNight: boolean;
  cameraX: number;
  cameraY: number;
  shake: number;
  frame: number;
  hint: string;
  hintTimer: number;
  cleared: boolean;
  clearTimer: number;
  requestNext: boolean;
  prevJump: boolean;
  prevFire: boolean;
  prevSpin: boolean;
  prevUp: boolean;
  prevRun: boolean;
  nextId: number;
  tileVersion: number;
  deaths: number;
  backdropRow: Int16Array | null;
  returnHold: number;
  engineBackend: 'rust' | 'ts';
}

export interface RealmMeta {
  id: RealmId;
  code: string;
  name: string;
  tagline: string;
  guardianName: string;
  toolX: string;
  toolY: string;
  accent: string;
  bgmDay: BgmTrackId;
  bgmNight: BgmTrackId;
}

export const REALM_ORDER: RealmId[] = ['roots', 'ink', 'magnet'];

export const REALM_METAS: RealmMeta[] = [
  {
    id: 'roots',
    code: 'R-1',
    name: 'RAÍCES HONDAS',
    tagline: 'Excava cuevas con el taladro, planta enredaderas y vence al Topo Rey',
    guardianName: 'TOPO REY TALADRO',
    toolX: 'TALADRO',
    toolY: 'SEMILLA',
    accent: '#65a30d',
    bgmDay: 'exp_overworld',
    bgmNight: 'exp_cave',
  },
  {
    id: 'ink',
    code: 'R-2',
    name: 'ARCHIPIÉLAGO TINTA',
    tagline: 'Pinta el mundo (azul rebota, naranja acelera, verde trepa) vs Kraken',
    guardianName: 'KRAKEN CROMÁTICO',
    toolX: 'PINTAR',
    toolY: 'COLOR',
    accent: '#db2777',
    bgmDay: 'smw_athletic',
    bgmNight: 'smw_athletic',
  },
  {
    id: 'magnet',
    code: 'R-3',
    name: 'FOSA MAGNÉTICA',
    tagline: 'Vuela entre imanes, bucea por la fosa abisal y derrota al Leviatán',
    guardianName: 'NÚCLEO LEVIATÁN',
    toolX: 'PULSO',
    toolY: 'POLO',
    accent: '#2563eb',
    bgmDay: 'dim_core',
    bgmNight: 'dim_core',
  },
];

export const REALMS_TOTAL_LEVELS = REALM_METAS.length;

export interface RealmRecord {
  cleared: boolean;
  bestScore: number;
  bestTimeFrames: number | null;
  bestExploredPct: number;
  bestRelics: number;
}

export interface SaveProgress {
  highScore: number;
  totalOrbs: number;
  lastRealmIndex: number;
  realms: Record<number, RealmRecord>;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  controlScale: number;
  showCompass: boolean;
}
