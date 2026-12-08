// ============================================================================
// Arte de R-15 Dunas del Reloj de Arena, dibujado por código (pixel-art): el
// Pez de Arena, el Escarabajo Rodador, el Buitre de las Dunas, el Escorpión
// del Reloj (con un reloj de arena de vidrio en la cola), la brújula de la
// misión y la decoración (palmera, cactus y reloj de arena gigante).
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

function sandFish(frame: number): PixelCanvas {
  // Pez de arena dorado mirando a la derecha. 0/1 saltando (el cuerpo se
  // arquea), 2 coleteando en tierra firme con la boca abierta.
  const pc = new PixelCanvas(17, 11);
  const body = hex('#f59e0b');
  const belly = hex('#fde68a');
  const fin = hex('#c2410c');
  const bend = frame === 0 ? -1 : frame === 1 ? 1 : 0;
  ell(pc, 8, 5.5, 6, 3.4, body);
  ell(pc, 8.5, 6.8, 4.5, 1.6, belly);
  // Cola en V
  for (let k = 0; k < 4; k++) {
    pc.set(1 - Math.min(1, k), 5 + bend - k, fin);
    pc.set(1 - Math.min(1, k), 6 + bend + k, fin);
    pc.set(2, 5 + bend - k + 1, fin);
    pc.set(2, 6 + bend + k - 1, fin);
  }
  // Aleta dorsal y escamas
  pc.line(6, 2, 10, 1 + (frame === 2 ? 1 : 0), fin);
  pc.line(6, 2, 9, 2, fin);
  for (const [x, y] of [[6, 4], [8, 5], [10, 4], [7, 6]]) pc.set(x, y, hex('#d97706'));
  // Ojo grande y boca
  pc.set(12, 4, WHITE);
  pc.set(13, 4, K);
  pc.set(12, 3, WHITE);
  if (frame === 2) {
    pc.clear(15, 6);
    pc.clear(14, 6);
    pc.set(14, 7, hex('#7c2d12'));
  } else {
    pc.set(14, 6, hex('#7c2d12'));
  }
  pc.outline(K);
  return pc;
}

function sandFin(): PixelCanvas {
  // Lo único que asoma del pez cuando nada bajo la arena: su aleta y la
  // estela de arena que levanta
  const pc = new PixelCanvas(12, 7);
  const fin = hex('#c2410c');
  const finL = hex('#f59e0b');
  for (let y = 0; y < 5; y++) {
    for (let x = 4; x <= 4 + y; x++) pc.set(x, y, x === 4 + y ? fin : finL);
  }
  pc.outline(K);
  for (const [x, y] of [[0, 6], [2, 5], [10, 6], [11, 5], [1, 4]]) pc.set(x, y, hex('#fde68a'));
  return pc;
}

