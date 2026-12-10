// ============================================================================
// Art of R-23 Haunted Manor, drawn in code (pixel-art): the Rattle Armor, the
// Belfry Bat, the Sheet Specter, the Phantom Duke, the critters while you
// possess them, Little Pip's locket and the decoration (a gravestone and a
// candelabra).
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const STEEL = hex('#94a3b8');
const STEEL_L = hex('#cbd5e1');
const STEEL_D = hex('#475569');
const STEEL_DD = hex('#334155');
const PLUME = hex('#b91c1c');
const PLUME_L = hex('#ef4444');
const GOLD = hex('#facc15');
const GOLD_D = hex('#b45309');
const GHOST = hex('#a7f3d0');
const GHOST_L = hex('#ecfdf5');
const GHOST_D = hex('#6ee7b7');
const PURPLE = hex('#7c3aed');
const PURPLE_L = hex('#a78bfa');
const PURPLE_D = hex('#4c1d95');
const SHEET = hex('#f1f5f9');
const SHEET_D = hex('#cbd5e1');
const SHEET_DD = hex('#94a3b8');
const BAT = hex('#3f3f46');
const BAT_L = hex('#71717a');
const BAT_D = hex('#18181b');
const STONE = hex('#9ca3af');
const STONE_L = hex('#d1d5db');
const STONE_D = hex('#6b7280');

/**
 * Rattle Armor: an empty suit of plate armour with a red plume. 0/1 walk,
 * 2 charges (leans in, red eyes in the visor), 3 dazed (helmet askew).
 * `host`: possessed by you, the visor glows ghost-green. Faces right.
 */
function rattleArmor(frame: number, host = false): PixelCanvas {
  const pc = new PixelCanvas(14, 17);
  const lean = frame === 2 ? 1 : 0;
  const step = frame === 1 ? 1 : 0;
  // Legs (greaves) and sabatons
  pc.rect(4 - step, 12, 2, 4, STEEL_D);
  pc.rect(8 + step, 12, 2, 4, STEEL);
  pc.rect(3 - step, 16, 3, 1, STEEL_DD);
  pc.rect(8 + step, 16, 3, 1, STEEL_D);
  // Tassets (the skirt of plates)
  pc.rect(3, 11, 8, 2, STEEL_D);
  pc.set(5, 12, STEEL_DD);
  pc.set(8, 12, STEEL_DD);
  // Breastplate
  for (let y = 6; y < 11; y++) pc.rect(3 + lean, y, 8, 1, y === 6 ? STEEL_L : STEEL);
  pc.rect(4 + lean, 7, 1, 3, STEEL_L);
  pc.set(7 + lean, 8, STEEL_D);
  // Pauldrons and arms
  pc.rect(2 + lean, 6, 2, 2, STEEL_L);
  pc.rect(10 + lean, 6, 2, 2, STEEL_L);
  pc.rect(2 + lean, 8, 1, 3, STEEL_D);
  pc.rect(11 + lean, 8, 1, frame === 2 ? 2 : 3, STEEL_D);
  if (frame === 2) {
    // Arm thrust forward with a mailed fist
    pc.rect(12, 8, 2, 1, STEEL);
    pc.set(13, 7, STEEL_L);
  }
  // Helmet: a great helm with a slit visor
  const askew = frame === 3 ? 1 : 0;
  const hx = 4 + lean + askew;
  const hy = 1 + askew;
  pc.rect(hx, hy, 6, 5, STEEL);
  pc.rect(hx, hy, 6, 1, STEEL_L);
  pc.rect(hx + 1, hy + 2, 4, 1, BAT_D);
  if (host) {
    pc.set(hx + 2, hy + 2, GHOST);
    pc.set(hx + 4, hy + 2, GHOST);
  } else if (frame === 2) {
    pc.set(hx + 2, hy + 2, PLUME_L);
    pc.set(hx + 4, hy + 2, PLUME_L);
  } else if (frame === 3) {
    pc.set(hx + 3, hy + 2, STEEL_D);
  }
  pc.set(hx + 3, hy + 4, STEEL_D);
  // Plume
  pc.rect(hx + 1, hy - 1, 3, 1, PLUME);
  pc.set(hx, hy - 1, PLUME_L);
  if (frame !== 3) pc.set(hx - 1, hy, PLUME);
  pc.outline(K);
  return pc;
}

