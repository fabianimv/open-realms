// ============================================================================
// Arte de las mejoras 3.6 (todos los reinos), dibujado por código:
//  - Estrella Prisma: cristal de cuatro puntas con facetas de arcoíris y un
//    núcleo blanco (dos fotogramas: las facetas giran de color).
//  - Coronita dorada que llevan los enemigos dorados.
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

export function buildPowerArt(): ClockSprite[] {
  return [
    { name: 'o_super_star0', pc: prismStar(0), mirror: false },
    { name: 'o_super_star1', pc: prismStar(1), mirror: false },
    { name: 'o_crown', pc: crown(), mirror: false },
  ];
}
