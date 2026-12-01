// ============================================================================
// REINOS ABIERTOS 2.0 - Motor Espejo TS para Expo Go (0ms lag fallback)
// Mismo diseño, mapas, Dash, Pisotón Sísmico y 3 Guardianes que Rust engine
// ============================================================================

import {
  EXPLORE_CELL,
  PAINT,
  REALM_METAS,
  REALM_TILE,
  T,
  type GameEvent,
  type InputState,
  type PaintColor,
  type RealmEnemy,
  type RealmEnemyKind,
  type RealmId,
  type RealmPickupKind,
  type RealmPlayer,
  type RealmWorld,
} from './types';

const TS = REALM_TILE;
const GRAVITY = 0.55;
const MAX_FALL = 12;
const WALK = 3.4;
const RUN = 5.4;
const ORANGE_RUN = 9.6;
const JUMP_V = 10.7;
const RUN_JUMP_V = 11.5;
const DOUBLE_JUMP_V = 9.7;
const COYOTE = 6;
const BUFFER = 7;
export const MAGNET_LAUNCH = 18;
export const RETURN_HOLD_FRAMES = 100;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Grid {
  constructor(public cols: number, public rows: number, public tiles: Uint8Array) {}
  get(c: number, r: number): number {
    if (c < 0 || r < 0 || c >= this.cols || r >= this.rows) return T.BEDROCK;
    return this.tiles[r * this.cols + c];
  }
  set(c: number, r: number, t: number): void {
    if (c < 0 || r < 0 || c >= this.cols || r >= this.rows) return;
    if (this.tiles[r * this.cols + c] === T.BEDROCK && t !== T.BEDROCK) {
      if (c <= 1 || c >= this.cols - 2 || r >= this.rows - 2) return;
    }
    this.tiles[r * this.cols + c] = t;
  }
  rect(c0: number, r0: number, w: number, h: number, t: number): void {
    for (let r = r0; r < r0 + h; r++) for (let c = c0; c < c0 + w; c++) this.set(c, r, t);
  }
  ellipse(cx: number, cy: number, rx: number, ry: number, t: number): void {
    for (let r = Math.floor(cy - ry); r <= Math.ceil(cy + ry); r++) {
      for (let c = Math.floor(cx - rx); c <= Math.ceil(cx + rx); c++) {
        const dx = (c - cx) / rx;
        const dy = (r - cy) / ry;
        if (dx * dx + dy * dy <= 1) this.set(c, r, t);
      }
    }
  }
}

export function createEmptyRealmWorld(realm: RealmId, levelIndex: number, cols: number, rows: number): RealmWorld {
  const meta = REALM_METAS[levelIndex % REALM_METAS.length];
  const ec = Math.ceil(cols / EXPLORE_CELL);
  const er = Math.ceil(rows / EXPLORE_CELL);
  return {
    realm,
    levelIndex,
    name: meta.name,
    code: meta.code,
    tileSize: TS,
    cols,
    rows,
    tiles: new Uint8Array(cols * rows),
    paint: new Uint8Array(cols * rows),
    damage: new Map(),
    explored: new Uint8Array(ec * er),
    exploredCols: ec,
    exploredRows: er,
    exploredVersion: 0,
    player: {
      x: 0,
      y: 0,
      w: 20,
      h: 28,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      coyote: 0,
      jumpBuffer: 0,
      airJumps: 0,
      jumpRising: false,
      hp: 6,
      maxHp: 6,
      invuln: 60,
      climbing: false,
      swimming: false,
      gliding: false,
      stuck: 'none',
      magnetCling: false,
      oxygen: 1200,
      maxOxygen: 1200,
      polarity: 1,
      polarityCooldown: 0,
      paintColor: 1,
      seeds: 5,
      toolCooldown: 0,
      drilling: 0,
      dashTimer: 0,
      dashCooldown: 0,
      slamming: false,
      anim: 0,
      lastSafeX: 0,
      lastSafeY: 0,
      deathTimer: 0,
    },
    upgrades: {
      doubleJump: false,
      diamondDrill: false,
      paintOrange: false,
      paintGreen: false,
      oxygenTank: false,
      magnetBoots: false,
    },
    enemies: [],
    guardian: null,
    pickups: [],
    fragments: [],
    fragmentsNeeded: 6,
    relicsTotal: 3,
    relicsCollected: 0,
    shrines: [],
    beacons: [],
    zones: [],
    sunflowers: [],
    projectiles: [],
    particles: [],
    floatTexts: [],
    portal: { x: 0, y: 0, open: false },
    respawnShrine: 0,
    orbs: 0,
    score: 0,
    clock: 0,
    dayLength: 4200,
    hasDayNight: false,
    isNight: false,
    cameraX: 0,
    cameraY: 0,
    shake: 0,
    frame: 0,
    hint: meta.tagline,
    hintTimer: 300,
    cleared: false,
    clearTimer: 0,
    requestNext: false,
    prevJump: false,
    prevFire: false,
    prevSpin: false,
    prevUp: false,
    prevRun: false,
    nextId: 1,
    tileVersion: 0,
    deaths: 0,
    backdropRow: null,
    returnHold: 0,
    engineBackend: 'ts',
  };
}

const ENEMY_SIZE: Record<RealmEnemyKind, [number, number, number]> = {
  mole: [24, 20, 1],
  shade: [22, 22, 1],
  gull: [26, 16, 2],
  eraser: [26, 22, 2],
  jelly: [22, 24, 2],
  crab: [28, 18, 2],
  drone: [24, 18, 1],
};

