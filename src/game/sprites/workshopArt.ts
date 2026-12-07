// ============================================================================
// Arte de R-14 Taller de Papel, dibujado por código (pixel-art): la Grulla de
// Papel, la Rana de Papel, el Avión de Papel, la Grulla Monarca, el molde de
// grulla de la misión y la decoración (tijeras gigantes, lápices y barquito).
// Todo está hecho de triángulos planos, como el papel doblado.
// ============================================================================

import { hex, mix, PixelCanvas, type RGBA } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');

/** Rellena un triángulo (las caras planas del origami). */
function tri(pc: PixelCanvas, a: [number, number], b: [number, number], c: [number, number], col: RGBA): void {
  const x0 = Math.floor(Math.min(a[0], b[0], c[0]));
  const x1 = Math.ceil(Math.max(a[0], b[0], c[0]));
  const y0 = Math.floor(Math.min(a[1], b[1], c[1]));
  const y1 = Math.ceil(Math.max(a[1], b[1], c[1]));
  const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
  if (Math.abs(area) < 0.01) return;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const w0 = ((b[0] - px) * (c[1] - py) - (c[0] - px) * (b[1] - py)) / area;
      const w1 = ((c[0] - px) * (a[1] - py) - (a[0] - px) * (c[1] - py)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 >= -0.02 && w1 >= -0.02 && w2 >= -0.02 && x >= 0 && y >= 0 && x < pc.w && y < pc.h) pc.set(x, y, col);
    }
  }
}

function crane(frame: number, scale: number, base: RGBA, dark: RGBA, angry: boolean): PixelCanvas {
  // Grulla de papel vista de lado, mirando a la derecha. frame 0: alas
  // arriba; 1: alas abajo; 2: en picada (alas pegadas, cuerpo inclinado).
  const s = scale;
  const W = Math.round(16 * s);
  const H = Math.round(12 * s);
  const pc = new PixelCanvas(W, H);
  const light = mix(base, WHITE, 0.55);
  const P = (x: number, y: number): [number, number] => [x * s, y * s];
  const dive = frame === 2;
  const dy = dive ? 1.5 : 0;
  // Cola (punta hacia atrás y arriba) y cuello con la cabeza doblada
  tri(pc, P(1, 3 + dy), P(6, 7 + dy), P(5, 9 + dy), dark);
  tri(pc, P(10, 7 + dy), P(14, 2 + dy * 2), P(12, 8 + dy), base);
  tri(pc, P(14, 2 + dy * 2), P(15.6, 3.6 + dy * 2), P(13.4, 3.4 + dy * 2), dark);
  // Cuerpo: un rombo con su pliegue al medio
  tri(pc, P(4, 8 + dy), P(8, 5 + dy), P(12, 8 + dy), light);
  tri(pc, P(4, 8 + dy), P(12, 8 + dy), P(8, 11 + dy * 0.5), base);
  // Ala
  if (frame === 0) {
    tri(pc, P(6, 7), P(9, 0.2), P(10, 7), light);
    tri(pc, P(8, 7), P(9, 0.2), P(10, 7), base);
  } else if (frame === 1) {
    tri(pc, P(6, 8), P(10, 11.8), P(10, 8), base);
    tri(pc, P(6, 8), P(8, 11.4), P(10, 8), light);
  } else {
    tri(pc, P(5, 7 + dy), P(11, 5.5 + dy), P(10, 7.5 + dy), light);
  }
  // Ojo
  const ex = Math.round(13.6 * s);
  const ey = Math.round((3.4 + dy * 2) * s);
  pc.set(ex, ey, angry ? hex('#b91c1c') : K);
  if (angry && s > 1.5) pc.set(ex - 1, ey - 1, K);
  pc.outline(K);
  return pc;
}

