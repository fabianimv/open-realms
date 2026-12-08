// ============================================================================
// REINOS ABIERTOS 3.0 — Tipos compartidos (vista del mundo que simula Rust)
// ============================================================================

export type RealmId = 'roots' | 'ink' | 'magnet' | 'storm' | 'clock' | 'music' | 'ice' | 'volcano' | 'mirror' | 'bubble' | 'lantern' | 'garden' | 'observatory' | 'workshop' | 'dunes' | 'dreams' | 'fireworks' | 'railway';

export const LOGICAL_HEIGHT = 360;
export const REALM_TILE = 32;
export const EXPLORE_CELL = 4;

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean; // ▲: trepar / conversar / comprar / apuntar
  down: boolean;
  jump: boolean; // A: Saltar / Nadar / Planear / Doble Salto
  run: boolean; // B: Correr / Dash
  fire: boolean; // X: Herramienta (Taladro / Tinta / Pulso / Gancho / Pausa) — y pescar
  spin: boolean; // Y: Semilla / Color / Polo / Ráfaga / Eco — mantener: volver al santuario
  build: boolean; // 🧱: colocar un bloque
}

export type BgmTrackId =
  | 'title'
  | 'roots_day'
  | 'roots_night'
  | 'caves'
  | 'ink'
  | 'sky'
  | 'magnet'
  | 'abyss'
  | 'storm'
  | 'clock'
  | 'symphony'
  | 'aurora'
  | 'forge'
  | 'mirror'
  | 'bubble'
  | 'lantern'
  | 'garden'
  | 'observatory'
  | 'workshop'
  | 'dunes'
  | 'dreams'
  | 'fireworks'
  | 'railway'
  | 'power'
  | 'boss';

export const ALL_BGM: BgmTrackId[] = [
  'title',
  'roots_day',
  'roots_night',
  'caves',
  'ink',
  'sky',
  'magnet',
  'abyss',
  'storm',
  'clock',
  'symphony',
  'aurora',
  'forge',
  'mirror',
  'bubble',
  'lantern',
  'garden',
  'observatory',
  'workshop',
  'dunes',
  'dreams',
  'fireworks',
  'railway',
  'power',
  'boss',
];

export const ALL_SFX = [
  'achievement',
  'arena_wave',
  'beat_flip',
  'bestiary',
  'bell',
  'bite',
  'boss_defeat',
  'boss_hit',
  'boss_roar',
  'boss_shot',
  'bounce',
  'brazier',
  'break_block',
  'bubble_blow',
  'bubble_pop',
  'bubble_trap',
  'build',
  'bump',
  'buy',
  'cape_spin',
  'cast',
  'catch',
  'chase_growl',
  'checkpoint',
  'chest',
  'chord',
  'clock',
  'coin',
  'combo',
  'crumble',
  'cuckoo',
  'cymbal',
  'die',
  'drill',
  'drum',
  'echo',
  'echo_open',
  'astro_throw',
  'beetle_flip',
  'comet_fall',
  'comet_shards',
  'crunch',
  'farol_hang',
  'farol_out',
  'farol_throw',
  'flame',
  'flash',
  'float',
  'fragment',
  'freeze',
  'giant_warn',
  'grav_flip',
  'grav_pad',
  'monarch_crash',
  'monarch_swoop',
  'paper_creak',
  'paper_dart',
  'paper_fold',
  'paper_paste',
  'paper_snip',
  'beetle_roll',
  'quicksand',
  'sand_dig',
  'sand_pour',
  'sand_whoosh',
  'scorpion_burst',
  'scorpion_stuck',
  'vulture_cry',
  'alarm',
  'bloom',
  'clock_ring',
  'doze',
  'launch',
  'lullaby',
  'nightmare_orb',
  'pillow',
  'yawn',
  'fw_spark',
  'fuse_hiss',
  'crate_boom',
  'mortar_boom',
  'rocket_launch',
  'rocket_bloom',
  'phoenix_cry',
  'phoenix_fall',
  'cart_board',
  'cart_exit',
  'cart_bump',
  'cart_crash',
  'cart_ram',
  'rail_lay',
  'switch_flip',
  'switch_launch',
  'coal_smash',
  'express_whistle',
  'express_brake',
  'express_crash',
  'grow',
  'gargoyle',
  'gate_close',
  'gate_open',
  'gem',
  'glass',
  'goal_locked',
  'gong',
  'gravity_flip',
  'grow',
  'gust',
  'hawk',
  'heart',
  'hook',
  'ice_shot',
  'icicle',
  'jump',
  'kick',
  'land',
  'light',
  'lumen',
  'magnet_launch',
  'melt',
  'menu_select',
  'metronome',
  'mirror',
  'note',
  'one_up',
  'owl_dazzle',
  'owl_hoot',
  'paint',
  'shrink',
  'star_flip',
  'meteor_break',
  'trample',
  'piano_0',
  'piano_1',
  'piano_2',
  'piano_3',
  'piano_4',
  'piano_5',
  'piano_6',
  'piano_7',
  'portal',
  'power_down',
  'power_star',
  'powerup',
  'powerup_collect',
  'quest',
  'ring',
  'secret',
  'seed_spit',
  'slam',
  'snow_throw',
  'spin_jump',
  'splash',
  'splat',
  'spring',
  'stage_clear',
  'star',
  'stomp',
  'swim',
  'switch_toggle',
  'talk',
  'thunder',
  'thunder_warn',
  'tick',
  'time_resume',
  'time_stop',
  'treasure',
  'vault_open',
  'vent',
  'wall_jump',
  'wardrobe',
  'warp',
  'wrench_throw',
  'zap',
] as const;
export type SfxId = (typeof ALL_SFX)[number];