function addEnemy(w: RealmWorld, kind: RealmEnemyKind, cx: number, footY: number, dir = 1): void {
  const [ew, eh, hp] = ENEMY_SIZE[kind];
  const x = cx - ew / 2;
  const y = footY - eh;
  w.enemies.push({
    id: w.nextId++,
    kind,
    x,
    y,
    w: ew,
    h: eh,
    vx: 0,
    vy: 0,
    hp,
    alive: true,
    dir,
    homeX: x,
    homeY: y,
    tick: Math.floor(cx) % 97,
    hurtTimer: 0,
    nightOnly: kind === 'shade',
  });
}

function addPickup(w: RealmWorld, kind: RealmPickupKind, c: number, r: number, respawn = 0): void {
  w.pickups.push({
    id: w.nextId++,
    kind,
    x: c * TS + TS / 2,
    y: r * TS + TS / 2,
    taken: false,
    respawn,
    respawnTimer: 0,
    bob: (c * 7 + r * 13) % 60,
  });
}

function addFragment(w: RealmWorld, c: number, r: number, hint: string): void {
  w.fragments.push({ id: w.nextId++, x: c * TS + TS / 2, y: r * TS + TS / 2, taken: false, hint });
}

function addShrine(w: RealmWorld, g: Grid, c: number, footRow: number, name: string): void {
  const ft = g.get(c, footRow);
  const sf = ft !== T.AIR && ft !== T.WATER && ft !== T.VINE ? (ft === T.CLOUD ? T.ROCK : ft) : T.STONE;
  for (let cc = c - 2; cc <= c + 2; cc++) {
    g.set(cc, footRow, sf);
    for (let rr = footRow - 3; rr < footRow; rr++) if (g.get(cc, rr) !== T.WATER) g.set(cc, rr, T.AIR);
  }
  w.shrines.push({ id: w.shrines.length, x: c * TS + TS / 2, y: footRow * TS, active: w.shrines.length === 0, name });
}

function orbArc(w: RealmWorld, c0: number, r0: number, count: number, dc = 1, dr = 0): void {
  for (let i = 0; i < count; i++) addPickup(w, 'orb', c0 + i * dc, r0 + i * dr);
}

function placeAtShrine(w: RealmWorld, idx: number): void {
  const s = w.shrines[idx];
  w.player.x = s.x - w.player.w / 2 + 22;
  w.player.y = s.y - w.player.h;
  w.player.lastSafeX = w.player.x;
  w.player.lastSafeY = w.player.y;
  w.respawnShrine = idx;
}

function buildRoots(): RealmWorld {
  const cols = 240;
  const rows = 80;
  const w = createEmptyRealmWorld('roots', 0, cols, rows);
  w.hasDayNight = true;
  w.clock = 200;
  w.hint = 'Excava con X, planta enredaderas con Y, Dash con B • Reúne 6 fragmentos y vence al Topo Rey';
  const g = new Grid(cols, rows, w.tiles);
  const rng = mulberry32(104729);
  const surfRows = new Int16Array(cols);
  for (let c = 0; c < cols; c++) {
    const surf = Math.max(22, Math.min(38, Math.round(30 + Math.sin(c * 0.04) * 3 + Math.cos(c * 0.11) * 2 + Math.sin(c * 0.015) * 2)));
    surfRows[c] = surf;
    for (let r = surf; r < rows; r++) {
      if (r >= rows - 2 || c <= 1 || c >= cols - 2) g.set(c, r, T.BEDROCK);
      else if (r === surf) g.set(c, r, T.GRASS);
      else if (r < surf + 7) g.set(c, r, T.DIRT);
      else {
        const n = rng();
        if (n < 0.08) g.set(c, r, T.ORE);
        else if (r > 56 && n < 0.24) g.set(c, r, T.STONE);
        else g.set(c, r, T.DIRT);
      }
    }
  }
  const caves: [number, number, number, number][] = [
    [36, 44, 12, 4.5], [78, 48, 15, 5.5], [124, 42, 14, 5], [168, 49, 16, 5.5],
    [206, 43, 12, 4.5], [56, 65, 18, 6], [114, 67, 22, 6], [180, 66, 18, 6], [134, 56, 10, 3.8],
  ];
  for (const [cx, cy, rx, ry] of caves) {
    g.ellipse(cx, cy, rx, ry, T.AIR);
    g.rect(Math.floor(cx - rx * 0.7), Math.floor(cy + ry * 0.5), Math.floor(rx * 1.4), 1, T.DIRT);
  }
  g.rect(170, 61, 18, 12, T.STONE);
  g.rect(173, 64, 12, 6, T.AIR);
  for (let c = 174; c <= 183; c++) g.set(c, 69, T.CRYSTAL);
  g.rect(116, 11, 5, 22, T.ROOT);
  g.rect(108, 10, 22, 2, T.GRASS);
  g.rect(111, 7, 16, 2, T.GRASS);
  for (let r = 12; r < 30; r++) { g.set(115, r, T.VINE); g.set(121, r, T.VINE); }
  for (let i = 0; i < 8; i++) g.rect(24 + i * 9, 20 - (i % 4) * 3, 5, 1, T.NIGHT_PLAT);
  for (let i = 0; i < 7; i++) g.rect(148 + i * 9, 21 - (i % 3) * 3, 5, 1, T.NIGHT_PLAT);
  for (const c of [32, 68, 102, 140, 188, 214]) {
    const sr = surfRows[c];
    g.rect(c - 1, sr - 2, 3, 2, T.AIR);
    g.set(c, sr, T.GRASS);
    w.sunflowers.push({ id: w.nextId++, x: c * TS + TS / 2, y: sr * TS });
  }
  const centerR = surfRows[94];
  g.rect(86, centerR - 5, 18, 5, T.AIR);
  g.rect(86, centerR, 18, 2, T.STONE);
  addShrine(w, g, 94, centerR, 'ALTAR CENTRAL');
  addShrine(w, g, 24, surfRows[24], 'PRADERA OESTE');
  addShrine(w, g, 212, surfRows[212], 'BOSQUE ESTE');
  addShrine(w, g, 56, 68, 'GRUTA PROFUNDA');
  addShrine(w, g, 118, 7, 'COPA DEL ÁRBOL');
  addShrine(w, g, 198, 68, 'FONDO CRISTAL');
  addPickup(w, 'up_double_jump', 78, 49);
  addPickup(w, 'up_diamond_drill', 58, 66);
  addFragment(w, 36, 44, 'Cueva Oeste');
  addFragment(w, 124, 42, 'Caverna Central');
  addFragment(w, 179, 67, 'Cámara de Piedra');
  addFragment(w, 119, 5, 'Cima del Árbol Gigante');
  addFragment(w, 80, 12, 'Puente de Luciérnagas');
  addFragment(w, 206, 43, 'Hondonada Este');
  addPickup(w, 'relic', 28, 12);
  addPickup(w, 'relic', 114, 67);
  addPickup(w, 'relic', 196, 13);
  for (const c of [45, 92, 136, 168, 205]) {
    addPickup(w, 'seed', c, surfRows[c] - 1, 240);
    addPickup(w, 'heart', c + 3, surfRows[c] - 1, 360);
  }
  orbArc(w, 40, surfRows[40] - 2, 5, 2, 0);
  orbArc(w, 108, 65, 6, 2, 0);
  orbArc(w, 152, 18, 5, 3, -1);
  for (const c of [48, 76, 108, 144, 168, 204]) addEnemy(w, 'mole', c * TS, surfRows[c] * TS, 1);
  for (const [c, r] of [[54, 68], [116, 70], [164, 51]]) addEnemy(w, 'mole', c * TS, r * TS, -1);
  for (const [c, r] of [[62, 22], [104, 18], [154, 20], [196, 20]]) addEnemy(w, 'shade', c * TS, r * TS, 1);
  w.guardian = {
    kind: 'king_mole',
    name: 'TOPO REY TALADRO',
    x: 90 * TS,
    y: centerR * TS - 44,
    w: 44,
    h: 44,
    vx: 1.6,
    vy: 0,
    hp: 10,
    maxHp: 10,
    active: false,
    defeated: false,
    phase: 1,
    stateTimer: 0,
    hurtTimer: 0,
    polarity: 1,
    neededColor: 1,
  };
  w.portal = { x: w.shrines[0].x, y: w.shrines[0].y, open: false };
  w.backdropRow = surfRows;
  placeAtShrine(w, 0);
  return w;
}

