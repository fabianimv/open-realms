// ============================================================================
// Arte de R-17 Feria de Fuegos, dibujado por código (pixel-art): el Petardito,
// la Chispa Bailarina, el Molinete, el Fénix de Pólvora, la bengala dorada de
// la misión y la decoración (carrusel, puesto de feria y estante de cohetes).
// ============================================================================

import { hex, mix, PixelCanvas, type RGBA } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const GOLD = hex('#fbbf24');
const GOLD_L = hex('#fde68a');

/** Ojos: normales, enojados (cejas) o en espiral (mareado) */
function eyes(pc: PixelCanvas, x: number, y: number, mood: 'calm' | 'angry' | 'dizzy'): void {
  for (const ex of [x, x + 4]) {
    if (mood === 'dizzy') {
      pc.set(ex, y, K);
      pc.set(ex + 1, y, WHITE);
      pc.set(ex, y + 1, WHITE);
      pc.set(ex + 1, y + 1, K);
    } else {
      pc.rect(ex, y, 2, 2, WHITE);
      pc.set(ex + 1, y + 1, K);
    }
  }
  if (mood === 'angry') {
    pc.line(x, y - 1, x + 1, y, K);
    pc.line(x + 5, y, x + 6, y - 1, K);
  }
}

function firecracker(frame: number): PixelCanvas {
  // Petardito: un cartucho rojo con bandas doradas, patitas y la mecha
  // arriba. 0/1 camina; 2 con la mecha encendida (corre hacia ti); 3 tiznado
  // y mareado después de explotar. Mira a la derecha.
  const pc = new PixelCanvas(11, 15);
  const sooty = frame === 3;
  const red = sooty ? hex('#57534e') : hex('#dc2626');
  const redL = sooty ? hex('#78716c') : hex('#f87171');
  const redD = sooty ? hex('#292524') : hex('#991b1b');
  const band = sooty ? hex('#a8a29e') : GOLD;
  pc.rect(1, 4, 8, 9, red);
  pc.rect(2, 4, 2, 9, redL);
  pc.rect(7, 4, 2, 9, redD);
  pc.rect(1, 5, 8, 1, band);
  pc.rect(1, 11, 8, 1, band);
  // Tapa y mecha
  pc.rect(2, 3, 6, 1, redD);
  if (sooty) {
    pc.set(5, 2, hex('#44403c'));
    pc.set(4, 0, hex('#a8a29e', 160));
    pc.set(6, 1, hex('#a8a29e', 160));
  } else {
    pc.line(5, 2, 6, 0, hex('#a16207'));
    if (frame === 2) {
      pc.set(7, 0, hex('#fde047'));
      pc.set(6, 1, WHITE);
      pc.set(8, 1, hex('#fb923c'));
      pc.set(7, 2, hex('#fb923c'));
    }
  }
  eyes(pc, 2, 7, frame === 2 ? 'angry' : sooty ? 'dizzy' : 'calm');
  pc.line(4, 10, 6, 10, redD);
  // Patitas
  const step = frame === 1 ? 1 : 0;
  pc.rect(2 + step, 13, 2, 2, hex('#1f2937'));
  pc.rect(6 - step, 13, 2, 2, hex('#1f2937'));
  pc.outline(K);
  return pc;
}

function sparkSprite(frame: number): PixelCanvas {
  // Chispa Bailarina: una estrella de fuego con carita que titila
  const pc = new PixelCanvas(13, 13);
  const core = hex('#fef9c3');
  const mid = hex('#fde047');
  const out = hex('#fb923c');
  const rot = frame === 1 ? Math.PI / 8 : 0;
  for (let y = 0; y < 13; y++) {
    for (let x = 0; x < 13; x++) {
      const dx = x - 6;
      const dy = y - 6;
      const ang = Math.atan2(dy, dx) + rot;
      const r = Math.hypot(dx, dy);
      const reach = 3.6 + 2.6 * Math.pow(Math.abs(Math.cos(ang * 2.5)), 3);
      if (r <= reach) pc.set(x, y, r < 2.2 ? core : r < 3.6 ? mid : out);
    }
  }
  pc.set(4, 5, K);
  pc.set(8, 5, K);
  pc.line(5, 8, 7, 8, hex('#c2410c'));
  pc.outline(hex('#7c2d12'));
  return pc;
}

