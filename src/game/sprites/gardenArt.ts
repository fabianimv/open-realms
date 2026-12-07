// ============================================================================
// Arte de R-12 Jardín del Gigante, dibujado por código (pixel-art): la Hormiga
// Obrera, la Mariquita, el Caracol (y su concha), el Escarabajo Acorazado, la
// regadera de la misión y la decoración (regadera, maceta con flor y dedal).
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');

function ant(step: number): PixelCanvas {
  // Hormiga Obrera: tres bolitas rojizas, antenas y seis patitas. Mira a la derecha.
  const pc = new PixelCanvas(15, 9);
  const body = hex('#9a3412');
  const bodyL = hex('#c2410c');
  const bodyD = hex('#6b1f0a');
  // Abdomen, tórax y cabeza
  pc.disc(3, 4, 3, body);
  pc.set(2, 2, bodyL);
  pc.set(3, 2, bodyL);
  pc.rect(6, 4, 3, 2, bodyD);
  pc.disc(11, 3, 2, body);
  pc.set(10, 2, bodyL);
  pc.set(12, 3, WHITE);
  pc.set(13, 3, K);
  // Mandíbulas y antenas
  pc.set(14, 4, bodyD);
  pc.line(11, 1, 12, 0, bodyD);
  pc.line(12, 0, 14, 0, bodyD);
  // Patitas: se alternan al caminar
  const legs = step ? [[5, 8], [7, 7], [9, 8]] : [[4, 7], [7, 8], [10, 7]];
  for (const [x, y] of legs) pc.line(7, 5, x, y, bodyD);
  pc.outline(K);
  return pc;
}

function ladybug(up: boolean): PixelCanvas {
  // Mariquita: caparazón rojo con lunares negros, cabeza negra y alitas que se
  // asoman al volar. Mira a la derecha.
  const pc = new PixelCanvas(14, 12);
  const red = hex('#dc2626');
  const redL = hex('#f87171');
  const redD = hex('#991b1b');
  const wing = hex('#e0f2fe', 200);
  // Alitas transparentes
  const wy = up ? 0 : 2;
  for (let y = 0; y < 4; y++) pc.rect(2 + y, wy + y, 6 - y, 1, wing);
  // Caparazón
  for (let y = 3; y < 11; y++) {
    for (let x = 1; x < 11; x++) {
      const d = Math.hypot((x - 6) / 5, (y - 8) / 5);
      if (d > 1 || y > 10) continue;
      pc.set(x, y, d > 0.8 ? redD : red);
    }
  }
  pc.set(4, 5, redL);
  pc.set(5, 4, redL);
  // Raya del medio y lunares
  for (let y = 4; y < 11; y++) pc.set(6, y, K);
  for (const [x, y] of [[3, 7], [8, 6], [4, 9], [9, 9]]) {
    pc.set(x, y, K);
    pc.set(x + 1, y, K);
  }
  // Cabeza
  pc.disc(11, 8, 2, hex('#1f2937'));
  pc.set(12, 7, WHITE);
  pc.set(11, 10, WHITE);
  // Patitas
  pc.set(3, 11, K);
  pc.set(7, 11, K);
  pc.set(9, 11, K);
  pc.outline(K);
  return pc;
}

function snail(frame: number): PixelCanvas {
  // Caracol: concha naranja en espiral y cuerpo verde claro con dos cuernitos.
  // Cuadros 0 y 1: se estira al avanzar; 2: escondido en la concha.
  const pc = new PixelCanvas(17, 13);
  const shell = hex('#f59e0b');
  const shellL = hex('#fcd34d');
  const shellD = hex('#b45309');
  const skin = hex('#bef264');
  const skinD = hex('#65a30d');
  const hidden = frame === 2;
  const stretch = frame === 1 ? 1 : 0;
  if (!hidden) {
    // Pie: una franja que se estira
    pc.rect(1, 10, 14 + stretch, 2, skin);
    pc.rect(1, 11, 14 + stretch, 1, skinD);
    // Cabeza y cuernitos con ojos
    pc.rect(12 + stretch, 6, 3, 5, skin);
    pc.line(13 + stretch, 5, 13 + stretch, 2, skinD);
    pc.line(15 + stretch, 6, 16, 3, skinD);
    pc.set(13 + stretch, 1, K);
    pc.set(16, 2, K);
    pc.set(14 + stretch, 8, K);
  } else {
    pc.rect(3, 11, 9, 1, skinD);
  }
  // Concha en espiral
  const cx = 7;
  const cy = hidden ? 6 : 5;
  pc.disc(cx, cy, 5, shell);
  for (let a = 0; a < 3 * Math.PI; a += 0.2) {
    const r = 4.6 - a * 0.45;
    if (r < 0.5) break;
    pc.set(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), shellD);
  }
  pc.set(cx - 2, cy - 3, shellL);
  pc.set(cx - 3, cy - 2, shellL);
  pc.set(cx - 1, cy - 4, shellL);
  if (hidden) {
    // Un brillito: la concha está cerrada
    pc.set(cx + 3, cy - 3, WHITE);
  }
  pc.outline(K);
  return pc;
}