function frog(state: number): PixelCanvas {
  // Rana de papel verde: un cuerpo triangular con patas dobladas. 0 sentada,
  // 1 agachada (está por saltar), 2 en el aire con las patas estiradas.
  const pc = new PixelCanvas(13, 11);
  const g = hex('#4ade80');
  const gL = hex('#bbf7d0');
  const gD = hex('#15803d');
  const squash = state === 1 ? 1.5 : 0;
  const lift = state === 2 ? -1 : 0;
  // Cuerpo
  tri(pc, [1, 9 + lift], [11, 9 + lift], [8, 2 + squash + lift], g);
  tri(pc, [5, 9 + lift], [8, 2 + squash + lift], [11, 9 + lift], gL);
  tri(pc, [8, 2 + squash + lift], [12, 4 + squash + lift], [11, 8 + lift], g);
  // Patas
  if (state === 2) {
    tri(pc, [1, 8], [3, 8], [0, 11], gD);
    tri(pc, [9, 8], [11, 8], [12, 11], gD);
  } else {
    tri(pc, [0, 10], [5, 10], [2, 6 + squash], gD);
    tri(pc, [8, 10], [12, 10], [10, 7 + squash], gD);
  }
  // Ojos y boca
  pc.set(9, 3 + Math.round(squash) + lift, WHITE);
  pc.set(10, 3 + Math.round(squash) + lift, K);
  pc.line(9, 6 + Math.round(squash) + lift, 11, 6 + Math.round(squash) + lift, gD);
  pc.outline(K);
  return pc;
}

function plane(fast: boolean): PixelCanvas {
  // Avión de papel: dos alas en flecha y la quilla; cuando acelera, la punta
  // baja y deja rayitas detrás. Mira a la derecha.
  const pc = new PixelCanvas(15, 8);
  const p = hex('#e0f2fe');
  const pD = hex('#7dd3fc');
  const pK = hex('#0369a1');
  const d = fast ? 1 : 0;
  tri(pc, [0, 1], [14, 3 + d], [3, 4], p);
  tri(pc, [3, 4], [14, 3 + d], [2, 6], pD);
  tri(pc, [4, 4], [14, 3 + d], [5, 7], pK);
  pc.set(10, 3 + d, hex('#f43f5e'));
  pc.outline(K);
  return pc;
}

function monarch(frame: number): PixelCanvas {
  // Grulla Monarca: una grulla enorme de papel dorado y carmín con una corona
  // doblada. 0/1 aletea, 2 vuelo rasante y 3 arrugada (aturdida).
  if (frame === 3) {
    // Arrugada: una bola de papel con arrugas y la corona torcida
    const pc = new PixelCanvas(34, 22);
    const p = hex('#fde68a');
    const pD = hex('#d97706');
    const pL = hex('#fffbeb');
    for (let y = 4; y < 22; y++) {
      for (let x = 0; x < 34; x++) {
        const d = Math.hypot((x - 17) / 16, (y - 14) / 8) + Math.sin(x * 1.7 + y * 2.3) * 0.06;
        if (d > 1) continue;
        pc.set(x, y, d > 0.85 ? pD : (x * 7 + y * 3) % 11 === 0 ? pD : y < 11 ? pL : p);
      }
    }
    for (const [a, b, c2, d2] of [[6, 10, 12, 16], [14, 8, 20, 18], [22, 11, 28, 15]]) pc.line(a, b, c2, d2, pD);
    // Ojos en espiral
    for (const ex of [12, 21]) {
      pc.set(ex, 12, K);
      pc.set(ex + 1, 12, WHITE);
      pc.set(ex, 13, WHITE);
      pc.set(ex + 1, 13, K);
    }
    tri(pc, [13, 6], [16, 1], [18, 6], hex('#e11d48'));
    tri(pc, [17, 6], [21, 0], [22, 7], hex('#e11d48'));
    pc.outline(K);
    return pc;
  }
  const pc = crane(frame, 2.4, hex('#fbbf24'), hex('#b91c1c'), true);
  // Corona doblada sobre la cabeza
  const cx = Math.round(13.6 * 2.4);
  const cy = Math.round((frame === 2 ? 5 : 2) * 2.4) - 4;
  const crown = hex('#e11d48');
  for (let k = 0; k < 3; k++) tri(pc, [cx - 4 + k * 3, cy + 3], [cx - 3 + k * 3, cy - 1], [cx - 2 + k * 3, cy + 3], crown);
  pc.rect(cx - 4, cy + 2, 8, 1, hex('#fde047'));
  return pc;
}

