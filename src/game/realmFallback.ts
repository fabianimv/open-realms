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

function splashPaint(w: RealmWorld, c: number, r: number, color: PaintColor): void {
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nc = c + dc;
      const nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= w.cols || nr >= w.rows) continue;
      const t = w.tiles[nr * w.cols + nc];
      if (isSolidTile(t) && t !== T.SPIKES && t !== T.BEDROCK) {
        w.paint[nr * w.cols + nc] = color;
      }
    }
  }
}

function isMagnetTile(t: number): number {
  return t === T.MAGNET_RED ? 1 : t === T.MAGNET_BLUE ? -1 : 0;
}

function magnetField(w: RealmWorld): { ax: number; ay: number } {
  const p = w.player;
  const range = w.upgrades.magnetBoots ? 8 : 6;
  const gain = w.upgrades.magnetBoots ? 1.45 : 1.0;
  const cap = w.upgrades.magnetBoots ? 1.9 : 1.35;
  const cx = (p.x + p.w / 2) / TS;
  const cy = (p.y + p.h / 2) / TS;
  const c0 = Math.max(0, Math.floor(cx - range));
  const c1 = Math.min(w.cols - 1, Math.floor(cx + range));
  const r0 = Math.max(0, Math.floor(cy - range));
  const r1 = Math.min(w.rows - 1, Math.floor(cy + range));
  let ax = 0;
  let ay = 0;
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const pol = isMagnetTile(w.tiles[r * w.cols + c]);
      if (pol === 0) continue;
      const dx = c + 0.5 - cx;
      const dy = r + 0.5 - cy;
      const d = Math.hypot(dx, dy);
      if (d > range || d < 0.01) continue;
      const sign = pol === p.polarity ? -0.3 : 1;
      const mag = (gain * 0.55) / Math.pow(Math.max(1, d), 1.25);
      ax += (dx / d) * mag * sign;
      ay += (dy / d) * mag * sign;
    }
  }
  const len = Math.hypot(ax, ay);
  if (len > cap) { ax = (ax / len) * cap; ay = (ay / len) * cap; }
  return { ax, ay };
}

function touchingMagnet(w: RealmWorld): { pol: number; side: 'down' | 'up' | 'left' | 'right' } | null {
  const p = w.player;
  const l = Math.floor((p.x + 2) / TS);
  const rr = Math.floor((p.x + p.w - 2) / TS);
  const below = Math.floor((p.y + p.h + 2) / TS);
  const above = Math.floor((p.y - 2) / TS);
  for (let c = l; c <= rr; c++) {
    const pb = isMagnetTile(tileAt(w, c, below));
    if (pb) return { pol: pb, side: 'down' };
    const pa = isMagnetTile(tileAt(w, c, above));
    if (pa) return { pol: pa, side: 'up' };
  }
  const t0 = Math.floor((p.y + 2) / TS);
  const t1 = Math.floor((p.y + p.h - 2) / TS);
  const lc = Math.floor((p.x - 2) / TS);
  const rc = Math.floor((p.x + p.w + 2) / TS);
  for (let r = t0; r <= t1; r++) {
    const pl = isMagnetTile(tileAt(w, lc, r));
    if (pl) return { pol: pl, side: 'left' };
    const pr = isMagnetTile(tileAt(w, rc, r));
    if (pr) return { pol: pr, side: 'right' };
  }
  return null;
}