/**
 * Belfry Bat: a big-eared bell-tower bat. 0 hangs upside down wrapped in its
 * wings, 1/2 flaps (wings up, wings down), 3 dazed. `host`: possessed by
 * you, its eyes glow ghost-green. Faces right.
 */
function belfryBat(frame: number, host = false): PixelCanvas {
  const pc = new PixelCanvas(14, 10);
  const eye = host ? GHOST : frame === 3 ? BAT_L : hex('#fbbf24');
  if (frame === 0) {
    // Upside down: feet on top, wrapped body, head below
    pc.set(6, 0, BAT_L);
    pc.set(8, 0, BAT_L);
    for (let y = 1; y < 7; y++) pc.rect(5, y, 5, 1, y < 3 ? BAT_D : BAT);
    pc.rect(4, 3, 1, 3, BAT_D);
    pc.rect(10, 3, 1, 3, BAT_D);
    pc.rect(5, 7, 5, 2, BAT_L);
    pc.set(5, 9, BAT_L);
    pc.set(9, 9, BAT_L);
    pc.set(6, 8, eye);
    pc.set(8, 8, eye);
    pc.outline(K);
    return pc;
  }
  // Body and head
  pc.disc(7, 5, 2.4, BAT);
  pc.rect(8, 2, 4, 3, BAT_L);
  pc.set(8, 1, BAT_L);
  pc.set(11, 1, BAT_L);
  pc.set(10, 3, eye);
  pc.set(11, 3, frame === 3 ? BAT_D : eye);
  pc.set(10, 4, WHITE);
  // Wings
  if (frame === 1) {
    pc.line(6, 4, 1, 0, BAT_D);
    pc.line(6, 5, 2, 2, BAT);
    pc.line(2, 2, 0, 1, BAT_D);
    pc.line(7, 4, 4, 1, BAT);
  } else if (frame === 2) {
    pc.line(6, 5, 1, 8, BAT_D);
    pc.line(6, 6, 2, 9, BAT);
    pc.line(7, 6, 5, 9, BAT_D);
  } else {
    // Dazed: wings drooping
    pc.line(5, 6, 1, 7, BAT_D);
    pc.line(9, 6, 12, 8, BAT_D);
  }
  pc.set(7, 8, BAT_L);
  pc.outline(K);
  return pc;
}

/**
 * Sheet Specter: a floating bedsheet with a stitched patch and two holes
 * for eyes. 0/1 drifts (the hem waves), 2 chases (grumpy brows, arms out),
 * 3 flees from a ghost (wide eyes, mouth open). Faces right.
 */
function sheetSpecter(frame: number): PixelCanvas {
  const pc = new PixelCanvas(14, 15);
  const wave = frame === 1 ? 1 : 0;
  for (let y = 0; y < 13; y++) {
    for (let x = 1; x < 13; x++) {
      const dx = (x - 6.5) / 5.5;
      if (y < 6 && dx * dx + ((y - 6) / 6) * ((y - 6) / 6) > 1) continue;
      pc.set(x, y, x < 4 ? SHEET : x > 10 ? SHEET_D : y > 9 ? SHEET_D : SHEET);
    }
  }
  // Wavy hem
  for (let x = 1; x < 13; x++) {
    if ((x + wave) % 3 !== 0) pc.set(x, 13, SHEET_D);
    if ((x + wave) % 3 === 1) pc.set(x, 14, SHEET_DD);
  }
  // Patch
  pc.rect(3, 8, 2, 2, hex('#c4b5fd'));
  pc.set(3, 10, SHEET_DD);
  // Arms out when it chases
  if (frame === 2) {
    pc.line(12, 6, 13, 8, SHEET);
    pc.set(0, 8, SHEET);
  }
  // Face
  if (frame === 3) {
    pc.rect(6, 3, 2, 3, K);
    pc.rect(9, 3, 2, 3, K);
    pc.rect(7, 7, 3, 3, K);
  } else {
    pc.rect(6, 4, 2, 2, K);
    pc.rect(9, 4, 2, 2, K);
    if (frame === 2) {
      pc.set(6, 3, K);
      pc.set(10, 3, K);
    }
    pc.line(7, 8, 9, 8, SHEET_DD);
  }
  pc.outline(K);
  return pc;
}

/**
 * The Phantom Duke: a pale spectral nobleman in a top hat and a high-collared
 * cape, with a monocle and a curled moustache, trailing a wisp instead of
 * legs. 0/1 drifts, 2 swoops (arms out, cape flared), 3 lies on the floor,
 * solid with fright. Faces right.
 */
