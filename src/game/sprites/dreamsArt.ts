// ============================================================================
// Arte de R-16 Valle de los Sueños, dibujado por código (pixel-art): la Oveja
// Soñadora, el Pesadillo, el Despertador Andante, El Insomne (una luna
// desvelada con gorro de dormir y ojeras), el osito de la misión y la
// decoración (cama, cubos de juguete y lamparita).
// ============================================================================

import { hex, mix, PixelCanvas, type RGBA } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');

/** Elipse rellena. */
function ell(pc: PixelCanvas, cx: number, cy: number, rx: number, ry: number, col: RGBA): void {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1 && x >= 0 && y >= 0 && x < pc.w && y < pc.h) pc.set(x, y, col);
    }
  }
}

/** Ojo cerrado: una curvita hacia abajo. */
function sleepyEye(pc: PixelCanvas, x: number, y: number, col: RGBA): void {
  pc.set(x - 1, y, col);
  pc.set(x, y + 1, col);
  pc.set(x + 1, y, col);
}

function sheep(frame: number): PixelCanvas {
  // Oveja Soñadora mirando a la derecha: lana de nube lila, cara oscura y un
  // gorro de dormir. 0 parada, 1 saltando (patitas encogidas), 2 dormida.
  const pc = new PixelCanvas(15, 11);
  const wool = hex('#ede9fe');
  const woolD = hex('#c4b5fd');
  const face = hex('#4c1d95');
  const leg = hex('#3b0764');
  const sleeping = frame === 2;
  // Patas
  if (frame === 0) for (const x of [4, 6, 9, 11]) pc.rect(x, 8, 1, 3, leg);
  if (frame === 1) for (const x of [4, 9]) pc.rect(x, 8, 2, 1, leg);
  // Lana: bolitas de nube
  const bodyY = sleeping ? 7 : 5.5;
  for (const [dx, dy, r] of [[-3, 0, 3], [0, -1, 3.4], [3, 0, 3], [-1, 1.5, 3], [2, 1.5, 3]]) ell(pc, 7 + dx, bodyY + dy, r, sleeping ? r * 0.8 : r, wool);
  for (const [x, y] of [[4, 4], [8, 3], [6, 7], [10, 6]]) pc.set(x, Math.round(y + (sleeping ? 1.5 : 0)), woolD);
  // Cabeza
  const hx = sleeping ? 11.5 : 12;
  const hy = sleeping ? 7.5 : 5;
  ell(pc, hx, hy, 2.3, 2.1, face);
  if (sleeping) {
    sleepyEye(pc, Math.round(hx) + 1, Math.round(hy) - 1, hex('#e9d5ff'));
  } else {
    pc.set(Math.round(hx) + 1, Math.round(hy) - 1, WHITE);
  }
  // Gorro de dormir con pompón
  pc.line(Math.round(hx) - 2, Math.round(hy) - 2, Math.round(hx) + 1, Math.round(hy) - 3, hex('#60a5fa'));
  pc.line(Math.round(hx) - 1, Math.round(hy) - 3, Math.round(hx) - 3, Math.round(hy) - 5, hex('#3b82f6'));
  pc.set(Math.round(hx) - 4, Math.round(hy) - 5, hex('#fde047'));
  pc.outline(K);
  return pc;
}

function nightmare(frame: number): PixelCanvas {
  // Pesadillo: una sombra violeta con alas de murciélago, ojos rojos y una
  // cola de humo. 0/1 aleteando, 2 en picada, 3 dormido (lila, ojos cerrados).
  const pc = new PixelCanvas(15, 13);
  const sleeping = frame === 3;
  const body = sleeping ? hex('#a78bfa') : hex('#3b0764');
  const bodyL = sleeping ? hex('#ddd6fe') : hex('#6d28d9');
  const wing = sleeping ? hex('#8b5cf6') : hex('#1e1b4b');
  // Cola de humo
  for (let k = 0; k < 4; k++) pc.set(2 + k, 8 + (k % 2), k % 2 ? bodyL : body);
  // Alas
  if (frame === 0) {
    pc.line(7, 5, 3, 1, wing);
    pc.line(7, 5, 5, 1, wing);
    pc.line(8, 5, 12, 1, wing);
    pc.line(8, 5, 10, 1, wing);
  } else if (frame === 1) {
    pc.line(6, 6, 1, 8, wing);
    pc.line(6, 7, 2, 9, wing);
    pc.line(9, 6, 14, 8, wing);
    pc.line(9, 7, 13, 9, wing);
  } else if (frame === 2) {
    pc.line(6, 5, 4, 2, wing);
    pc.line(9, 5, 11, 2, wing);
  } else {
    pc.line(5, 7, 2, 9, wing);
    pc.line(10, 7, 13, 9, wing);
  }
  ell(pc, 7.5, 6.5, 3.6, 3.4, body);
  ell(pc, 7, 5.5, 1.8, 1.2, bodyL);
  // Cuernitos
  pc.set(5, 3, body);
  pc.set(10, 3, body);
  if (sleeping) {
    sleepyEye(pc, 7, 6, hex('#4c1d95'));
    sleepyEye(pc, 10, 6, hex('#4c1d95'));
  } else {
    pc.set(7, 6, hex('#f87171'));
    pc.set(9, 6, hex('#f87171'));
    pc.set(10, 6, hex('#ef4444'));
    // Sonrisa de dientes
    for (const x of [7, 9]) pc.set(x, 8, WHITE);
  }
  pc.outline(K);
  return pc;
}

