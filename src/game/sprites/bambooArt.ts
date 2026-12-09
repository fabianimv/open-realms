// ============================================================================
// Art of R-22 Bamboo Peaks, drawn in code (pixel-art): the Mist Frog, the
// Kite Sparrow, the Nut Monkey, the Jade Mantis, Little Koi's tea kettle and
// the decoration (a pagoda and a stone lantern).
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const JADE = hex('#10b981');
const JADE_L = hex('#6ee7b7');
const JADE_D = hex('#047857');
const JADE_DD = hex('#064e3b');
const GOLD = hex('#facc15');
const RED = hex('#dc2626');
const RED_D = hex('#991b1b');
const WOOD = hex('#7c2d12');
const WOOD_L = hex('#9a3412');
const STONE = hex('#a8a29e');
const STONE_L = hex('#d6d3d1');
const STONE_D = hex('#78716c');
const BROWN = hex('#92400e');
const BROWN_L = hex('#b45309');
const BROWN_D = hex('#78350f');
const TAN = hex('#fcd34d');

function mistFrog(frame: number): PixelCanvas {
  // Mist frog: a pale teal frog with big round eyes and a wisp of mist on
  // its back. 0/1 breathes, 2 crouches before a hop, 3 in the air (legs out).
  const pc = new PixelCanvas(15, 12);
  const skin = hex('#5eead4');
  const skinD = hex('#0f766e');
  const belly = hex('#ccfbf1');
  const air = frame === 3;
  const crouch = frame === 2 ? 1 : 0;
  const top = air ? 2 : 4 + crouch;
  // Body
  for (let y = top; y < (air ? 9 : 11); y++) {
    for (let x = 2; x < 13; x++) {
      const dx = (x - 7.5) / 5.5;
      const dy = (y - (top + 3)) / 3.3;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, y >= top + 4 ? belly : x < 6 ? hex('#99f6e4') : skin);
    }
  }
  // Eyes on top of the head
  for (const ex of [8, 11]) {
    pc.disc(ex, top - (frame === 1 ? 0 : 1), 1.5, skin);
    pc.set(ex, top - 1 - (frame === 1 ? 0 : 1) + 1, K);
  }
  // Mouth
  pc.line(9, top + 3, 12, top + 3, skinD);
  // Legs
  if (air) {
    pc.line(3, 8, 0, 11, skinD);
    pc.line(4, 8, 2, 11, skin);
    pc.line(11, 8, 14, 10, skin);
  } else {
    pc.rect(2, 10, 3, 1, skinD);
    pc.rect(10, 10, 3, 1, skinD);
  }
  // Wisp of mist
  pc.set(3, top - 1, WHITE);
  pc.set(4, top - 2 - (frame & 1), hex('#e0f2fe'));
  pc.outline(K);
  return pc;
}

function kiteSparrow(frame: number): PixelCanvas {
  // Kite sparrow: a brown sparrow with a red paper-kite tail. 0/1 glides
  // (wings up and down), 2/3 swoops with its wings folded back. Faces right.
  const pc = new PixelCanvas(17, 11);
  const swoop = frame >= 2;
  // Kite tail: a ribbon with little bows
  const wave = frame & 1;
  for (let i = 0; i < 4; i++) pc.set(i, 6 + ((i + wave) % 2), RED);
  pc.set(1, 5 + wave, GOLD);
  // Body
  for (let y = 3; y < 9; y++) {
    for (let x = 4; x < 14; x++) {
      const dx = (x - 9) / 5;
      const dy = (y - 6) / 3;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, y >= 7 ? TAN : x < 8 ? BROWN_D : BROWN);
    }
  }
  // Head and beak
  pc.disc(13, 4, 2.2, BROWN);
  pc.set(13, 3, K);
  pc.set(16, 5, GOLD);
  pc.set(15, 5, GOLD);
  pc.set(12, 5, WHITE);
  // Wings
  if (swoop) {
    pc.line(6, 4, 11, 5, BROWN_D);
    pc.line(6, 5, 10, 6, BROWN_L);
  } else if (frame === 0) {
    pc.line(7, 4, 4, 0, BROWN_L);
    pc.line(8, 4, 6, 0, BROWN);
    pc.line(9, 4, 8, 1, BROWN_L);
  } else {
    pc.line(7, 7, 4, 10, BROWN_L);
    pc.line(8, 7, 6, 10, BROWN);
  }
  pc.outline(K);
  return pc;
}