export type HapticKind = 'tick' | 'light' | 'medium' | 'heavy' | 'rigid' | 'success' | 'warning' | 'error';

export type GameEvent =
  | { type: 'sfx'; id: SfxId }
  | { type: 'haptic'; kind: HapticKind }
  /** 3.19: un enemigo cayó (Bestiario) */
  | { type: 'kill'; kind: EnemyKind; golden: boolean }
  | {
      type: 'realm_cleared';
      realmIndex: number;
      score: number;
      orbs: number;
      relics: number;
      exploredPct: number;
      timeFrames: number;
      secrets: number;
      chests: number;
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
  MUSHROOM: 20,
  CRACKED: 21,
  LEAVES: 22,
  SAND: 23,
  BRICK: 24,
  GLASS: 25,
  PIPE: 26,
  KELP: 27,
  BUILT: 28,
  ANCHOR: 29,
  MARBLE: 30,
  CLOUD_SEA: 31,
  CRUMBLE: 32,
  BRASS: 33,
  PLATE: 34,
  GATE: 35,
  GATE_OPEN: 36,
  BELT_R: 37,
  BELT_L: 38,
  BEAT_RED: 39,
  BEAT_RED_OFF: 40,
  BEAT_BLUE: 41,
  BEAT_BLUE_OFF: 42,
  DRUM: 43,
  // 44 libre (chr(48 + 44) sería la barra invertida en el JSON)
  PIANO: 45,
  BELL: 46,
  ICE: 47,
  SNOW: 48,
  FROZEN: 49,
  ICE_WALL: 50,
  BRAZIER: 51,
  LAVA: 52,
  /** Vetas (3.11): roca blanda que el Super Taladro, el pisotón y el dash rompen en todos los reinos */
  VEIN: 53,
  /** Veta de gemas (3.11): al romperla suelta orbes */
  GEM_VEIN: 54,
  /** Espejo de azogue (R-9): sólido; X / Y abren portales sobre su cara */
  MIRROR: 55,
  /** Jabón (R-10): sólido y resbaladizo */
  SOAP: 56,
  /** Burbujero (R-10): sólido; suelta pompas que suben */
  VENT: 57,
  /** Bloque de luz encendido (R-11): plataforma mientras un farol lo alumbra */
  LUMEN: 58,
  /** Bloque de luz apagado: contorno que se atraviesa */
  LUMEN_OFF: 59,
  /** Bloque de sombra (R-11): sólido en la oscuridad */
  UMBRA: 60,
  /** Bloque de sombra disuelto por la luz: se atraviesa */
  UMBRA_OFF: 61,
  /** Ratonera (R-12): sólida, salvo para el jugador diminuto */
  RATONERA: 62,
  /** Hoja (R-12): sólo aguanta al jugador diminuto */
  HOJA: 63,
  /** Galleta gigante (R-12): sólida; el gigante la hace migas */
  GALLETA: 64,
  /** Zarza (R-12): se atraviesa pero pincha; el gigante la aplasta */
  ZARZA: 65,
  /** Placa de gravedad (R-13): sólida; al pisarla te invierte la gravedad */
  GRAV_PAD: 66,
  /** Roca de meteorito (R-13): sólida; una caída muy fuerte la rompe */
  METEOR: 67,
  /** Cuarzo estelar (R-13): se atraviesa pero corta */
  QUARTZ: 68,
  /** Vidrio de cúpula (R-13): sólido y transparente */
  DOME: 69,
  /** Hoja de papel (R-14): sólida; las tijeras (X) la recortan y Y la pega */
  PAPER: 70,
  /** Cartón (R-14): sólido; las tijeras no lo cortan */
  CARDBOARD: 71,
  /** Pliegue (R-14): sólido; se dobla si te quedas parado encima */
  FOLD: 72,
  /** Pliegue doblado (R-14): se atraviesa; al rato se vuelve a estirar */
  FOLD_BENT: 73,
  /** Arena suelta (R-15): sólida; cae, se desliza y la pala (X) la cava */
  DUNE: 74,
  /** Arenas movedizas (R-15): te hunden despacio; salta para salir */
  QUICKSAND: 75,
  /** Arenisca (R-15): sólida; la pala no la cava */
  SANDSTONE: 76,
  /** Almohada (R-16): sólida; al caer encima rebotas más alto cuanto más alto caes */
  PILLOW: 77,
  /** Espinas de pesadilla (R-16): pinchan; la canción de cuna (X) las vuelve flores */
  NIGHTMARE: 78,
  /** Flor de sueño (R-16): plataforma que se cruza desde abajo (con ▼ bajas) */
  DREAM_FLOWER: 79,
  /** Nube de un bicho dormido (R-16): sólida mientras duerme */
  DOZE: 80,
  // 74 a 81: reservadas para R-15 y R-16
  /** Mecha (R-17): se pisa desde arriba; una chispa (X) la enciende y el fuego corre por ella */
  FUSE: 82,
  /** Mecha encendida (R-17): quema al tocarla y al rato se consume */
  FUSE_LIT: 83,
  /** Caja de pólvora (R-17): estalla con el fuego y revienta a sus vecinas */
  POWDER: 84,
  /** Mortero (R-17): dispara cuando le llega el fuego; si estás encima, te lanza */
  MORTAR: 85,
  /** Brasa de cohete (R-17): plataforma de la palmera (Y) que se apaga sola */
  EMBER: 86,
  /** Lona de carpa (R-17): sólida, a rayas */
  TENT: 87,
  /** Riel (R-18): se pisa desde arriba; sobre él, Y te sube a la vagoneta */
  RAIL: 88,
  /** Aguja recta (R-18): X la pone en subida */
  SWITCH: 89,
  /** Aguja en subida (R-18): lanza la vagoneta (y descarrila al Expreso) */
  SWITCH_UP: 90,
  /** Tope (R-18): sólido; la vagoneta rebota */
  BUMPER: 91,
  /** Carbón (R-18): sólo lo rompe la vagoneta lanzada */
  COAL: 92,
  /** Riel tendido (R-18): el que tiendes tú con X */
  LAID_RAIL: 93,
  /** Caballete (R-18): andamio de madera bajo los viaductos; se atraviesa */
  TRESTLE: 94,
} as const;
export const TILE_COUNT = 95;