function duke(frame: number): PixelCanvas {
  if (frame === 3) {
    const pc = new PixelCanvas(30, 16);
    // Lying on his back, hat rolled away, eyes spinning
    for (let y = 6; y < 14; y++) {
      for (let x = 3; x < 24; x++) {
        const dx = (x - 13) / 10.5;
        const dy = (y - 10) / 4;
        if (dx * dx + dy * dy > 1) continue;
        pc.set(x, y, y < 9 ? PURPLE : PURPLE_D);
      }
    }
    // Shirt front and face
    pc.rect(9, 7, 6, 3, GHOST_L);
    pc.disc(20, 9, 3.6, GHOST);
    pc.rect(18, 7, 4, 2, GHOST_L);
    pc.set(19, 8, K);
    pc.set(21, 8, K);
    pc.set(20, 7, K);
    pc.line(18, 11, 22, 11, WHITE);
    // Wispy tail fading out
    pc.line(0, 10, 3, 10, GHOST_D);
    pc.line(1, 12, 4, 11, GHOST);
    // Hat on the floor
    pc.rect(25, 9, 4, 4, BAT_D);
    pc.rect(24, 13, 6, 1, BAT_D);
    pc.rect(25, 11, 4, 1, PLUME);
    // Dizzy stars
    pc.set(16, 2, GOLD);
    pc.set(22, 1, hex('#fde047'));
    pc.set(19, 3, WHITE);
    pc.rect(0, 14, 30, 2, hex('#57534e'));
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(26, 32);
  const sway = frame === 1 ? 1 : 0;
  const swoop = frame === 2;
  // Wispy tail curling below the cape
  for (let y = 22; y < 32; y++) {
    const k = (y - 22) / 10;
    const cx = 12 - Math.round(Math.sin(k * 3 + sway) * 3) - Math.round(k * 4);
    const half = Math.max(0, Math.round(4 * (1 - k)));
    for (let x = cx - half; x <= cx + half; x++) pc.set(x, y, k > 0.6 ? GHOST_D : GHOST);
  }
  // Cape: purple outside, red lining showing at the edges
  const flare = swoop ? 3 : sway;
  for (let y = 10; y < 25; y++) {
    const k = (y - 10) / 15;
    const half = Math.round(5 + k * (4 + flare));
    for (let x = 12 - half; x <= 12 + half; x++) {
      const edge = x === 12 - half || x === 12 + half;
      pc.set(x, y, edge ? PLUME : x < 10 ? PURPLE_L : PURPLE);
    }
  }
  // High collar
  pc.rect(6, 8, 3, 4, PURPLE_D);
  pc.rect(16, 8, 3, 4, PURPLE_D);
  pc.set(7, 7, PURPLE);
  pc.set(17, 7, PURPLE);
  // Shirt front, cravat and a gold pin
  pc.rect(10, 11, 5, 7, GHOST_L);
  pc.rect(11, 11, 3, 2, WHITE);
  pc.set(12, 13, GOLD);
  // Arms: out to the sides in a swoop, folded otherwise
  if (swoop) {
    pc.line(16, 13, 23, 10, PURPLE);
    pc.line(16, 14, 24, 11, PURPLE_D);
    pc.disc(24, 10, 1.3, GHOST);
    pc.line(8, 13, 2, 11, PURPLE);
    pc.disc(1, 11, 1.2, GHOST);
  } else {
    pc.line(15, 15, 18, 16, PURPLE_D);
    pc.disc(18, 16, 1.2, GHOST);
  }
  // Head: pale and long
  for (let y = 2; y < 10; y++) {
    for (let x = 8; x < 17; x++) {
      const dx = (x - 12.5) / 4.2;
      const dy = (y - 5.5) / 4.2;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, x < 11 ? GHOST_L : GHOST);
    }
  }
  // Eyes: a monocle on the right one
  pc.set(11, 5, K);
  pc.disc(14, 5, 1.5, GOLD);
  pc.set(14, 5, K);
  pc.set(15, 6, GOLD_D);
  pc.line(15, 7, 16, 10, GOLD);
  // Curled moustache
  pc.line(10, 7, 15, 7, WHITE);
  pc.set(9, 6, WHITE);
  pc.set(16, 6, WHITE);
  pc.set(12, 8, swoop ? K : GHOST_D);
  // Top hat with a red band, tilted with the sway
  pc.rect(9 + sway, 0, 7, 3, BAT_D);
  pc.rect(9 + sway, 2, 7, 1, PLUME);
  pc.rect(7, 3, 11, 1, BAT_D);
  pc.outline(K);
  return pc;
}