function alarmClock(frame: number): PixelCanvas {
  // Despertador Andante: reloj redondo rojo con dos campanas y patitas. 0/1
  // camina, 2 suena (las campanas tiemblan), 3 dormido (ojitos cerrados).
  const pc = new PixelCanvas(13, 15);
  const red = hex('#dc2626');
  const redL = hex('#f87171');
  const bell = hex('#fbbf24');
  const face = hex('#fef9c3');
  const ring = frame === 2;
  const shake = ring ? 1 : 0;
  // Campanas y martillito
  ell(pc, 3 - shake, 2.5, 2, 1.8, bell);
  ell(pc, 10 + shake, 2.5, 2, 1.8, bell);
  pc.set(6, 1, hex('#78350f'));
  pc.set(6, 0, hex('#78350f'));
  // Cuerpo
  pc.disc(6.5, 8, 5, red);
  pc.disc(5.5, 6.5, 1.5, redL);
  pc.disc(6.5, 8, 3.6, face);
  // Agujas
  if (frame === 3) {
    sleepyEye(pc, 5, 8, K);
    sleepyEye(pc, 8, 8, K);
  } else {
    pc.line(6, 8, 6, 6, K);
    pc.line(6, 8, 8, 8, K);
    pc.set(5, 7, hex('#2563eb'));
    pc.set(8, 7, hex('#2563eb'));
  }
  // Patitas
  const step = frame === 1 ? 1 : 0;
  pc.rect(4 - step, 13, 2, 2, hex('#78350f'));
  pc.rect(8 + step, 13, 2, 2, hex('#78350f'));
  pc.outline(K);
  if (ring) {
    // Líneas de vibración
    for (const [x, y] of [[0, 6], [0, 8], [12, 6], [12, 8]]) pc.set(x, y, hex('#fde047'));
  }
  return pc;
}

function insomniac(frame: number): PixelCanvas {
  // El Insomne: una luna llena desvelada, con gorro de dormir torcido,
  // ojeras moradas y unos ojos enormes y rojos. 0/1 flota (la borla del gorro
  // se mece), 2 bosteza con la boca muy abierta, 3 dormido con una burbuja.
  const pc = new PixelCanvas(38, 34);
  const moon = hex('#fde68a');
  const moonL = hex('#fef9c3');
  const moonD = hex('#eab308');
  const crater = hex('#facc15');
  const bags = hex('#7c3aed');
  const yawn = frame === 2;
  const asleep = frame === 3;
  // Cuerpo de luna
  pc.disc(19, 19, 14, moonD);
  pc.disc(19, 19, 13, moon);
  pc.disc(14, 13, 5, moonL);
  for (const [x, y, r] of [[27, 13, 2], [26, 25, 2.5], [11, 24, 1.6], [22, 29, 1.2]]) pc.disc(x, y, r, crater);
  // Gorro de dormir (azul con estrellas) caído hacia un lado
  const sway = frame === 1 ? 1 : 0;
  for (let y = 0; y < 9; y++) {
    const x0 = 12 + Math.floor(y * 0.4);
    const x1 = 28 - Math.floor(y * 0.2);
    for (let x = x0; x < x1; x++) pc.set(x, 9 - y, hex('#1d4ed8'));
  }
  pc.rect(11, 8, 19, 3, hex('#e0e7ff'));
  pc.line(26, 1, 33 + sway, 5 + sway, hex('#1d4ed8'));
  pc.line(26, 2, 32 + sway, 6 + sway, hex('#1e40af'));
  pc.disc(34 + sway, 7 + sway, 2, hex('#fde047'));
  for (const [x, y] of [[15, 5], [21, 3], [24, 6]]) pc.set(x, y, hex('#fde047'));
  // Ojeras y ojos
  for (const ex of [14, 24]) {
    ell(pc, ex, 19, 4, 3.5, bags);
    if (asleep) {
      for (let d = -2; d <= 2; d++) pc.set(ex + d, 18 + (Math.abs(d) === 2 ? 0 : 1), K);
    } else if (yawn) {
      // Ojos entrecerrados y llorosos del bostezo
      pc.rect(ex - 2, 18, 5, 1, K);
      pc.set(ex + 2, 20, hex('#93c5fd'));
    } else {
      ell(pc, ex, 18.5, 3, 3, WHITE);
      ell(pc, ex + 0.5, 19, 1.4, 1.4, hex('#dc2626'));
      pc.set(ex + 1, 19, K);
      // Venitas rojas de no dormir
      pc.set(ex - 2, 17, hex('#fca5a5'));
      pc.set(ex - 2, 20, hex('#fca5a5'));
    }
  }
  // Boca
  if (yawn) {
    ell(pc, 19, 27, 4, 4, hex('#4c1d95'));
    ell(pc, 19, 28.5, 2.5, 2, hex('#f472b6'));
    pc.rect(17, 23, 4, 1, WHITE);
  } else if (asleep) {
    pc.line(17, 27, 21, 27, hex('#a16207'));
    // Burbuja de dormir
    pc.disc(23, 28, 2.6, hex('#bfdbfe'));
    pc.set(22, 27, WHITE);
  } else {
    // Mueca de cansancio en zigzag
    for (let x = 15; x <= 23; x++) pc.set(x, 27 + (x % 2), hex('#a16207'));
  }
  pc.outline(K);
  return pc;
}

