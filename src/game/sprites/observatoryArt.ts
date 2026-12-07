// ============================================================================
// Arte de R-13 Observatorio Invertido, dibujado por código (pixel-art): la
// Selenita, el Orbitón, el Meteorín, el Cometa Errante, el mapa estelar de la
// misión y la decoración (telescopio, planetario y roca lunar).
// Los enemigos que caminan por el techo usan el mismo dibujo dado vuelta.
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');

/** El mismo dibujo, cabeza abajo (para los que caminan por el techo). */
function flipV(src: PixelCanvas): PixelCanvas {
  const pc = new PixelCanvas(src.w, src.h);
  for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
    const c = src.get(x, src.h - 1 - y);
    if (c[3] > 0) pc.set(x, y, c);
  }
  return pc;
}

function selenite(step: number): PixelCanvas {
  // Selenita: un bicho de cristal lunar con caparazón en forma de media luna,
  // ojitos violetas y cuatro patas finas. Mira a la derecha.
  const pc = new PixelCanvas(15, 12);
  const shell = hex('#c7d2fe');
  const shellL = hex('#eef2ff');
  const shellD = hex('#818cf8');
  // Caparazón de media luna
  for (let y = 0; y < 8; y++) {
    for (let x = 1; x < 14; x++) {
      const d = Math.hypot((x - 7) / 6.5, (y - 7.5) / 7);
      if (d > 1) continue;
      const inner = Math.hypot((x - 9) / 4, (y - 8.5) / 5) < 1;
      if (inner && y > 4) continue;
      pc.set(x, y, d > 0.82 ? shellD : y < 3 ? shellL : shell);
    }
  }
  // Facetas de cristal
  pc.line(4, 2, 6, 5, shellD);
  pc.line(8, 1, 9, 4, shellD);
  pc.set(5, 1, WHITE);
  // Cara
  pc.rect(10, 5, 4, 3, hex('#4c1d95'));
  pc.set(12, 6, hex('#e9d5ff'));
  pc.set(11, 6, hex('#a78bfa'));
  // Patas que se alternan
  const legs = step ? [[2, 11], [5, 10], [8, 11], [11, 10]] : [[3, 10], [5, 11], [9, 10], [11, 11]];
  for (const [x, y] of legs) pc.line(x, 8, x, y, shellD);
  pc.outline(K);
  return pc;
}

function orbiter(frame: number, angry: boolean): PixelCanvas {
  // Orbitón: un planetita con anillo inclinado y un ojo grande. El anillo gira.
  const pc = new PixelCanvas(16, 14);
  const body = angry ? hex('#fb923c') : hex('#38bdf8');
  const bodyL = angry ? hex('#fed7aa') : hex('#bae6fd');
  const bodyD = angry ? hex('#c2410c') : hex('#0369a1');
  const ringC = hex('#fde68a');
  const ringD = hex('#b45309');
  // Anillo de atrás
  for (let x = 0; x < 16; x++) {
    const y = Math.round(7 + (x - 7.5) * 0.25 + (frame ? 0.4 : -0.4));
    if (x > 3 && x < 12) pc.set(x, y - 1, ringD);
  }
  pc.disc(7.5, 7, 4.6, body);
  pc.disc(6.2, 5.6, 1.8, bodyL);
  for (let y = 3; y < 12; y++) pc.set(11, y, bodyD);
  // Ojo
  pc.disc(8, 7, 1.8, WHITE);
  pc.set(angry ? 9 : 8, 7, K);
  pc.set(angry ? 9 : 8, 6, K);
  if (angry) pc.line(6, 4, 9, 5, K);
  // Anillo de adelante
  for (let x = 0; x < 16; x++) {
    const y = Math.round(9 + (x - 7.5) * 0.25 + (frame ? 0.4 : -0.4));
    if (x <= 3 || x >= 12 || y > 9) pc.set(x, y, (x + frame) % 3 === 0 ? ringD : ringC);
  }
  pc.outline(K);
  return pc;
}

function meteorin(step: number, warn: boolean): PixelCanvas {
  // Meteorín: una rocota con brasas en las grietas y patitas cortas. Cuando
  // está por dar la vuelta, las grietas se encienden. Mira a la derecha.
  const pc = new PixelCanvas(14, 13);
  const rock = hex('#57534e');
  const rockL = hex('#a8a29e');
  const rockD = hex('#292524');
  const ember = warn ? hex('#fde047') : hex('#f97316');
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 14; x++) {
      const d = Math.hypot((x - 6.5) / 6.5, (y - 5.5) / 5.4) + Math.sin(x * 1.7 + y) * 0.05;
      if (d > 1) continue;
      pc.set(x, y, d > 0.84 ? rockD : y < 3 && x < 8 ? rockL : rock);
    }
  }
  // Grietas encendidas
  pc.line(2, 4, 5, 6, ember);
  pc.line(5, 6, 4, 9, ember);
  pc.line(7, 2, 8, 5, ember);
  // Ojos
  pc.set(10, 4, warn ? hex('#fef08a') : WHITE);
  pc.set(11, 4, K);
  pc.set(10, 6, ember);
  // Patitas
  const legs = step ? [3, 9] : [4, 8];
  for (const x of legs) pc.rect(x, 11, 2, 2, rockD);
  pc.outline(K);
  if (warn) {
    for (let y = 0; y < pc.h; y++) for (let x = 0; x < pc.w; x++) {
      const c = pc.get(x, y);
      if (c[3] > 0 && !(c[0] === K[0] && c[1] === K[1] && c[2] === K[2])) pc.set(x, y, mix(c, hex('#fde047'), 0.12));
    }
  }
  return pc;
}

