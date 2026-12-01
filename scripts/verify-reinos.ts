import {
  buildFallbackRealmWorld,
  fragmentsCollected,
  solidAt,
  stepFallbackRealmWorld,
  teleportFallbackShrine,
  tileAt,
} from '../src/game/realmFallback';
import { REALM_TILE, T, type InputState, type RealmWorld } from '../src/game/types';

let failures = 0;
function check(cond: boolean, msg: string): void {
  if (!cond) {
    failures++;
    console.error('  ✗ ' + msg);
  }
}

function blank(): InputState {
  return { left: false, right: false, up: false, down: false, jump: false, run: false, fire: false, spin: false };
}

function run(w: RealmWorld, input: Partial<InputState>, frames: number) {
  const evs = [];
  for (let i = 0; i < frames; i++) evs.push(...stepFallbackRealmWorld(w, { ...blank(), ...input }, 640, 360));
  return evs;
}

const TS = REALM_TILE;

console.log('=== VERIFICACIÓN REINOS ABIERTOS 2.0 (RUST + EXPO GO BRIDGE) ===');

for (let i = 0; i < 3; i++) {
  const w = buildFallbackRealmWorld(i);
  const goals = w.fragments.length + w.beacons.length;
  check(goals === w.fragmentsNeeded, `${w.code}: ${goals} objetivos === ${w.fragmentsNeeded}`);
  check(w.shrines.length >= 5, `${w.code}: >= 5 santuarios (${w.shrines.length})`);
  check(w.relicsTotal === 3, `${w.code}: 3 reliquias`);
  check(w.guardian !== null && w.guardian.hp >= 10, `${w.code}: guardián definido`);

  const p = w.player;
  check(!solidAt(w, Math.floor((p.x + p.w / 2) / TS), Math.floor((p.y + p.h / 2) / TS)), `${w.code}: spawn seguro`);

  for (const s of w.shrines) {
    const c = Math.floor(s.x / TS);
    const r = Math.floor(s.y / TS);
    check(solidAt(w, c, r) || tileAt(w, c, r) === T.PLANK, `${w.code}: santuario ${s.name} con suelo firme`);
  }

  run(w, {}, 40);
  check(w.player.onGround, `${w.code}: aterriza firme al nacer`);

  // Dash táctico con B
  run(w, { run: true, right: true }, 2);
  check(w.player.dashTimer > 0, `${w.code}: dash táctico activado con B`);

  // Viaje rápido a santuario
  w.shrines[2].active = true;
  check(teleportFallbackShrine(w, 2), `${w.code}: teletransporte táctil a santuario`);
  check(w.respawnShrine === 2, `${w.code}: respawn actualizado`);
}

// Simular ciclo completo: recolectar todos los objetivos -> despierta Guardián -> portal
const r1 = buildFallbackRealmWorld(0);
for (const f of r1.fragments) f.taken = true;
r1.fragments[0].taken = false;
r1.player.x = r1.fragments[0].x - 5;
r1.player.y = r1.fragments[0].y - 5;
run(r1, {}, 1);
check(fragmentsCollected(r1) === 6, 'R-1: 6/6 fragmentos');
check(r1.guardian?.active === true, 'R-1: Topo Rey Taladro despierta al reunir 6 fragmentos');

// Derrotar al Guardián con pisotón real y comprobar apertura de portal
if (r1.guardian) {
  r1.guardian.hp = 1;
  r1.player.dashTimer = 0;
  r1.player.x = r1.guardian.x;
  r1.player.y = r1.guardian.y - r1.player.h - 2;
  r1.player.vy = 5;
}
run(r1, {}, 2);
check(r1.guardian?.defeated === true, 'R-1: pisotón real derrota al Topo Rey Taladro');
check(r1.portal.open === true, 'R-1: derrotar al Guardián abre el portal automáticamente');

r1.player.x = r1.portal.x - 5;
r1.player.y = r1.portal.y - 20;
const clearEvents = run(r1, {}, 2);
check(r1.cleared, 'R-1: cruzar portal marca reino completado');
check(clearEvents.some((e) => e.type === 'realm_cleared'), 'R-1: emite evento realm_cleared');

// Verificar pintura + encendido de faro en R-2
const r2 = buildFallbackRealmWorld(1);
run(r2, {}, 20);
const blueBeacon = r2.beacons.find((b) => b.color === 1)!;
r2.player.x = blueBeacon.x - 50;
r2.player.y = blueBeacon.y - 20;
r2.player.facing = 1;
r2.player.paintColor = 1;
run(r2, { fire: true, right: true }, 1);
run(r2, {}, 20);
check(blueBeacon.lit === true, 'R-2: disparo de pintura azul enciende el faro azul');

// Verificar Pisotón Sísmico (▼ en aire) en R-1
const r1Slam = buildFallbackRealmWorld(0);
run(r1Slam, {}, 20);
r1Slam.player.y -= 60;
r1Slam.player.onGround = false;
r1Slam.player.vy = 1;
run(r1Slam, { down: true }, 12);
check(r1Slam.projectiles.some((p) => p.kind === 'shockwave') || r1Slam.shake > 0, 'R-1: Pisotón Sísmico genera onda de choque');

// Verificar Polaridad en R-3
const r3 = buildFallbackRealmWorld(2);
const pol0 = r3.player.polarity;
run(r3, { spin: true }, 1);
check(r3.player.polarity === -pol0, 'R-3: botón Y invierte polaridad magnética');

if (failures > 0) {
  console.error(`\n✗ Fallaron ${failures} comprobaciones.`);
  process.exit(1);
}

console.log('✔ REINOS ABIERTOS 2.0: TODAS LAS PRUEBAS PASARON AL 100% 🦀🌍');
