// ============================================================================
// Arte de R-6 Sinfonía Celeste, dibujado por código (pixel-art): corchea
// saltarina, platillos, el Maestro Sinfónico, la batuta perdida, el órgano y
// el arpa de decoración.
// ============================================================================

import { hex, PixelCanvas, shade, type RGBA } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const GOLD = hex('#e0a92a');
const GOLD_L = hex('#ffe58a');
const GOLD_D = hex('#8a5a12');
const INK = hex('#241a35');
const PINK = hex('#ec4899');

function noteHopper(air: boolean): PixelCanvas {
  // Corchea con carita: cabeza ovalada, plica y banderín; con patitas
  const pc = new PixelCanvas(16, 16);
  const y0 = air ? 0 : 1;
  pc.rect(10, y0, 2, 10, INK);
  pc.rect(11, y0, 3, 2, INK);
  pc.rect(13, y0 + 2, 2, 2, INK);
  pc.set(14, y0 + 4, INK);
  pc.disc(7, y0 + 10, 4.4, INK);
  pc.disc(6, y0 + 9, 1.6, hex('#4a3a6a'));
  // Ojos
  pc.rect(5, y0 + 9, 2, 2, hex('#ffffff'));
  pc.rect(8, y0 + 9, 2, 2, hex('#ffffff'));
  pc.set(6, y0 + 10, K);
  pc.set(9, y0 + 10, K);
  pc.set(7, y0 + 12, PINK);
  if (air) {
    pc.rect(4, 14, 2, 2, hex('#f472b6'));
    pc.rect(9, 14, 2, 2, hex('#f472b6'));
  } else {
    pc.rect(4, 15, 3, 1, hex('#f472b6'));
    pc.rect(8, 15, 3, 1, hex('#f472b6'));
  }
  pc.outline(hex('#f9d0e6'));
  return pc;
}

function cymbal(state: number): PixelCanvas {
  // Dos platillos con ojos: cerrados (0), abiertos en aviso (1), chocando (2)
  const pc = new PixelCanvas(16, 16);
  const gap = state === 1 ? 4 : state === 2 ? 0 : 2;
  const plate = (y: number, up: boolean) => {
    for (let i = 0; i < 4; i++) {
      const half = up ? 3 + i * 2 : 9 - i * 2;
      pc.rect(8 - Math.min(8, half), y + i, Math.min(16, half * 2), 1, i === (up ? 3 : 0) ? GOLD_L : GOLD);
    }
    pc.rect(7, up ? y - 1 : y + 4, 2, 1, GOLD_D);
  };
  const top = 6 - Math.floor(gap / 2) - 3;
  plate(top, true);
  plate(top + 4 + gap, false);
  if (state === 2) {
    pc.set(0, 7, GOLD_L);
    pc.set(15, 8, GOLD_L);
  }
  // Ojitos en el platillo de arriba
  pc.set(6, top + 2, K);
  pc.set(9, top + 2, K);
  pc.outline(K);
  return pc;
}

function maestro(stunned: boolean): PixelCanvas {
  // Maestro Sinfónico: frac negro, peluca blanca y batuta con chispa
  const pc = new PixelCanvas(32, 32);
  const tint = (c: RGBA): RGBA => (stunned ? shade(c, 0.85) : c);
  // Frac con colas
  pc.rect(9, 16, 14, 11, tint(INK));
  pc.rect(8, 24, 4, 7, tint(INK));
  pc.rect(20, 24, 4, 7, tint(INK));
  pc.rect(14, 16, 4, 9, tint(hex('#f4f4f4')));
  pc.rect(15, 16, 2, 2, tint(PINK));
  pc.rect(9, 16, 14, 1, tint(hex('#4a3a6a')));
  // Brazos: uno con la batuta en alto
  pc.rect(5, 15, 4, 3, tint(INK));
  pc.rect(23, 12, 3, 5, tint(INK));
  pc.rect(4, 17, 2, 2, tint(hex('#ffcc99')));
  pc.rect(24, 10, 2, 2, tint(hex('#ffcc99')));
  pc.line(25, 10, 30, 2, tint(hex('#f4ecd8')));
  if (!stunned) {
    pc.set(30, 1, GOLD_L);
    pc.set(31, 2, GOLD_L);
    pc.set(29, 0, GOLD_L);
  }
  // Cabeza y peluca rizada
  pc.disc(16, 10, 5.5, tint(hex('#ffcc99')));
  for (const [x, y] of [
    [10, 6],
    [11, 10],
    [12, 13],
    [21, 6],
    [21, 10],
    [20, 13],
    [13, 4],
    [16, 3],
    [19, 4],
  ]) {
    pc.disc(x, y, 2.2, tint(hex('#f4f4f4')));
  }
  if (stunned) {
    for (const ex of [14, 18]) {
      pc.set(ex - 1, 9, K);
      pc.set(ex + 1, 9, K);
      pc.set(ex, 10, K);
      pc.set(ex - 1, 11, K);
      pc.set(ex + 1, 11, K);
    }
    pc.rect(15, 13, 2, 1, K);
  } else {
    pc.rect(13, 9, 2, 2, K);
    pc.rect(17, 9, 2, 2, K);
    pc.line(12, 8, 15, 8, K);
    pc.line(17, 8, 20, 8, K);
    pc.rect(15, 13, 3, 1, hex('#a3202a'));
  }
  // Atril flotante con partitura
  pc.rect(2, 26, 8, 4, tint(GOLD_D));
  pc.rect(3, 27, 6, 2, tint(hex('#fff4d6')));
  pc.rect(5, 30, 2, 2, tint(GOLD_D));
  pc.outline(K);
  return pc;
}

