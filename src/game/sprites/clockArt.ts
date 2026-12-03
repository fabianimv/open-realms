// ============================================================================
// Arte de R-5 Relojería Eterna, dibujado por código (pixel-art):
// péndulo-cuchilla, reloj cucú, soldadito de cuerda, el Gran Relojero,
// la llave de cuerda, el reloj de pie y engranajes de decoración.
// ============================================================================

import { hex, PixelCanvas, shade, type RGBA } from './pixels';
import { PAL } from './palette';

const K = PAL.k;
const BRASS = hex('#d19a1c');
const BRASS_L = hex('#ffd84d');
const BRASS_D = hex('#8a5a12');
const STEEL = hex('#9aa6b8');
const STEEL_D = hex('#5b6577');
const WOOD = hex('#8b5a2b');
const WOOD_D = hex('#5b3a1a');
const FACE = hex('#fff4d6');

export interface ClockSprite {
  name: string;
  pc: PixelCanvas;
  mirror: boolean;
}

/** Engranaje: disco con dientes, agujero central y brillo arriba-izquierda. */
export function gear(pc: PixelCanvas, cx: number, cy: number, r: number, teeth: number, rot: number, c: RGBA, hole = true): void {
  for (let i = 0; i < teeth; i++) {
    const a = rot + (i / teeth) * Math.PI * 2;
    for (let k = 0; k <= 2; k++) {
      const rr = r + k * 0.8;
      pc.set(Math.round(cx + Math.cos(a) * rr), Math.round(cy + Math.sin(a) * rr), c);
      pc.set(Math.round(cx + Math.cos(a + 0.12) * rr), Math.round(cy + Math.sin(a + 0.12) * rr), c);
    }
  }
  pc.disc(cx, cy, r, c);
  pc.disc(cx - r * 0.25, cy - r * 0.25, r * 0.55, shade(c, 1.18));
  pc.disc(cx, cy, r * 0.62, shade(c, 0.92));
  if (hole) pc.disc(cx, cy, Math.max(1, r * 0.22), shade(c, 0.45));
}

function pendulum(f: number): PixelCanvas {
  // Disco-cuchilla de latón con filo de acero (los dientes giran entre cuadros)
  const pc = new PixelCanvas(16, 16);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + f * (Math.PI / 8);
    pc.line(8, 8, Math.round(8 + Math.cos(a) * 7.5), Math.round(8 + Math.sin(a) * 7.5), STEEL);
  }
  pc.disc(7.5, 7.5, 5.5, STEEL_D);
  pc.disc(7.5, 7.5, 4.6, BRASS);
  pc.disc(6.5, 6.5, 2.2, BRASS_L);
  pc.disc(7.5, 7.5, 1.2, BRASS_D);
  pc.outline(K);
  return pc;
}

function cuckoo(open: boolean): PixelCanvas {
  const pc = new PixelCanvas(16, 16);
  // Tejadito
  for (let i = 0; i < 5; i++) pc.rect(7 - i - 1, 1 + i, (i + 1) * 2 + 2, 1, i % 2 ? hex('#a3202a') : hex('#e8433f'));
  // Casita
  pc.rect(2, 6, 12, 9, WOOD);
  pc.rect(2, 6, 12, 1, shade(WOOD, 1.25));
  pc.rect(2, 14, 12, 1, WOOD_D);
  // Esfera chiquita
  pc.disc(7.5, 11, 2.4, FACE);
  pc.set(7, 10, K);
  pc.set(8, 11, K);
  if (open) {
    // Puertitas abiertas y el pájaro asomado, gritando
    pc.rect(5, 6, 6, 3, K);
    pc.rect(3, 6, 2, 3, WOOD_D);
    pc.rect(11, 6, 2, 3, WOOD_D);
    pc.rect(6, 4, 5, 4, hex('#f7882f'));
    pc.rect(6, 4, 5, 1, hex('#ffb35c'));
    pc.set(9, 5, K);
    pc.rect(11, 5, 3, 2, hex('#ffd84d'));
    pc.set(13, 6, hex('#b8511a'));
  } else {
    pc.rect(5, 7, 6, 2, WOOD_D);
    pc.set(7, 7, BRASS_L);
    pc.set(8, 7, BRASS_L);
  }
  // Pesas colgando
  pc.rect(4, 15, 1, 1, BRASS);
  pc.rect(11, 15, 1, 1, BRASS);
  pc.outline(K);
  return pc;
}