export function isSolidTile(t: number): boolean {
  return !(
    t === T.AIR ||
    t === T.VINE ||
    t === T.WATER ||
    t === T.KELP ||
    t === T.CLOUD ||
    t === T.PLANK ||
    t === T.NIGHT_PLAT ||
    t === T.SPIKES ||
    t === T.INK_SEA ||
    t === T.LAVA ||
    t === T.LEAVES ||
    t === T.ANCHOR ||
    t === T.CLOUD_SEA ||
    t === T.GATE_OPEN ||
    t === T.BEAT_RED_OFF ||
    t === T.BEAT_BLUE_OFF ||
    t === T.LUMEN ||
    t === T.LUMEN_OFF ||
    t === T.UMBRA_OFF ||
    t === T.HOJA ||
    t === T.ZARZA ||
    t === T.QUARTZ ||
    t === T.FOLD_BENT ||
    t === T.QUICKSAND ||
    t === T.DREAM_FLOWER ||
    t === T.FUSE ||
    t === T.FUSE_LIT ||
    t === T.EMBER ||
    t === T.RAIL ||
    t === T.SWITCH ||
    t === T.SWITCH_UP ||
    t === T.LAID_RAIL ||
    t === T.TRESTLE
  );
}

export const PAINT = { NONE: 0, BLUE: 1, ORANGE: 2, GREEN: 3 } as const;
export type PaintColor = 1 | 2 | 3;

/** Colores de efectos (mismo orden que `fxc` en Rust). */
export const FX_COLORS = [
  '#ffffff',
  '#fde047',
  '#facc15',
  '#f87171',
  '#60a5fa',
  '#38bdf8',
  '#4ade80',
  '#f97316',
  '#a16207',
  '#8b5a2b',
  '#9ca3af',
  '#c084fc',
  '#f472b6',
  '#67e8f9',
  '#3b82f6',
  '#22c55e',
  '#fef9c3',
  '#bbf7d0',
  '#e0f2fe',
  '#e879f9',
];

export const FX_KIND = { BURST: 0, SPARKLE: 1, DUST: 2, SPLASH: 3, RING: 4, DEBRIS: 5 } as const;

export type EnemyKind =
  | 'mole'
  | 'shade'
  | 'gull'
  | 'eraser'
  | 'jelly'
  | 'crab'
  | 'drone'
  | 'bat'
  | 'beetle'
  | 'puffer'
  | 'inkling'
  | 'chomper'
  | 'ink_shark'
  | 'eel'
  | 'turret'
  | 'gargoyle'
  | 'storm_cloud'
  | 'pendulum'
  | 'cuckoo'
  | 'windup'
  | 'note_hopper'
  | 'cymbal'
  | 'penguin'
  | 'snowman'
  | 'icicle'
  | 'salamander'
  | 'mimic'
  | 'prism'
  | 'urchin'
  | 'bubble_fish'
  | 'moth'
  | 'shadeling'
  | 'ant'
  | 'ladybug'
  | 'snail'
  | 'selenite'
  | 'orbiter'
  | 'meteorin'
  | 'paper_crane'
  | 'paper_frog'
  | 'paper_plane'
  | 'sand_fish'
  | 'roller_beetle'
  | 'vulture'
  | 'dream_sheep'
  | 'nightmare'
  | 'alarm_clock'
  | 'firecracker'
  | 'spark_sprite'
  | 'pinwheel'
  | 'rail_runner'
  | 'coal_imp'
  | 'smoke_puff'
  | 'hawk';

export type GuardianKind = 'king_mole' | 'chroma_kraken' | 'magnet_leviathan' | 'storm_titan' | 'clock_master' | 'maestro' | 'yeti' | 'magma_colossus' | 'glass_harlequin' | 'foam_whale' | 'eclipse_owl' | 'armored_beetle' | 'wandering_comet' | 'paper_monarch' | 'hourglass_scorpion' | 'insomniac' | 'powder_phoenix' | 'iron_express';

export type PickupKind =
  | 'orb'
  | 'big_orb'
  | 'heart'
  | 'seed'
  | 'relic'
  | 'heart_container'
  | 'up_double_jump'
  | 'up_diamond_drill'
  | 'up_vine_burst'
  | 'up_turbo_drill'
  | 'up_paint_orange'
  | 'up_paint_green'
  | 'up_oxygen'
  | 'up_magnet_boots'
  | 'up_long_hook'
  | 'up_double_gust'
  | 'block_crate'
  | 'quest_item'
  | 'super_star';