function baton(): PixelCanvas {
  const pc = new PixelCanvas(12, 12);
  pc.line(2, 10, 10, 2, hex('#f4ecd8'));
  pc.line(3, 10, 10, 3, hex('#d9cbb0'));
  pc.disc(2.5, 9.5, 1.8, hex('#8b5a2b'));
  pc.set(10, 1, GOLD_L);
  pc.set(11, 2, GOLD_L);
  pc.outline(K);
  return pc;
}

function organ(): PixelCanvas {
  // Fachada de órgano: tubos dorados de distintas alturas sobre una caja de madera
  const pc = new PixelCanvas(44, 60);
  const wood = hex('#7a4a2a');
  pc.rect(2, 40, 40, 20, wood);
  pc.rect(2, 40, 40, 2, shade(wood, 1.3));
  pc.rect(6, 46, 32, 6, hex('#f7f4ec'));
  for (let k = 0; k < 8; k++) pc.rect(6 + k * 4 + 3, 46, 1, 6, hex('#8a8476'));
  for (let k = 0; k < 7; k++) if (k !== 2 && k !== 6) pc.rect(8 + k * 4, 46, 2, 3, INK);
  for (let i = 0; i < 9; i++) {
    const x = 4 + i * 4;
    const h = 14 + Math.round(Math.sin((i / 8) * Math.PI) * 24);
    pc.rect(x, 40 - h, 3, h, GOLD);
    pc.rect(x, 40 - h, 1, h, GOLD_L);
    pc.rect(x, 40 - h, 3, 1, GOLD_D);
    pc.rect(x + 1, 34 - Math.floor(h / 3), 1, 2, K);
  }
  pc.outline(K);
  return pc;
}

function harp(): PixelCanvas {
  const pc = new PixelCanvas(26, 44);
  // Columna y caja de resonancia
  pc.rect(3, 4, 3, 38, GOLD);
  pc.rect(3, 4, 1, 38, GOLD_L);
  for (let y = 4; y < 42; y++) {
    const x = 6 + Math.round(((y - 4) / 38) * 16);
    pc.rect(x, y, 3, 1, hex('#8b5a2b'));
  }
  // Cuello curvo arriba
  for (let x = 4; x < 24; x++) {
    const y = 4 + Math.round(Math.sin(((x - 4) / 20) * Math.PI) * -3) + Math.floor((x - 4) / 5);
    pc.rect(x, y, 1, 2, GOLD);
  }
  // Cuerdas
  for (let k = 0; k < 7; k++) {
    const x = 7 + k * 2;
    const yTop = 6 + Math.floor((x - 4) / 5);
    const yBot = 4 + Math.round(((x - 6) / 16) * 38);
    pc.rect(x, yTop, 1, Math.max(1, yBot - yTop), hex('#fff4d6'));
  }
  pc.rect(1, 41, 22, 3, GOLD_D);
  pc.outline(K);
  return pc;
}

export function buildMusicArt(): ClockSprite[] {
  return [
    { name: 'e_note_hopper0', pc: noteHopper(false), mirror: true },
    { name: 'e_note_hopper1', pc: noteHopper(true), mirror: true },
    { name: 'e_cymbal0', pc: cymbal(0), mirror: true },
    { name: 'e_cymbal1', pc: cymbal(1), mirror: true },
    { name: 'e_cymbal2', pc: cymbal(2), mirror: true },
    { name: 'b_maestro0', pc: maestro(false), mirror: true },
    { name: 'b_maestro1', pc: maestro(true), mirror: true },
    { name: 'o_quest_baton', pc: baton(), mirror: false },
    { name: 'd_organ', pc: organ(), mirror: false },
    { name: 'd_harp', pc: harp(), mirror: false },
  ];
}
