// ============================================================================
// Bridge Nativo Rust (PlomeroRust Expo Module) <-> Expo Go Fallback TS
// - En Build Nativo / EAS Dev Build: simula en Rust (plomero-engine) a 60Hz
// - En Expo Go: usa automáticamente realmFallback.ts sin latencia de puente
// ============================================================================

import { getPlomeroRustModule, isRustNativeAvailable } from '../../modules/plomero-rust';
import { buildFallbackRealmWorld, stepFallbackRealmWorld, teleportFallbackShrine } from './realmFallback';
import type {
  GameEvent,
  InputState,
  PaintColor,
  RealmEnemyKind,
  RealmGuardianKind,
  RealmPickupKind,
  RealmProjectileKind,
  RealmWorld,
} from './types';

export interface RealmSession {
  world: RealmWorld;
  rustHandle: number | null;
}

interface RustSnapshot {
  cols: number;
  rows: number;
  dayLength: number;
  hasDayNight: boolean;
  portalX: number;
  portalY: number;
  tiles: number[];
  paint: number[];
  backdropRow: number[];
  shrines: Array<{ id: number; x: number; y: number; active: boolean; name: string }>;
  fragments: Array<{ id: number; x: number; y: number; taken: boolean; hint: string }>;
  beacons: Array<{ id: number; x: number; y: number; color: PaintColor; lit: boolean }>;
  zones: Array<{ x: number; y: number; w: number; h: number; kind: 'updraft' | 'bubbles'; force: number }>;
  sunflowers: Array<{ id: number; x: number; y: number }>;
}

interface RustStepDelta {
  frame: number;
  clock: number;
  isNight: boolean;
  cameraX: number;
  cameraY: number;
  shake: number;
  orbs: number;
  score: number;
  relics: number;
  portalOpen: boolean;
  respawnShrine: number;
  cleared: boolean;
  clearTimer: number;
  requestNext: boolean;
  returnHold: number;
  hintTimer: number;
  hint: string;
  player: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    facing: number;
    onGround: boolean;
    hp: number;
    maxHp: number;
    invuln: number;
    climbing: boolean;
    swimming: boolean;
    gliding: boolean;
    stuck: 'none' | 'wall_left' | 'wall_right' | 'ceiling';
    oxygen: number;
    maxOxygen: number;
    polarity: 1 | -1;
    paintColor: PaintColor;
    seeds: number;
    drilling: number;
    dashTimer: number;
    slamming: boolean;
    anim: number;
    deathTimer: number;
  };
  upgrades: RealmWorld['upgrades'];
  guardian: {
    kind: RealmGuardianKind;
    name: string;
    x: number;
    y: number;
    w: number;
    h: number;
    hp: number;
    maxHp: number;
    active: boolean;
    defeated: boolean;
    phase: 1 | 2;
    hurtTimer: number;
    polarity: 1 | -1;
    neededColor: PaintColor;
  } | null;
  enemies: Array<{
    id: number;
    kind: RealmEnemyKind;
    x: number;
    y: number;
    w: number;
    h: number;
    hp: number;
    alive: boolean;
    dir: number;
    hurtTimer: number;
  }>;
  pickups: Array<{ id: number; kind: RealmPickupKind; x: number; y: number; taken: boolean; bob: number }>;
  fragmentsTaken: number[];
  beaconsLit: number[];
  shrinesActive: number[];
  projectiles: Array<{ id: number; kind: RealmProjectileKind; x: number; y: number; color: PaintColor; life: number }>;
  particles: Array<{ x: number; y: number; color: string; size: number; life: number; maxLife: number }>;
  floatTexts: Array<{ x: number; y: number; text: string; color: string; life: number }>;
  dirtyTiles: Array<[number, number, number]>;
  dirtyPaint: Array<[number, number, number]>;
  dirtyExplore: number[];
  events: GameEvent[];
}

export function packInputBits(input: InputState): number {
  let bits = 0;
  if (input.left) bits |= 1;
  if (input.right) bits |= 2;
  if (input.up) bits |= 4;
  if (input.down) bits |= 8;
  if (input.jump) bits |= 16;
  if (input.run) bits |= 32;
  if (input.fire) bits |= 64;
  if (input.spin) bits |= 128;
  return bits;
}