function buildInk(): RealmWorld {
  const cols = 260;
  const rows = 70;
  const w = createEmptyRealmWorld('ink', 1, cols, rows);
  w.hint = 'X dispara pintura, Y cambia color (Azul rebota, Naranja turbo, Verde pega) • Enciende 6 Faros y vence al Kraken';
  const g = new Grid(cols, rows, w.tiles);
  for (let c = 0; c < cols; c++) {
    g.set(c, rows - 1, T.BEDROCK);
    g.set(c, rows - 2, T.INK_SEA);
    g.set(c, rows - 3, T.INK_SEA);
  }
  for (let r = 0; r < rows; r++) { g.set(0, r, T.BEDROCK); g.set(cols - 1, r, T.BEDROCK); }
  const islands: [number, number, number, number][] = [
    [10, 48, 20, 5], [36, 44, 16, 4], [58, 39, 18, 4], [82, 46, 20, 5],
    [114, 40, 26, 6], [148, 45, 18, 4], [172, 38, 18, 4], [196, 44, 20, 5],
    [222, 38, 22, 5], [46, 22, 18, 3], [124, 18, 24, 4], [188, 20, 18, 3],
  ];
  for (const [c, r, wid, h] of islands) {
    g.rect(c, r, wid, h, T.ROCK);
    g.rect(c - 1, r, wid + 2, 1, T.PLANK);
  }
  g.rect(76, 18, 3, 24, T.ROCK);
  g.rect(164, 16, 3, 24, T.ROCK);
  g.rect(112, 16, 2, 24, T.ROCK);
  for (let i = 0; i < 5; i++) g.rect(32 + i * 10, 31 - (i % 2) * 3, 5, 1, T.CLOUD);
  for (let c = 22; c <= 26; c++) w.paint[48 * cols + c] = PAINT.BLUE;
  for (let c = 40; c <= 48; c++) w.paint[44 * cols + c] = PAINT.ORANGE;
  for (const [c, r, wid, h] of [[66, 20, 6, 22], [104, 18, 6, 24], [156, 18, 6, 26], [210, 18, 6, 24]]) {
    w.zones.push({ x: c * TS, y: r * TS, w: wid * TS, h: h * TS, kind: 'updraft', force: 0.72 });
  }
  addShrine(w, g, 18, 48, 'MUELLE OESTE');
  addShrine(w, g, 66, 39, 'MIRADOR DEL VIENTO');
  addShrine(w, g, 126, 40, 'ISLA CENTRAL');
  addShrine(w, g, 134, 18, 'ATALAYA ALTA');
  addShrine(w, g, 230, 38, 'ARCHIPIÉLAGO ESTE');
  addPickup(w, 'up_paint_orange', 48, 42);
  addPickup(w, 'up_paint_green', 90, 44);
  const beacons: [number, number, PaintColor][] = [
    [28, 46, 1], [54, 20, 1], [92, 44, 2], [178, 36, 2], [132, 16, 3], [234, 36, 3],
  ];
  for (const [bc, br, color] of beacons) {
    w.beacons.push({ id: w.nextId++, x: bc * TS + TS / 2, y: br * TS, color, lit: false });
  }
  addPickup(w, 'relic', 74, 16);
  addPickup(w, 'relic', 162, 14);
  addPickup(w, 'relic', 196, 18);
  orbArc(w, 38, 41, 6, 2, 0);
  orbArc(w, 118, 36, 6, 2, 0);
  addPickup(w, 'heart', 122, 39, 320);
  addPickup(w, 'heart', 198, 43, 320);
  for (const c of [44, 62, 88, 152, 180, 204, 228]) addEnemy(w, 'eraser', c * TS, 36 * TS, 1);
  for (const [c, r] of [[52, 26], [96, 28], [144, 24], [192, 28]]) addEnemy(w, 'gull', c * TS, r * TS, -1);
  w.guardian = {
    kind: 'chroma_kraken',
    name: 'KRAKEN CROMÁTICO',
    x: 126 * TS,
    y: 31 * TS,
    w: 50,
    h: 46,
    vx: 1.8,
    vy: 0.4,
    hp: 12,
    maxHp: 12,
    active: false,
    defeated: false,
    phase: 1,
    stateTimer: 0,
    hurtTimer: 0,
    polarity: 1,
    neededColor: 1,
  };
  w.portal = { x: w.shrines[0].x, y: w.shrines[0].y, open: false };
  placeAtShrine(w, 0);
  return w;
}

