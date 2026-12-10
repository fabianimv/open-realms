// ============================================================================
// Art of R-24 Temple of Ages, drawn in code (pixel-art): the Sun Scarab, the
// Dust Mummy and the Glyph Hawk (each also young and old), the Eon Sphinx,
// Little Zuri's sun coin and the decoration (an obelisk and a sundial).
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const GOLD = hex('#fbbf24');
const GOLD_L = hex('#fde68a');
const GOLD_D = hex('#b45309');
const TEAL = hex('#14b8a6');
const TEAL_L = hex('#5eead4');
const TEAL_D = hex('#0f766e');
const LAPIS = hex('#1d4ed8');
const LAPIS_L = hex('#60a5fa');
const SAND = hex('#e7c58f');
const SAND_L = hex('#f5e2bd');
const SAND_D = hex('#b98a52');
const SAND_DD = hex('#8a6235');
const WRAP = hex('#e8dcc2');
const WRAP_D = hex('#b8a888');
const WRAP_DD = hex('#857a63');
const STONE = hex('#a8a29e');
const STONE_L = hex('#d6d3d1');
const STONE_D = hex('#78716c');
const RED = hex('#dc2626');
const EGG = hex('#fef3c7');
const EGG_D = hex('#fcd34d');
const FEATHER = hex('#9a5b2a');
const FEATHER_L = hex('#c98b4e');
const FEATHER_D = hex('#5c3317');
const GREY = hex('#a1a1aa');
const GREY_L = hex('#d4d4d8');
const GREY_D = hex('#71717a');

/** An ellipse filled with `c` (shaded by `shade(x, y)` when given) */
function oval(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, c: (x: number, y: number) => [number, number, number, number]): void {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) pc.set(x, y, c(x, y));
    }
  }
}

/**
 * Sun Scarab: a turquoise beetle carrying a golden sun disk on its back.
 * 0/1 scuttle, 2 rolls curled up into a ball, 3 dizzy after rolling, 4 an
 * egg (rewound), 5 a fossil (aged). Faces right.
 */
function sunScarab(frame: number): PixelCanvas {
  const pc = new PixelCanvas(15, 11);
  if (frame === 4) {
    // A speckled egg with a tiny sun on it
    oval(pc, 7, 6.5, 4, 4.2, (x, y) => (x < 6 && y < 6 ? WHITE : y > 8 ? EGG_D : EGG));
    pc.set(6, 5, GOLD);
    pc.set(8, 7, GOLD);
    pc.set(5, 8, EGG_D);
    pc.set(9, 4, EGG_D);
    pc.outline(K);
    return pc;
  }
  if (frame === 5) {
    // A stone fossil: the shell turned to rock with ribs carved in it
    oval(pc, 7, 6, 6, 4, (x, y) => (y < 4 ? STONE_L : y > 7 ? STONE_D : STONE));
    pc.rect(1, 9, 13, 2, STONE_D);
    for (let i = 0; i < 4; i++) pc.line(4 + i * 2, 3, 3 + i * 2, 8, STONE_D);
    pc.set(12, 5, STONE_D);
    pc.outline(K);
    return pc;
  }
  if (frame === 2) {
    // Curled into a spinning ball: the sun disk shows on the side
    oval(pc, 7, 5.5, 5, 5, (x, y) => (x + y < 10 ? TEAL_L : x + y > 14 ? TEAL_D : TEAL));
    pc.disc(7, 5.5, 2.2, GOLD);
    pc.set(6, 4, GOLD_L);
    pc.line(3, 2, 11, 9, TEAL_D);
    pc.outline(K);
    return pc;
  }
  const step = frame === 1 ? 1 : 0;
  // Legs
  for (let i = 0; i < 3; i++) {
    const lx = 3 + i * 4;
    const up = (i + step) % 2;
    pc.line(lx, 8, lx - 1 + up * 2, 10, K);
  }
  // Shell
  oval(pc, 6.5, 5.5, 5.5, 3.5, (x, y) => (y < 4 ? TEAL_L : y > 6 ? TEAL_D : TEAL));
  pc.line(6, 2, 6, 8, TEAL_D);
  // Head with horn
  pc.rect(11, 4, 3, 3, TEAL_D);
  pc.set(14, 4, TEAL_D);
  pc.set(13, 3, TEAL_L);
  pc.set(13, 5, frame === 3 ? WHITE : RED);
  // The sun disk it carries
  pc.disc(6, 1.8, 2, GOLD);
  pc.set(5, 1, GOLD_L);
  pc.set(7, 3, GOLD_D);
  pc.outline(K);
  if (frame === 3) {
    // Dizzy little stars
    pc.set(2, 0, GOLD_L);
    pc.set(12, 0, WHITE);
  }
  return pc;
}