export type NpcKind = 'elder' | 'kid' | 'merchant' | 'sailor' | 'robot' | 'sage' | 'miner';

export type DecorKind =
  | 'house_a'
  | 'house_b'
  | 'lamp'
  | 'sign'
  | 'fence'
  | 'crate'
  | 'barrel'
  | 'bush'
  | 'big_tree'
  | 'crane'
  | 'chimney'
  | 'lighthouse'
  | 'mast'
  | 'statue'
  | 'rock'
  | 'flowers'
  | 'tent'
  | 'pillar'
  | 'anchor'
  | 'antenna'
  | 'clock'
  | 'gear'
  | 'organ'
  | 'harp'
  | 'igloo'
  | 'snow_pine'
  | 'anvil'
  | 'furnace'
  | 'tub'
  | 'wand'
  | 'lantern_arch'
  | 'owl_totem'
  | 'watering_can'
  | 'flower_pot'
  | 'thimble'
  | 'telescope'
  | 'orrery'
  | 'moon_rock'
  | 'giant_scissors'
  | 'pencils'
  | 'paper_boat'
  | 'palm'
  | 'cactus'
  | 'hourglass'
  | 'bed'
  | 'toy_blocks'
  | 'night_lamp'
  | 'carousel'
  | 'fair_stall'
  | 'rocket_rack'
  | 'signal_post'
  | 'water_tower'
  | 'coal_wagon';

export type ProjectileKind = 'paint' | 'pulse' | 'shockwave' | 'boss_orb' | 'rock' | 'star' | 'bolt' | 'seed' | 'gear' | 'note' | 'ice' | 'snowball' | 'magma' | 'light' | 'foam' | 'feather' | 'shard' | 'paper_dart' | 'sand_clump' | 'stinger' | 'nightmare_orb' | 'ember' | 'coal';

export interface PlayerView {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  facing: number;
  onGround: boolean;
  hp: number;
  maxHp: number;
  invuln: number;
  /** Fotogramas restantes de Estrella Prisma (invencible) */
  starTimer: number;
  climbing: boolean;
  swimming: boolean;
  gliding: boolean;
  stuck: 'none' | 'wall_left' | 'wall_right' | 'ceiling';
  oxygen: number;
  maxOxygen: number;
  polarity: number;
  paintColor: PaintColor;
  seeds: number;
  maxSeeds: number;
  drilling: number;
  shooting: number;
  dashTimer: number;
  dashCooldown: number;
  slamming: boolean;
  /** Super Taladro hacia arriba (3.8): fotogramas restantes */
  drillUp: number;
  anim: number;
  landTimer: number;
  deathTimer: number;
  blocks: number;
  maxBlocks: number;
  hooked: boolean;
  hookX: number;
  hookY: number;
  gusts: number;
}

export interface UpgradesView {
  doubleJump: boolean;
  diamondDrill: boolean;
  paintOrange: boolean;
  paintGreen: boolean;
  oxygenTank: boolean;
  magnetBoots: boolean;
  treasureMap: boolean;
  orbMagnet: boolean;
  dashTurbo: boolean;
  rapidInk: boolean;
  pulseAmp: boolean;
  longHook: boolean;
  doubleGust: boolean;
  /** Enredadera Relámpago (3.9, R-1): Y hace brotar 3 enredaderas */
  vineBurst: boolean;
  /** Broca Ancha (3.11): el Super Taladro y el pisotón abren 5 de ancho, el dash 3 de alto */
  wideDrill: boolean;
  /** Detector de Vetas (3.11): las vetas brillan y las de gemas dan el doble */
  veinSense: boolean;
  /** Turbotaladro (3.11): dos Super Taladros por salto */
  turboDrill: boolean;
}

export interface GuardianView {
  kind: GuardianKind;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  maxHp: number;
  active: boolean;
  defeated: boolean;
  phase: number;
  state: number;
  hurtTimer: number;
  polarity: number;
  neededColor: PaintColor;
  onGround: boolean;
  stun: number;
  /** 3.15: velocidad horizontal (el Escarabajo mira hacia donde embiste) */
  vx?: number;
}

export interface EnemyView {
  idx: number;
  kind: EnemyKind;
  x: number;
  y: number;
  w: number;
  h: number;
  dir: number;
  hurt: number;
  state: number;
  tick: number;
  /** Enemigo dorado (3.6): aguanta un golpe más y suelta +10 orbes */
  golden: boolean;
}

export interface PickupView {
  id: number;
  kind: PickupKind;
  x: number;
  y: number;
  bob: number;
  taken: boolean;
}

export interface ShrineView {
  id: number;
  x: number;
  y: number;
  active: boolean;
  name: string;
}

export interface FragmentView {
  id: number;
  x: number;
  y: number;
  hint: string;
  taken: boolean;
}

export interface BeaconView {
  id: number;
  x: number;
  y: number;
  color: PaintColor;
  lit: boolean;
}

export interface ZoneView {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'updraft' | 'bubbles' | 'storm';
}

export interface RodView {
  x: number;
  y: number;
  arena: boolean;
  charged: boolean;
  glow: number;
}

export interface StrikeView {
  x: number;
  top: number;
  bottom: number;
  warn: number;
  hit: number;
  fromBoss: boolean;
}

export interface FishingSpotView {
  x: number;
  y: number;
  bobX: number;
  bobY: number;
}

export interface ChestView {
  x: number;
  y: number;
  hidden: boolean;
  heart: boolean;
  opened: boolean;
}

export interface ShopItemView {
  kind: string;
  label: string;
  price: number;
}

