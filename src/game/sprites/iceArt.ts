// ============================================================================
// Arte de R-7 Glaciar Aurora, dibujado por código (pixel-art): pingüino,
// muñeco de nieve, carámbano, el Yeti Glacial, la bufanda perdida, el iglú y
// el pino nevado.
// ============================================================================

import { hex, PixelCanvas, shade, type RGBA } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const SNOW = hex('#eef6ff');
const SNOW_D = hex('#b9cfe8');
const ICE = hex('#9edcff');
const ICE_D = hex('#3b8fd0');
const ORANGE = hex('#ff9f1c');

function penguin(slide: boolean): PixelCanvas {
  const pc = new PixelCanvas(16, 16);
  const body = hex('#1f2a44');
  if (slide) {
    // De panza, deslizándose
    pc.disc(8, 11, 5.2, body);
    pc.rect(3, 9, 11, 5, body);
    pc.rect(4, 12, 9, 3, WHITE);
    pc.disc(13, 9, 2.6, body);
    pc.set(14, 8, WHITE);
    pc.set(15, 8, K);
    pc.rect(15, 10, 1, 1, ORANGE);
    pc.rect(0, 11, 3, 2, ORANGE);
    pc.line(1, 15, 6, 15, ICE);
  } else {
    pc.disc(8, 9, 5.5, body);
    pc.disc(8, 4, 4, body);
    pc.disc(8, 10, 3.8, WHITE);
    pc.rect(6, 3, 2, 2, WHITE);
    pc.rect(9, 3, 2, 2, WHITE);
    pc.set(7, 4, K);
    pc.set(10, 4, K);
    pc.rect(8, 6, 3, 1, ORANGE);
    pc.rect(2, 7, 2, 5, body);
    pc.rect(12, 7, 2, 5, body);
    pc.rect(5, 15, 3, 1, ORANGE);
    pc.rect(9, 15, 3, 1, ORANGE);
  }
  pc.outline(K);
  return pc;
}

function snowman(throwing: boolean): PixelCanvas {
  const pc = new PixelCanvas(16, 20);
  pc.disc(8, 15, 4.8, SNOW);
  pc.disc(8, 8.5, 3.6, SNOW);
  pc.disc(8, 4, 2.8, SNOW);
  pc.rect(4, 17, 8, 2, SNOW_D);
  // Sombrero, ojos, nariz de zanahoria y botones
  pc.rect(5, 0, 6, 1, hex('#1d1a22'));
  pc.set(7, 3, K);
  pc.set(9, 3, K);
  pc.rect(9, 4, 3, 1, ORANGE);
  pc.set(8, 8, K);
  pc.set(8, 11, K);
  pc.set(8, 14, K);
  pc.rect(5, 6, 6, 1, hex('#d33a4a'));
  // Brazos de rama: uno en alto al lanzar
  const twig = hex('#7a4a2a');
  pc.line(4, 9, 1, 7, twig);
  if (throwing) {
    pc.line(12, 8, 14, 3, twig);
    pc.disc(14, 2, 1.6, WHITE);
  } else {
    pc.line(12, 9, 15, 8, twig);
  }
  pc.outline(K);
  return pc;
}

function icicle(): PixelCanvas {
  const pc = new PixelCanvas(8, 16);
  for (let y = 0; y < 15; y++) {
    const half = Math.max(0, 3.6 - y * 0.24);
    pc.rect(Math.round(4 - half), y, Math.max(1, Math.round(half * 2)), 1, y < 2 ? WHITE : ICE);
  }
  pc.rect(3, 1, 1, 9, WHITE);
  pc.rect(5, 2, 1, 6, ICE_D);
  pc.outline(hex('#1f5f99'));
  return pc;
}

