// ============================================================================
// Arte de R-19 Puerto de Mareas, dibujado por código (pixel-art): el
// Saltarín del Fango, la Estrella de Marea, el Pez Sierra, el Rey Campanacha,
// el barco en la botella de la misión y la decoración (boya y secadero de
// redes).
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const BRONZE = hex('#b45309');
const BRONZE_L = hex('#f59e0b');
const BRONZE_H = hex('#fde68a');
const BRONZE_D = hex('#78350f');
const CORAL = hex('#f43f5e');
const CORAL_L = hex('#fda4af');
const CORAL_D = hex('#9f1239');
const SEA = hex('#0e7490');
const SEA_L = hex('#22d3ee');
const SAND = hex('#e7c98a');
const WOOD = hex('#92400e');
const WOOD_L = hex('#b45309');

function mudskipper(frame: number): PixelCanvas {
  // Saltarín del Fango: un pececito gris verdoso con ojos saltones en lo alto
  // de la cabeza y aletas como patitas. 0/1 se arrastra por la arena, 2 en el
  // aire (cola arqueada), 3 nadando (aletas abiertas). Mira a la derecha.
  const pc = new PixelCanvas(14, 10);
  const body = hex('#6b8e5a');
  const bodyL = hex('#a3c48a');
  const belly = hex('#e5e7c5');
  const air = frame === 2;
  const swim = frame === 3;
  const oy = air ? 0 : 1;
  // Cuerpo alargado que se afina hacia la cola
  for (let x = 2; x < 12; x++) {
    const half = x < 4 ? 1 + (x - 2) : x > 9 ? 2 - (x - 10) : 2;
    const cy = 5 + oy - (air && x < 5 ? 1 : 0);
    for (let y = cy - half; y <= cy + half; y++) pc.set(x, y, y > cy ? belly : (x + y) % 4 === 0 ? bodyL : body);
  }
  // Cola
  const tailY = air ? 2 : swim ? 4 + (frame % 2) : 5 + oy;
  pc.line(0, tailY - 1, 2, 5 + oy, body);
  pc.line(0, tailY + 1, 2, 5 + oy, body);
  // Ojos saltones arriba
  pc.disc(9, 2 + oy, 1.3, WHITE);
  pc.disc(11, 2 + oy, 1.3, WHITE);
  pc.set(9, 2 + oy, K);
  pc.set(11, 2 + oy, K);
  // Boca
  pc.set(12, 6 + oy, K);
  // Aletas pectorales (patitas)
  if (swim) {
    pc.line(6, 6 + oy, 4, 9, bodyL);
    pc.line(8, 6 + oy, 9, 9, bodyL);
  } else if (!air) {
    const step = frame % 2;
    pc.set(6 + step, 8 + oy - 1, body);
    pc.set(9 - step, 8 + oy - 1, body);
  }
  pc.outline(K);
  return pc;
}

function tidestar(frame: number): PixelCanvas {
  // Estrella de Marea: una estrella de mar coral con carita. 0/1 se arrastra
  // en seco (brazos blanditos), 2/3 gira bajo el agua con púas blancas.
  const pc = new PixelCanvas(15, 15);
  const spin = frame >= 2;
  const rot = spin ? (frame - 2) * (Math.PI / 5) : frame * 0.12;
  const cx = 7;
  const cy = 7;
  for (let k = 0; k < 5; k++) {
    const ang = rot - Math.PI / 2 + k * ((Math.PI * 2) / 5);
    const len = 6.4;
    for (let s = 0; s <= len; s += 0.5) {
      const x = cx + Math.cos(ang) * s;
      const y = cy + Math.sin(ang) * s;
      const r = 2.2 * (1 - s / (len + 1.5)) + 0.4;
      pc.disc(x, y, r, s > 3.5 ? CORAL_L : CORAL);
    }
    if (spin) {
      // Púa en la punta de cada brazo
      const x = Math.round(cx + Math.cos(ang) * 7);
      const y = Math.round(cy + Math.sin(ang) * 7);
      pc.set(x, y, WHITE);
    }
  }
  pc.disc(cx, cy, 2.6, CORAL_D);
  // Cara
  if (spin) {
    pc.line(5, 6, 6, 7, K);
    pc.line(9, 6, 8, 7, K);
    pc.set(7, 9, K);
  } else {
    pc.set(6, 6, K);
    pc.set(8, 6, K);
    pc.line(6, 8, 8, 8, K);
  }
  pc.outline(K);
  return pc;
}

