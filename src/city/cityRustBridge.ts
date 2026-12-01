// ============================================================================
// Bridge Incremental Rust Nativo <-> Expo Go Fallback para CIUDAD CAOS
// - En EAS Development Build: ejecuta rust/plomero-engine vía Expo Module FFI
// - En Expo Go: fallback automático 100% transparente a src/city/cityPhysics.ts
// ============================================================================

import { getPlomeroRustModule, isRustNativeAvailable } from '../../modules/plomero-rust';
import type { GameEvent, HapticKind, InputState, SfxId } from '../engine/types';
import { buildCityWorld } from './cityBuilder';
import { stepCityWorld } from './cityPhysics';
import type { CityWorld, VehicleDriver, VehicleKind } from './cityTypes';

export interface CitySession {
  world: CityWorld;
  rustHandle: number | null;
  backend: 'rust' | 'ts';
}

interface RustFrameDelta {
  frameCount: number;
  cash: number;
  score: number;
  wantedLevel: number;
  cameraX: number;
  cameraY: number;
  screenShake: number;
  hintTimer: number;
  activeHint: string;
  player: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    angle: number;
    hp: number;
    maxHp: number;
    vehicleId: number | null;
    dashTimer: number;
    invulnTimer: number;
    animTick: number;
  };
  vehicles: Array<{
    id: number;
    kind: VehicleKind;
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    angle: number;
    speed: number;
    hp: number;
    maxHp: number;
    color: string;
    accent: string;
    driver: VehicleDriver;
    nitro: number;
    drifting: boolean;
    sirenTick: number;
  }>;
  npcs: Array<{
    id: number;
    kind: 'civil' | 'koopa_gang' | 'policia' | 'boss_mob';
    x: number;
    y: number;
    angle: number;
    hp: number;
    maxHp: number;
    alive: boolean;
  }>;
  turrets: Array<{
    id: number;
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    alive: boolean;
  }>;
  projectiles: Array<{
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    owner: 'player' | 'enemy';
    dmg: number;
    radius: number;
    color: string;
    life: number;
  }>;
  particles: Array<{
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
    life: number;
    maxLife: number;
  }>;
  floatTexts: Array<{
    id: number;
    x: number;
    y: number;
    text: string;
    color: string;
    life: number;
    maxLife: number;
  }>;
  skidMarks: Array<{
    x: number;
    y: number;
    angle: number;
    alpha: number;
  }>;
  missions: {
    raceDone: boolean;
    raceIndex: number;
    demolitionDone: boolean;
    turretsLeft: number;
    deliveryState: 'ready' | 'carrying' | 'done';
    bossDone: boolean;
  };
  events: Array<{ type: 'sfx'; id: SfxId } | { type: 'haptic'; kind: HapticKind }>;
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

export function createCitySession(): CitySession {
  const world = buildCityWorld();
  const rust = getPlomeroRustModule();
  if (rust && isRustNativeAvailable()) {
    try {
      const rustHandle = rust.cityCreate();
      if (rustHandle > 0) {
        return { world, rustHandle, backend: 'rust' };
      }
    } catch {
      // Fallback limpio a TypeScript si el módulo nativo falla
    }
  }
  return { world, rustHandle: null, backend: 'ts' };
}

export function destroyCitySession(session: CitySession | null): void {
  if (!session || session.rustHandle == null) return;
  const rust = getPlomeroRustModule();
  if (rust) {
    try {
      rust.cityDestroy(session.rustHandle);
    } catch {
      // Ignore cleanup errors
    }
  }
  session.rustHandle = null;
}

function applyRustDelta(world: CityWorld, d: RustFrameDelta): void {
  world.frameCount = d.frameCount;
  world.cash = d.cash;
  world.score = d.score;
  world.wantedLevel = d.wantedLevel;
  world.cameraX = d.cameraX;
  world.cameraY = d.cameraY;
  world.screenShake = d.screenShake;
  world.hintTimer = d.hintTimer;
  world.activeHint = d.activeHint;

  world.player.x = d.player.x;
  world.player.y = d.player.y;
  world.player.vx = d.player.vx;
  world.player.vy = d.player.vy;
  world.player.angle = d.player.angle;
  world.player.hp = d.player.hp;
  world.player.maxHp = d.player.maxHp;
  world.player.vehicleId = d.player.vehicleId;
  world.player.dashTimer = d.player.dashTimer;
  world.player.invulnTimer = d.player.invulnTimer;
  world.player.animTick = d.player.animTick;

  world.vehicles = d.vehicles.map((v) => ({
    ...v,
    vz: 0,
    respawnX: v.x,
    respawnY: v.y,
  }));

  world.npcs = d.npcs.map((n) => ({
    ...n,
    vx: 0,
    vy: 0,
    shootTimer: 0,
    animTick: d.frameCount,
  }));

  world.turrets = d.turrets.map((t, idx) => ({
    ...t,
    shootTimer: 0,
    district: world.turrets[idx]?.district ?? 'Base Koopa',
  }));

  world.projectiles = d.projectiles;
  world.particles = d.particles.map((p) => ({ ...p, vx: 0, vy: 0 }));
  world.floatTexts = d.floatTexts;
  world.skidMarks = d.skidMarks;

  world.missions.raceDone = d.missions.raceDone;
  world.missions.raceIndex = d.missions.raceIndex;
  world.missions.demolitionDone = d.missions.demolitionDone;
  world.missions.turretsLeft = d.missions.turretsLeft;
  world.missions.deliveryState = d.missions.deliveryState;
  world.missions.bossDone = d.missions.bossDone;
  for (let i = 0; i < world.raceCheckpoints.length; i++) {
    world.raceCheckpoints[i].reached = i < d.missions.raceIndex;
  }
}

export function stepCitySession(
  session: CitySession,
  input: InputState,
  viewW: number,
  viewH: number
): GameEvent[] {
  if (session.rustHandle != null) {
    const rust = getPlomeroRustModule();
    if (rust) {
      const raw = rust.cityStep(session.rustHandle, packInputBits(input), viewW, viewH);
      const delta = JSON.parse(raw) as RustFrameDelta;
      if (delta && typeof delta.frameCount === 'number') {
        applyRustDelta(session.world, delta);
        return delta.events ?? [];
      }
    }
  }
  return stepCityWorld(session.world, input, viewW, viewH);
}