function yeti(dazed: boolean): PixelCanvas {
  // Yeti Glacial: pelaje blanco, cara azul, cuernos de hielo y armadura de escarcha
  const pc = new PixelCanvas(32, 32);
  const fur = dazed ? hex('#f4f4f4') : hex('#e8f1fb');
  const furD = shade(fur, 0.82);
  const face = hex('#5b7fb0');
  pc.disc(16, 19, 11, fur);
  pc.rect(6, 18, 20, 11, fur);
  pc.disc(16, 9, 7.5, fur);
  // Brazos enormes y piernas
  pc.rect(1, 14, 6, 13, furD);
  pc.rect(25, 14, 6, 13, furD);
  pc.rect(1, 25, 6, 4, face);
  pc.rect(25, 25, 6, 4, face);
  pc.rect(8, 28, 6, 4, furD);
  pc.rect(18, 28, 6, 4, furD);
  // Cara
  pc.rect(11, 7, 10, 8, face);
  if (dazed) {
    for (const ex of [13, 19]) {
      pc.set(ex - 1, 8, K);
      pc.set(ex + 1, 8, K);
      pc.set(ex, 9, K);
      pc.set(ex - 1, 10, K);
      pc.set(ex + 1, 10, K);
    }
    pc.rect(14, 12, 4, 2, hex('#2a1a3a'));
  } else {
    pc.rect(12, 8, 3, 2, WHITE);
    pc.rect(17, 8, 3, 2, WHITE);
    pc.set(13, 9, hex('#e0242a'));
    pc.set(18, 9, hex('#e0242a'));
    pc.line(11, 7, 15, 8, K);
    pc.line(17, 8, 21, 7, K);
    pc.rect(13, 12, 6, 2, hex('#2a1a3a'));
    pc.set(13, 12, WHITE);
    pc.set(18, 12, WHITE);
  }
  // Cuernos de hielo
  pc.line(9, 4, 6, 0, ICE);
  pc.line(10, 4, 7, 0, ICE);
  pc.line(23, 4, 26, 0, ICE);
  pc.line(22, 4, 25, 0, ICE);
  // Armadura de escarcha (desaparece cuando se derrite)
  if (!dazed) {
    const arm: RGBA = hex('#7fd3f2');
    pc.rect(8, 17, 16, 3, arm);
    pc.rect(8, 17, 16, 1, WHITE);
    for (let x = 9; x < 24; x += 4) pc.rect(x, 20, 2, 3, arm);
    pc.rect(2, 14, 4, 2, arm);
    pc.rect(26, 14, 4, 2, arm);
  } else {
    pc.rect(9, 20, 3, 1, hex('#9edcff'));
    pc.rect(20, 21, 2, 1, hex('#9edcff'));
  }
  pc.outline(K);
  return pc;
}

function scarf(): PixelCanvas {
  const pc = new PixelCanvas(12, 12);
  const red = hex('#e23a4a');
  pc.rect(1, 3, 10, 3, red);
  pc.rect(7, 5, 3, 6, red);
  for (let x = 1; x < 11; x += 3) pc.rect(x, 3, 1, 3, WHITE);
  pc.rect(7, 7, 3, 1, WHITE);
  pc.rect(7, 10, 1, 2, hex('#ffd24d'));
  pc.rect(9, 10, 1, 2, hex('#ffd24d'));
  pc.outline(K);
  return pc;
}

function igloo(): PixelCanvas {
  const pc = new PixelCanvas(44, 28);
  for (let y = 4; y < 28; y++) {
    const dy = (y - 27) / 23;
    const half = Math.round(21 * Math.sqrt(Math.max(0, 1 - dy * dy)));
    pc.rect(22 - half, y, half * 2, 1, y % 5 === 0 ? SNOW_D : SNOW);
  }
  for (let y = 9; y < 28; y += 5) {
    for (let x = (y % 10 === 4 ? 8 : 4); x < 40; x += 8) pc.set(x, y + 2, SNOW_D);
  }
  // Entrada
  pc.rect(15, 16, 14, 12, SNOW_D);
  pc.disc(22, 19, 5, hex('#1f2a44'));
  pc.rect(17, 19, 10, 9, hex('#1f2a44'));
  pc.rect(19, 22, 6, 6, hex('#ffb347'));
  pc.outline(hex('#5a7aa8'));
  return pc;
}

function snowPine(): PixelCanvas {
  const pc = new PixelCanvas(28, 46);
  const green = hex('#1e5a4a');
  pc.rect(12, 38, 4, 8, hex('#5b3a22'));
  for (let tier = 0; tier < 4; tier++) {
    const top = 2 + tier * 9;
    for (let y = 0; y < 12; y++) {
      const half = Math.min(13, 2 + Math.round(y * (0.75 + tier * 0.1)));
      pc.rect(14 - half, top + y, half * 2, 1, green);
      if (y < 3) pc.rect(14 - half, top + y, half * 2, 1, SNOW);
    }
    pc.rect(14 - (6 + tier * 2), top + 11, 12 + tier * 4, 1, SNOW);
  }
  pc.set(14, 0, hex('#fff1a8'));
  pc.outline(hex('#0f2a22'));
  return pc;
}

export function buildIceArt(): ClockSprite[] {
  return [
    { name: 'e_penguin0', pc: penguin(false), mirror: true },
    { name: 'e_penguin1', pc: penguin(true), mirror: true },
    { name: 'e_snowman0', pc: snowman(false), mirror: true },
    { name: 'e_snowman1', pc: snowman(true), mirror: true },
    { name: 'e_icicle0', pc: icicle(), mirror: false },
    { name: 'b_yeti0', pc: yeti(false), mirror: true },
    { name: 'b_yeti1', pc: yeti(true), mirror: true },
    { name: 'o_quest_scarf', pc: scarf(), mirror: false },
    { name: 'd_igloo', pc: igloo(), mirror: false },
    { name: 'd_snow_pine', pc: snowPine(), mirror: false },
  ];
}