function teddy(): PixelCanvas {
  // El osito de peluche de Pijamín (objeto de la misión)
  const pc = new PixelCanvas(12, 13);
  const fur = hex('#b45309');
  const furL = hex('#f59e0b');
  pc.disc(2.5, 2.5, 2, fur);
  pc.disc(9.5, 2.5, 2, fur);
  pc.disc(6, 4.5, 4, fur);
  pc.disc(6, 6, 2, furL);
  ell(pc, 6, 10, 4.2, 3, fur);
  ell(pc, 6, 10.5, 2.2, 1.8, furL);
  pc.set(4, 4, K);
  pc.set(8, 4, K);
  pc.set(6, 6, K);
  // Moño rojo
  pc.rect(4, 8, 4, 1, hex('#ef4444'));
  pc.set(6, 8, hex('#fca5a5'));
  pc.outline(K);
  return pc;
}

function bed(): PixelCanvas {
  // Cama con almohada, colcha de estrellas y cabecera de madera
  const pc = new PixelCanvas(30, 16);
  const wood = hex('#92400e');
  const woodL = hex('#d97706');
  pc.rect(0, 2, 3, 14, wood);
  pc.rect(1, 2, 1, 14, woodL);
  pc.rect(27, 7, 3, 9, wood);
  pc.rect(3, 9, 24, 4, hex('#e0e7ff'));
  ell(pc, 7, 8, 4, 2.4, WHITE);
  pc.rect(10, 7, 17, 5, hex('#6366f1'));
  for (const [x, y] of [[13, 8], [18, 10], [23, 8], [16, 9]]) pc.set(x, y, hex('#fde047'));
  pc.rect(10, 7, 17, 1, hex('#818cf8'));
  pc.rect(3, 13, 24, 1, wood);
  pc.outline(K);
  return pc;
}

function toyBlocks(): PixelCanvas {
  // Cubos de juguete apilados con letras
  const pc = new PixelCanvas(18, 16);
  const cube = (x: number, y: number, c: string, letter: number[][]) => {
    const base = hex(c);
    pc.rect(x, y, 8, 8, base);
    pc.rect(x, y, 8, 1, mix(base, WHITE, 0.4));
    pc.rect(x + 7, y, 1, 8, mix(base, K, 0.3));
    for (const [lx, ly] of letter) pc.set(x + lx, y + ly, WHITE);
  };
  cube(0, 8, '#ef4444', [[2, 2], [3, 2], [4, 2], [2, 3], [2, 4], [3, 4], [2, 5], [4, 5], [3, 5]]);
  cube(9, 8, '#22c55e', [[2, 2], [2, 3], [2, 4], [2, 5], [3, 5], [4, 5]]);
  cube(4, 0, '#3b82f6', [[2, 2], [4, 2], [3, 3], [2, 4], [4, 4], [3, 5]]);
  pc.outline(K);
  return pc;
}

function nightLamp(): PixelCanvas {
  // Lamparita de noche con pantalla de luna que brilla
  const pc = new PixelCanvas(12, 24);
  pc.rect(5, 10, 2, 12, hex('#a8a29e'));
  pc.rect(2, 21, 8, 3, hex('#78716c'));
  pc.disc(6, 5, 5.5, hex('#fde68a'));
  pc.disc(6, 5, 4.5, hex('#fef9c3'));
  pc.disc(7.5, 4, 3, hex('#fde68a'));
  pc.outline(K);
  return pc;
}

export function buildDreamsArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 3; f++) out.push({ name: `e_dream_sheep${f}`, pc: sheep(f), mirror: true });
  for (let f = 0; f < 4; f++) out.push({ name: `e_nightmare${f}`, pc: nightmare(f), mirror: true });
  for (let f = 0; f < 4; f++) out.push({ name: `e_alarm_clock${f}`, pc: alarmClock(f), mirror: true });
  for (let f = 0; f < 4; f++) out.push({ name: `b_insomniac${f}`, pc: insomniac(f), mirror: true });
  out.push({ name: 'o_quest_teddy', pc: teddy(), mirror: false });
  out.push({ name: 'd_bed', pc: bed(), mirror: false });
  out.push({ name: 'd_toy_blocks', pc: toyBlocks(), mirror: false });
  out.push({ name: 'd_night_lamp', pc: nightLamp(), mirror: false });
  return out;
}