function roller(frame: number): PixelCanvas {
  // Escarabajo Rodador: caparazón turquesa tornasolado. 0/1 camina, 2/3 hecho
  // bola rodando (la raya gira), 4 mareado panza arriba.
  const shell = hex('#0f766e');
  const shellL = hex('#2dd4bf');
  const shellD = hex('#134e4a');
  const leg = hex('#3f2a14');
  if (frame === 2 || frame === 3) {
    const pc = new PixelCanvas(13, 13);
    pc.disc(6, 6, 6, shell);
    pc.disc(5, 5, 3, shellL);
    pc.disc(6, 6, 6, shell);
    const a = frame === 2 ? 0.4 : 1.2;
    for (let d = -5; d <= 5; d++) {
      pc.set(Math.round(6 + Math.cos(a) * d), Math.round(6 + Math.sin(a) * d), shellD);
      pc.set(Math.round(6 + Math.cos(a + 1.57) * d * 0.6), Math.round(6 + Math.sin(a + 1.57) * d * 0.6), shellL);
    }
    pc.set(4, 3, WHITE);
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(15, 12);
  if (frame === 4) {
    // Panza arriba con las patitas al aire
    ell(pc, 7, 8, 6, 3.2, shell);
    ell(pc, 7, 7, 4.5, 1.6, hex('#a16207'));
    for (const x of [3, 6, 9, 12]) pc.line(x, 5, x + (x % 2 ? 1 : -1), 2, leg);
    pc.set(13, 8, WHITE);
    pc.set(13, 9, K);
    pc.outline(K);
    return pc;
  }
  // Patas (alternan al caminar)
  const off = frame === 0 ? 0 : 1;
  for (const [x, d] of [[4, -1], [7, 0], [10, 1]]) {
    pc.line(x, 8, x + d + (off ? -1 : 1), 11, leg);
  }
  ell(pc, 7, 6, 6, 4, shell);
  ell(pc, 6, 4.5, 3.5, 1.6, shellL);
  pc.line(7, 2, 7, 9, shellD);
  // Cabeza con cuernito
  ell(pc, 13, 7, 1.8, 1.8, shellD);
  pc.set(14, 4, leg);
  pc.set(14, 5, leg);
  pc.set(13, 6, WHITE);
  pc.outline(K);
  return pc;
}

function vulture(frame: number): PixelCanvas {
  // Buitre de las dunas: alas pardas enormes, cabeza pelada rosada y collar
  // blanco. 0 alas arriba, 1 alas abajo, 2 soltando el terrón (garras abiertas).
  const pc = new PixelCanvas(21, 14);
  const wing = hex('#7c4a1e');
  const wingL = hex('#a16207');
  const tip = hex('#3f2a14');
  const head = hex('#f9a8b4');
  // Cuerpo
  ell(pc, 10, 8, 4, 2.6, wing);
  ell(pc, 9, 9, 2.5, 1.2, wingL);
  // Alas
  if (frame === 1) {
    for (let k = 0; k < 8; k++) {
      pc.line(10 - k, 8, 10 - k - 1, 9 + Math.floor(k / 2), k > 5 ? tip : wing);
      pc.line(10 + k, 8, 10 + k + 1, 9 + Math.floor(k / 2), k > 5 ? tip : wing);
    }
  } else {
    for (let k = 0; k < 9; k++) {
      const y = 7 - Math.floor(k * 0.7);
      pc.line(9 - k, 8, 9 - k, y, k > 6 ? tip : k % 2 ? wingL : wing);
      pc.line(11 + k, 8, 11 + k, y, k > 6 ? tip : k % 2 ? wingL : wing);
    }
  }
  // Collar, cuello y cabeza pelada con pico ganchudo
  pc.rect(13, 6, 2, 2, hex('#f5f5f4'));
  pc.disc(16, 5, 1.8, head);
  pc.set(18, 5, hex('#fbbf24'));
  pc.set(18, 6, hex('#fbbf24'));
  pc.set(17, 4, K);
  // Garras
  const claw = hex('#fbbf24');
  if (frame === 2) {
    pc.line(8, 11, 7, 13, claw);
    pc.line(11, 11, 12, 13, claw);
  } else {
    pc.line(9, 11, 9, 12, claw);
    pc.line(11, 11, 11, 12, claw);
  }
  pc.outline(K);
  return pc;
}

function scorpion(frame: number): PixelCanvas {
  // El Escorpión del Reloj: caparazón ámbar con anillos de bronce, pinzas
  // grandes y, en la punta de la cola, un reloj de arena de vidrio que gotea.
  // 0/1 camina, 2 sale de la arena (pinzas y cola en alto), 3 atascado y
  // aturdido (panza arriba, ojos en espiral).
  const pc = new PixelCanvas(40, 26);
  const amber = hex('#d97706');
  const amberL = hex('#fbbf24');
  const amberD = hex('#92400e');
  const bronze = hex('#78350f');
  const glass = hex('#bae6fd');
  const sand = hex('#fde047');
  const flip = frame === 3;
  const Y = (y: number) => (flip ? 25 - y : y);
  const set = (x: number, y: number, c: RGBA) => pc.set(x, Y(y), c);
  const disc = (x: number, y: number, r: number, c: RGBA) => {
    for (let dy = -Math.ceil(r); dy <= Math.ceil(r); dy++)
      for (let dx = -Math.ceil(r); dx <= Math.ceil(r); dx++)
        if (dx * dx + dy * dy <= r * r) set(Math.round(x + dx), Math.round(y + dy), c);
  };
  const raise = frame === 2 ? -2 : 0;
  // Patas (4 pares, alternan)
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 4;
    const d = (i + frame) % 2 === 0 ? -1 : 1;
    for (let k = 0; k < 4; k++) set(x + Math.round(d * k * 0.5), 21 + k, bronze);
  }
  // Cuerpo segmentado
  for (let i = 0; i < 5; i++) {
    const x = 12 + i * 4;
    disc(x, 18, 4, amber);
    disc(x - 1, 16.5, 1.6, amberL);
    for (let y = 14; y <= 22; y++) set(x + 2, y, amberD);
  }
  // Cabeza y pinzas
  disc(30, 18, 3.6, amber);
  for (const [py, open] of [[13 + raise, frame === 2 ? 3 : 2], [23 - (frame === 2 ? 1 : 0), 1]] as Array<[number, number]>) {
    for (let k = 0; k < 4; k++) set(32 + k, 18 + Math.sign(py - 18) * k, amberD);
    disc(37, py, 2.6, amber);
    set(38, py - open, amberL);
    set(39, py - open, amberL);
    set(38, py + open, amberD);
    set(39, py + open, amberD);
    for (let k = -open + 1; k < open; k++) pc.clear(39, Y(py + k));
  }
  // Ojos
  if (flip) {
    set(31, 17, WHITE);
    set(32, 17, K);
    set(31, 18, K);
    set(32, 18, WHITE);
  } else {
    set(31, 16, WHITE);
    set(32, 16, K);
    set(33, 16, WHITE);
  }
  // Cola: se curva sobre el lomo hacia adelante
  const tail: Array<[number, number]> = [
    [8, 17],
    [5, 14],
    [4, 10],
    [6, 6 + raise],
    [10, 3 + raise],
    [14, 3 + raise],
  ];
  for (const [x, y] of tail) {
    disc(x, y, 2.6, amber);
    set(x - 1, y - 1, amberL);
  }
  // El reloj de arena de la punta: dos bulbos de vidrio con arena que cae
  const hx = 18;
  const hy = 4 + raise;
  for (let k = 0; k < 3; k++) {
    for (let x = hx - 2 + k; x <= hx + 2 - k; x++) {
      set(x, hy - 3 + k, glass);
      set(x, hy + 3 - k, glass);
    }
  }
  set(hx, hy, glass);
  set(hx - 1, hy - 3, sand);
  set(hx, hy - 3, sand);
  set(hx + 1, hy - 3, sand);
  set(hx, hy + 1, sand);
  for (let x = hx - 2; x <= hx + 2; x++) set(x, hy + 3, sand);
  for (let x = hx - 3; x <= hx + 3; x++) {
    set(x, hy - 4, bronze);
    set(x, hy + 4, bronze);
  }
  pc.outline(K);
  return pc;
}