function pinwheel(frame: number): PixelCanvas {
  // Molinete: una rueda de cuatro aspas de colores con carita al centro.
  // 0/1 rueda (aspas giradas); 2/3 mareado (quieto, con ojos en espiral)
  const pc = new PixelCanvas(15, 15);
  const blades = [hex('#f472b6'), hex('#38bdf8'), hex('#facc15'), hex('#4ade80')];
  const off = frame === 1 || frame === 3 ? Math.PI / 4 : 0;
  for (let y = 0; y < 15; y++) {
    for (let x = 0; x < 15; x++) {
      const dx = x - 7;
      const dy = y - 7;
      const r = Math.hypot(dx, dy);
      if (r > 7.2 || r < 1) continue;
      let ang = Math.atan2(dy, dx) - off;
      ang = ((ang % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const k = Math.floor(ang / (Math.PI / 2));
      const local = ang - k * (Math.PI / 2);
      // Cada aspa es un triángulo curvo: más ancho cerca del borde
      if (local < (Math.PI / 2) * (0.25 + 0.6 * (r / 7.2))) pc.set(x, y, local < 0.35 ? mix(blades[k], WHITE, 0.4) : blades[k]);
    }
  }
  pc.disc(7, 7, 3.2, hex('#fff7ed'));
  const dizzy = frame >= 2;
  if (dizzy) {
    pc.set(5, 6, K);
    pc.set(6, 7, K);
    pc.set(8, 7, K);
    pc.set(9, 6, K);
  } else {
    pc.set(6, 6, K);
    pc.set(8, 6, K);
  }
  pc.line(6, 9, 8, 9, hex('#9a3412'));
  pc.outline(K);
  return pc;
}

function phoenix(frame: number): PixelCanvas {
  // Fénix de Pólvora: un ave de fuego con cola de cohetes y plumas de chispas.
  // 0/1 posado (las alas suben y bajan), 2 en vuelo (alas abiertas) y 3
  // derribado: tiznado y mareado en el suelo. Mira a la derecha.
  const W = 32;
  const H = 28;
  const pc = new PixelCanvas(W, H);
  const knocked = frame === 3;
  const body = knocked ? hex('#78716c') : hex('#f97316');
  const bodyL = knocked ? hex('#a8a29e') : hex('#fdba74');
  const bodyD = knocked ? hex('#44403c') : hex('#c2410c');
  const flame = knocked ? hex('#57534e') : hex('#facc15');
  const flameL = knocked ? hex('#78716c') : hex('#fef08a');
  const oy = knocked ? 6 : 0;
  // Cola: tres plumas largas como cohetes (con puntas de colores)
  const tails: Array<[number, number, RGBA]> = [
    [0, 10, hex('#ec4899')],
    [1, 15, hex('#38bdf8')],
    [2, 20, hex('#a3e635')],
  ];
  for (const [x0, y0, tip] of tails) {
    const y = Math.min(H - 2, y0 + oy);
    pc.line(x0 + 2, y, 11, 16 + oy * 0.5, bodyD);
    pc.line(x0 + 2, y - 1, 11, 15 + oy * 0.5, flame);
    pc.rect(x0, y - 1, 2, 2, knocked ? hex('#a8a29e') : tip);
  }
  // Cuerpo
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const d = Math.hypot((x - 15) / 7.5, (y - (16 + oy)) / 6);
      if (d <= 1) pc.set(x, y, y < 14 + oy ? bodyL : d > 0.8 ? bodyD : body);
    }
  }
  // Cuello y cabeza con cresta de llamas
  const hx = knocked ? 23 : 22;
  const hy = knocked ? 15 + oy - 4 : 8;
  pc.disc(hx, hy, 4.2, body);
  pc.disc(hx - 1, hy - 1, 2.4, bodyL);
  for (let k = 0; k < 4; k++) {
    const cx = hx - 3 + k * 2;
    const tall = 3 + ((k + frame) % 2);
    pc.line(cx, hy - 3, cx - 1, hy - 3 - tall, k % 2 ? flame : flameL);
  }
  // Pico
  pc.rect(hx + 4, hy, 3, 2, GOLD);
  pc.set(hx + 7, hy + 1, hex('#b45309'));
  // Ojo
  if (knocked) {
    pc.set(hx + 1, hy - 1, K);
    pc.set(hx + 2, hy, K);
    pc.set(hx + 2, hy - 1, WHITE);
    pc.set(hx + 1, hy, WHITE);
  } else {
    pc.rect(hx + 1, hy - 1, 2, 2, WHITE);
    pc.set(hx + 2, hy - 1, K);
    pc.line(hx, hy - 2, hx + 2, hy - 3, K);
  }
  // Alas
  const wing = knocked ? hex('#a8a29e') : hex('#ef4444');
  const wingL = knocked ? hex('#d6d3d1') : hex('#fca5a5');
  if (frame === 2) {
    // Abiertas hacia arriba y atrás, con plumas de chispa
    for (let k = 0; k < 6; k++) {
      pc.line(14, 13, 6 + k * 2, 1 + (k % 2), k % 2 ? wing : wingL);
      pc.line(15, 13, 7 + k * 2, 2 + (k % 2), wing);
    }
    for (const x of [6, 10, 14, 18]) pc.set(x, 0, flameL);
  } else if (frame === 1) {
    // Bajas, pegadas al cuerpo
    for (let k = 0; k < 4; k++) pc.line(9 + k, 15 + k, 20 - k, 15 + k, k % 2 ? wing : wingL);
  } else if (knocked) {
    // Caídas al costado
    for (let k = 0; k < 3; k++) pc.line(8, 18 + oy * 0.5 + k, 19, 20 + oy * 0.5 + k, k % 2 ? wing : wingL);
  } else {
    // Medio alzadas
    for (let k = 0; k < 5; k++) pc.line(10 + k, 15, 13 + k * 2, 8 + k, k % 2 ? wing : wingL);
  }
  // Patas (posado) u hollín (derribado)
  if (knocked) {
    for (const [x, y] of [[9, 26], [14, 27], [20, 26], [25, 27]]) pc.set(x, y, hex('#292524'));
  } else if (frame !== 2) {
    pc.line(13, 21, 13, 25, hex('#b45309'));
    pc.line(17, 21, 17, 25, hex('#b45309'));
    pc.rect(12, 25, 3, 1, hex('#b45309'));
    pc.rect(16, 25, 3, 1, hex('#b45309'));
  }
  pc.outline(K);
  return pc;
}