function sawfish(frame: number): PixelCanvas {
  // Pez Sierra: un pez azul pizarra con una sierra larga de dientes blancos.
  // 0/1 nada, 2 embiste (ojo furioso y burbujas detrás), 3 varado en la
  // arena (de lado, coleteando). Mira a la derecha.
  const pc = new PixelCanvas(23, 10);
  const body = hex('#475569');
  const bodyL = hex('#94a3b8');
  const belly = hex('#e2e8f0');
  const stranded = frame === 3;
  const lunge = frame === 2;
  const wag = frame % 2;
  const oy = stranded ? 1 : 0;
  // Cuerpo
  for (let x = 3; x < 15; x++) {
    const half = x < 5 ? 1 + (x - 3) : x > 12 ? 2 - (x - 13) : 3;
    const cy = 5 + oy;
    for (let y = cy - half; y <= cy + half; y++) pc.set(x, y, y > cy + 1 ? belly : y === cy - half ? bodyL : body);
  }
  // Aleta dorsal
  pc.line(8, 2 + oy, 10, 0 + oy, body);
  pc.line(10, 0 + oy, 11, 2 + oy, body);
  // Cola
  const tw = stranded ? (frame % 2) * 2 - 1 : wag ? 1 : -1;
  pc.line(0, 2 + oy + tw, 3, 5 + oy, body);
  pc.line(0, 8 + oy + tw, 3, 5 + oy, body);
  pc.line(0, 2 + oy + tw, 0, 8 + oy + tw, bodyL);
  // Sierra con dientes
  pc.rect(15, 5 + oy, 8, 1, bodyL);
  for (let x = 16; x < 23; x += 2) {
    pc.set(x, 4 + oy, WHITE);
    pc.set(x, 6 + oy, WHITE);
  }
  // Ojo
  pc.set(12, 4 + oy, WHITE);
  pc.set(13, 4 + oy, lunge ? CORAL : K);
  if (lunge) pc.line(11, 3 + oy, 13, 3 + oy, K);
  if (stranded) {
    // Ojo en espiral: está mareado
    pc.set(12, 4 + oy, K);
    pc.set(13, 4 + oy, WHITE);
  }
  pc.outline(K);
  return pc;
}