function sandCompass(): PixelCanvas {
  // La brújula de arena de Arenita (objeto de la misión): caja de bronce con
  // la aguja roja y una rosa de los vientos
  const pc = new PixelCanvas(13, 13);
  pc.disc(6, 6, 6, hex('#b45309'));
  pc.disc(6, 6, 4.6, hex('#fef3c7'));
  for (let k = -4; k <= 4; k++) {
    pc.set(6 + k, 6, mix(hex('#fef3c7'), hex('#b45309'), 0.35));
    pc.set(6, 6 + k, mix(hex('#fef3c7'), hex('#b45309'), 0.35));
  }
  pc.line(6, 6, 9, 2, hex('#dc2626'));
  pc.line(6, 6, 3, 10, hex('#334155'));
  pc.set(6, 6, hex('#fbbf24'));
  pc.outline(K);
  return pc;
}

function palm(): PixelCanvas {
  // Palmera del oasis con cocos
  const pc = new PixelCanvas(26, 36);
  const trunk = hex('#a16207');
  const trunkD = hex('#713f12');
  for (let y = 12; y < 36; y++) {
    const x = 12 + Math.round(Math.sin(y * 0.12) * 2);
    pc.rect(x, y, 3, 1, y % 3 === 0 ? trunkD : trunk);
  }
  const leaf = hex('#16a34a');
  const leafL = hex('#4ade80');
  for (const [ang, len] of [[-2.7, 11], [-2.2, 12], [-1.6, 8], [-0.9, 12], [-0.4, 11], [0.25, 9], [2.9, 9]]) {
    for (let d = 0; d < len; d++) {
      const droop = d * d * 0.03;
      const x = Math.round(13 + Math.cos(ang) * d);
      const y = Math.round(12 + Math.sin(ang) * d + droop);
      pc.set(x, y, leaf);
      pc.set(x, y + 1, d % 2 ? leafL : leaf);
    }
  }
  pc.disc(12, 14, 1.4, hex('#78350f'));
  pc.disc(15, 14, 1.4, hex('#78350f'));
  pc.outline(K);
  return pc;
}

