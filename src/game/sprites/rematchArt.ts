// ============================================================================
// Arte de la Revancha de guardianes (3.16), dibujado por código (pixel-art):
// el gong de bronce que aparece en la arena tras vencer al guardián (quieto y
// vibrando) y el trofeo de furia de las tarjetas.
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;

function gong(ringing: number): PixelCanvas {
  // Marco de madera oscura con dos postes y un travesaño con remates rojos; el
  // disco de bronce cuelga de dos cuerdas y tiene un centro martillado. Al
  // sonar, el disco se corre un píxel y aparecen ondas a los lados.
  const pc = new PixelCanvas(26, 27);
  const wood = hex('#7c2d12');
  const woodL = hex('#b45309');
  const woodD = hex('#451a03');
  const red = hex('#dc2626');
  const redL = hex('#f87171');
  const rope = hex('#fde68a');
  const bronze = hex('#d97706');
  const bronzeL = hex('#fbbf24');
  const bronzeH = hex('#fef3c7');
  const bronzeD = hex('#92400e');
  const wave = hex('#fde047', 200);
  // Postes y base
  pc.rect(3, 4, 3, 21, wood);
  pc.rect(20, 4, 3, 21, wood);
  pc.rect(3, 4, 1, 21, woodL);
  pc.rect(20, 4, 1, 21, woodL);
  pc.rect(1, 24, 7, 3, woodD);
  pc.rect(18, 24, 7, 3, woodD);
  pc.rect(1, 24, 7, 1, wood);
  pc.rect(18, 24, 7, 1, wood);
  // Travesaño con remates rojos
  pc.rect(1, 2, 24, 3, wood);
  pc.rect(1, 2, 24, 1, woodL);
  pc.rect(0, 1, 3, 4, red);
  pc.rect(23, 1, 3, 4, red);
  pc.set(0, 1, redL);
  pc.set(23, 1, redL);
  // Cuerdas y disco
  const dx = ringing === 1 ? 1 : ringing === 2 ? -1 : 0;
  pc.line(9 + dx, 5, 10 + dx, 8, rope);
  pc.line(16 + dx, 5, 15 + dx, 8, rope);
  const cx = 12.5 + dx;
  const cy = 14.5;
  for (let y = 7; y < 23; y++) {
    for (let x = 4; x < 22; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d > 7.6) continue;
      let c = bronze;
      if (d > 6.6) c = bronzeD;
      else if (d < 2.2) c = (x + y) % 2 === 0 ? bronzeL : bronze;
      else if (d > 3.4 && d < 4.4) c = bronzeD;
      else if (x < cx - 2 && y < cy - 2) c = bronzeL;
      pc.set(x, y, c);
    }
  }
  pc.set(Math.round(cx) - 4, 10, bronzeH);
  pc.set(Math.round(cx) - 3, 9, bronzeH);
  pc.set(Math.round(cx) - 5, 11, bronzeH);
  pc.outline(K);
  if (ringing) {
    // Ondas del sonido a los dos lados del disco
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? 1 : 24;
      pc.line(x0, 11, x0, 17, wave);
      pc.set(x0 - s, 10, wave);
      pc.set(x0 - s, 18, wave);
    }
  }
  return pc;
}

function furyTrophy(): PixelCanvas {
  // Trofeo de furia: copa de bronce con una llama roja encima
  const pc = new PixelCanvas(12, 13);
  const bronze = hex('#d97706');
  const bronzeL = hex('#fbbf24');
  const bronzeD = hex('#92400e');
  const fire = hex('#ef4444');
  const fireL = hex('#fb923c');
  const fireY = hex('#fde047');
  pc.rect(3, 0, 6, 1, fire);
  pc.rect(4, 0, 1, 1, fireL);
  pc.rect(2, 1, 8, 2, fire);
  pc.rect(4, 1, 4, 2, fireL);
  pc.rect(5, 2, 2, 1, fireY);
  pc.rect(1, 3, 10, 4, bronze);
  pc.rect(1, 3, 2, 4, bronzeL);
  pc.rect(0, 3, 1, 2, bronzeD);
  pc.rect(11, 3, 1, 2, bronzeD);
  pc.rect(3, 7, 6, 1, bronzeD);
  pc.rect(5, 8, 2, 2, bronze);
  pc.rect(3, 10, 6, 2, bronzeD);
  pc.rect(3, 10, 6, 1, bronze);
  pc.outline(K);
  return pc;
}

export function buildRematchArt(): ClockSprite[] {
  return [
    { name: 'o_gong', pc: gong(0), mirror: false },
    { name: 'o_gong1', pc: gong(1), mirror: false },
    { name: 'o_gong2', pc: gong(2), mirror: false },
    { name: 'h_fury', pc: furyTrophy(), mirror: false },
  ];
}