function buildMagnet(): RealmWorld {
  const cols = 240;
  const rows = 90;
  const w = createEmptyRealmWorld('magnet', 2, cols, rows);
  w.hint = 'Y cambia polaridad (opuestos atraen, iguales lanzan), X pulso EMP, ▼ sismo • Reúne 6 fragmentos y derrota al Leviatán';
  const g = new Grid(cols, rows, w.tiles);
  for (let r = 0; r < rows; r++) { g.set(0, r, T.BEDROCK); g.set(cols - 1, r, T.BEDROCK); }
  for (let c = 0; c < cols; c++) { g.set(c, rows - 1, T.BEDROCK); g.set(c, rows - 2, T.STONE); }
  g.rect(8, 30, 30, 4, T.METAL);
  g.rect(50, 26, 26, 3, T.METAL);
  g.rect(92, 24, 30, 3, T.METAL);
  g.rect(140, 26, 28, 3, T.METAL);
  g.rect(186, 28, 36, 4, T.METAL);
  for (let i = 0; i < 8; i++) g.rect(36 + i * 22, 14 + (i % 3) * 3, 4, 2, i % 2 === 0 ? T.MAGNET_RED : T.MAGNET_BLUE);
  for (let c = 76; c <= 88; c++) g.set(c, 36, c % 2 === 0 ? T.MAGNET_RED : T.MAGNET_BLUE);
  for (let r = 46; r < rows - 2; r++) for (let c = 2; c < cols - 2; c++) g.set(c, r, T.WATER);
  g.rect(18, 56, 24, 3, T.CORAL);
  g.rect(62, 64, 28, 3, T.CORAL);
  g.rect(104, 72, 34, 4, T.METAL);
  g.rect(152, 62, 26, 3, T.CORAL);
  g.rect(192, 54, 24, 3, T.CORAL);
  g.rect(108, 48, 22, 2, T.PLANK);
  for (const c of [26, 70, 118, 162, 202]) w.zones.push({ x: c * TS, y: 46 * TS, w: 3 * TS, h: 36 * TS, kind: 'bubbles', force: 0.45 });
  addShrine(w, g, 16, 30, 'CUBIERTA OESTE');
  addShrine(w, g, 106, 24, 'PASARELA MAGNÉTICA');
  addShrine(w, g, 204, 28, 'MUELLE DE ACERO');
  addShrine(w, g, 28, 56, 'ARRECIFE ALTO');
  addShrine(w, g, 118, 72, 'FOSA ABISAL');
  addPickup(w, 'up_magnet_boots', 62, 24);
  addPickup(w, 'up_oxygen', 74, 62);
  addFragment(w, 38, 12, 'Imán Alfa');
  addFragment(w, 104, 12, 'Bóveda Magnética');
  addFragment(w, 170, 15, 'Torres de Acero');
  addFragment(w, 30, 54, 'Gruta Coralina');
  addFragment(w, 166, 60, 'Trinchera Este');
  addFragment(w, 120, 82, 'Fondo Abisal');
  addPickup(w, 'relic', 82, 34);
  addPickup(w, 'relic', 206, 52);
  addPickup(w, 'relic', 148, 12);
  for (const c of [56, 98, 148, 196]) {
    addEnemy(w, 'crab', c * TS, 24 * TS, 1);
    addEnemy(w, 'drone', c * TS, 16 * TS, -1);
  }
  for (const [c, r] of [[44, 58], [88, 66], [138, 62], [182, 58], [112, 80]]) addEnemy(w, 'jelly', c * TS, r * TS, 1);
  w.guardian = {
    kind: 'magnet_leviathan',
    name: 'NÚCLEO LEVIATÁN',
    x: 20 * TS,
    y: 23 * TS,
    w: 48,
    h: 48,
    vx: 1.5,
    vy: 0,
    hp: 14,
    maxHp: 14,
    active: false,
    defeated: false,
    phase: 1,
    stateTimer: 0,
    hurtTimer: 0,
    polarity: 1,
    neededColor: 1,
  };
  orbArc(w, 24, 27, 5, 2, 0);
  orbArc(w, 110, 69, 6, 2, 0);
  w.portal = { x: w.shrines[0].x, y: w.shrines[0].y, open: false };
  placeAtShrine(w, 0);
  return w;
}

export function buildFallbackRealmWorld(levelIndex: number): RealmWorld {
  switch (levelIndex % 3) {
    case 0: return buildRoots();
    case 1: return buildInk();
    default: return buildMagnet();
  }
}