function executeSlamImpact(w: RealmWorld, events: GameEvent[]): void {
  const p = w.player;
  p.slamming = false;
  const cx = p.x + p.w / 2;
  const fy = p.y + p.h;
  w.projectiles.push({
    id: w.nextId++,
    kind: 'shockwave',
    x: cx,
    y: fy - 6,
    vx: 0,
    vy: 0,
    color: w.realm === 'ink' ? p.paintColor : 2,
    life: 16,
    owner: 'player',
  });
  w.shake = Math.max(w.shake, 6);
  events.push({ type: 'sfx', id: 'break_block' }, { type: 'haptic', kind: 'heavy' });
  const fc = Math.floor(cx / TS);
  const fr = Math.floor((fy + 3) / TS);
  if (w.realm === 'roots') {
    for (let dc = -1; dc <= 1; dc++) {
      const t = tileAt(w, fc + dc, fr);
      if (Number.isFinite(tileHardness(t, w.upgrades.diamondDrill))) {
        w.tiles[fr * w.cols + (fc + dc)] = T.AIR;
        w.tileVersion++;
      }
    }
    burst(w, cx, fy, '#a16207', 16, 4, 0.2);
  } else if (w.realm === 'ink') {
    splashPaint(w, fc, fr, p.paintColor);
    burst(w, cx, fy, PAINT_HEX[p.paintColor], 18, 4.2, 0.14);
  } else {
    burst(w, cx, fy, '#60a5fa', 18, 4.5, 0.05);
  }
  for (const en of w.enemies) {
    if (!en.alive) continue;
    const ex = en.x + en.w / 2;
    const ey = en.y + en.h / 2;
    if (Math.hypot(ex - cx, ey - fy) < 96) {
      damageEnemy(w, events, en, 2, ex >= cx ? 1 : -1);
      en.vy = -6;
    }
  }
  if (w.guardian?.active && !w.guardian.defeated) {
    if (Math.hypot(w.guardian.x + w.guardian.w / 2 - cx, w.guardian.y + w.guardian.h / 2 - fy) < 104) {
      damageGuardian(w, events, 2, w.realm === 'ink' ? p.paintColor : undefined);
    }
  }
}

function stepEnemiesFallback(w: RealmWorld, events: GameEvent[]): void {
  const p = w.player;
  const px = p.x + p.w / 2;
  const py = p.y + p.h / 2;
  for (const en of w.enemies) {
    if (!en.alive) continue;
    if (en.nightOnly && !w.isNight) { en.alive = false; continue; }
    if (en.hurtTimer > 0) en.hurtTimer--;
    en.tick++;
    const dx = px - (en.x + en.w / 2);
    const dy = py - (en.y + en.h / 2);
    if (Math.abs(dx) > 750) continue;
    if (en.kind === 'mole' || en.kind === 'eraser' || en.kind === 'crab') {
      const spd = en.kind === 'eraser' ? 1.6 : 1.3;
      if (en.hurtTimer === 0) en.vx = en.dir * spd;
      en.vy = Math.min(8, en.vy + 0.45);
      const nx = en.x + en.vx;
      const cEdge = Math.floor((nx + (en.dir > 0 ? en.w : 0)) / TS);
      const rMid = Math.floor((en.y + en.h / 2) / TS);
      const rFoot = Math.floor((en.y + en.h + 2) / TS);
      if (solidAt(w, cEdge, rMid) || !solidAt(w, cEdge, rFoot)) en.dir *= -1;
      else en.x = nx;
      en.y += en.vy;
      const cBot = Math.floor((en.x + en.w / 2) / TS);
      const rBot = Math.floor((en.y + en.h) / TS);
      if (solidAt(w, cBot, rBot)) { en.y = rBot * TS - en.h; en.vy = 0; }
      if (en.kind === 'eraser' && rBot >= 0 && rBot < w.rows && cBot >= 0 && cBot < w.cols) {
        w.paint[rBot * w.cols + cBot] = PAINT.NONE;
      }
    } else {
      if (en.kind === 'shade' && Math.hypot(dx, dy) < 260) {
        const d = Math.hypot(dx, dy) || 1;
        en.x += (dx / d) * 1.5;
        en.y += (dy / d) * 1.5;
      } else {
        en.x += en.dir * 1.2;
        en.y = en.homeY + Math.sin(en.tick * 0.06) * 24;
        if (Math.abs(en.x - en.homeX) > 140) en.dir *= -1;
      }
    }
    if (en.alive && p.x + p.w > en.x && p.x < en.x + en.w && p.y + p.h > en.y && p.y < en.y + en.h) {
      const stomp = p.vy > 0 && p.y + p.h - p.vy <= en.y + en.h * 0.55;
      if (stomp || p.dashTimer > 0 || p.slamming) {
        damageEnemy(w, events, en, 2, p.facing);
        if (stomp) { p.vy = -8.6; p.airJumps = w.upgrades.doubleJump ? 1 : 0; }
      } else {
        hurtPlayer(w, events, en.x + en.w / 2);
      }
    }
  }
}