export function createRealmSession(levelIndex: number): RealmSession {
  const world = buildFallbackRealmWorld(levelIndex);
  const rust = getPlomeroRustModule();
  if (rust && isRustNativeAvailable()) {
    try {
      const handle = rust.realmCreate(levelIndex);
      if (handle > 0) {
        const snap = JSON.parse(rust.realmSnapshot(handle)) as RustSnapshot;
        if (snap && Array.isArray(snap.tiles) && snap.tiles.length === snap.cols * snap.rows) {
          world.cols = snap.cols;
          world.rows = snap.rows;
          world.tiles = Uint8Array.from(snap.tiles);
          world.paint = Uint8Array.from(snap.paint);
          world.backdropRow = snap.backdropRow.length > 0 ? Int16Array.from(snap.backdropRow) : null;
          world.shrines = snap.shrines;
          world.fragments = snap.fragments;
          world.beacons = snap.beacons;
          world.zones = snap.zones;
          world.sunflowers = snap.sunflowers;
          world.portal = { x: snap.portalX, y: snap.portalY, open: false };
          world.engineBackend = 'rust';
          return { world, rustHandle: handle };
        }
      }
    } catch {
      // Fallback silencioso a Expo Go TS
    }
  }
  world.engineBackend = 'ts';
  return { world, rustHandle: null };
}

export function destroyRealmSession(session: RealmSession | null): void {
  if (!session || session.rustHandle == null) return;
  const rust = getPlomeroRustModule();
  if (rust) {
    try {
      rust.realmDestroy(session.rustHandle);
    } catch {
      // Ignore cleanup errors
    }
  }
  session.rustHandle = null;
}

export function teleportRealmSession(session: RealmSession, shrineIndex: number): boolean {
  if (session.rustHandle != null) {
    const rust = getPlomeroRustModule();
    if (rust) {
      return rust.realmTeleport(session.rustHandle, shrineIndex);
    }
  }
  return teleportFallbackShrine(session.world, shrineIndex);
}

function applyRustDelta(w: RealmWorld, d: RustStepDelta): void {
  w.frame = d.frame;
  w.clock = d.clock;
  w.isNight = d.isNight;
  w.cameraX = d.cameraX;
  w.cameraY = d.cameraY;
  w.shake = d.shake;
  w.orbs = d.orbs;
  w.score = d.score;
  w.relicsCollected = d.relics;
  w.portal.open = d.portalOpen;
  w.respawnShrine = d.respawnShrine;
  w.cleared = d.cleared;
  w.clearTimer = d.clearTimer;
  w.requestNext = d.requestNext;
  w.returnHold = d.returnHold;
  w.hintTimer = d.hintTimer;
  w.hint = d.hint;

  Object.assign(w.player, d.player);
  w.upgrades = d.upgrades;

  if (d.guardian) {
    w.guardian = { ...d.guardian, vx: 0, vy: 0, stateTimer: d.frame };
  } else {
    w.guardian = null;
  }

  w.enemies = d.enemies.map((e) => ({
    ...e,
    vx: 0,
    vy: 0,
    homeX: e.x,
    homeY: e.y,
    tick: d.frame,
    nightOnly: e.kind === 'shade',
  }));
  w.pickups = d.pickups.map((pk) => ({ ...pk, respawn: 0, respawnTimer: 0 }));

  for (let i = 0; i < d.fragmentsTaken.length && i < w.fragments.length; i++) {
    w.fragments[i].taken = d.fragmentsTaken[i] === 1;
  }
  for (let i = 0; i < d.beaconsLit.length && i < w.beacons.length; i++) {
    w.beacons[i].lit = d.beaconsLit[i] === 1;
  }
  for (let i = 0; i < d.shrinesActive.length && i < w.shrines.length; i++) {
    w.shrines[i].active = d.shrinesActive[i] === 1;
  }

  w.projectiles = d.projectiles.map((pr) => ({ ...pr, vx: 0, vy: 0, owner: pr.kind === 'boss_orb' ? 'enemy' : 'player' }));
  w.particles = d.particles.map((pa) => ({ ...pa, vx: 0, vy: 0, gravity: 0 }));
  w.floatTexts = d.floatTexts;

  if (d.dirtyTiles.length > 0) {
    for (const [c, r, t] of d.dirtyTiles) w.tiles[r * w.cols + c] = t;
    w.tileVersion++;
  }
  for (const [c, r, p] of d.dirtyPaint) w.paint[r * w.cols + c] = p;
  if (d.dirtyExplore.length > 0) {
    for (const idx of d.dirtyExplore) w.explored[idx] = 1;
    w.exploredVersion++;
  }
}

export function stepRealmSession(session: RealmSession, input: InputState, viewW: number, viewH: number): GameEvent[] {
  if (session.rustHandle != null) {
    const rust = getPlomeroRustModule();
    if (rust) {
      const raw = rust.realmStep(session.rustHandle, packInputBits(input), viewW, viewH);
      const delta = JSON.parse(raw) as RustStepDelta;
      if (delta && typeof delta.frame === 'number') {
        applyRustDelta(session.world, delta);
        return delta.events ?? [];
      }
    }
  }
  return stepFallbackRealmWorld(session.world, input, viewW, viewH);
}