export function tileAt(w: RealmWorld, c: number, r: number): number {
  if (c < 0 || c >= w.cols || r >= w.rows) return T.BEDROCK;
  if (r < 0) return T.AIR;
  return w.tiles[r * w.cols + c];
}
export function isSolidTile(t: number): boolean {
  return t !== T.AIR && t !== T.VINE && t !== T.WATER && t !== T.CLOUD && t !== T.PLANK && t !== T.NIGHT_PLAT && t !== T.SPIKES && t !== T.INK_SEA;
}
export function solidAt(w: RealmWorld, c: number, r: number): boolean {
  return isSolidTile(tileAt(w, c, r));
}
function isOneWay(w: RealmWorld, t: number): boolean {
  return t === T.CLOUD || t === T.PLANK || (t === T.NIGHT_PLAT && w.isNight);
}
export function fragmentsCollected(w: RealmWorld): number {
  let n = 0;
  for (const f of w.fragments) if (f.taken) n++;
  for (const b of w.beacons) if (b.lit) n++;
  return n;
}
export function exploredPercent(w: RealmWorld): number {
  if (w.explored.length === 0) return 0;
  let seen = 0;
  for (let i = 0; i < w.explored.length; i++) if (w.explored[i] > 0) seen++;
  return Math.round((seen * 100) / w.explored.length);
}
export function teleportFallbackShrine(w: RealmWorld, shrineIdx: number): boolean {
  if (shrineIdx < 0 || shrineIdx >= w.shrines.length || !w.shrines[shrineIdx].active) return false;
  const s = w.shrines[shrineIdx];
  w.player.x = s.x - w.player.w / 2;
  w.player.y = s.y - w.player.h;
  w.player.vx = 0;
  w.player.vy = 0;
  w.player.slamming = false;
  w.player.dashTimer = 0;
  w.player.lastSafeX = w.player.x;
  w.player.lastSafeY = w.player.y;
  w.respawnShrine = shrineIdx;
  w.hint = `Teletransportado a ${s.name}`;
  w.hintTimer = 180;
  burst(w, s.x, s.y - 20, '#fde047', 18, 3.5, 0.04);
  return true;
}

const PAINT_HEX: Record<PaintColor, string> = { 1: '#3b82f6', 2: '#f97316', 3: '#22c55e' };
export const PAINT_NAMES: Record<PaintColor, string> = { 1: 'AZUL', 2: 'NARANJA', 3: 'VERDE' };

function burst(w: RealmWorld, x: number, y: number, color: string, n: number, speed = 3, gravity = 0.18): void {
  if (w.particles.length > 260) return;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (w.frame % 7) * 0.3;
    const s = speed * (0.4 + ((i * 37 + w.frame) % 10) / 10);
    w.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, life: 24 + (i % 10), maxLife: 34, color, size: 2 + (i % 3), gravity });
  }
}
function floatText(w: RealmWorld, x: number, y: number, text: string, color: string): void {
  w.floatTexts.push({ x, y, text, color, life: 60 });
  if (w.floatTexts.length > 14) w.floatTexts.shift();
}
function tileHardness(t: number, diamond: boolean): number {
  if (t === T.DIRT || t === T.GRASS || t === T.ROOT) return diamond ? 1 : 2;
  if (t === T.ORE) return diamond ? 2 : 3;
  if (t === T.CRYSTAL) return diamond ? 2 : 4;
  if (t === T.STONE) return diamond ? 3 : Infinity;
  return Infinity;
}
function damageEnemy(w: RealmWorld, events: GameEvent[], en: RealmEnemy, amount: number, dir: number): void {
  if (!en.alive || en.hurtTimer > 0) return;
  en.hp -= amount;
  en.hurtTimer = 14;
  en.vx = dir * 3.5;
  if (en.hp <= 0) {
    en.alive = false;
    w.score += 200;
    w.orbs += 2;
    floatText(w, en.x + en.w / 2, en.y - 10, '+200', '#fef08a');
    burst(w, en.x + en.w / 2, en.y + en.h / 2, '#fef9c3', 12);
    events.push({ type: 'sfx', id: 'stomp' });
  } else {
    events.push({ type: 'sfx', id: 'kick' });
  }
}
function hurtPlayer(w: RealmWorld, events: GameEvent[], srcX: number): void {
  const p = w.player;
  if (p.invuln > 0 || p.deathTimer > 0 || p.dashTimer > 0) return;
  p.hp -= 1;
  p.invuln = 75;
  const px = p.x + p.w / 2;
  p.vx = px < srcX ? -5 : 5;
  p.vy = -6;
  p.stuck = 'none';
  p.slamming = false;
  w.shake = Math.max(w.shake, 6);
  burst(w, px, p.y + p.h / 2, '#f87171', 12);
  events.push({ type: 'haptic', kind: 'heavy' });
  if (p.hp <= 0) {
    p.deathTimer = 70;
    p.vy = -8;
    w.deaths++;
    events.push({ type: 'sfx', id: 'die' });
  } else {
    events.push({ type: 'sfx', id: 'power_down' });
  }
}
function damageGuardian(w: RealmWorld, events: GameEvent[], amount: number, colorHit?: PaintColor): void {
  const g = w.guardian;
  if (!g || !g.active || g.defeated || g.hurtTimer > 0) return;
  if (g.kind === 'chroma_kraken' && colorHit && colorHit !== g.neededColor) {
    floatText(w, g.x + g.w / 2, g.y - 12, '¡CAMBIA DE COLOR!', PAINT_HEX[g.neededColor]);
    events.push({ type: 'sfx', id: 'goal_locked' });
    return;
  }
  if (g.kind === 'chroma_kraken' && colorHit) g.neededColor = ((g.neededColor % 3) + 1) as PaintColor;
  if (g.kind === 'magnet_leviathan' && !colorHit && g.polarity === w.player.polarity) {
    floatText(w, g.x + g.w / 2, g.y - 12, '¡INVIERTE POLO (Y)!', '#60a5fa');
    events.push({ type: 'sfx', id: 'goal_locked' });
    return;
  }
  g.hp -= amount;
  g.hurtTimer = 22;
  if (g.hp <= Math.floor(g.maxHp / 2)) g.phase = 2;
  w.shake = Math.max(w.shake, 7);
  burst(w, g.x + g.w / 2, g.y + g.h / 2, '#fde047', 18, 4, 0.1);
  events.push({ type: 'sfx', id: 'boss_hit' }, { type: 'haptic', kind: 'heavy' });
  if (g.hp <= 0) {
    g.defeated = true;
    g.active = false;
    w.portal.open = true;
    w.score += 5000;
    burst(w, g.x + g.w / 2, g.y + g.h / 2, '#facc15', 32, 5, 0.08);
    w.hint = '¡GUARDIÁN DERROTADO! El Portal del Santuario Inicial está abierto';
    w.hintTimer = 360;
    events.push({ type: 'sfx', id: 'vault_open' }, { type: 'haptic', kind: 'success' });
  }
}
function onFragment(w: RealmWorld, events: GameEvent[]): void {
  const got = fragmentsCollected(w);
  if (got >= w.fragmentsNeeded) {
    if (w.guardian && !w.guardian.defeated) {
      w.guardian.active = true;
      w.hint = `¡TODOS LOS FRAGMENTOS! Derrota a ${w.guardian.name} junto al Altar Central`;
      w.hintTimer = 360;
      events.push({ type: 'sfx', id: 'boss_roar' }, { type: 'haptic', kind: 'warning' });
    } else {
      w.portal.open = true;
      w.hint = '¡PORTAL ABIERTO!';
      w.hintTimer = 300;
      events.push({ type: 'sfx', id: 'vault_open' });
    }
  } else {
    w.hint = `Objetivo ${got}/${w.fragmentsNeeded} • Faltan ${w.fragmentsNeeded - got}`;
    w.hintTimer = 200;
  }
}