function armoredBeetle(frame: number): PixelCanvas {
  // Escarabajo Acorazado: un caparazón metálico verde azulado con reflejos
  // tornasol y un cuerno al frente. 0/1 camina, 2 embiste (cabeza baja, cuerno
  // al frente) y 3 panza arriba con las patas al aire. Mira a la derecha.
  const W = 36;
  const H = 26;
  const pc = new PixelCanvas(W, H);
  const shell = hex('#0f766e');
  const shellL = hex('#2dd4bf');
  const shellD = hex('#134e4a');
  const sheen = hex('#a78bfa');
  const horn = hex('#1f2937');
  const hornL = hex('#6b7280');
  const belly = hex('#a16207');
  const bellyL = hex('#ca8a04');
  const leg = hex('#111827');
  if (frame === 3) {
    // Panza arriba: placas de la panza, caparazón abajo y patas pataleando
    for (let y = 8; y < 24; y++) {
      for (let x = 2; x < 32; x++) {
        const d = Math.hypot((x - 17) / 15, (y - 16) / 8);
        if (d > 1) continue;
        pc.set(x, y, y > 18 ? (d > 0.85 ? shellD : shell) : (x + y) % 5 === 0 ? bellyL : belly);
      }
    }
    for (let x = 6; x < 30; x += 4) pc.line(x, 10, x, 17, hex('#854d0e'));
    pc.set(10, 21, shellL);
    pc.set(11, 21, sheen);
    // Patas al aire (alternan)
    for (let i = 0; i < 3; i++) {
      const x = 9 + i * 8;
      const k = i % 2;
      pc.line(x, 9, x - 2 + k * 2, 3, leg);
      pc.line(x - 2 + k * 2, 3, x + 1 - k * 2, 1, leg);
    }
    // Cabeza de lado con el cuerno caído
    pc.disc(32, 16, 3, shellD);
    pc.line(33, 18, 35, 22, horn);
    pc.set(33, 15, WHITE);
    pc.set(33, 14, K);
    pc.outline(K);
    return pc;
  }
  const charge = frame === 2;
  const step = frame === 1 ? 1 : 0;
  const top = charge ? 6 : 4;
  // Caparazón (cúpula)
  for (let y = top; y < 21; y++) {
    for (let x = 1; x < 27; x++) {
      const d = Math.hypot((x - 13) / 13, (y - 20) / (20 - top));
      if (d > 1) continue;
      let c = d > 0.88 ? shellD : shell;
      // Reflejo tornasol en diagonal
      if (Math.abs(x - y * 1.1 - 2) < 1.2 && d < 0.8) c = mix(shellL, sheen, (x % 3) / 3);
      pc.set(x, y, c);
    }
  }
  // Línea de los élitros
  for (let y = top + 1; y < 21; y++) pc.set(13, y, shellD);
  // Cabeza y cuerno
  const hy = charge ? 17 : 14;
  pc.disc(28, hy, 4, shellD);
  pc.set(29, hy - 1, WHITE);
  pc.set(30, hy - 1, K);
  if (charge) {
    // Cuerno al frente, como un ariete
    pc.rect(31, hy - 1, 5, 2, horn);
    pc.set(35, hy - 1, hornL);
  } else {
    pc.line(30, hy - 3, 33, hy - 8, horn);
    pc.line(31, hy - 3, 34, hy - 8, horn);
    pc.set(34, hy - 9, hornL);
    pc.set(33, hy - 9, hornL);
  }
  // Patas
  for (let i = 0; i < 3; i++) {
    const x = 6 + i * 8;
    const k = (i + step) % 2;
    pc.line(x, 20, x - 2 + k * 3, 24, leg);
    pc.set(x - 3 + k * 3, 25, leg);
  }
  if (charge) {
    // Polvareda detrás
    for (const [x, y] of [[0, 22], [1, 24], [3, 23]]) pc.set(x, y, hex('#d6c7a1', 200));
  }
  pc.outline(K);
  return pc;
}

function wateringCanSmall(): PixelCanvas {
  // La regadera de Brote (objeto de la misión)
  const pc = new PixelCanvas(14, 11);
  const g = hex('#22c55e');
  const gl = hex('#86efac');
  const gd = hex('#15803d');
  pc.rect(3, 3, 7, 7, g);
  pc.rect(3, 3, 7, 1, gl);
  pc.rect(3, 9, 7, 1, gd);
  // Asa
  pc.line(4, 3, 5, 0, gd);
  pc.line(5, 0, 8, 0, gd);
  pc.line(8, 0, 9, 3, gd);
  // Pico con su flor de regar
  pc.line(10, 7, 12, 4, g);
  pc.rect(12, 2, 2, 3, gl);
  pc.set(4, 5, gl);
  pc.outline(K);
  return pc;
}