export interface NpcView {
  kind: NpcKind;
  name: string;
  x: number;
  y: number;
  lines: string[];
  shop: ShopItemView[];
  line: number;
  soldMask: number;
}

export interface TrialView {
  name: string;
  x: number;
  y: number;
  time: number;
  rings: Array<[number, number]>;
  done: boolean;
}

/** Desafío de Combate (3.7): tótem que lanza 3 oleadas de enemigos */
export interface BrawlView {
  name: string;
  x: number;
  y: number;
  /** Ya lo superaste alguna vez en este reino */
  won: boolean;
}

export interface SecretView {
  x: number;
  y: number;
  w: number;
  h: number;
  found: boolean;
}

export interface DecorView {
  kind: DecorKind;
  x: number;
  y: number;
}

export interface ProjectileView {
  id: number;
  kind: ProjectileKind;
  x: number;
  y: number;
  color: number;
  life: number;
  maxLife: number;
  radius: number;
  vx: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  shape: 0 | 1 | 2; // 0 cuadrado, 1 destello, 2 anillo
}

export interface FloatText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

/** R-9: portal sobre la cara de un espejo: casilla (c, r) y normal (nx, ny) hacia el lado libre */
export type MirrorPortalView = [number, number, number, number];

/** R-11: farol [id, x, y, apoyo (0 en el aire, 1 en el suelo, 2 colgado de una pared)] */
export type FarolView = [number, number, number, number];
/** R-13: estrella fugaz lanzada con Y: [id, x, y, vx, vy] */
export type AstroStarView = [number, number, number, number, number];
/** R-16: nota de la canción de cuna [id, x, y] */
export type LullabyView = [number, number, number];
/** R-16: bicho dormido [índice del enemigo, col, fila de su nube (-1 sin nube), fotogramas que le quedan] */
export type SleeperView = [number, number, number, number];
/** R-17: chispa (tipo 0) o cohete (tipo 1) en vuelo: [id, tipo, x, y, vx, vy] */
export type FwShotView = [number, number, number, number, number, number];
/** R-11: radio de la luz de un farol y del destello (px), como en `sim/lantern.rs` */
export const LIGHT_RADIUS = 3.5 * 32;

/** R-10: tipos de pompa (ver `pompa` en types.rs) */
export const POMPA = { SHOT: 0, TRAP: 1, VENT: 2, HOSTILE: 3 } as const;
/** R-10: pompa [id, tipo, x, y, radio, vida, índice del enemigo atrapado o -1] */
export type PompaView = [number, number, number, number, number, number, number];

export interface QuestView {
  npc: number;
  item: string;
  offer: string;
  waiting: string;
  thanks: string;
}