function locket(): PixelCanvas {
  // Little Pip's locket: a gold heart on a thin chain, a tiny pearl in it
  const pc = new PixelCanvas(11, 13);
  pc.line(2, 0, 5, 4, GOLD_D);
  pc.line(8, 0, 5, 4, GOLD_D);
  pc.set(2, 0, GOLD);
  pc.set(8, 0, GOLD);
  for (let y = 5; y < 13; y++) {
    for (let x = 1; x < 10; x++) {
      const l = (x - 3.2) ** 2 + (y - 6.6) ** 2 < 5.2;
      const r = (x - 6.8) ** 2 + (y - 6.6) ** 2 < 5.2;
      const v = y >= 7 && Math.abs(x - 5) <= 12 - y;
      if (!l && !r && !v) continue;
      pc.set(x, y, x < 5 && y < 9 ? hex('#fde047') : GOLD);
    }
  }
  pc.disc(5, 8, 1.1, WHITE);
  pc.set(5, 8, hex('#f5d0fe'));
  pc.outline(K);
  return pc;
}

function gravestone(): PixelCanvas {
  // A mossy round-topped gravestone with a crack and a little cross
  const pc = new PixelCanvas(14, 17);
  for (let y = 1; y < 15; y++) {
    for (let x = 2; x < 12; x++) {
      if (y < 5) {
        const dx = (x - 6.5) / 4.6;
        const dy = (y - 5) / 4;
        if (dx * dx + dy * dy > 1) continue;
      }
      pc.set(x, y, x < 4 ? STONE_L : x > 9 ? STONE_D : STONE);
    }
  }
  // Cross carved on it
  pc.rect(6, 4, 2, 7, STONE_D);
  pc.rect(4, 6, 6, 2, STONE_D);
  // Crack and moss
  pc.line(9, 9, 10, 13, STONE_D);
  pc.set(2, 13, hex('#4d7c0f'));
  pc.set(3, 14, hex('#65a30d'));
  pc.set(10, 2, hex('#65a30d'));
  // Dirt mound
  pc.rect(0, 15, 14, 2, hex('#44403c'));
  pc.rect(1, 14, 2, 1, hex('#57534e'));
  pc.outline(K);
  return pc;
}

function candelabra(): PixelCanvas {
  // A tall brass candelabra with three candles and pale ghost-green flames
  const pc = new PixelCanvas(13, 24);
  const brass = hex('#ca8a04');
  const brassL = hex('#fde047');
  // Foot and stem
  pc.rect(3, 22, 7, 2, brass);
  pc.rect(4, 21, 5, 1, brassL);
  pc.rect(6, 9, 1, 12, brass);
  pc.set(6, 15, brassL);
  // Arms
  pc.line(1, 6, 1, 9, brass);
  pc.line(1, 9, 11, 9, brass);
  pc.line(11, 9, 11, 6, brass);
  // Candles with drips
  for (const x of [1, 6, 11]) {
    pc.rect(x, x === 6 ? 2 : 4, 1, x === 6 ? 7 : 2, hex('#fef3c7'));
    pc.disc(x, x === 6 ? 0 : 2, 0.9, GHOST);
  }
  pc.set(6, 4, hex('#fde68a'));
  pc.outline(K);
  return pc;
}

export function buildManorArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_rattle_armor${f}`, pc: rattleArmor(f), mirror: true });
    out.push({ name: `e_belfry_bat${f}`, pc: belfryBat(f), mirror: true });
    out.push({ name: `e_sheet_specter${f}`, pc: sheetSpecter(f), mirror: true });
    out.push({ name: `b_duke${f}`, pc: duke(f), mirror: true });
  }
  // The critters while you are inside them
  for (let f = 0; f < 2; f++) {
    out.push({ name: `o_host_armor${f}`, pc: rattleArmor(f, true), mirror: true });
    out.push({ name: `o_host_bat${f}`, pc: belfryBat(f + 1, true), mirror: true });
  }
  out.push({ name: 'o_quest_locket', pc: locket(), mirror: false });
  out.push({ name: 'd_gravestone', pc: gravestone(), mirror: false });
  out.push({ name: 'd_candelabra', pc: candelabra(), mirror: false });
  return out;
}