function nutMonkey(frame: number): PixelCanvas {
  // Nut monkey: a little golden monkey with a curly tail. 0/1 sits (tail
  // sways), 2 throws an acorn, 3 dazed (stars around its head). Faces right.
  const pc = new PixelCanvas(14, 15);
  const fur = hex('#d97706');
  const furD = hex('#92400e');
  const face = hex('#fde68a');
  const dazed = frame === 3;
  const oy = dazed ? 2 : 0;
  // Tail
  const sway = frame === 1 ? 1 : 0;
  pc.line(3, 12, 1, 9 - sway, furD);
  pc.line(1, 9 - sway, 2, 6 - sway, furD);
  pc.set(3, 6 - sway, furD);
  // Body
  for (let y = 7 + oy; y < 14; y++) {
    for (let x = 3; x < 11; x++) {
      const dx = (x - 7) / 4;
      const dy = (y - (10 + oy / 2)) / 3.5;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, x > 6 && y > 9 + oy ? face : fur);
    }
  }
  // Head
  pc.disc(8, 4 + oy, 3.4, fur);
  pc.disc(9, 5 + oy, 2, face);
  pc.disc(4, 3 + oy, 1.2, fur);
  if (dazed) {
    pc.line(8, 3 + oy, 10, 5 + oy, K);
    pc.line(10, 3 + oy, 8, 5 + oy, K);
    pc.set(2, 0, GOLD);
    pc.set(12, 1, GOLD);
    pc.set(7, 0, hex('#fde047'));
  } else {
    pc.set(9, 4, K);
    pc.set(11, 4, K);
    pc.set(10, 6, furD);
  }
  // Arm: raised with an acorn when it throws
  if (frame === 2) {
    pc.line(10, 8, 12, 4, fur);
    pc.disc(12, 2, 1.4, BROWN_L);
    pc.rect(11, 1, 3, 1, BROWN_D);
  } else {
    pc.line(9, 9 + oy, 11, 11 + oy, fur);
  }
  // Feet
  pc.rect(4, 14, 2, 1, furD);
  pc.rect(8, 14, 2, 1, furD);
  pc.outline(K);
  return pc;
}

function scythe(pc: PixelCanvas, x0: number, y0: number, x1: number, y1: number, bx: number, by: number): void {
  // An arm from (x0, y0) to the elbow (x1, y1), then the jade blade to (bx, by)
  pc.line(x0, y0, x1, y1, JADE_D);
  pc.line(x0, y0 + 1, x1, y1 + 1, JADE);
  pc.line(x1, y1, bx, by, JADE_L);
  pc.line(x1 + 1, y1, bx + 1, by, WHITE);
  pc.line(x1, y1 + 1, bx - 1, by + 1, JADE_D);
}

function mantis(frame: number): PixelCanvas {
  // Jade Mantis: a tall praying mantis of green jade with gold eyes and a
  // temple-guard collar. 0/1 walks, 2 raises its scythes, 3 slashes forward,
  // 4 flipped on its back (legs kicking). Faces right.
  if (frame === 4) {
    const pc = new PixelCanvas(40, 20);
    // Belly up: a long segmented abdomen
    for (let y = 8; y < 18; y++) {
      for (let x = 2; x < 30; x++) {
        const dx = (x - 16) / 14;
        const dy = (y - 13) / 5;
        if (dx * dx + dy * dy > 1) continue;
        pc.set(x, y, (x % 5 === 0) ? JADE_D : y < 11 ? JADE_L : JADE);
      }
    }
    // Head upside down
    pc.disc(33, 14, 4, JADE);
    pc.disc(34, 16, 1.3, GOLD);
    pc.line(33, 11, 36, 9, K);
    pc.line(36, 11, 33, 9, K);
    // Legs and scythes kicking in the air
    for (const [x, k] of [[8, 0], [14, 1], [20, 0]] as const) {
      pc.line(x, 9, x - 2 + k * 2, 2, JADE_D);
      pc.line(x - 2 + k * 2, 2, x + k, 0, JADE_D);
    }
    pc.line(26, 9, 30, 2, JADE_L);
    pc.line(30, 2, 34, 4, WHITE);
    // Stars of the daze
    pc.set(38, 6, GOLD);
    pc.set(36, 3, hex('#fde047'));
    pc.rect(0, 18, 40, 2, hex('#a3a3a3'));
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(32, 40);
  const step = frame === 1 ? 1 : 0;
  // Back legs
  pc.line(9, 26, 5, 39, JADE_D);
  pc.line(12, 26, 13 + step, 39, JADE_D);
  pc.line(16, 24, 19 - step, 39, JADE_D);
  // Abdomen: long, leaning back, with segments
  for (let y = 16; y < 30; y++) {
    for (let x = 2; x < 18; x++) {
      const dx = (x - 10) / 8;
      const dy = (y - 23) / 6;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, (x + y) % 6 === 0 ? JADE_D : x < 7 ? JADE_L : JADE);
    }
  }
  // Wings folded on the back
  pc.line(4, 18, 15, 15, JADE_L);
  pc.line(4, 19, 15, 16, hex('#a7f3d0'));
  // Thorax rising up
  for (let y = 7; y < 20; y++) {
    pc.rect(16 + Math.floor((20 - y) / 3), y, 4, 1, y < 10 ? JADE_L : JADE);
  }
  // Gold collar of the temple guard
  pc.rect(19, 9, 6, 2, GOLD);
  pc.set(21, 11, hex('#b45309'));
  // Head: a triangle with big gold eyes and antennae
  pc.disc(24, 5, 3.2, JADE);
  pc.disc(26, 4, 1.6, GOLD);
  pc.set(27, 4, K);
  pc.disc(22, 3, 1.2, GOLD);
  pc.line(24, 2, 21, 0, JADE_DD);
  pc.line(25, 2, 28, 0, JADE_DD);
  pc.set(26, 8, JADE_D);
  // Scythes
  if (frame === 2) {
    scythe(pc, 21, 12, 24, 4, 30, 1);
    scythe(pc, 20, 14, 22, 8, 28, 8);
  } else if (frame === 3) {
    scythe(pc, 21, 12, 27, 14, 31, 22);
    scythe(pc, 20, 14, 26, 17, 29, 26);
  } else {
    scythe(pc, 21, 12, 25, 16, 27, 11);
    scythe(pc, 20, 14, 23, 19, 25, 14);
  }
  // Front legs
  pc.line(18, 22, 22 - step, 39, JADE_D);
  pc.line(17, 22, 15 + step, 39, JADE_DD);
  pc.outline(K);
  return pc;
}