function craneMold(): PixelCanvas {
  // El molde de grulla de Tijerita (objeto de la misión): un cuadrado de papel
  // rosado con las líneas de los pliegues marcadas
  const pc = new PixelCanvas(13, 13);
  const p = hex('#fbcfe8');
  const pD = hex('#db2777');
  for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) if (Math.abs(x - 6) + Math.abs(y - 6) <= 6) pc.set(x, y, p);
  pc.line(0, 6, 12, 6, pD);
  pc.line(6, 0, 6, 12, pD);
  pc.line(3, 3, 9, 9, mix(p, pD, 0.5));
  pc.line(9, 3, 3, 9, mix(p, pD, 0.5));
  pc.set(6, 6, WHITE);
  pc.outline(K);
  return pc;
}

function giantScissors(): PixelCanvas {
  // Tijeras gigantes clavadas en el suelo, abiertas (decoración)
  const pc = new PixelCanvas(20, 26);
  const blade = hex('#cbd5e1');
  const bladeL = hex('#f8fafc');
  const handle = hex('#ec4899');
  tri(pc, [9, 13], [2, 25.5], [5, 25.5], blade);
  tri(pc, [9, 13], [3, 25.5], [4, 25.5], bladeL);
  tri(pc, [11, 13], [18, 25.5], [15, 25.5], blade);
  tri(pc, [11, 13], [17, 25.5], [16, 25.5], bladeL);
  pc.disc(10, 13, 1.6, hex('#64748b'));
  // Ojos de las tijeras
  for (const [x, y] of [[5, 5], [15, 5]]) pc.disc(x, y, 4.2, handle);
  for (const [x, y] of [[5, 5], [15, 5]]) {
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (dx * dx + dy * dy <= 3) pc.clear(x + dx, y + dy);
  }
  pc.line(7, 8, 9, 12, handle);
  pc.line(13, 8, 11, 12, handle);
  pc.outline(K);
  return pc;
}

function pencils(): PixelCanvas {
  // Lápices de colores en un vaso de cartón (decoración)
  const pc = new PixelCanvas(16, 22);
  const cols = [hex('#ef4444'), hex('#3b82f6'), hex('#facc15'), hex('#22c55e')];
  cols.forEach((c, i) => {
    const x = 3 + i * 3;
    const top = 2 + (i % 2) * 3;
    pc.rect(x, top + 2, 2, 12, c);
    pc.set(x, top + 2, mix(c, WHITE, 0.4));
    pc.set(x, top + 1, hex('#f5d0a9'));
    pc.set(x + 1, top + 1, hex('#f5d0a9'));
    pc.set(x, top, hex('#334155'));
  });
  pc.rect(1, 12, 14, 10, hex('#c8955c'));
  for (let x = 2; x < 15; x += 3) pc.rect(x, 13, 1, 8, hex('#9a6a3a'));
  pc.rect(1, 12, 14, 1, hex('#ddb07a'));
  pc.outline(K);
  return pc;
}

function paperBoat(): PixelCanvas {
  // Barquito de papel de diario (decoración; flota en el estanque)
  const pc = new PixelCanvas(20, 12);
  const p = hex('#f1f5f9');
  const pD = hex('#94a3b8');
  tri(pc, [0, 6], [19.5, 6], [15, 11.5], p);
  tri(pc, [0, 6], [15, 11.5], [4, 11.5], pD);
  tri(pc, [6, 6], [10, 0], [14, 6], p);
  tri(pc, [10, 0], [14, 6], [11, 6], pD);
  for (const y of [7, 9]) pc.line(5, y, 13, y, hex('#cbd5e1'));
  pc.outline(K);
  return pc;
}

export function buildWorkshopArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 3; f++) {
    out.push({ name: `e_paper_crane${f}`, pc: crane(f, 1, hex('#f9a8d4'), hex('#be185d'), false), mirror: true });
    out.push({ name: `e_paper_frog${f}`, pc: frog(f), mirror: true });
  }
  out.push({ name: 'e_paper_plane0', pc: plane(false), mirror: true });
  out.push({ name: 'e_paper_plane1', pc: plane(true), mirror: true });
  for (let f = 0; f < 4; f++) out.push({ name: `b_paper_monarch${f}`, pc: monarch(f), mirror: true });
  out.push({ name: 'o_quest_crane_mold', pc: craneMold(), mirror: false });
  out.push({ name: 'd_giant_scissors', pc: giantScissors(), mirror: false });
  out.push({ name: 'd_pencils', pc: pencils(), mirror: false });
  out.push({ name: 'd_paper_boat', pc: paperBoat(), mirror: false });
  return out;
}