function comet(frame: number): PixelCanvas {
  // Cometa Errante: una cabeza de roca encendida con cara enojada y una cola de
  // fuego hacia atrás. 0/1 vuela (la cola flamea) y 2 aturdido: apagado y gris.
  // Mira a la derecha; la cabeza queda al centro del dibujo.
  const W = 46;
  const H = 26;
  const pc = new PixelCanvas(W, H);
  const stunned = frame === 2;
  const cx = 26;
  const cy = 13;
  // Cola: tres lenguas de fuego que se abren hacia atrás
  if (!stunned) {
    const tail = [hex('#fde047'), hex('#fb923c'), hex('#ef4444')];
    for (let k = 0; k < 3; k++) {
      for (let x = 0; x < cx - 6; x++) {
        const f = (cx - 6 - x) / (cx - 6);
        const wob = Math.sin(x * 0.6 + frame * 2 + k * 2) * (1 + f * 1.5);
        const spread = 1.5 + f * (6 - k * 1.5);
        const yc = cy + (k - 1) * f * 6 + wob;
        for (let y = Math.round(yc - spread * 0.5); y <= Math.round(yc + spread * 0.5); y++) {
          if (hashTail(x, y, frame) < f * 0.5) continue;
          pc.set(x, y, tail[(k + (x % 3 === 0 ? 1 : 0)) % 3]);
        }
      }
    }
  }
  // Cabeza de roca
  const rock = stunned ? hex('#6b7280') : hex('#7c2d12');
  const rockL = stunned ? hex('#9ca3af') : hex('#c2410c');
  const rockD = stunned ? hex('#374151') : hex('#431407');
  for (let y = 0; y < H; y++) {
    for (let x = cx - 12; x < cx + 13; x++) {
      const d = Math.hypot((x - cx) / 11, (y - cy) / 10) + Math.sin(x * 1.3 + y * 0.7) * 0.04;
      if (d > 1) continue;
      pc.set(x, y, d > 0.86 ? rockD : x > cx && y < cy ? rockL : rock);
    }
  }
  // Brasas en la roca
  const glow = stunned ? hex('#d1d5db') : hex('#fde047');
  pc.line(cx - 8, cy + 3, cx - 4, cy + 6, glow);
  pc.line(cx - 6, cy - 6, cx - 2, cy - 4, glow);
  pc.line(cx + 3, cy + 6, cx + 7, cy + 4, glow);
  // Cara: ojos enojados (o en espiral si está aturdido) y boca
  if (stunned) {
    for (const ex of [cx + 2, cx + 7]) {
      pc.set(ex, cy - 2, WHITE);
      pc.set(ex + 1, cy - 2, K);
      pc.set(ex, cy - 1, K);
      pc.set(ex - 1, cy - 2, K);
    }
    pc.line(cx + 2, cy + 3, cx + 7, cy + 3, K);
  } else {
    for (const ex of [cx + 2, cx + 7]) {
      pc.rect(ex, cy - 2, 2, 2, WHITE);
      pc.set(ex + 1, cy - 1, K);
    }
    pc.line(cx + 1, cy - 5, cx + 4, cy - 3, K);
    pc.line(cx + 9, cy - 5, cx + 6, cy - 3, K);
    pc.rect(cx + 3, cy + 3, 5, 2, K);
    pc.set(cx + 4, cy + 3, WHITE);
    pc.set(cx + 6, cy + 3, WHITE);
  }
  pc.outline(K);
  return pc;
}