function sparkler(): PixelCanvas {
  // La bengala dorada de Chispita (objeto de la misión): una varilla con la
  // punta dorada y una estrellita de chispas
  const pc = new PixelCanvas(13, 15);
  pc.line(3, 14, 8, 5, hex('#78716c'));
  pc.line(4, 14, 9, 5, hex('#a8a29e'));
  pc.line(6, 9, 9, 4, GOLD);
  pc.line(7, 9, 10, 4, GOLD_L);
  for (const [x, y] of [[10, 1], [12, 3], [8, 0], [12, 0], [11, 5]]) pc.set(x, y, hex('#fde047'));
  pc.set(10, 3, WHITE);
  pc.outline(K);
  return pc;
}

function carousel(): PixelCanvas {
  // Carrusel con techo a rayas, banderín y dos caballitos de feria
  const pc = new PixelCanvas(30, 30);
  const red = hex('#ef4444');
  const cream = hex('#fff7ed');
  for (let y = 0; y < 8; y++) {
    const half = 2 + y * 1.7;
    for (let x = Math.round(15 - half); x <= Math.round(15 + half); x++) pc.set(x, y + 3, Math.floor((x + 30) / 3) % 2 ? red : cream);
  }
  pc.rect(1, 11, 28, 2, GOLD);
  pc.line(15, 0, 15, 3, hex('#78716c'));
  pc.rect(16, 0, 3, 2, hex('#38bdf8'));
  for (const x of [3, 10, 19, 26]) pc.rect(x, 13, 1, 13, GOLD_L);
  // Caballitos
  for (const [x, y, c] of [[6, 18, hex('#f9a8d4')], [21, 15, hex('#a5f3fc')]] as Array<[number, number, RGBA]>) {
    pc.rect(x - 2, y, 6, 3, c);
    pc.rect(x + 3, y - 2, 2, 3, c);
    pc.set(x + 4, y - 2, K);
    pc.rect(x - 2, y + 3, 1, 2, c);
    pc.rect(x + 2, y + 3, 1, 2, c);
    pc.line(x - 3, y, x - 3, y + 2, hex('#a16207'));
  }
  pc.rect(0, 26, 30, 4, hex('#7c3aed'));
  pc.rect(0, 26, 30, 1, hex('#a78bfa'));
  for (let x = 2; x < 30; x += 5) pc.set(x, 28, hex('#fde047'));
  pc.outline(K);
  return pc;
}