export interface RealmView {
  realm: RealmId;
  levelIndex: number;
  name: string;
  code: string;
  cols: number;
  rows: number;
  tiles: Uint8Array;
  /** Casillas originales del mapa, solo si se cargó una partida (para el fondo) */
  baseTiles?: Uint8Array;
  paint: Uint8Array;
  surface: Int16Array;
  waterRow: number;
  dayLength: number;
  hasDayNight: boolean;
  explored: Uint8Array;
  exploredCols: number;
  exploredRows: number;
  exploredVersion: number;
  tileVersion: number;
  shrines: ShrineView[];
  fragments: FragmentView[];
  beacons: BeaconView[];
  zones: ZoneView[];
  sunflowers: Array<{ x: number; y: number }>;
  pickups: PickupView[];
  chests: ChestView[];
  npcs: NpcView[];
  trials: TrialView[];
  brawls: BrawlView[];
  /** Desafíos de Combate superados en este reino (cuenta repeticiones) */
  brawlWins: number;
  secrets: SecretView[];
  decor: DecorView[];
  portal: { x: number; y: number; open: boolean };
  fragmentsNeeded: number;
  relicsTotal: number;
  guardianName: string;
  frame: number;
  clock: number;
  isNight: boolean;
  cameraX: number;
  cameraY: number;
  shake: number;
  orbs: number;
  score: number;
  relics: number;
  secretsFound: number;
  chestsOpened: number;
  respawnShrine: number;
  cleared: boolean;
  clearTimer: number;
  requestNext: boolean;
  returnHold: number;
  hint: string;
  hintTimer: number;
  music: BgmTrackId;
  combo: number;
  talk: number;
  quest: QuestView | null;
  questState: number;
  blocksPlaced: number;
  rods: RodView[];
  strikes: StrikeView[];
  fishingSpots: FishingSpotView[];
  /** [lugar, estado (1 espera, 2 ¡pica!, 3 captura), fotogramas] */
  fishing: [number, number, number] | null;
  lastCatch: string;
  fishCaught: number;
  goldenFish: number;
  starsCaught: number;
  hooksUsed: number;
  /** R-5: tiempo detenido / recarga, eco [x, y, vida], destino del eco y placas pisadas */
  timeFreeze: number;
  freezeCool: number;
  echoCool: number;
  echo: [number, number, number] | null;
  rewindTo: [number, number] | null;
  platesDown: number[];
  freezesUsed: number;
  echoesUsed: number;
  echoOpens: number;
  /** R-6: fase del compás (0 rojos / 1 azules), reloj del compás (0..120) y recarga del metrónomo */
  beatPhase: number;
  beatTimer: number;
  metroCool: number;
  /** Campanas planas: [c, r, vibrando, arena(0/1), sonó(0/1), ...] */
  bells: number[];
  bellsRung: number;
  bellsTotal: number;
  pianoNotes: number;
  metroUsed: number;
  /** R-7: casillas congeladas, llamaradas y frío acumulado en el agua helada */
  frozenMade: number;
  flamesUsed: number;
  /** R-8: erupciones (Y) y veces que derribaste al Coloso de Magma */
  eruptions: number;
  knockdowns: number;
  /** R-9: portales Sol (X) y Luna (Y): [c, r, nx, ny] del espejo, o null */
  mirrors: [MirrorPortalView | null, MirrorPortalView | null];
  /** R-9: guía de puntería [x0, y0, x1, y1] cuando X / Y abrirían un espejo */
  mirrorGuide: [number, number, number, number] | null;
  /** R-9: espejos abiertos, viajes por ellos y rayos de luz devueltos */
  mirrorsMade: number;
  warps: number;
  reflects: number;
  /** R-10: pompas cerca de la cámara */
  pompas: PompaView[];
  /** R-10: burbuja que te envuelve (fotogramas), si es la del Pez Pompero y si ya la usaste en este salto */
  floatTimer: number;
  floatForced: boolean;
  floatSpent: boolean;
  /** R-10: id de la pompa en la que vas montado, o -1 */
  riding: number;
  /** R-10: pompas sopladas, enemigos atrapados, pompas reventadas, viajes y burbujas */
  pompasBlown: number;
  traps: number;
  pops: number;
  rides: number;
  floats: number;
  /** R-11: faroles encendidos y destello (fotogramas, enfriamiento y si ya se usó en este salto) */
  faroles: FarolView[];
  flashTimer: number;
  flashCool: number;
  flashSpent: boolean;
  /** R-11: faroles lanzados, destellos, sombríos derrotados y faroles que apagaron las polillas */
  farolesThrown: number;
  flashes: number;
  shadesLit: number;
  farolesLost: number;
  /** 3.16: gong de la revancha (centro y suelo; 0 si no hay), revancha en curso,
   *  revanchas ganadas en este reino, tiempo de la actual y mejor tiempo (fotogramas) */
  gongX: number;
  gongY: number;
  fury: boolean;
  furyWins: number;
  furyTime: number;
  furyBest: number;
  /** R-12: tamaño (-1 diminuto, 0 normal, 1 gigante), tiempo de gigante y enfriamiento */
  sizeState: number;
  giantTimer: number;
  giantCool: number;
  /** R-12: veces encogido y gigante, galletas rotas y cosas aplastadas siendo gigante */
  shrinks: number;
  grows: number;
  cookiesBroken: number;
  giantCrushes: number;
  /** R-13: gravedad invertida, X lista, tiempo cayendo hacia arriba y enfriamiento de la estrella */
  gravInv: boolean;
  gravReady: boolean;
  gravAir: number;
  astroCool: number;
  /** R-13: estrellas fugaces en vuelo */
  astroStars: AstroStarView[];
  /** R-13: giros de gravedad, estrellas lanzadas, enemigos volteados y rocas de meteorito rotas */
  gravFlips: number;
  starsThrown: number;
  enemiesFlipped: number;
  meteorsBroken: number;
  /** R-14: hojas que llevas (0 a 3), enfriamiento de las tijeras y del pegamento y
   * fotogramas parado sobre un pliegue */
  paperCarry: number;
  snipCool: number;
  pasteCool: number;
  foldPress: number;
  /** R-14: hojas recortadas y pegadas, origamis recortados y choques de la Grulla Monarca */
  papersCut: number;
  papersPasted: number;
  origamiCut: number;
  monarchCrashes: number;
  /** R-15: puñados de arena que llevas (0 a 5), enfriamiento de la pala y de verter, y
   * fotogramas con la cabeza bajo las arenas movedizas */
  sandCarry: number;
  digCool: number;
  pourCool: number;
  quickSink: number;
  /** R-15: arena cavada y vertida, bichos enterrados y atascos del Escorpión del Reloj */
  sandDug: number;
  sandPoured: number;
  sandBuried: number;
  scorpionStucks: number;
  /** R-16: enfriamiento de la canción de cuna (X) y del despertador (Y), notas en vuelo y bichos dormidos */
  lullabyCool: number;
  alarmCool: number;
  lullabies: LullabyView[];
  sleepers: SleeperView[];
  /** R-16: bichos dormidos, espinas vueltas flores, despegues, sustos al Insomne y rebotes en almohadas */
  dreamSleeps: number;
  dreamFlowers: number;
  dreamLaunches: number;
  insomniacScares: number;
  pillowBounces: number;
  /** R-17: enfriamiento de la chispa y del cohete, chispas y cohetes en vuelo,
   * brasas que ya se apagan ([col, fila, col, fila, ...]) y torre del Fénix */
  sparkCool: number;
  rocketCool: number;
  fwShots: FwShotView[];
  embersFading: number[];
  phoenixPerch: number;
  /** R-17: mechas encendidas, cajas de pólvora, vuelos en mortero, cohetes y derribos del Fénix */
  fusesLit: number;
  powderBlown: number;
  mortarLaunches: number;
  rocketsFired: number;
  phoenixFalls: number;
  /** R-18: vas en vagoneta y hacia dónde corre, enfriamiento del riel,
   * rieles tendidos, el más viejo ([col, fila]) y hacia dónde embiste el Expreso */
  cartOn: number;
  cartDir: number;
  railCool: number;
  railsOut: number;
  railOldest: number[];
  expressDir: number;
  /** R-18: viajes en vagoneta, rieles tendidos, saltos de aguja, carbón roto,
   * bichos arrollados y descarrilamientos del Expreso */
  cartRides: number;
  railsLaid: number;
  switchJumps: number;
  coalSmashed: number;
  cartRams: number;
  expressDerails: number;
  /** 3.11: vetas y vetas de gemas rotas en este reino */
  veinsBroken: number;
  gemsBroken: number;
  cold: number;
  /** 3.6: enemigos arrollados con la Estrella Prisma y dorados derrotados */
  starKills: number;
  goldenKills: number;
  drillBreaks: number;
  /** Fotogramas restantes del cartel de entrada (sólo cliente) */
  introTimer: number;
  player: PlayerView;
  upgrades: UpgradesView;
  guardian: GuardianView | null;
  enemies: EnemyView[];
  projectiles: ProjectileView[];
  activeTrial: { idx: number; timer: number; mask: number } | null;
  activeBrawl: { idx: number; wave: number; timer: number; left: number; pause: number } | null;
  particles: Particle[];
  floatTexts: FloatText[];
  engineBackend: 'native' | 'js';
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
}