function bellshellKing(frame: number): PixelCanvas {
  // Rey Campanacha: un cangrejo ermitaño enorme que usa una campana de bronce
  // como concha, con corona de coral y pinzas rojas. 0/1 nada o camina, 2
  // varado patas arriba (la panza pálida arriba es lo que se pisa), 3 toca su
  // campana (badajo afuera, ondas). Mira a la derecha.
  if (frame === 2) return kingOnBack();
  const W = 46;
  const H = 32;
  const pc = new PixelCanvas(W, H);
  const step = frame % 2;
  // La campana (concha): de 4 a 30 en x, de 2 a 25 en y
  for (let y = 4; y < 25; y++) {
    const k = (y - 4) / 20;
    const half = Math.round(7 + k * k * 7 + k * 2);
    for (let x = 17 - half; x <= 17 + half; x++) {
      const edge = x - (17 - half);
      const c = edge < 2 ? BRONZE_D : edge < 5 ? BRONZE : x > 17 + half - 3 ? BRONZE_D : BRONZE_L;
      pc.set(x, y, c);
    }
  }
  pc.rect(12, 2, 11, 2, BRONZE);
  pc.rect(15, 0, 5, 2, BRONZE_D);
  // Brillo y aros de la campana
  pc.line(12, 7, 11, 18, BRONZE_H);
  pc.rect(4, 21, 27, 1, BRONZE_D);
  pc.rect(2, 24, 31, 2, BRONZE_D);
  // Musgo y percebes
  for (const [x, y] of [[20, 12], [24, 18], [9, 20], [27, 22]] as Array<[number, number]>) {
    pc.set(x, y, hex('#e7e5e4'));
    pc.set(x + 1, y, hex('#a8a29e'));
  }
  // Cuerpo del cangrejo que asoma por delante
  pc.rect(31, 14, 9, 11, CORAL);
  pc.rect(31, 14, 9, 2, CORAL_L);
  pc.rect(31, 22, 9, 3, CORAL_D);
  // Ojos en pedúnculos y corona
  pc.line(35, 14, 34, 9, CORAL_D);
  pc.line(38, 14, 39, 9, CORAL_D);
  pc.disc(34, 8, 1.6, WHITE);
  pc.disc(39, 8, 1.6, WHITE);
  pc.set(35, 8, K);
  pc.set(40, 8, K);
  if (frame === 3) {
    pc.line(32, 6, 35, 7, K);
    pc.line(41, 6, 38, 7, K);
  }
  for (let x = 33; x <= 41; x++) pc.set(x, 5, hex('#fb7185'));
  for (const x of [33, 37, 41]) pc.set(x, 4, CORAL_L);
  // Pinzas: una grande delante, abierta o cerrada
  const open = frame === 3 || step === 1;
  pc.disc(42, 18, 3.6, CORAL);
  pc.disc(43, 16, 1.4, CORAL_L);
  if (open) {
    pc.clear(45, 18);
    pc.clear(44, 18);
    pc.clear(45, 17);
  }
  pc.line(39, 20, 42, 21, CORAL_D);
  // Patas
  for (let k = 0; k < 3; k++) {
    const lx = 24 + k * 5;
    const up = (k + step) % 2;
    pc.line(lx, 25, lx - 2, 30 - up, CORAL_D);
    pc.line(lx - 2, 30 - up, lx - 3, 31 - up, CORAL);
  }
  // Badajo y ondas cuando toca la campana
  if (frame === 3) {
    pc.disc(10, 28, 2.4, BRONZE_D);
    pc.line(12, 24, 10, 27, BRONZE_D);
    for (let k = 0; k < 3; k++) pc.line(1 + k * 2, 8 + k * 6, 0 + k * 2, 10 + k * 6, SEA_L);
  }
  pc.outline(K);
  return pc;
}

function kingOnBack(): PixelCanvas {
  // Varado patas arriba: la campana boca arriba abajo, la panza pálida al
  // aire, las patas que patalean y los ojos en espiral
  const W = 46;
  const H = 32;
  const pc = new PixelCanvas(W, H);
  // Campana tumbada (boca hacia la derecha)
  for (let x = 2; x < 26; x++) {
    const k = (x - 2) / 23;
    const half = Math.round(5 + k * k * 6);
    for (let y = 24 - half; y <= 24 + half && y < 32; y++) {
      const c = y < 24 - half + 2 ? BRONZE_H : y > 24 + half - 2 ? BRONZE_D : BRONZE_L;
      pc.set(x, y, c);
    }
  }
  pc.rect(0, 21, 2, 6, BRONZE_D);
  // Panza pálida hacia arriba (para pisar)
  pc.disc(31, 19, 8.5, hex('#fecdd3'));
  pc.disc(31, 18, 6.5, hex('#fff1f2'));
  for (let x = 26; x <= 36; x += 3) pc.line(x, 15, x, 22, hex('#fda4af'));
  // Patas al aire
  for (let k = 0; k < 4; k++) {
    const lx = 25 + k * 4;
    pc.line(lx, 12, lx - 1 + (k % 2) * 2, 5, CORAL_D);
    pc.set(lx - 1 + (k % 2) * 2, 4, CORAL);
  }
  // Cara y ojos mareados
  pc.rect(38, 17, 6, 8, CORAL);
  pc.disc(41, 26, 1.6, WHITE);
  pc.disc(44, 26, 1.6, WHITE);
  pc.set(41, 26, K);
  pc.set(44, 27, K);
  pc.line(39, 21, 43, 22, K);
  // Pinza caída
  pc.disc(42, 12, 3, CORAL);
  pc.outline(K);
  return pc;
}