function fairStall(): PixelCanvas {
  // Puesto de feria: toldo a rayas, mostrador y cohetes de premio
  const pc = new PixelCanvas(24, 24);
  const stripe = [hex('#22c55e'), hex('#f0fdf4')];
  for (let x = 0; x < 24; x++) {
    const c = stripe[Math.floor(x / 3) % 2];
    pc.rect(x, 2, 1, 5, c);
    if (x % 3 === 1) pc.set(x, 7, c);
  }
  pc.rect(0, 1, 24, 1, hex('#15803d'));
  pc.rect(1, 8, 1, 10, hex('#92400e'));
  pc.rect(22, 8, 1, 10, hex('#92400e'));
  // Premios: cohetes de colores
  for (const [x, c] of [[5, hex('#ef4444')], [9, hex('#38bdf8')], [13, hex('#facc15')], [17, hex('#e879f9')]] as Array<[number, RGBA]>) {
    pc.rect(x, 11, 2, 5, c);
    pc.set(x, 10, mix(c, WHITE, 0.5));
    pc.set(x + 1, 10, mix(c, WHITE, 0.5));
  }
  pc.rect(0, 16, 24, 8, hex('#b45309'));
  pc.rect(0, 16, 24, 1, hex('#f59e0b'));
  for (let x = 3; x < 24; x += 6) pc.rect(x, 18, 3, 4, hex('#92400e'));
  pc.outline(K);
  return pc;
}

function rocketRack(): PixelCanvas {
  // Estante de madera con cohetes listos para lanzar
  const pc = new PixelCanvas(16, 24);
  const wood = hex('#a16207');
  const woodL = hex('#ca8a04');
  pc.rect(1, 6, 1, 18, wood);
  pc.rect(14, 6, 1, 18, wood);
  pc.rect(1, 14, 14, 1, woodL);
  pc.rect(1, 22, 14, 1, woodL);
  const cols = [hex('#ef4444'), hex('#3b82f6'), hex('#22c55e'), hex('#f59e0b')];
  cols.forEach((c, i) => {
    const x = 3 + i * 3;
    const top = 1 + (i % 2) * 2;
    pc.rect(x, top + 2, 2, 9, c);
    pc.set(x, top + 1, mix(c, WHITE, 0.5));
    pc.set(x + 1, top + 1, mix(c, WHITE, 0.5));
    pc.set(x, top, mix(c, WHITE, 0.7));
    pc.line(x, top + 11, x, 21, hex('#78716c'));
  });
  pc.outline(K);
  return pc;
}

export function buildFireworksArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_firecracker${f}`, pc: firecracker(f), mirror: true });
    out.push({ name: `e_pinwheel${f}`, pc: pinwheel(f), mirror: true });
    out.push({ name: `b_powder_phoenix${f}`, pc: phoenix(f), mirror: true });
  }
  out.push({ name: 'e_spark_sprite0', pc: sparkSprite(0), mirror: true });
  out.push({ name: 'e_spark_sprite1', pc: sparkSprite(1), mirror: true });
  out.push({ name: 'o_quest_sparkler', pc: sparkler(), mirror: false });
  out.push({ name: 'd_carousel', pc: carousel(), mirror: false });
  out.push({ name: 'd_fair_stall', pc: fairStall(), mirror: false });
  out.push({ name: 'd_rocket_rack', pc: rocketRack(), mirror: false });
  return out;
}