function stepGuardianFallback(w: RealmWorld, events: GameEvent[]): void {
  const g = w.guardian;
  if (!g || !g.active || g.defeated) return;
  const p = w.player;
  const px = p.x + p.w / 2;
  const py = p.y + p.h / 2;
  if (g.hurtTimer > 0) g.hurtTimer--;
  g.stateTimer++;
  const speedMul = g.phase === 2 ? 1.45 : 1.0;
  const homeX = w.realm === 'roots' ? 94 * TS : w.realm === 'ink' ? 126 * TS : 16 * TS;
  const homeY = w.realm === 'ink' ? 32 * TS : 25 * TS;

  if (g.kind === 'king_mole') {
    g.x += g.vx * speedMul;
    if (Math.abs(g.x - homeX) > 150) g.vx = -g.vx;
    if (g.stateTimer % 95 === 0) {
      const gx = g.x + g.w / 2; const gy = g.y + g.h / 2;
      const d = Math.hypot(px - gx, py - gy) || 1;
      w.projectiles.push({ id: w.nextId++, kind: 'boss_orb', x: gx, y: gy, vx: ((px - gx) / d) * 4.2, vy: -3.5, color: 2, life: 140, owner: 'enemy' });
    }
  } else if (g.kind === 'chroma_kraken') {
    const t = g.stateTimer * 0.04 * speedMul;
    g.x = homeX + Math.sin(t) * 140;
    g.y = homeY + Math.cos(t * 2) * 44;
    if (g.stateTimer % 85 === 0) {
      const gx = g.x + g.w / 2; const gy = g.y + g.h / 2;
      const d = Math.hypot(px - gx, py - gy) || 1;
      w.projectiles.push({ id: w.nextId++, kind: 'boss_orb', x: gx, y: gy, vx: ((px - gx) / d) * 4.5, vy: ((py - gy) / d) * 4.5, color: g.neededColor, life: 140, owner: 'enemy' });
    }
  } else {
    const t = g.stateTimer * 0.045 * speedMul;
    g.x = homeX + Math.cos(t) * 140;
    g.y = homeY + Math.sin(t * 1.5) * 48;
    if (g.stateTimer % 160 === 0) g.polarity = g.polarity === 1 ? -1 : 1;
    if (g.stateTimer % 80 === 0) {
      const gx = g.x + g.w / 2; const gy = g.y + g.h / 2;
      const d = Math.hypot(px - gx, py - gy) || 1;
      w.projectiles.push({ id: w.nextId++, kind: 'boss_orb', x: gx, y: gy, vx: ((px - gx) / d) * 4.8, vy: ((py - gy) / d) * 4.8, color: g.polarity === 1 ? 2 : 1, life: 140, owner: 'enemy' });
    }
  }
  if (p.x + p.w > g.x && p.x < g.x + g.w && p.y + p.h > g.y && p.y < g.y + g.h) {
    const stomp = p.vy > 0 && p.y + p.h - p.vy <= g.y + g.h * 0.5;
    if (stomp || p.slamming) {
      p.vy = -10;
      p.slamming = false;
      damageGuardian(w, events, 2);
    } else {
      hurtPlayer(w, events, g.x + g.w / 2);
    }
  }
}