function wateringCan(): PixelCanvas {
  // Regadera gigante de lata, abollada (decoración)
  const pc = new PixelCanvas(30, 22);
  const tin = hex('#94a3b8');
  const tinL = hex('#e2e8f0');
  const tinD = hex('#475569');
  for (let y = 6; y < 22; y++) {
    for (let x = 4; x < 20; x++) pc.set(x, y, x < 6 ? tinL : x > 17 ? tinD : (y % 5 === 0 ? tinD : tin));
  }
  pc.rect(4, 6, 16, 1, tinL);
  pc.rect(3, 21, 18, 1, tinD);
  // Asa
  pc.line(7, 6, 9, 1, tinD);
  pc.line(9, 1, 15, 1, tinD);
  pc.line(15, 1, 17, 6, tinD);
  // Pico largo y regadera
  pc.line(20, 17, 26, 7, tin);
  pc.line(20, 18, 26, 8, tinD);
  pc.rect(25, 4, 4, 4, tinL);
  for (const [x, y] of [[26, 5], [28, 5], [27, 6]]) pc.set(x, y, tinD);
  // Abolladura y gotitas
  pc.set(12, 12, tinD);
  pc.set(13, 13, tinL);
  pc.set(29, 10, hex('#38bdf8'));
  pc.set(28, 12, hex('#38bdf8'));
  pc.outline(K);
  return pc;
}

function flowerPot(): PixelCanvas {
  // Maceta de barro con una margarita (decoración)
  const pc = new PixelCanvas(18, 28);
  const clay = hex('#c2410c');
  const clayL = hex('#ea580c');
  const clayD = hex('#7c2d12');
  // Maceta
  for (let y = 16; y < 28; y++) {
    const half = 7 - Math.floor((y - 16) / 4);
    for (let x = 9 - half; x <= 8 + half; x++) pc.set(x, y, x < 9 - half + 2 ? clayL : clay);
  }
  pc.rect(1, 15, 16, 3, clayD);
  pc.rect(1, 15, 16, 1, clayL);
  // Tallo y hojas
  pc.line(9, 6, 9, 14, hex('#16a34a'));
  pc.line(9, 11, 6, 9, hex('#22c55e'));
  pc.line(9, 12, 12, 10, hex('#22c55e'));
  // Margarita
  for (let a = 0; a < 8; a++) {
    const x = Math.round(9 + Math.cos((a * Math.PI) / 4) * 4);
    const y = Math.round(5 + Math.sin((a * Math.PI) / 4) * 4);
    pc.disc(x, y, 1, WHITE);
  }
  pc.disc(9, 5, 2, hex('#facc15'));
  pc.set(8, 4, hex('#fde68a'));
  pc.outline(K);
  return pc;
}

function thimble(): PixelCanvas {
  // Dedal de costura gigante, con hoyuelos (decoración)
  const pc = new PixelCanvas(16, 18);
  const metal = hex('#cbd5e1');
  const metalD = hex('#64748b');
  const metalL = hex('#f8fafc');
  for (let y = 2; y < 18; y++) {
    const half = y < 6 ? Math.round(Math.sqrt(Math.max(0, 16 - (6 - y) ** 2)) + 2) : 6 + Math.floor((y - 6) / 6);
    for (let x = 8 - half; x < 8 + half; x++) {
      const dimple = y > 3 && y < 15 && (x + (y % 2) * 1) % 2 === 0 && y % 2 === 0;
      pc.set(x, y, dimple ? metalD : x < 8 - half + 2 ? metalL : metal);
    }
  }
  pc.rect(1, 15, 14, 3, metalD);
  pc.rect(1, 15, 14, 1, metalL);
  pc.outline(K);
  return pc;
}

export function buildGardenArt(): ClockSprite[] {
  return [
    { name: 'e_ant0', pc: ant(0), mirror: true },
    { name: 'e_ant1', pc: ant(1), mirror: true },
    { name: 'e_ladybug0', pc: ladybug(true), mirror: true },
    { name: 'e_ladybug1', pc: ladybug(false), mirror: true },
    { name: 'e_snail0', pc: snail(0), mirror: true },
    { name: 'e_snail1', pc: snail(1), mirror: true },
    { name: 'e_snail2', pc: snail(2), mirror: true },
    { name: 'b_armored_beetle0', pc: armoredBeetle(0), mirror: true },
    { name: 'b_armored_beetle1', pc: armoredBeetle(1), mirror: true },
    { name: 'b_armored_beetle2', pc: armoredBeetle(2), mirror: true },
    { name: 'b_armored_beetle3', pc: armoredBeetle(3), mirror: true },
    { name: 'o_quest_watering_can', pc: wateringCanSmall(), mirror: false },
    { name: 'd_watering_can', pc: wateringCan(), mirror: false },
    { name: 'd_flower_pot', pc: flowerPot(), mirror: false },
    { name: 'd_thimble', pc: thimble(), mirror: false },
  ];
}