export function stepFallbackRealmWorld(w: RealmWorld, input: InputState, viewW: number, viewH: number): GameEvent[] {
  const events: GameEvent[] = [];
  w.frame++;
  const p = w.player;
  const jumpPressed = input.jump && !w.prevJump;
  const firePressed = input.fire && !w.prevFire;
  const spinPressed = input.spin && !w.prevSpin;
  const runPressed = input.run && !w.prevRun;
  w.prevJump = input.jump;
  w.prevFire = input.fire;
  w.prevSpin = input.spin;
  w.prevUp = input.up;
  w.prevRun = input.run;

  if (w.hintTimer > 0) w.hintTimer--;
  if (w.shake > 0) w.shake = Math.max(0, w.shake - 0.5);

  for (const pa of w.particles) { pa.vy += pa.gravity; pa.x += pa.vx; pa.y += pa.vy; pa.life--; }
  w.particles = w.particles.filter((pa) => pa.life > 0);
  for (const ft of w.floatTexts) { ft.y -= 0.7; ft.life--; }
  w.floatTexts = w.floatTexts.filter((ft) => ft.life > 0);

  if (w.cleared) {
    w.clearTimer++;
    if (w.clearTimer % 12 === 0) burst(w, w.portal.x + Math.sin(w.clearTimer) * 56, w.portal.y - 56, '#fde047', 10, 4, 0.06);
    if (w.clearTimer > 180) w.requestNext = true;
    updateCamera(w, viewW, viewH);
    return events;
  }

  if (w.hasDayNight) {
    w.clock++;
    const night = (w.clock % w.dayLength) / w.dayLength > 0.6;
    if (night !== w.isNight) {
      w.isNight = night;
      w.hint = night ? 'CAE LA NOCHE: brillan las plataformas de luciérnagas' : 'AMANECE: los girasoles vuelven a impulsarte';
      w.hintTimer = 220;
      events.push({ type: 'sfx', id: night ? 'chase_growl' : 'checkpoint' });
      events.push({ type: 'bgm', track: night ? 'exp_cave' : 'exp_overworld' });
    }
  }

  if (p.deathTimer > 0) {
    p.deathTimer--;
    p.vy = Math.min(p.vy + 0.3, 6);
    p.y += p.vy;
    if (p.deathTimer <= 0) {
      const s = w.shrines[w.respawnShrine];
      p.x = s.x - p.w / 2;
      p.y = s.y - p.h;
      p.vx = 0; p.vy = 0; p.hp = p.maxHp; p.oxygen = p.maxOxygen; p.invuln = 90; p.slamming = false; p.dashTimer = 0;
    }
    updateCamera(w, viewW, viewH);
    return events;
  }

  if (p.invuln > 0) p.invuln--;
  if (p.toolCooldown > 0) p.toolCooldown--;
  if (p.polarityCooldown > 0) p.polarityCooldown--;
  if (p.drilling > 0) p.drilling--;
  if (p.dashTimer > 0) p.dashTimer--;
  if (p.dashCooldown > 0) p.dashCooldown--;
  p.anim++;

  w.returnHold = input.spin ? w.returnHold + 1 : 0;
  if (w.returnHold === RETURN_HOLD_FRAMES) {
    teleportFallbackShrine(w, w.respawnShrine);
    events.push({ type: 'sfx', id: 'portal' }, { type: 'haptic', kind: 'medium' });
  }

  if (runPressed && p.dashCooldown <= 0 && !p.swimming) {
    const dir = input.right ? 1 : input.left ? -1 : p.facing;
    p.facing = dir;
    p.dashTimer = 11;
    p.dashCooldown = 34;
    p.vx = dir * 9.8;
    p.vy = Math.min(p.vy, 0.5);
    p.stuck = 'none';
    burst(w, p.x + p.w / 2, p.y + p.h / 2, '#38bdf8', 10, 3, 0.02);
    events.push({ type: 'sfx', id: 'cape_spin' }, { type: 'haptic', kind: 'light' });
  }

  if (!p.onGround && !p.swimming && !p.climbing && input.down && !p.slamming && p.vy > -4) {
    p.slamming = true;
    p.vy = 13.5;
    p.vx *= 0.2;
    events.push({ type: 'sfx', id: 'wrench_throw' });
  }

  if (w.realm === 'roots') {
    if (input.fire && p.toolCooldown <= 0) {
      p.toolCooldown = 8;
      const dx = input.down ? 0 : input.up ? 0 : p.facing;
      const dy = input.down ? 1 : input.up ? -1 : 0;
      const tc = Math.floor((p.x + p.w / 2 + dx * (p.w / 2 + 14)) / TS);
      const tr = Math.floor((p.y + p.h / 2 + dy * (p.h / 2 + 14)) / TS);
      const t = tileAt(w, tc, tr);
      const hard = tileHardness(t, w.upgrades.diamondDrill);
      if (Number.isFinite(hard)) {
        p.drilling = 10;
        const key = tr * w.cols + tc;
        const acc = (w.damage.get(key) ?? 0) + 1;
        w.damage.set(key, acc);
        if (acc >= hard) {
          w.damage.delete(key);
          w.tiles[key] = T.AIR;
          w.tileVersion++;
          if (t === T.ORE || t === T.CRYSTAL) {
            w.orbs += t === T.CRYSTAL ? 3 : 1;
            w.score += t === T.CRYSTAL ? 150 : 80;
          }
          events.push({ type: 'sfx', id: 'break_block' });
        }
      }
      for (const en of w.enemies) {
        if (en.alive && Math.abs(tc * TS + 16 - (en.x + en.w / 2)) < 26 && Math.abs(tr * TS + 16 - (en.y + en.h / 2)) < 26) {
          damageEnemy(w, events, en, 2, p.facing);
        }
      }
      if (w.guardian?.active && Math.abs(tc * TS + 16 - (w.guardian.x + w.guardian.w / 2)) < 42 && Math.abs(tr * TS + 16 - (w.guardian.y + w.guardian.h / 2)) < 42) {
        damageGuardian(w, events, 2);
      }
    }
    if (spinPressed && p.seeds > 0) {
      const c = Math.floor((p.x + p.w / 2) / TS);
      const r0 = Math.floor((p.y + p.h - 2) / TS);
      let placed = 0;
      for (let dr = 0; dr < 15 && r0 - dr >= 2; dr++) {
        if (tileAt(w, c, r0 - dr) !== T.AIR) break;
        w.tiles[(r0 - dr) * w.cols + c] = T.VINE;
        w.tileVersion++;
        placed++;
      }
      if (placed > 0) {
        p.seeds--;
        p.climbing = true;
        events.push({ type: 'sfx', id: 'powerup_collect' });
      }
    }
  } else if (w.realm === 'ink') {
    if ((firePressed || input.fire) && p.toolCooldown <= 0) {
      p.toolCooldown = firePressed ? 11 : 15;
      w.projectiles.push({
        id: w.nextId++,
        kind: 'paint',
        x: p.x + p.w / 2 + p.facing * 10,
        y: p.y + p.h * 0.45,
        vx: input.up ? p.facing * 4.5 : p.facing * 8.2,
        vy: input.up ? -7.6 : input.down ? 4.6 : -2.2,
        color: p.paintColor,
        life: 65,
        owner: 'player',
      });
      events.push({ type: 'sfx', id: 'fireball' });
    }
    if (spinPressed) {
      const avail: PaintColor[] = [1];
      if (w.upgrades.paintOrange) avail.push(2);
      if (w.upgrades.paintGreen) avail.push(3);
      if (avail.length > 1) {
        p.paintColor = avail[(avail.indexOf(p.paintColor) + 1) % avail.length];
        floatText(w, p.x + p.w / 2, p.y - 10, PAINT_NAMES[p.paintColor], PAINT_HEX[p.paintColor]);
        events.push({ type: 'sfx', id: 'switch_toggle' });
      }
    }
  } else {
    if (firePressed && p.toolCooldown <= 0) {
      p.toolCooldown = 28;
      const cx = p.x + p.w / 2;
      const cy = p.y + p.h / 2;
      w.projectiles.push({ id: w.nextId++, kind: 'pulse', x: cx, y: cy, vx: 0, vy: 0, color: 1, life: 20, owner: 'player' });
      for (const en of w.enemies) {
        if (en.alive && Math.hypot(en.x + en.w / 2 - cx, en.y + en.h / 2 - cy) < 112) damageEnemy(w, events, en, 1, p.facing);
      }
      if (w.guardian?.active && Math.hypot(w.guardian.x + w.guardian.w / 2 - cx, w.guardian.y + w.guardian.h / 2 - cy) < 120) {
        damageGuardian(w, events, 2);
      }
      events.push({ type: 'sfx', id: 'gravity_flip' });
    }
    if (spinPressed && p.polarityCooldown <= 0) {
      p.polarity = p.polarity === 1 ? -1 : 1;
      p.polarityCooldown = 10;
      events.push({ type: 'sfx', id: 'switch_toggle' });
    }
  }

  const inWater = tileAt(w, Math.floor((p.x + p.w / 2) / TS), Math.floor((p.y + p.h / 2) / TS)) === T.WATER;
  p.swimming = inWater;
  const dirX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dirX !== 0 && p.stuck === 'none') p.facing = dirX;
  const maxSpd = inWater ? 3.2 : input.run ? RUN : WALK;
  if (p.dashTimer <= 0) {
    p.vx += Math.max(-0.4, Math.min(0.4, dirX * maxSpd - p.vx));
    p.vy = inWater
      ? Math.max(-6.5, Math.min(4.8, p.vy + 0.12 + (input.up ? -0.45 : 0) + (input.down ? 0.35 : 0)))
      : Math.min(MAX_FALL, p.vy + GRAVITY);
  }
  if (p.onGround) { p.coyote = COYOTE; p.airJumps = w.upgrades.doubleJump ? 1 : 0; }
  else if (p.coyote > 0) p.coyote--;
  if (jumpPressed) p.jumpBuffer = BUFFER;
  else if (p.jumpBuffer > 0) p.jumpBuffer--;
  if (p.jumpBuffer > 0 && !p.swimming) {
    if (p.coyote > 0) { p.vy = -(input.run ? RUN_JUMP_V : JUMP_V); p.onGround = false; p.coyote = 0; p.jumpBuffer = 0; p.slamming = false; events.push({ type: 'sfx', id: 'jump' }); }
    else if (p.airJumps > 0) { p.airJumps--; p.vy = -DOUBLE_JUMP_V; p.jumpBuffer = 0; events.push({ type: 'sfx', id: 'spin_jump' }); }
  }

  p.x += p.vx;
  if (p.vx > 0 && solidAt(w, Math.floor((p.x + p.w) / TS), Math.floor((p.y + p.h * 0.5) / TS))) {
    p.x = Math.floor((p.x + p.w) / TS) * TS - p.w; p.vx = 0;
  } else if (p.vx < 0 && solidAt(w, Math.floor(p.x / TS), Math.floor((p.y + p.h * 0.5) / TS))) {
    p.x = (Math.floor(p.x / TS) + 1) * TS; p.vx = 0;
  }
  const prevBot = p.y + p.h;
  p.y += p.vy;
  p.onGround = false;
  if (p.vy >= 0) {
    const bc = Math.floor((p.y + p.h) / TS);
    for (let c = Math.floor((p.x + 2) / TS); c <= Math.floor((p.x + p.w - 2) / TS); c++) {
      const t = tileAt(w, c, bc);
      if (isSolidTile(t) || (isOneWay(w, t) && !input.down && prevBot <= bc * TS + 6)) {
        p.y = bc * TS - p.h;
        if (w.paint[bc * w.cols + c] === PAINT.BLUE && !input.down) { p.vy = -14.2; events.push({ type: 'sfx', id: 'spring' }); }
        else { p.vy = 0; p.onGround = true; p.slamming = false; }
        break;
      }
    }
  }

  for (const s of w.shrines) {
    if (Math.abs(p.x + p.w / 2 - s.x) < 28 && Math.abs(p.y + p.h - s.y) < 36) {
      w.respawnShrine = s.id;
      if (!s.active) { s.active = true; events.push({ type: 'sfx', id: 'checkpoint' }); }
    }
  }
  for (const f of w.fragments) {
    if (!f.taken && Math.abs(p.x + p.w / 2 - f.x) < 22 && Math.abs(p.y + p.h / 2 - f.y) < 22) {
      f.taken = true; w.score += 2000; onFragment(w, events);
    }
  }
  for (const pk of w.pickups) {
    if (!pk.taken && Math.abs(p.x + p.w / 2 - pk.x) < 22 && Math.abs(p.y + p.h / 2 - pk.y) < 22) {
      pk.taken = true;
      if (pk.kind === 'orb') { w.orbs++; w.score += 10; }
      else if (pk.kind === 'relic') { w.relicsCollected++; w.score += 1500; }
      else if (pk.kind === 'up_double_jump') w.upgrades.doubleJump = true;
      else if (pk.kind === 'up_diamond_drill') w.upgrades.diamondDrill = true;
      else if (pk.kind === 'up_paint_orange') { w.upgrades.paintOrange = true; p.paintColor = 2; }
      else if (pk.kind === 'up_paint_green') { w.upgrades.paintGreen = true; p.paintColor = 3; }
      else if (pk.kind === 'up_oxygen') { w.upgrades.oxygenTank = true; p.maxOxygen = 2400; p.oxygen = 2400; }
      else if (pk.kind === 'up_magnet_boots') w.upgrades.magnetBoots = true;
      events.push({ type: 'sfx', id: 'coin' });
    }
  }
  if (w.portal.open && Math.abs(p.x + p.w / 2 - w.portal.x) < 34 && Math.abs(p.y + p.h - w.portal.y) < 44) {
    w.cleared = true;
    events.push({ type: 'sfx', id: 'stage_clear' }, {
      type: 'realm_cleared',
      realmIndex: w.levelIndex,
      score: w.score + 5000,
      orbs: w.orbs,
      relics: w.relicsCollected,
      exploredPct: exploredPercent(w),
      timeFrames: w.frame,
    });
  }
  const ec = Math.floor((p.x + p.w / 2) / TS / EXPLORE_CELL);
  const er = Math.floor((p.y + p.h / 2) / TS / EXPLORE_CELL);
  for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
    const x = ec + dc; const y = er + dr;
    if (x >= 0 && y >= 0 && x < w.exploredCols && y < w.exploredRows) {
      const idx = y * w.exploredCols + x;
      if (!w.explored[idx]) { w.explored[idx] = 1; w.exploredVersion++; }
    }
  }
  updateCamera(w, viewW, viewH);
  return events;
}

function updateCamera(w: RealmWorld, viewW: number, viewH: number): void {
  const tx = w.player.x + w.player.w / 2 + w.player.facing * 45 - viewW / 2;
  const ty = w.player.y + w.player.h / 2 - viewH * 0.52;
  w.cameraX += (Math.max(0, Math.min(w.cols * TS - viewW, tx)) - w.cameraX) * 0.14;
  w.cameraY += (Math.max(0, Math.min(w.rows * TS - viewH, ty)) - w.cameraY) * 0.14;
}
