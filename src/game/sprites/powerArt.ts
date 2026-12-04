// ============================================================================
// Arte de las mejoras 3.6 (todos los reinos), dibujado por código:
//  - Estrella Prisma: cristal de cuatro puntas con facetas de arcoíris y un
//    núcleo blanco (dos fotogramas: las facetas giran de color).
//  - Coronita dorada que llevan los enemigos dorados.
//  - Tótem del Desafío de Combate (3.7).
//  - Broca del Super Taladro (3.8): de lado y hacia arriba, con la espiral
//    girando en dos fotogramas.
// ============================================================================

import { hex, PixelCanvas, type RGBA } from './pixels';
import type { ClockSprite } from './clockArt';

const RAINBOW: RGBA[] = ['#ff4d6d', '#ff9f1c', '#ffe14d', '#5ee06b', '#4dc3ff', '#b06bff'].map((h) => hex(h));
const WHITE = hex('#ffffff');

function prismStar(shift: number): PixelCanvas {
  const pc = new PixelCanvas(18, 18);
  const c = 8.5;
  const R = Math.sqrt(8.6);
  for (let y = 0; y < 18; y++) {
    for (let x = 0; x < 18; x++) {
      const dx = x - c;
      const dy = y - c;
      // Astroide: cuatro puntas largas y cintura fina
      if (Math.sqrt(Math.abs(dx)) + Math.sqrt(Math.abs(dy)) > R) continue;
      const ang = Math.atan2(dy, dx) + Math.PI; // 0..2π
      const seg = Math.floor((ang / (Math.PI * 2)) * 6 + shift) % 6;
      pc.set(x, y, RAINBOW[seg]);
    }
  }
  // Núcleo de luz y un destello en la punta superior
  pc.disc(c, c, 2.2, WHITE);
  pc.set(8, 2, WHITE);
  pc.set(9, 3, WHITE);
  pc.set(3, 8, WHITE);
  pc.outline(hex('#3a1f5c'));
  return pc;
}

function crown(): PixelCanvas {
  const pc = new PixelCanvas(12, 8);
  const gold = hex('#ffd84d');
  const goldD = hex('#d99a1c');
  pc.rect(1, 4, 10, 3, gold);
  pc.rect(1, 6, 10, 1, goldD);
  for (const x of [1, 5, 9]) {
    pc.rect(x, 1, 2, 3, gold);
    pc.set(x, 1, WHITE);
  }
  pc.set(3, 3, gold);
  pc.set(8, 3, gold);
  pc.set(6, 5, hex('#e23a4a'));
  pc.outline(hex('#5a3a08'));
  return pc;
}

/** Tótem del Desafío de Combate: obelisco con espadas cruzadas y estandarte. */
function brawlTotem(won: boolean): PixelCanvas {
  const pc = new PixelCanvas(20, 34);
  const stone = hex('#7c8594');
  const stoneL = hex('#a3acb9');
  const stoneD = hex('#4b5260');
  // Base escalonada y obelisco
  pc.rect(1, 30, 18, 4, stoneD);
  pc.rect(3, 27, 14, 3, stone);
  pc.rect(5, 6, 10, 21, stone);
  pc.rect(5, 6, 2, 21, stoneL);
  pc.rect(13, 6, 2, 21, stoneD);
  pc.rect(6, 3, 8, 3, stone);
  pc.rect(8, 1, 4, 2, stoneL);
  // Estandarte (rojo; dorado cuando ya lo superaste)
  const flag = won ? hex('#fbbf24') : hex('#dc2626');
  const flagD = won ? hex('#b45309') : hex('#7f1d1d');
  pc.rect(6, 8, 8, 11, flag);
  pc.rect(6, 18, 8, 1, flagD);
  pc.set(6, 19, flag);
  pc.set(9, 19, flag);
  pc.set(10, 19, flag);
  pc.set(13, 19, flag);
  // Espadas cruzadas sobre el estandarte
  const blade = hex('#f1f5f9');
  const hilt = hex('#92400e');
  pc.line(7, 9, 12, 15, blade);
  pc.line(12, 9, 7, 15, blade);
  pc.rect(6, 15, 2, 2, hilt);
  pc.rect(12, 15, 2, 2, hilt);
  // Llama de antorcha a los lados de la base
  pc.rect(2, 24, 2, 3, hex('#5b3a1a'));
  pc.rect(16, 24, 2, 3, hex('#5b3a1a'));
  pc.rect(2, 21, 2, 3, hex('#fb923c'));
  pc.rect(16, 21, 2, 3, hex('#fb923c'));
  pc.set(2, 21, hex('#fde68a'));
  pc.set(17, 21, hex('#fde68a'));
  pc.outline(hex('#1f2430'));
  return pc;
}

/** Broca del Super Taladro apuntando a la derecha (20x14). */
function drillSide(frame: number): PixelCanvas {
  const pc = new PixelCanvas(20, 14);
  const steel = hex('#cbd5e1');
  const steelL = hex('#f8fafc');
  const steelD = hex('#64748b');
  const brass = hex('#f59e0b');
  const brassD = hex('#b45309');
  // Collar de bronce
  pc.rect(0, 1, 4, 12, brass);
  pc.rect(0, 1, 4, 2, hex('#fde68a'));
  pc.rect(0, 11, 4, 2, brassD);
  pc.rect(1, 5, 2, 4, hex('#ef4444'));
  // Cono con espiral
  for (let x = 4; x < 20; x++) {
    const hh = 6 * (1 - (x - 4) / 16);
    for (let y = 0; y < 14; y++) {
      const dy = y - 6.5;
      if (Math.abs(dy) > hh + 0.35) continue;
      const band = Math.floor((x + y * 0.7 + frame * 2) / 3) % 2 === 0;
      let c = band ? steel : steelD;
      if (dy < -hh + 1.6) c = steelL;
      pc.set(x, y, c);
    }
  }
  pc.set(19, 6, WHITE);
  pc.set(19, 7, WHITE);
  pc.outline(hex('#1e293b'));
  return pc;
}

/** La misma broca apuntando hacia arriba (14x20). */
function drillUp(frame: number): PixelCanvas {
  const side = drillSide(frame);
  const pc = new PixelCanvas(side.h, side.w);
  for (let x = 0; x < side.w; x++) {
    for (let y = 0; y < side.h; y++) {
      if (side.alpha(x, y) > 0) pc.set(y, side.w - 1 - x, side.get(x, y));
    }
  }
  return pc;
}

export function buildPowerArt(): ClockSprite[] {
  return [
    { name: 'o_super_star0', pc: prismStar(0), mirror: false },
    { name: 'o_super_star1', pc: prismStar(1), mirror: false },
    { name: 'o_crown', pc: crown(), mirror: false },
    { name: 'o_brawl', pc: brawlTotem(false), mirror: false },
    { name: 'o_brawl_won', pc: brawlTotem(true), mirror: false },
    { name: 'o_sdrill0', pc: drillSide(0), mirror: true },
    { name: 'o_sdrill1', pc: drillSide(1), mirror: true },
    { name: 'o_sdrill_up0', pc: drillUp(0), mirror: false },
    { name: 'o_sdrill_up1', pc: drillUp(1), mirror: false },
  ];
}