function windup(f: number): PixelCanvas {
  // Soldadito de cuerda con su llave en la espalda (mira a la derecha)
  const pc = new PixelCanvas(16, 16);
  const coat = hex('#3f7be6');
  // Llave de cuerda
  const ka = f * 0.8;
  pc.rect(2, 7, 2, 1, BRASS_D);
  pc.rect(0, Math.round(5 + Math.sin(ka) * 1.5), 2, 2, BRASS_L);
  pc.rect(0, Math.round(9 - Math.sin(ka) * 1.5), 2, 2, BRASS_L);
  pc.rect(1, 6, 1, 4, BRASS);
  // Sombrero alto
  pc.rect(6, 0, 6, 4, hex('#a3202a'));
  pc.rect(6, 0, 6, 1, hex('#e8433f'));
  pc.rect(5, 4, 8, 1, K);
  pc.set(8, 1, BRASS_L);
  // Cara
  pc.rect(6, 5, 6, 3, hex('#ffcc99'));
  pc.set(10, 6, K);
  pc.rect(11, 7, 1, 1, hex('#e8433f'));
  // Casaca
  pc.rect(5, 8, 8, 5, coat);
  pc.rect(5, 8, 8, 1, shade(coat, 1.25));
  pc.set(9, 9, BRASS_L);
  pc.set(9, 11, BRASS_L);
  pc.rect(4, 9, 1, 3, hex('#ffcc99'));
  // Piernas que marchan
  const s = f % 2 === 0 ? 0 : 1;
  pc.rect(6 + s, 13, 2, 3, hex('#f4f4f4'));
  pc.rect(10 - s, 13, 2, 3, hex('#f4f4f4'));
  pc.rect(6 + s, 15, 2, 1, K);
  pc.rect(10 - s, 15, 2, 1, K);
  pc.outline(K);
  return pc;
}

function clockMaster(frozen: boolean): PixelCanvas {
  // Gran Relojero: gran esfera de reloj con corona de engranajes, bigote y capa
  const pc = new PixelCanvas(32, 32);
  const tint = (c: RGBA) => (frozen ? shade([c[0] * 0.6 + 40, c[1] * 0.75 + 50, c[2] * 0.85 + 70, c[3]] as RGBA, 1) : c);
  // Capa
  const cape = tint(hex('#5b2a9e'));
  for (let y = 18; y < 31; y++) {
    const half = 6 + Math.floor((y - 18) * 0.7);
    pc.rect(16 - half, y, half * 2, 1, y % 4 === 0 ? shade(cape, 1.2) : cape);
  }
  // Corona de engranajes
  gear(pc, 9, 5, 3, 7, 0.2, tint(BRASS));
  gear(pc, 23, 5, 3, 7, 0.5, tint(BRASS));
  gear(pc, 16, 3, 3.5, 8, 0, tint(BRASS_L));
  // Esfera
  pc.disc(16, 15, 11, tint(BRASS_D));
  pc.disc(16, 15, 10, tint(BRASS));
  pc.disc(16, 15, 8.5, tint(FACE));
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    pc.set(Math.round(16 + Math.cos(a) * 7.5), Math.round(15 + Math.sin(a) * 7.5), tint(i % 3 === 0 ? K : STEEL_D));
  }
  if (frozen) {
    // Ojos en X y agujas detenidas
    for (const ex of [12, 20]) {
      pc.set(ex - 1, 12, K);
      pc.set(ex + 1, 12, K);
      pc.set(ex, 13, K);
      pc.set(ex - 1, 14, K);
      pc.set(ex + 1, 14, K);
    }
  } else {
    // Ojos enojados con cejas
    for (const ex of [12, 20]) {
      pc.rect(ex - 1, 12, 3, 3, hex('#ffffff'));
      pc.rect(ex, 13, 2, 2, K);
    }
    pc.line(10, 10, 13, 11, K);
    pc.line(22, 10, 19, 11, K);
  }
  // Bigote de agujas
  pc.line(9, 18, 15, 17, tint(K));
  pc.line(23, 18, 17, 17, tint(K));
  pc.rect(15, 16, 2, 2, tint(hex('#e8433f')));
  // Péndulo colgando bajo la esfera
  pc.rect(15, 26, 2, 3, tint(BRASS_D));
  pc.disc(16, 29, 2, tint(BRASS_L));
  pc.outline(K);
  return pc;
}