function cactus(): PixelCanvas {
  // Cactus con dos brazos y una flor rosada
  const pc = new PixelCanvas(16, 24);
  const g = hex('#15803d');
  const gL = hex('#4ade80');
  pc.rect(6, 3, 4, 21, g);
  pc.rect(7, 3, 1, 21, gL);
  pc.rect(1, 9, 3, 7, g);
  pc.rect(1, 15, 6, 3, g);
  pc.rect(12, 6, 3, 6, g);
  pc.rect(9, 11, 6, 3, g);
  for (const [x, y] of [[9, 6], [6, 12], [9, 17], [2, 11], [13, 8]]) pc.set(x, y, hex('#fef9c3'));
  pc.disc(8, 2, 1.6, hex('#f472b6'));
  pc.set(8, 2, hex('#fde047'));
  pc.outline(K);
  return pc;
}

function hourglassDecor(): PixelCanvas {
  // Reloj de arena gigante semienterrado: marco de madera y vidrio con arena
  const pc = new PixelCanvas(18, 28);
  const wood = hex('#92400e');
  const woodL = hex('#d97706');
  const glass = hex('#e0f2fe');
  const sand = hex('#fbbf24');
  pc.rect(0, 0, 18, 3, wood);
  pc.rect(0, 25, 18, 3, wood);
  pc.rect(0, 0, 18, 1, woodL);
  pc.rect(1, 3, 2, 22, woodL);
  pc.rect(15, 3, 2, 22, woodL);
  for (let y = 3; y < 25; y++) {
    const half = y < 14 ? 6 - Math.floor((y - 3) * 0.5) : Math.floor((y - 14) * 0.5) + 1;
    for (let x = 9 - half; x <= 8 + half; x++) pc.set(x, y, glass);
  }
  for (let y = 9; y < 14; y++) for (let x = 6; x < 12; x++) if (pc.alpha(x, y) > 0) pc.set(x, y, sand);
  for (let y = 14; y < 25; y++) pc.set(8, y, sand);
  for (let y = 20; y < 25; y++) for (let x = 4; x < 14; x++) if (pc.alpha(x, y) > 0 && Math.abs(x - 8.5) < (y - 19) * 1.3) pc.set(x, y, sand);
  pc.set(6, 5, WHITE);
  pc.set(6, 6, WHITE);
  pc.outline(K);
  return pc;
}

export function buildDunesArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 3; f++) out.push({ name: `e_sand_fish${f}`, pc: sandFish(f), mirror: true });
  out.push({ name: 'e_sand_fish3', pc: sandFin(), mirror: true });
  for (let f = 0; f < 5; f++) out.push({ name: `e_roller_beetle${f}`, pc: roller(f), mirror: true });
  for (let f = 0; f < 3; f++) out.push({ name: `e_vulture${f}`, pc: vulture(f), mirror: true });
  for (let f = 0; f < 4; f++) out.push({ name: `b_hourglass_scorpion${f}`, pc: scorpion(f), mirror: true });
  out.push({ name: 'o_quest_sand_compass', pc: sandCompass(), mirror: false });
  out.push({ name: 'd_palm', pc: palm(), mirror: false });
  out.push({ name: 'd_cactus', pc: cactus(), mirror: false });
  out.push({ name: 'd_hourglass', pc: hourglassDecor(), mirror: false });
  return out;
}