/**
 * Dust Mummy: a shuffling mummy in frayed bandages with one glowing eye.
 * 0/1 shuffle, 2 lunges with both arms out, 3/4 a little mummy (rewound)
 * waddling. Faces right.
 */
function dustMummy(frame: number): PixelCanvas {
  if (frame >= 3) {
    const pc = new PixelCanvas(11, 12);
    const step = frame === 4 ? 1 : 0;
    // A small bundle of bandages with big eyes
    oval(pc, 5, 6, 3.6, 4.2, (_x, y) => (y % 3 === 0 ? WRAP_D : WRAP));
    pc.rect(3, 4, 5, 2, WRAP_DD);
    pc.rect(4, 4, 1, 1, WHITE);
    pc.rect(6, 4, 1, 1, WHITE);
    pc.set(4, 5, K);
    pc.set(6, 5, K);
    pc.rect(2 + step, 10, 2, 2, WRAP_D);
    pc.rect(6 - step, 10, 2, 2, WRAP_D);
    pc.set(9, 7, WRAP);
    pc.line(8, 6, 9, 7, WRAP_D);
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(14, 17);
  const step = frame === 1 ? 1 : 0;
  const lunge = frame === 2 ? 1 : 0;
  // Legs
  pc.rect(4 - step, 12, 2, 4, WRAP_D);
  pc.rect(8 + step, 12, 2, 4, WRAP);
  pc.rect(3 - step, 16, 3, 1, WRAP_DD);
  pc.rect(8 + step, 16, 3, 1, WRAP_D);
  // Body wrapped in bandages
  for (let y = 5; y < 13; y++) pc.rect(3 + lunge, y, 7, 1, y % 2 === 0 ? WRAP_D : WRAP);
  pc.line(4 + lunge, 6, 9 + lunge, 9, WRAP_DD);
  // Head
  pc.rect(4 + lunge, 0, 6, 5, WRAP);
  pc.rect(4 + lunge, 2, 6, 1, WRAP_D);
  pc.rect(7 + lunge, 2, 2, 1, K);
  pc.set(8 + lunge, 2, frame === 2 ? RED : TEAL_L);
  // Arms
  if (frame === 2) {
    pc.rect(9, 6, 5, 2, WRAP);
    pc.rect(9, 8, 4, 1, WRAP_D);
  } else {
    pc.rect(9, 6, 3, 2, WRAP);
    pc.rect(2, 6, 1, 4, WRAP_D);
  }
  // A loose bandage trailing behind
  pc.line(2, 10, 0, 13 - step, WRAP_D);
  pc.outline(K);
  return pc;
}

/**
 * Glyph Hawk: a falcon with painted eye-markings and a lapis crest.
 * 0/1 flap, 2 dives with its wings folded, 3/4 a fluffy chick (rewound)
 * hopping, 5/6 an old grey hawk (aged) hobbling on the ground. Faces right.
 */
function glyphHawk(frame: number): PixelCanvas {
  if (frame === 3 || frame === 4) {
    const pc = new PixelCanvas(10, 10);
    const up = frame === 4 ? 1 : 0;
    oval(pc, 4.5, 5 - up, 3.6, 3.6, (x, y) => (x < 4 && y < 5 ? EGG : EGG_D));
    pc.set(6, 4 - up, K);
    pc.rect(8, 4 - up, 2, 1, GOLD_D);
    pc.set(2, 2 - up, EGG);
    pc.set(3, 1 - up, LAPIS_L);
    pc.rect(3, 9 - up, 1, 1, GOLD_D);
    pc.rect(6, 9 - up, 1, 1, GOLD_D);
    pc.outline(K);
    return pc;
  }
  if (frame === 5 || frame === 6) {
    const pc = new PixelCanvas(14, 14);
    const step = frame === 6 ? 1 : 0;
    // Hunched over, grey feathers, a drooping crest
    oval(pc, 6, 7, 5, 4, (_x, y) => (y < 6 ? GREY_L : GREY));
    pc.line(1, 6, 0, 10, GREY_D);
    pc.rect(9, 3, 4, 4, GREY);
    pc.set(12, 4, K);
    pc.rect(13, 5, 1, 2, GOLD_D);
    pc.line(9, 2, 7, 4, LAPIS);
    // Folded wing
    pc.line(3, 6, 9, 9, GREY_D);
    // Wobbly legs
    pc.line(5 - step, 11, 4 - step, 13, GOLD_D);
    pc.line(8 + step, 11, 9 + step, 13, GOLD_D);
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(17, 12);
  if (frame === 2) {
    // Diving: a sleek arrow with wings tucked
    oval(pc, 8, 6, 6, 2.6, (_x, y) => (y < 6 ? FEATHER_L : FEATHER));
    pc.line(3, 5, 10, 7, FEATHER_D);
    pc.rect(13, 4, 3, 3, FEATHER);
    pc.set(14, 5, K);
    pc.set(16, 6, GOLD);
    pc.line(12, 6, 14, 6, TEAL_L);
    pc.line(0, 5, 2, 6, FEATHER_D);
    pc.outline(K);
    return pc;
  }
  const up = frame === 0;
  // Wings
  if (up) {
    pc.line(2, 1, 8, 5, FEATHER_D);
    pc.line(3, 1, 9, 4, FEATHER);
    pc.line(4, 0, 9, 3, FEATHER_L);
  } else {
    pc.line(2, 10, 8, 6, FEATHER_D);
    pc.line(3, 10, 9, 7, FEATHER);
    pc.line(4, 11, 9, 8, FEATHER_L);
  }
  // Body and tail
  oval(pc, 8, 6, 5, 2.6, (_x, y) => (y < 6 ? FEATHER_L : FEATHER));
  pc.line(1, 5, 3, 6, FEATHER_D);
  pc.line(1, 7, 3, 6, FEATHER_D);
  // Head with the painted eye-mark and crest
  pc.rect(12, 3, 3, 3, FEATHER);
  pc.set(13, 4, K);
  pc.line(12, 5, 14, 5, TEAL_L);
  pc.set(13, 6, TEAL_L);
  pc.set(15, 4, GOLD);
  pc.set(16, 5, GOLD_D);
  pc.line(11, 2, 13, 2, LAPIS_L);
  pc.set(12, 1, LAPIS);
  pc.outline(K);
  return pc;
}

/**
 * The Eon Sphinx: a lion of living sandstone wearing a striped royal
 * headdress, with a sun disk between its ears. 0/1 prowls, 2 crouches before
 * a pounce, 3 leaps (legs stretched), 4 stuck in the pit, stunned. Faces
 * right.
 */
function sphinx(frame: number): PixelCanvas {
  const pc = new PixelCanvas(42, 32);
  const crouch = frame === 2 ? 3 : 0;
  const leap = frame === 3;
  const stuck = frame === 4;
  const by = stuck ? 18 : 14 + crouch;
  const step = frame === 1 ? 1 : 0;
  // Tail with a tuft
  if (!stuck) {
    pc.line(4, by + 2, 1, by - 4, SAND_D);
    pc.line(1, by - 4, 2, by - 7, SAND_D);
    pc.disc(2, by - 8, 1.6, SAND_DD);
  }
  // Hind and front legs
  const legY = by + 8;
  if (stuck) {
    // Sunk to its chest in rubble, front paws over the edge
    pc.rect(26, by + 4, 9, 3, SAND);
    pc.rect(33, by + 4, 3, 2, SAND_L);
  } else if (leap) {
    pc.line(6, legY - 2, 2, legY + 4, SAND_D);
    pc.line(7, legY - 2, 3, legY + 4, SAND);
    pc.line(30, legY - 3, 38, legY - 1, SAND);
    pc.line(30, legY - 2, 38, legY, SAND_D);
  } else {
    pc.rect(6 - step, legY - 2, 4, 8 - crouch, SAND_D);
    pc.rect(11 + step, legY - 2, 4, 8 - crouch, SAND);
    pc.rect(25 + step, legY - 2, 4, 8 - crouch, SAND_D);
    pc.rect(30 - step, legY - 2, 4, 8 - crouch, SAND);
    for (const x of [5 - step, 10 + step, 24 + step, 29 - step]) pc.rect(x, legY + 5 - crouch, 6, 1, SAND_DD);
  }
  // Body
  oval(pc, 18, by + 2.5, 15, 7.5, (x, y) => (y < by - 1 ? SAND_L : y > by + 6 ? SAND_D : x < 8 ? SAND_D : SAND));
  // Folded wings carved along its back
  pc.line(9, by - 2, 22, by - 3, SAND_L);
  pc.line(10, by - 1, 21, by - 2, SAND_D);
  // Carved glyphs on its flank
  pc.line(12, by + 2, 15, by + 2, SAND_DD);
  pc.set(13, by + 4, SAND_DD);
  pc.disc(19, by + 3, 1, TEAL_D);
  // Chest and headdress
  const hx = 29;
  const hy = by - 12 + (leap ? 2 : 0);
  pc.rect(hx - 1, hy + 5, 11, 10, GOLD);
  for (let y = hy + 5; y < hy + 15; y += 2) pc.rect(hx - 1, y, 11, 1, LAPIS);
  pc.rect(hx - 1, hy + 5, 1, 10, GOLD_D);
  // Face
  pc.rect(hx + 2, hy + 2, 7, 9, SAND);
  pc.rect(hx + 2, hy + 2, 7, 1, SAND_L);
  pc.rect(hx + 1, hy + 1, 9, 2, GOLD);
  pc.rect(hx + 1, hy + 1, 9, 1, GOLD_L);
  // Eyes (kohl-lined) and mouth
  if (stuck) {
    pc.line(hx + 4, hy + 5, hx + 5, hy + 6, K);
    pc.line(hx + 4, hy + 6, hx + 5, hy + 5, K);
    pc.line(hx + 7, hy + 5, hx + 8, hy + 6, K);
    pc.line(hx + 7, hy + 6, hx + 8, hy + 5, K);
  } else {
    pc.rect(hx + 4, hy + 5, 2, 1, K);
    pc.rect(hx + 7, hy + 5, 2, 1, K);
    pc.set(hx + 5, hy + 5, frame === 2 ? RED : TEAL_L);
    pc.set(hx + 8, hy + 5, frame === 2 ? RED : TEAL_L);
    pc.line(hx + 6, hy + 6, hx + 6, hy + 8, SAND_D);
  }
  pc.rect(hx + 5, hy + 9, 3, 1, frame === 2 || leap ? K : SAND_DD);
  // A beard of lapis and the sun disk crowning it
  pc.rect(hx + 5, hy + 11, 2, 3, LAPIS);
  pc.set(hx + 5, hy + 13, LAPIS_L);
  pc.disc(hx + 5, hy - 2, 3, GOLD);
  pc.disc(hx + 4, hy - 3, 1, GOLD_L);
  pc.set(hx + 5, hy - 2, RED);
  if (stuck) {
    // The pit's rubble around it
    for (let x = 0; x < 42; x++) pc.rect(x, 28 + ((x * 7) % 3 === 0 ? -1 : 0), 1, 4 - ((x * 7) % 3 === 0 ? -1 : 0), (x * 5) % 4 === 0 ? STONE_D : STONE);
    pc.rect(3, 26, 4, 2, STONE_L);
    pc.rect(20, 25, 5, 3, STONE);
    // Stars circling its head
    pc.set(hx - 2, hy - 3, GOLD_L);
    pc.set(hx + 11, hy - 1, WHITE);
  }
  pc.outline(K);
  return pc;
}

function sunCoin(): PixelCanvas {
  // A worn golden coin stamped with a rising sun
  const pc = new PixelCanvas(11, 11);
  pc.disc(5, 5, 4.6, GOLD);
  pc.disc(5, 5, 3.4, GOLD_L);
  pc.rect(3, 6, 5, 1, GOLD_D);
  pc.disc(5, 5.6, 1.6, GOLD_D);
  pc.set(5, 2, GOLD_D);
  pc.set(2, 4, GOLD_D);
  pc.set(8, 4, GOLD_D);
  pc.set(3, 3, WHITE);
  pc.outline(K);
  return pc;
}

function obelisk(): PixelCanvas {
  // A tall sandstone needle with a golden cap and carved glyphs
  const pc = new PixelCanvas(10, 32);
  for (let y = 4; y < 30; y++) {
    const inset = Math.floor((30 - y) / 13);
    pc.rect(1 + inset, y, 8 - inset * 2, 1, SAND);
    pc.set(1 + inset, y, SAND_L);
    pc.set(8 - inset, y, SAND_D);
  }
  pc.line(5, 0, 2, 4, GOLD);
  pc.line(5, 0, 7, 4, GOLD_D);
  pc.rect(3, 2, 4, 2, GOLD);
  pc.set(4, 1, GOLD_L);
  // Glyphs: an eye, a bird, a wave and a sun
  pc.rect(4, 8, 3, 1, TEAL_D);
  pc.set(5, 9, TEAL_D);
  pc.line(4, 12, 6, 13, SAND_DD);
  pc.set(6, 12, SAND_DD);
  pc.line(3, 17, 6, 17, LAPIS);
  pc.set(4, 16, LAPIS);
  pc.disc(5, 22, 1.2, GOLD_D);
  pc.rect(0, 30, 10, 2, SAND_DD);
  pc.outline(K);
  return pc;
}

function sundial(): PixelCanvas {
  // A round stone dial on a short pillar, its gnomon casting a shadow
  const pc = new PixelCanvas(18, 16);
  oval(pc, 9, 4, 8, 3, (_x, y) => (y < 4 ? STONE_L : STONE));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    pc.set(Math.round(9 + Math.cos(ang) * 6.5), Math.round(4 + Math.sin(ang) * 2.3), STONE_D);
  }
  pc.line(9, 4, 13, 5, STONE_D);
  pc.line(9, 4, 9, 0, GOLD_D);
  pc.line(9, 0, 11, 3, GOLD);
  pc.rect(6, 7, 6, 7, STONE);
  pc.rect(6, 7, 1, 7, STONE_L);
  pc.rect(11, 7, 1, 7, STONE_D);
  pc.rect(4, 14, 10, 2, STONE_D);
  pc.outline(K);
  return pc;
}

export function buildTempleArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 6; f++) out.push({ name: `e_sun_scarab${f}`, pc: sunScarab(f), mirror: true });
  for (let f = 0; f < 5; f++) out.push({ name: `e_dust_mummy${f}`, pc: dustMummy(f), mirror: true });
  for (let f = 0; f < 7; f++) out.push({ name: `e_glyph_hawk${f}`, pc: glyphHawk(f), mirror: true });
  for (let f = 0; f < 5; f++) out.push({ name: `b_sphinx${f}`, pc: sphinx(f), mirror: true });
  out.push({ name: 'o_quest_suncoin', pc: sunCoin(), mirror: false });
  out.push({ name: 'd_obelisk', pc: obelisk(), mirror: false });
  out.push({ name: 'd_sundial', pc: sundial(), mirror: false });
  return out;
}