export const REALM_METAS: RealmMeta[] = [
  {
    id: 'roots',
    code: 'R-1',
    name: 'RAÍCES HONDAS',
    tagline: 'Aldea, árbol gigante, cuevas de cristal, laberinto y el Topo Rey',
    guardianName: 'TOPO REY TALADRO',
    toolX: 'TALADRO',
    toolY: 'SEMILLA',
    accent: '#65a30d',
  },
  {
    id: 'ink',
    code: 'R-2',
    name: 'ARCHIPIÉLAGO TINTA',
    tagline: 'Puerto, barco hundido, islas del cielo y el Kraken Cromático',
    guardianName: 'KRAKEN CROMÁTICO',
    toolX: 'TINTA',
    toolY: 'COLOR',
    accent: '#db2777',
  },
  {
    id: 'magnet',
    code: 'R-3',
    name: 'FOSA MAGNÉTICA',
    tagline: 'Muelles, fábrica, laboratorio hundido y el Núcleo Leviatán',
    guardianName: 'NÚCLEO LEVIATÁN',
    toolX: 'PULSO',
    toolY: 'POLO',
    accent: '#2563eb',
  },
  {
    id: 'storm',
    code: 'R-4',
    name: 'CUMBRES DEL TRUENO',
    tagline: 'Islas en las nubes, torres de rayos, jardín colgante y el Titán del Trueno',
    guardianName: 'TITÁN DEL TRUENO',
    toolX: 'GANCHO',
    toolY: 'RÁFAGA',
    accent: '#7c3aed',
  },
  {
    id: 'clock',
    code: 'R-5',
    name: 'RELOJERÍA ETERNA',
    tagline: 'Detén el tiempo, trabaja con tu eco del pasado y vence al Gran Relojero',
    guardianName: 'GRAN RELOJERO',
    toolX: 'PAUSA',
    toolY: 'ECO',
    accent: '#d97706',
  },
  {
    id: 'music',
    code: 'R-6',
    name: 'SINFONÍA CELESTE',
    tagline: 'Los bloques cambian con cada compás: tambores, piano gigante y el Maestro Sinfónico',
    guardianName: 'MAESTRO SINFÓNICO',
    toolX: 'NOTA',
    toolY: 'COMPÁS',
    accent: '#ec4899',
  },
  {
    id: 'ice',
    code: 'R-7',
    name: 'GLACIAR AURORA',
    tagline: 'Hielo que resbala: congela el agua, derrite muros con fuego y enfrenta al Yeti Glacial',
    guardianName: 'YETI GLACIAL',
    toolX: 'HIELO',
    toolY: 'FUEGO',
    accent: '#0ea5e9',
  },
  {
    id: 'volcano',
    code: 'R-8',
    name: 'FORJA DE MAGMA',
    tagline: 'Ríos de lava: lanza magma, despega con la Erupción y derriba al Coloso de Magma',
    guardianName: 'COLOSO DE MAGMA',
    toolX: 'MAGMA',
    toolY: 'ERUPCIÓN',
    accent: '#ea580c',
  },
  {
    id: 'mirror',
    code: 'R-9',
    name: 'PALACIO DE LOS ESPEJOS',
    tagline: 'Abre portales sobre el azogue: entra por un espejo, sal por otro y devuélvele la luz al Arlequín',
    guardianName: 'ARLEQUÍN DE CRISTAL',
    toolX: 'SOL',
    toolY: 'LUNA',
    accent: '#8b5cf6',
  },
  {
    id: 'bubble',
    code: 'R-10',
    name: 'LAGUNA DE POMPAS',
    tagline: 'Encierra enemigos en pompas, súbete encima y pisa el lomo de la Ballena de Espuma',
    guardianName: 'BALLENA DE ESPUMA',
    toolX: 'POMPA',
    toolY: 'BURBUJA',
    accent: '#ec4899',
  },
  {
    id: 'lantern',
    code: 'R-11',
    name: 'BOSQUE DE FAROLES',
    tagline: 'Lanza faroles: su luz hace aparecer puentes y disuelve los muros de sombra',
    guardianName: 'BÚHO ECLIPSE',
    toolX: 'FAROL',
    toolY: 'DESTELLO',
    accent: '#f59e0b',
  },
  {
    id: 'garden',
    code: 'R-12',
    name: 'JARDÍN DEL GIGANTE',
    tagline: 'Encógete para pasar por las ratoneras o hazte gigante para romper galletas',
    guardianName: 'ESCARABAJO ACORAZADO',
    toolX: 'ENCOGER',
    toolY: 'GIGANTE',
    accent: '#22c55e',
  },
  {
    id: 'observatory',
    code: 'R-13',
    name: 'OBSERVATORIO INVERTIDO',
    tagline: 'Invierte tu gravedad para caminar por el techo y voltea a tus enemigos con estrellas fugaces',
    guardianName: 'COMETA ERRANTE',
    toolX: 'GRAVEDAD',
    toolY: 'ESTRELLA',
    accent: '#818cf8',
  },
  {
    id: 'workshop',
    code: 'R-14',
    name: 'TALLER DE PAPEL',
    tagline: 'Recorta hojas de papel con tus tijeras y pégalas para hacer muros, puentes y escalones',
    guardianName: 'GRULLA MONARCA',
    toolX: 'TIJERAS',
    toolY: 'PEGAR',
    accent: '#f472b6',
  },
  {
    id: 'dunes',
    code: 'R-15',
    name: 'DUNAS DEL RELOJ DE ARENA',
    tagline: 'Cava arena suelta con tu pala y viértela para hacer rampas, rellenar arenas movedizas y enterrar bichos',
    guardianName: 'ESCORPIÓN DEL RELOJ',
    toolX: 'PALA',
    toolY: 'VERTER',
    accent: '#f59e0b',
  },
  {
    id: 'dreams',
    code: 'R-16',
    name: 'VALLE DE LOS SUEÑOS',
    tagline: 'Canta canciones de cuna para dormir bichos sobre nubes, despiértalos para salir volando y rebota en almohadas',
    guardianName: 'EL INSOMNE',
    toolX: 'CANCIÓN',
    toolY: 'DESPERTADOR',
    accent: '#a78bfa',
  },
  {
    id: 'fireworks',
    code: 'R-17',
    name: 'FERIA DE FUEGOS',
    tagline: 'Enciende mechas con tu chispa: el fuego corre, la pólvora estalla y los morteros te lanzan al cielo',
    guardianName: 'FÉNIX DE PÓLVORA',
    toolX: 'CHISPA',
    toolY: 'COHETE',
    accent: '#fb923c',
  },
  {
    id: 'railway',
    code: 'R-18',
    name: 'RIELES DEL EXPRESO',
    tagline: 'Sube a la vagoneta y corre por los rieles: tiende vías sobre los barrancos y salta de aguja en aguja',
    guardianName: 'EXPRESO DE HIERRO',
    toolX: 'RIEL',
    toolY: 'VAGONETA',
    accent: '#38bdf8',
  },
];