function bottle(): PixelCanvas {
  // El barco en la botella del abuelo de Pebble (objeto de la misión)
  const pc = new PixelCanvas(16, 9);
  const glass = hex('#a7f3d0', 200);
  const glassL = hex('#ecfdf5');
  pc.rect(1, 1, 11, 7, glass);
  pc.rect(12, 3, 2, 3, glass);
  pc.rect(14, 3, 2, 3, hex('#a16207'));
  pc.line(2, 2, 9, 2, glassL);
  // El barquito
  pc.rect(3, 5, 7, 2, WOOD);
  pc.rect(4, 5, 5, 1, WOOD_L);
  pc.line(6, 1, 6, 5, hex('#3f3f46'));
  pc.rect(4, 2, 2, 3, WHITE);
  pc.rect(7, 2, 2, 2, WHITE);
  pc.rect(2, 7, 9, 1, SEA);
  pc.outline(K);
  return pc;
}

function buoy(): PixelCanvas {
  // Boya a rayas rojas y blancas con su farolito, apoyada en la orilla
  const pc = new PixelCanvas(14, 24);
  pc.rect(6, 0, 2, 3, hex('#3f3f46'));
  pc.disc(7, 2, 1.6, hex('#fde047'));
  pc.rect(5, 3, 4, 3, hex('#3f3f46'));
  for (let y = 6; y < 20; y++) {
    const half = Math.round(2 + ((y - 6) / 13) * 4);
    for (let x = 7 - half; x < 7 + half; x++) pc.set(x, y, Math.floor((y - 6) / 4) % 2 === 0 ? CORAL : WHITE);
  }
  pc.line(4, 8, 2, 18, mix(WHITE, K, 0.15));
  pc.rect(0, 20, 14, 3, hex('#3f3f46'));
  pc.rect(1, 20, 12, 1, hex('#71717a'));
  pc.rect(2, 23, 10, 1, hex('#27272a'));
  pc.outline(K);
  return pc;
}

function netRack(): PixelCanvas {
  // Secadero de redes: dos postes con una red colgada y un flotador
  const pc = new PixelCanvas(28, 26);
  for (const x of [1, 25]) {
    pc.rect(x, 2, 2, 24, WOOD);
    pc.rect(x, 2, 1, 24, WOOD_L);
  }
  pc.rect(0, 2, 28, 2, WOOD);
  const net = hex('#d6d3d1');
  for (let x = 3; x < 25; x++) {
    const sag = Math.round(Math.sin(((x - 3) / 22) * Math.PI) * 5);
    for (let y = 4; y < 14 + sag; y++) if ((x + y) % 3 === 0 || (x - y) % 3 === 0) pc.set(x, y, net);
  }
  pc.disc(13, 17, 2, hex('#f97316'));
  pc.disc(19, 14, 1.6, hex('#f97316'));
  pc.rect(6, 22, 6, 4, SAND);
  pc.rect(6, 22, 6, 1, mix(SAND, WHITE, 0.4));
  pc.outline(K);
  return pc;
}

export function buildTidesArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_mudskipper${f}`, pc: mudskipper(f), mirror: true });
    out.push({ name: `e_tidestar${f}`, pc: tidestar(f), mirror: true });
    out.push({ name: `e_sawfish${f}`, pc: sawfish(f), mirror: true });
    out.push({ name: `b_bellshell_king${f}`, pc: bellshellKing(f), mirror: true });
  }
  out.push({ name: 'o_quest_bottle', pc: bottle(), mirror: false });
  out.push({ name: 'd_buoy', pc: buoy(), mirror: false });
  out.push({ name: 'd_net_rack', pc: netRack(), mirror: false });
  return out;
}