function stepProjectilesFallback(w: RealmWorld, events: GameEvent[]): void {
  const p = w.player;
  const keep = [];
  for (const pr of w.projectiles) {
    pr.life--;
    if (pr.kind === 'pulse' || pr.kind === 'shockwave') {
      if (pr.life > 0) keep.push(pr);
      continue;
    }
    if (pr.kind === 'paint') pr.vy += 0.30;
    pr.x += pr.vx;
    pr.y += pr.vy;
    if (pr.owner === 'enemy') {
      if (Math.abs(pr.x - (p.x + p.w / 2)) < 16 && Math.abs(pr.y - (p.y + p.h / 2)) < 18) {
        hurtPlayer(w, events, pr.x);
        pr.life = 0;
      }
      if (pr.life > 0) keep.push(pr);
      continue;
    }
    for (const b of w.beacons) {
      if (!b.lit && Math.abs(pr.x - b.x) < 24 && Math.abs(pr.y - b.y) < 28) {
        pr.life = 0;
        if (b.color === pr.color) {
          b.lit = true;
          w.score += 2500;
          burst(w, b.x, b.y, PAINT_HEX[pr.color], 28, 4.5, 0.02);
          events.push({ type: 'sfx', id: 'dragon_coin' }, { type: 'haptic', kind: 'success' });
          onFragment(w, events);
        } else {
          floatText(w, b.x, b.y - 26, 'OTRO COLOR', PAINT_HEX[b.color]);
          events.push({ type: 'sfx', id: 'goal_locked' });
        }
        break;
      }
    }
    if (pr.life <= 0) continue;
    for (const en of w.enemies) {
      if (en.alive && pr.x > en.x && pr.x < en.x + en.w && pr.y > en.y && pr.y < en.y + en.h) {
        damageEnemy(w, events, en, 1, pr.vx >= 0 ? 1 : -1);
        pr.life = 0;
        burst(w, pr.x, pr.y, PAINT_HEX[pr.color], 8, 2);
        break;
      }
    }
    if (pr.life <= 0) continue;
    if (w.guardian?.active && !w.guardian.defeated && pr.x > w.guardian.x && pr.x < w.guardian.x + w.guardian.w && pr.y > w.guardian.y && pr.y < w.guardian.y + w.guardian.h) {
      damageGuardian(w, events, 1, pr.color);
      pr.life = 0;
      burst(w, pr.x, pr.y, PAINT_HEX[pr.color], 10, 2.4);
      continue;
    }
    const c = Math.floor(pr.x / TS);
    const r = Math.floor(pr.y / TS);
    const t = tileAt(w, c, r);
    if (isSolidTile(t)) {
      splashPaint(w, c, r, pr.color);
      burst(w, pr.x, pr.y, PAINT_HEX[pr.color], 10, 2.4);
      pr.life = 0;
      events.push({ type: 'sfx', id: 'stomp' });
    } else if (t === T.INK_SEA) {
      pr.life = 0;
    }
    if (pr.life > 0) keep.push(pr);
  }
  w.projectiles = keep;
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
      events.push({ type: 'sfx', id: 'switch_toggle' }, { type: 'haptic', kind: 'tick' });
      burst(w, p.x + p.w / 2, p.y + p.h / 2, p.polarity === 1 ? '#ef4444' : '#3b82f6', 10, 2.5, 0);
      const touch = touchingMagnet(w);
      if (touch && touch.pol === p.polarity) {
        const boost = w.upgrades.magnetBoots ? MAGNET_LAUNCH + 3 : MAGNET_LAUNCH;
        if (touch.side === 'down') p.vy = -boost;
        if (touch.side === 'up') p.vy = boost * 0.6;
        if (touch.side === 'left') p.vx = boost * 0.7;
        if (touch.side === 'right') p.vx = -boost * 0.7;
        p.magnetCling = false;
        events.push({ type: 'sfx', id: 'spring' });
      }
    }
  }

  const cc = Math.floor((p.x + p.w / 2) / TS);
  const cr = Math.floor((p.y + p.h / 2) / TS);
  const hr = Math.floor((p.y + 4) / TS);
  const inWater = tileAt(w, cc, cr) === T.WATER;
  const headInWater = tileAt(w, cc, hr) === T.WATER;
  p.swimming = inWater;

  let onVine = false;
  for (let r = Math.floor((p.y + 4) / TS); r <= Math.floor((p.y + p.h - 4) / TS); r++) {
    for (let c = Math.floor((p.x + 5) / TS); c <= Math.floor((p.x + p.w - 5) / TS); c++) {
      if (tileAt(w, c, r) === T.VINE) onVine = true;
    }
  }
  if (!onVine) p.climbing = false;
  else if ((input.up || (input.down && !p.onGround)) && !p.climbing) p.climbing = true;

  if (headInWater) {
    p.oxygen = Math.max(0, p.oxygen - 1);
    if (p.oxygen === 0 && w.frame % 80 === 0) {
      p.invuln = 0;
      hurtPlayer(w, events, p.x + p.w / 2);
      w.hint = '¡SIN AIRE! Busca burbujas';
      w.hintTimer = 120;
    }
  } else {
    p.oxygen = Math.min(p.maxOxygen, p.oxygen + 12);
  }

  let updraft = 0;
  for (const z of w.zones) {
    if (p.x + p.w > z.x && p.x < z.x + z.w && p.y + p.h > z.y && p.y < z.y + z.h) {
      if (z.kind === 'bubbles') { p.oxygen = Math.min(p.maxOxygen, p.oxygen + 14); updraft = Math.max(updraft, z.force * 0.5); }
      else updraft = Math.max(updraft, z.force);
    }
  }

  const dirX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (dirX !== 0 && p.stuck === 'none') p.facing = dirX;
  const fc0 = Math.floor((p.x + 2) / TS);
  const fc1 = Math.floor((p.x + p.w - 2) / TS);
  const fr = Math.floor((p.y + p.h + 1) / TS);
  const floorPaint = p.onGround ? (w.paint[fr * w.cols + fc0] || w.paint[fr * w.cols + fc1] || 0) : 0;
  let maxSpd = floorPaint === PAINT.ORANGE ? ORANGE_RUN : input.run ? RUN : WALK;
  if (inWater) maxSpd = input.run ? 3.7 : 2.7;

  if (p.climbing) {
    p.vx = dirX * 2.5;
    p.vy = ((input.down ? 1 : 0) - (input.up ? 1 : 0)) * 3.1;
    p.airJumps = w.upgrades.doubleJump ? 1 : 0;
    if (jumpPressed) { p.climbing = false; p.vy = -JUMP_V * 0.9; p.jumpRising = true; events.push({ type: 'sfx', id: 'jump' }); }
  } else if (p.stuck !== 'none') {
    p.vx = p.stuck === 'ceiling' ? dirX * 2.7 : 0;
    p.vy = p.stuck === 'ceiling' ? 0 : ((input.down ? 1 : 0) - (input.up ? 1 : 0)) * 2.7;
    const rel = (p.stuck === 'ceiling' && input.down) || (p.stuck === 'wall_left' && input.right) || (p.stuck === 'wall_right' && input.left);
    if (jumpPressed || rel) {
      const prev = p.stuck;
      p.stuck = 'none';
      p.vy = prev === 'ceiling' ? 2 : -JUMP_V * 0.92;
      if (prev === 'wall_left') p.vx = 5.5;
      else if (prev === 'wall_right') p.vx = -5.5;
      events.push({ type: 'sfx', id: 'wall_jump' });
    }
  } else if (p.dashTimer > 0) {
    p.vy = Math.min(2, p.vy + 0.1);
  } else {
    const accel = p.onGround ? 0.42 : 0.28;
    p.vx += Math.max(-accel, Math.min(accel, dirX * maxSpd - p.vx));
    if (w.realm === 'magnet') {
      const mf = magnetField(w);
      p.vx += mf.ax * 0.5;
      p.vy += mf.ay * 0.5;
    }
    if (inWater) {
      p.vy = Math.max(-6.5, Math.min(4.8, p.vy + 0.12 + (input.up ? -0.45 : 0) + (input.down ? 0.35 : 0)));
      if (jumpPressed) { p.vy = -5.8; events.push({ type: 'sfx', id: 'jump' }); }
    } else {
      p.gliding = !p.onGround && p.vy > 0 && input.jump && w.realm === 'ink';
      p.vy = p.gliding ? Math.min(2.0, p.vy + 0.15) - updraft * 0.55 : Math.min(MAX_FALL, p.vy + GRAVITY - updraft);
    }
  }

  if (p.onGround) { p.coyote = COYOTE; p.airJumps = w.upgrades.doubleJump ? 1 : 0; }
  else if (p.coyote > 0) p.coyote--;
  if (jumpPressed) p.jumpBuffer = BUFFER;
  else if (p.jumpBuffer > 0) p.jumpBuffer--;
  if (p.jumpBuffer > 0 && !p.swimming && !p.climbing && p.stuck === 'none') {
    if (p.coyote > 0) { p.vy = -(input.run ? RUN_JUMP_V : JUMP_V); p.onGround = false; p.coyote = 0; p.jumpBuffer = 0; p.jumpRising = true; p.slamming = false; events.push({ type: 'sfx', id: 'jump' }); }
    else if (p.airJumps > 0) { p.airJumps--; p.vy = -DOUBLE_JUMP_V; p.jumpBuffer = 0; p.jumpRising = true; p.slamming = false; burst(w, p.x + p.w / 2, p.y + p.h, '#e0f2fe', 10, 2.5, 0.06); events.push({ type: 'sfx', id: 'spin_jump' }); }
  }
  if (!input.jump && p.jumpRising && p.vy < -3.5) { p.vy *= 0.55; p.jumpRising = false; }
  if (p.vy >= 0) p.jumpRising = false;

  p.x += p.vx;
  const t0 = Math.floor((p.y + 2) / TS);
  const b0 = Math.floor((p.y + p.h - 2) / TS);
  if (p.vx > 0) {
    const rc = Math.floor((p.x + p.w) / TS);
    for (let r = t0; r <= b0; r++) {
      if (solidAt(w, rc, r)) {
        p.x = rc * TS - p.w; p.vx = 0;
        if (w.paint[r * w.cols + rc] === PAINT.GREEN && !p.onGround) p.stuck = 'wall_right';
        break;
      }
    }
  } else if (p.vx < 0) {
    const lc = Math.floor(p.x / TS);
    for (let r = t0; r <= b0; r++) {
      if (solidAt(w, lc, r)) {
        p.x = (lc + 1) * TS; p.vx = 0;
        if (w.paint[r * w.cols + lc] === PAINT.GREEN && !p.onGround) p.stuck = 'wall_left';
        break;
      }
    }
  }

  const prevBot = p.y + p.h;
  p.y += p.vy;
  p.onGround = false;
  const l0 = Math.floor((p.x + 2) / TS);
  const r0 = Math.floor((p.x + p.w - 2) / TS);
  if (p.vy >= 0) {
    const bc = Math.floor((p.y + p.h) / TS);
    for (let c = l0; c <= r0; c++) {
      const t = tileAt(w, c, bc);
      const hitOneWay = isOneWay(w, t) && !input.down && prevBot <= bc * TS + 6;
      if (isSolidTile(t) || hitOneWay) {
        p.y = bc * TS - p.h;
        if (p.slamming) {
          p.vy = 0;
          executeSlamImpact(w, events);
        } else if (w.paint[bc * w.cols + c] === PAINT.BLUE && !input.down) {
          p.vy = -14.2;
          burst(w, c * TS + 16, bc * TS, '#60a5fa', 12, 3, 0.1);
          events.push({ type: 'sfx', id: 'spring' }, { type: 'haptic', kind: 'medium' });
        } else {
          p.vy = 0; p.onGround = true;
          if (!hitOneWay && tileAt(w, c, bc - 1) === T.AIR) { p.lastSafeX = p.x; p.lastSafeY = p.y; }
        }
        break;
      }
    }
  } else {
    const tc = Math.floor(p.y / TS);
    for (let c = l0; c <= r0; c++) {
      if (solidAt(w, c, tc)) {
        p.y = (tc + 1) * TS; p.vy = 0;
        if (w.paint[tc * w.cols + c] === PAINT.GREEN) p.stuck = 'ceiling';
        break;
      }
    }
  }

  // Pinchos, Mar de Tinta y Girasoles
  const centerT = tileAt(w, Math.floor((p.x + p.w / 2) / TS), Math.floor((p.y + p.h - 2) / TS));
  if (centerT === T.SPIKES || centerT === T.INK_SEA) {
    hurtPlayer(w, events, p.x + p.w / 2);
    if (centerT === T.INK_SEA && p.hp > 0) { p.x = p.lastSafeX; p.y = p.lastSafeY; p.vx = 0; p.vy = 0; }
  }
  if (!w.isNight) {
    for (const sf of w.sunflowers) {
      if (Math.abs(p.x + p.w / 2 - sf.x) < 22 && Math.abs(p.y + p.h - sf.y) < 22 && p.vy >= -2) {
        p.vy = -14.8; p.onGround = false; p.slamming = false;
        burst(w, sf.x, sf.y - 10, '#fde047', 14, 3.2, 0.08);
        events.push({ type: 'sfx', id: 'spring' }, { type: 'haptic', kind: 'medium' });
        break;
      }
    }
  }

  for (const s of w.shrines) {
    if (Math.abs(p.x + p.w / 2 - s.x) < 28 && Math.abs(p.y + p.h - s.y) < 36) {
      w.respawnShrine = s.id;
      if (!s.active) { s.active = true; w.hint = `Santuario ${s.name} activado • Toca MAPA para viajar`; w.hintTimer = 240; events.push({ type: 'sfx', id: 'checkpoint' }, { type: 'haptic', kind: 'success' }); }
    }
  }
  for (const f of w.fragments) {
    if (!f.taken && Math.abs(p.x + p.w / 2 - f.x) < 22 && Math.abs(p.y + p.h / 2 - f.y) < 22) {
      f.taken = true; w.score += 2000; burst(w, f.x, f.y, '#fef08a', 26, 4.5, 0.04); events.push({ type: 'sfx', id: 'dragon_coin' }, { type: 'haptic', kind: 'success' }); onFragment(w, events);
    }
  }
  for (const pk of w.pickups) {
    if (pk.taken) {
      if (pk.respawn > 0) { pk.respawnTimer--; if (pk.respawnTimer <= 0) pk.taken = false; }
      continue;
    }
    if (Math.abs(p.x + p.w / 2 - pk.x) < 22 && Math.abs(p.y + p.h / 2 - pk.y) < 22) {
      if (pk.kind === 'heart' && p.hp >= p.maxHp) continue;
      pk.taken = true;
      pk.respawnTimer = pk.respawn;
      if (pk.kind === 'orb') { w.orbs++; w.score += 10; events.push({ type: 'sfx', id: 'coin' }); }
      else if (pk.kind === 'heart') { p.hp = Math.min(p.maxHp, p.hp + 2); floatText(w, pk.x, pk.y - 10, '+♥', '#fca5a5'); events.push({ type: 'sfx', id: 'powerup_collect' }); }
      else if (pk.kind === 'seed') { p.seeds = Math.min(9, p.seeds + 2); floatText(w, pk.x, pk.y - 10, '+2 SEMILLAS', '#bbf7d0'); events.push({ type: 'sfx', id: 'powerup_collect' }); }
      else if (pk.kind === 'relic') { w.relicsCollected++; w.score += 1500; floatText(w, pk.x, pk.y - 14, `RELIQUIA ${w.relicsCollected}/${w.relicsTotal}`, '#facc15'); burst(w, pk.x, pk.y, '#fde047', 24, 4.5, 0.05); events.push({ type: 'sfx', id: 'treasure' }, { type: 'haptic', kind: 'success' }); }
      else {
        if (pk.kind === 'up_double_jump') w.upgrades.doubleJump = true;
        else if (pk.kind === 'up_diamond_drill') w.upgrades.diamondDrill = true;
        else if (pk.kind === 'up_paint_orange') { w.upgrades.paintOrange = true; p.paintColor = 2; }
        else if (pk.kind === 'up_paint_green') { w.upgrades.paintGreen = true; p.paintColor = 3; }
        else if (pk.kind === 'up_oxygen') { w.upgrades.oxygenTank = true; p.maxOxygen = 2400; p.oxygen = 2400; }
        else if (pk.kind === 'up_magnet_boots') w.upgrades.magnetBoots = true;
        p.maxHp += 1; p.hp = p.maxHp; w.score += 1000;
        burst(w, pk.x, pk.y, '#fde047', 22, 4, 0.05);
        events.push({ type: 'sfx', id: 'treasure' }, { type: 'haptic', kind: 'success' });
      }
    }
  }
  if (w.portal.open && Math.abs(p.x + p.w / 2 - w.portal.x) < 34 && Math.abs(p.y + p.h - w.portal.y) < 44) {
    w.cleared = true;
    events.push({ type: 'sfx', id: 'stage_clear' }, { type: 'haptic', kind: 'success' }, {
      type: 'realm_cleared',
      realmIndex: w.levelIndex,
      score: w.score + 5000,
      orbs: w.orbs,
      relics: w.relicsCollected,
      exploredPct: exploredPercent(w),
      timeFrames: w.frame,
    });
    return events;
  }

  stepEnemiesFallback(w, events);
  stepGuardianFallback(w, events);
  stepProjectilesFallback(w, events);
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