export const REALM_COUNT = REALM_METAS.length;

export interface RealmRecord {
  cleared: boolean;
  bestScore: number;
  bestTimeFrames: number | null;
  bestExploredPct: number;
  bestRelics: number;
  bestSecrets: number;
  /** Mejor medalla del reino: 0 ninguna, 1 bronce, 2 plata, 3 oro */
  medal: number;
  /** 3.16: trofeo de furia (ganaste la revancha del guardián) */
  fury?: boolean;
}

export interface PlayerStats {
  chests: number;
  blocks: number;
  buys: number;
  quests: number;
  bosses: number;
  rings: number;
  fish: number;
  goldenFish: number;
  stars: number;
  hooks: number;
  freezes: number;
  echoOpens: number;
  pianoNotes: number;
  frozen: number;
  eruptions: number;
  starKills: number;
  goldenKills: number;
  brawls: number;
  drills: number;
  /** 3.11: vetas y vetas de gemas rotas (opcionales en partidas viejas) */
  veins: number;
  gems: number;
  /** 3.12: espejos cruzados y rayos reflejados en R-9 */
  warps: number;
  reflects: number;
  /** 3.13: enemigos atrapados en pompas y viajes en pompa en R-10 */
  traps: number;
  rides: number;
  /** 3.14: faroles lanzados y sombríos derrotados en R-11 */
  faroles: number;
  shades: number;
  /** 3.15: galletas rotas y cosas aplastadas siendo gigante en R-12 */
  cookies: number;
  crushes: number;
  /** 3.17: enemigos volteados y rocas de meteorito rotas en R-13 */
  flipped: number;
  meteors: number;
  /** 3.18: hojas recortadas y origamis recortados en R-14 */
  papers: number;
  origami: number;
  /** 3.20: arena cavada y bichos enterrados en R-15 */
  sandDug: number;
  buried: number;
  /** 3.21: bichos dormidos y despegues en R-16 */
  sleeps: number;
  launches: number;
  /** 3.22: cajas de pólvora reventadas y vuelos en mortero en R-17 */
  powder: number;
  cannonLaunches: number;
  /** 3.23: carbón roto con la vagoneta y saltos de aguja en R-18 */
  coal: number;
  switches: number;
}

/** 3.19: ficha del Bestiario (la especie está descubierta si tiene ficha) */
export interface BestiaryEntry {
  kills: number;
  golden: number;
}

export interface SaveProgress {
  highScore: number;
  totalOrbs: number;
  lastRealmIndex: number;
  realms: Record<number, RealmRecord>;
  achievements: string[];
  stats: PlayerStats;
  /** 3.19: especies vistas y derrotadas (opcional en partidas viejas) */
  bestiary?: Record<string, BestiaryEntry>;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  controlScale: number;
  showCompass: boolean;
  /** Vestuario: id del traje elegido (si está bloqueado se usa el clásico) */
  outfit: string;
}