function questKey(): PixelCanvas {
  const pc = new PixelCanvas(10, 14);
  // Mariposa de la llave de cuerda
  pc.disc(2.5, 3, 2.5, BRASS);
  pc.disc(7, 3, 2.5, BRASS);
  pc.disc(2, 2, 1, BRASS_L);
  pc.disc(6.5, 2, 1, BRASS_L);
  pc.rect(4, 2, 2, 3, BRASS_D);
  // Vástago
  pc.rect(4, 5, 2, 8, BRASS);
  pc.rect(4, 5, 1, 8, BRASS_L);
  pc.rect(3, 9, 4, 1, BRASS_D);
  pc.rect(3, 12, 4, 1, BRASS_D);
  pc.outline(K);
  return pc;
}

function grandfatherClock(): PixelCanvas {
  const pc = new PixelCanvas(22, 56);
  // Copete
  for (let i = 0; i < 4; i++) pc.rect(11 - 4 - i * 2, i, 8 + i * 4, 1, shade(WOOD, 1.1));
  pc.rect(2, 4, 18, 18, WOOD);
  pc.rect(2, 4, 18, 1, shade(WOOD, 1.3));
  // Esfera
  pc.disc(11, 13, 7, BRASS);
  pc.disc(11, 13, 6, FACE);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    pc.set(Math.round(11 + Math.cos(a) * 5), Math.round(13 + Math.sin(a) * 5), i % 3 === 0 ? K : STEEL_D);
  }
  pc.line(11, 13, 11, 9, K);
  pc.line(11, 13, 14, 14, K);
  // Cuerpo con ventana del péndulo
  pc.rect(4, 22, 14, 28, WOOD);
  pc.rect(4, 22, 1, 28, shade(WOOD, 1.25));
  pc.rect(17, 22, 1, 28, WOOD_D);
  pc.rect(7, 25, 8, 20, hex('#2c1d12'));
  pc.rect(10, 25, 1, 13, BRASS_D);
  pc.disc(10.5, 39, 2.5, BRASS_L);
  // Base
  pc.rect(2, 50, 18, 6, WOOD_D);
  pc.rect(2, 50, 18, 1, WOOD);
  pc.outline(K);
  return pc;
}

function bigGear(): PixelCanvas {
  const pc = new PixelCanvas(36, 36);
  gear(pc, 17.5, 17.5, 13, 12, 0, hex('#b98a52'));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const x = Math.round(17.5 + Math.cos(a) * 6.5);
    const y = Math.round(17.5 + Math.sin(a) * 6.5);
    pc.disc(x, y, 2.4, hex('#5b3a1a'));
  }
  pc.outline(K);
  return pc;
}

export function buildClockArt(): ClockSprite[] {
  return [
    { name: 'e_pendulum0', pc: pendulum(0), mirror: true },
    { name: 'e_pendulum1', pc: pendulum(1), mirror: true },
    { name: 'e_cuckoo0', pc: cuckoo(false), mirror: true },
    { name: 'e_cuckoo1', pc: cuckoo(true), mirror: true },
    { name: 'e_windup0', pc: windup(0), mirror: true },
    { name: 'e_windup1', pc: windup(1), mirror: true },
    { name: 'b_clock_master0', pc: clockMaster(false), mirror: true },
    { name: 'b_clock_master1', pc: clockMaster(true), mirror: true },
    { name: 'o_quest_key', pc: questKey(), mirror: false },
    { name: 'd_clock', pc: grandfatherClock(), mirror: false },
    { name: 'd_gear', pc: bigGear(), mirror: false },
  ];
}
