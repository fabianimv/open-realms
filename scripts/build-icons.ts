// ============================================================================
// Íconos de la app (assets/*.png) dibujados con el mismo arte del juego:
// Rumbo salta frente a un portal de reino al amanecer, con su brújula.
//   npx tsx scripts/build-icons.ts
// ============================================================================

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PLAYER } from '../src/game/sprites/art';
import { fromAscii } from '../src/game/sprites/atlas';
import { PLAYER_PAL } from '../src/game/sprites/palette';
import { hex, mix, PixelCanvas, type RGBA } from '../src/game/sprites/pixels';
import { encodePng } from './png';

const N = 64; // la escena mide 64x64 píxeles de juego

/** Copia `src` escalado `k` veces (vecino más cercano) */
function blitScaled(dst: PixelCanvas, src: PixelCanvas, dx: number, dy: number, k: number): void {
  for (let y = 0; y < src.h * k; y++)
    for (let x = 0; x < src.w * k; x++) {
      const c = src.get(Math.floor(x / k), Math.floor(y / k));
      if (c[3] > 0) dst.set(dx + x, dy + y, c);
    }
}

/** Escala la escena entera para el PNG final */
function upscale(src: PixelCanvas, k: number): PixelCanvas {
  const out = new PixelCanvas(src.w * k, src.h * k);
  blitScaled(out, src, 0, 0, k);
  return out;
}

function scene(): PixelCanvas {
  const pc = new PixelCanvas(N, N);
  // Cielo del amanecer: azul noche -> violeta -> durazno
  const stops: [number, RGBA][] = [
    [0, hex('#141b45')],
    [22, hex('#4b3a8c')],
    [40, hex('#d9707a')],
    [50, hex('#ffb37a')],
  ];
  for (let y = 0; y < N; y++) {
    let c = stops[stops.length - 1][1];
    for (let i = 0; i < stops.length - 1; i++) {
      const [y0, c0] = stops[i];
      const [y1, c1] = stops[i + 1];
      if (y >= y0 && y <= y1) {
        c = mix(c0, c1, (y - y0) / (y1 - y0));
        break;
      }
    }
    pc.rect(0, y, N, 1, c);
  }
  // Estrellas
  const star = hex('#fff6d8');
  for (const [x, y] of [[5, 4], [12, 9], [19, 3], [44, 5], [58, 11], [52, 2], [3, 15], [61, 20]]) pc.set(x, y, star);
  for (const [x, y] of [[9, 6], [55, 7]]) {
    pc.set(x - 1, y, mix(star, hex('#4b3a8c'), 0.4));
    pc.set(x + 1, y, mix(star, hex('#4b3a8c'), 0.4));
    pc.set(x, y - 1, mix(star, hex('#4b3a8c'), 0.4));
    pc.set(x, y + 1, mix(star, hex('#4b3a8c'), 0.4));
    pc.set(x, y, star);
  }
  // Portal de reino: anillo de luz turquesa detrás de Rumbo
  const cx = 31.5;
  const cy = 30;
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d <= 18.5) pc.set(x, y, hex('#9ff5e8', d > 16 ? 90 : 40));
      if (d > 18.5 && d <= 20.5) pc.set(x, y, hex('#5ee0f2'));
      if (d > 20.5 && d <= 21.6) pc.set(x, y, hex('#1b8aa6'));
    }
  // Islas flotantes a lo lejos
  const island = (x: number, y: number, w: number): void => {
    pc.rect(x, y, w, 1, hex('#7fe08a'));
    pc.rect(x, y + 1, w, 1, hex('#3e9e52'));
    for (let i = 0; i < 3; i++) pc.rect(x + 1 + i, y + 2 + i, w - 2 - 2 * i, 1, hex(i === 0 ? '#7a5240' : '#5a3a2e'));
  };
  island(2, 24, 9);
  island(53, 34, 9);
  pc.rect(5, 22, 1, 2, hex('#3e9e52'));
  pc.set(5, 21, hex('#7fe08a'));
  // Suelo: pasto y tierra con piedritas
  const top = 52;
  pc.rect(0, top, N, 2, hex('#4cc45a'));
  pc.rect(0, top + 2, N, 1, hex('#22783a'));
  pc.rect(0, top + 3, N, N - top - 3, hex('#9a5b2e'));
  for (let x = 0; x < N; x += 4) pc.set(x + ((x / 4) % 2), top, hex('#a6f08a'));
  for (const [x, y] of [[4, 58], [13, 61], [22, 57], [35, 60], [47, 58], [57, 62], [29, 63], [52, 55], [8, 55]]) {
    pc.set(x, y, hex('#5e3417'));
    pc.set(x + 1, y, hex('#5e3417'));
  }
  // Brújula de Rumbo flotando arriba a la derecha
  const bx = 50;
  const by = 13;
  pc.disc(bx, by, 6.2, hex('#141022'));
  pc.disc(bx, by, 5.3, hex('#f2b33d'));
  pc.disc(bx, by, 4.1, hex('#fff4d6'));
  pc.line(bx, by - 3, bx, by, hex('#ff7051'));
  pc.line(bx, by, bx, by + 3, hex('#1d6e72'));
  pc.set(bx - 1, by - 2, hex('#ff7051'));
  pc.set(bx + 1, by - 2, hex('#ff7051'));
  pc.set(bx, by, hex('#141022'));
  pc.set(bx - 2, by - 3, hex('#ffffff'));
  pc.rect(bx - 1, by - 8, 3, 2, hex('#141022'));
  pc.set(bx, by - 7, hex('#f2b33d'));
  // Destellos alrededor de la brújula
  for (const [x, y] of [[42, 8], [58, 18], [44, 20]]) pc.set(x, y, hex('#fff6d8'));
  // Rumbo saltando (sprite del juego a 2x)
  const rumbo = fromAscii(PLAYER.jump, true, PLAYER_PAL);
  blitScaled(pc, rumbo, 15, 14, 2);
  return pc;
}

const root = process.cwd();
const pc = scene();
const icon = encodePng(N * 16, N * 16, upscale(pc, 16).data);
writeFileSync(join(root, 'assets', 'icon.png'), icon);
writeFileSync(join(root, 'assets', 'splash-icon.png'), icon);
writeFileSync(join(root, 'assets', 'android-icon-foreground.png'), icon);
writeFileSync(join(root, 'assets', 'favicon.png'), encodePng(N, N, pc.data));
console.log('✔ assets/icon.png, splash-icon.png, android-icon-foreground.png y favicon.png');