function teaKettle(): PixelCanvas {
  // Little Koi's grandma's tea kettle: cast iron, round, with a bamboo handle
  const pc = new PixelCanvas(15, 13);
  const iron = hex('#334155');
  const ironL = hex('#64748b');
  for (let y = 5; y < 12; y++) {
    for (let x = 2; x < 13; x++) {
      const dx = (x - 7.5) / 5.5;
      const dy = (y - 8.5) / 3.6;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, x < 6 && y < 9 ? ironL : iron);
    }
  }
  // Studs on the iron
  for (const [x, y] of [[5, 8], [8, 7], [10, 9], [7, 10]]) pc.set(x, y, hex('#94a3b8'));
  // Lid and knob
  pc.rect(5, 4, 6, 1, ironL);
  pc.set(7, 3, ironL);
  pc.set(8, 3, ironL);
  // Spout
  pc.line(12, 8, 14, 5, iron);
  // Bamboo handle
  pc.line(3, 5, 5, 1, hex('#65a30d'));
  pc.line(5, 1, 10, 1, hex('#84cc16'));
  pc.line(10, 1, 12, 5, hex('#65a30d'));
  pc.outline(K);
  return pc;
}

function pagoda(): PixelCanvas {
  // A small three-tier pagoda with red pillars and curled green roofs
  const pc = new PixelCanvas(30, 44);
  const roof = hex('#166534');
  const roofL = hex('#22c55e');
  const tier = (y: number, half: number, h: number) => {
    // Walls and pillars
    pc.rect(15 - half + 3, y + 3, (half - 3) * 2, h, hex('#fef3c7'));
    pc.rect(15 - half + 3, y + 3, 2, h, RED);
    pc.rect(15 + half - 5, y + 3, 2, h, RED);
    pc.rect(14, y + 5, 2, h - 2, RED_D);
    // Roof: wide, with curled tips
    for (let i = 0; i < 3; i++) pc.rect(15 - half + i, y + 2 - i, (half - i) * 2, 1, i === 2 ? roofL : roof);
    pc.set(15 - half - 1, y + 1, roofL);
    pc.set(15 + half, y + 1, roofL);
  };
  tier(31, 15, 9);
  tier(19, 12, 9);
  tier(8, 9, 8);
  // Spire
  pc.rect(14, 0, 2, 7, GOLD);
  pc.set(13, 2, GOLD);
  pc.set(16, 4, GOLD);
  // Stone base
  pc.rect(2, 41, 26, 3, STONE);
  pc.rect(2, 41, 26, 1, STONE_L);
  pc.outline(K);
  return pc;
}

function stoneLantern(): PixelCanvas {
  // A stone garden lantern with a warm light inside and moss on its cap
  const pc = new PixelCanvas(14, 24);
  // Base and post
  pc.rect(2, 21, 10, 3, STONE_D);
  pc.rect(2, 21, 10, 1, STONE);
  pc.rect(5, 13, 4, 8, STONE);
  pc.rect(5, 13, 1, 8, STONE_L);
  // Light box
  pc.rect(3, 7, 8, 6, STONE);
  pc.rect(5, 8, 4, 4, hex('#fde047'));
  pc.rect(6, 9, 2, 2, hex('#fef9c3'));
  // Cap with moss
  pc.rect(1, 5, 12, 2, STONE_D);
  pc.rect(3, 3, 8, 2, STONE);
  pc.rect(6, 1, 2, 2, STONE_L);
  pc.set(2, 5, hex('#4d7c0f'));
  pc.set(3, 4, hex('#65a30d'));
  pc.set(10, 4, hex('#65a30d'));
  pc.outline(K);
  return pc;
}

export function buildBambooArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_mist_frog${f}`, pc: mistFrog(f), mirror: true });
    out.push({ name: `e_kite_sparrow${f}`, pc: kiteSparrow(f), mirror: true });
    out.push({ name: `e_nut_monkey${f}`, pc: nutMonkey(f), mirror: true });
  }
  for (let f = 0; f < 5; f++) out.push({ name: `b_mantis${f}`, pc: mantis(f), mirror: true });
  out.push({ name: 'o_quest_kettle', pc: teaKettle(), mirror: false });
  out.push({ name: 'd_pagoda', pc: pagoda(), mirror: false });
  out.push({ name: 'd_stone_lantern', pc: stoneLantern(), mirror: false });
  return out;
}