function hashTail(x: number, y: number, f: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + f * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function starChart(): PixelCanvas {
  // El mapa estelar de Cometina (objeto de la misión): un rollo azul con estrellas
  const pc = new PixelCanvas(14, 11);
  const paper = hex('#1e3a8a');
  const paperL = hex('#3b82f6');
  const roll = hex('#fde68a');
  pc.rect(1, 1, 12, 9, paper);
  pc.rect(1, 1, 12, 1, paperL);
  pc.rect(0, 0, 2, 11, roll);
  pc.rect(12, 0, 2, 11, roll);
  for (const [x, y] of [[4, 3], [7, 5], [10, 3], [5, 7], [9, 8]]) pc.set(x, y, WHITE);
  pc.line(4, 3, 7, 5, hex('#93c5fd'));
  pc.line(7, 5, 10, 3, hex('#93c5fd'));
  pc.line(7, 5, 9, 8, hex('#93c5fd'));
  pc.outline(K);
  return pc;
}

function telescope(): PixelCanvas {
  // Telescopio de latón sobre un trípode, apuntando al cielo (decoración)
  const pc = new PixelCanvas(18, 22);
  const brass = hex('#d97706');
  const brassL = hex('#fcd34d');
  const brassD = hex('#92400e');
  const wood = hex('#78350f');
  // Tubo inclinado
  for (let k = 0; k < 14; k++) {
    const x = 3 + k;
    const y = 12 - Math.round(k * 0.75);
    const r = k < 3 ? 1 : 2;
    for (let d = -r; d <= r; d++) pc.set(x, y + d, d < 0 ? brassL : d > 0 ? brassD : brass);
  }
  pc.rect(15, 0, 3, 5, brassD);
  pc.set(16, 1, hex('#bfdbfe'));
  // Trípode
  pc.line(9, 9, 4, 21, wood);
  pc.line(9, 9, 9, 21, wood);
  pc.line(9, 9, 14, 21, wood);
  pc.disc(9, 9, 1.5, brassD);
  pc.outline(K);
  return pc;
}

function orrery(): PixelCanvas {
  // Planetario de mesa: un sol dorado y tres planetas en sus alambres (decoración)
  const pc = new PixelCanvas(22, 20);
  const brass = hex('#b45309');
  const brassL = hex('#fbbf24');
  // Pie
  pc.rect(9, 12, 4, 6, brass);
  pc.rect(5, 18, 12, 2, brass);
  pc.rect(5, 18, 12, 1, brassL);
  // Alambres
  pc.line(2, 8, 20, 8, brass);
  pc.line(11, 8, 11, 12, brass);
  // Sol y planetas
  pc.disc(11, 8, 3, hex('#fde047'));
  pc.set(10, 7, WHITE);
  pc.disc(3, 8, 1.6, hex('#60a5fa'));
  pc.disc(19, 8, 2, hex('#f87171'));
  pc.disc(15, 3, 1.4, hex('#a78bfa'));
  pc.line(11, 8, 15, 3, brass);
  pc.outline(K);
  return pc;
}

function moonRock(): PixelCanvas {
  // Roca lunar con cráteres (decoración)
  const pc = new PixelCanvas(18, 12);
  const rock = hex('#94a3b8');
  const rockL = hex('#e2e8f0');
  const rockD = hex('#475569');
  for (let y = 0; y < 12; y++) {
    for (let x = 0; x < 18; x++) {
      const d = Math.hypot((x - 8.5) / 8.5, (y - 11) / 10);
      if (d > 1) continue;
      pc.set(x, y, d > 0.85 ? rockD : y < 4 ? rockL : rock);
    }
  }
  for (const [x, y, r] of [[5, 7, 1.5], [11, 5, 1.2], [13, 9, 1]]) {
    pc.disc(x, y, r, rockD);
    pc.set(Math.round(x - r * 0.5), Math.round(y - r * 0.5), rockL);
  }
  pc.outline(K);
  return pc;
}

export function buildObservatoryArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  // Selenita y meteorín: 0/1 de pie, 2/3 por el techo; el meteorín agrega 4/5
  // cuando está por voltearse (de pie / por el techo)
  for (let s = 0; s < 2; s++) {
    out.push({ name: `e_selenite${s}`, pc: selenite(s), mirror: true });
    out.push({ name: `e_selenite${s + 2}`, pc: flipV(selenite(s)), mirror: true });
    out.push({ name: `e_meteorin${s}`, pc: meteorin(s, false), mirror: true });
    out.push({ name: `e_meteorin${s + 2}`, pc: flipV(meteorin(s, false)), mirror: true });
  }
  out.push({ name: 'e_meteorin4', pc: meteorin(0, true), mirror: true });
  out.push({ name: 'e_meteorin5', pc: flipV(meteorin(0, true)), mirror: true });
  // Orbitón: 0/1 tranquilo, 2/3 enojado (cuando estás cerca)
  out.push({ name: 'e_orbiter0', pc: orbiter(0, false), mirror: true });
  out.push({ name: 'e_orbiter1', pc: orbiter(1, false), mirror: true });
  out.push({ name: 'e_orbiter2', pc: orbiter(0, true), mirror: true });
  out.push({ name: 'e_orbiter3', pc: orbiter(1, true), mirror: true });
  out.push({ name: 'b_wandering_comet0', pc: comet(0), mirror: true });
  out.push({ name: 'b_wandering_comet1', pc: comet(1), mirror: true });
  out.push({ name: 'b_wandering_comet2', pc: comet(2), mirror: true });
  out.push({ name: 'b_wandering_comet3', pc: flipV(comet(2)), mirror: true });
  out.push({ name: 'o_quest_star_chart', pc: starChart(), mirror: false });
  out.push({ name: 'd_telescope', pc: telescope(), mirror: false });
  out.push({ name: 'd_orrery', pc: orrery(), mirror: false });
  out.push({ name: 'd_moon_rock', pc: moonRock(), mirror: false });
  return out;
}
