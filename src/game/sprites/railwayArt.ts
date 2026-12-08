// ============================================================================
// Arte de R-18 Rieles del Expreso, dibujado por código (pixel-art): el
// Correvías, la Carbonilla, el Humito, el Expreso de Hierro, la vagoneta, el
// silbato de plata de la misión y la decoración (semáforo de vía, depósito de
// agua y vagón de carbón).
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const IRON = hex('#475569');
const IRON_L = hex('#94a3b8');
const IRON_D = hex('#1e293b');
const BRASS = hex('#f59e0b');
const BRASS_L = hex('#fde68a');
const RED = hex('#dc2626');
const RED_L = hex('#f87171');
const RED_D = hex('#7f1d1d');
const WOOD = hex('#92400e');
const WOOD_L = hex('#b45309');

/** Rueda de 2×r: llanta oscura, rayos que giran con el cuadro y buje dorado */
function wheel(pc: PixelCanvas, cx: number, cy: number, r: number, frame: number): void {
  pc.disc(cx, cy, r, IRON_D);
  pc.disc(cx, cy, r - 1, IRON);
  const a = (frame % 4) * (Math.PI / 4);
  for (let k = 0; k < 2; k++) {
    const ang = a + k * (Math.PI / 2);
    const dx = Math.round(Math.cos(ang) * (r - 1));
    const dy = Math.round(Math.sin(ang) * (r - 1));
    pc.line(cx - dx, cy - dy, cx + dx, cy + dy, IRON_L);
  }
  pc.set(cx, cy, BRASS);
}

function railRunner(frame: number): PixelCanvas {
  // Correvías: una zorrita de vía con cara, una palanca de bombeo en el lomo
  // y dos ruedas. 0/1 rueda por los rieles. Mira a la derecha.
  const pc = new PixelCanvas(14, 12);
  const pump = frame % 2 === 0;
  // Palanca de bombeo (sube y baja)
  pc.line(7, 4, pump ? 3 : 11, pump ? 0 : 1, IRON_D);
  pc.rect(pump ? 2 : 10, pump ? 0 : 0, 3, 1, RED_L);
  // Cuerpo: plataforma roja con borde dorado
  pc.rect(1, 4, 12, 4, RED);
  pc.rect(1, 4, 12, 1, RED_L);
  pc.rect(1, 7, 12, 1, RED_D);
  pc.set(0, 5, BRASS);
  pc.set(13, 6, BRASS);
  // Cara (faro y ojos)
  pc.rect(9, 5, 2, 2, WHITE);
  pc.set(10, 6, K);
  pc.rect(6, 5, 2, 2, WHITE);
  pc.set(7, 6, K);
  pc.set(12, 5, BRASS_L);
  // Ruedas
  wheel(pc, 3, 9, 2.4, frame);
  wheel(pc, 10, 9, 2.4, frame + 1);
  pc.outline(K);
  return pc;
}

function coalImp(frame: number): PixelCanvas {
  // Carbonilla: un terrón de carbón con brasas por ojos y una sonrisa de
  // ascuas. 0/1 camina (se le mueven las patitas), 2 en el aire. Mira a la
  // derecha.
  const pc = new PixelCanvas(12, 12);
  const coal = hex('#27272a');
  const coalL = hex('#52525b');
  const ember = hex('#f97316');
  const emberL = hex('#fde047');
  const air = frame === 2;
  const oy = air ? 0 : 1;
  // Cuerpo facetado
  for (let y = 0; y < 9; y++) {
    const half = y < 2 ? 2 + y * 2 : y > 6 ? 5 - (y - 6) : 5;
    for (let x = 6 - half; x <= 5 + half; x++) pc.set(x, y + oy, (x + y) % 5 === 0 ? coalL : coal);
  }
  pc.line(3, 1 + oy, 5, 0 + oy, coalL);
  pc.set(8, 2 + oy, coalL);
  // Grietas encendidas
  pc.set(2, 5 + oy, ember);
  pc.set(10, 4 + oy, ember);
  // Ojos de brasa y boca
  pc.rect(6, 3 + oy, 2, 2, emberL);
  pc.rect(9, 3 + oy, 1, 2, emberL);
  pc.set(7, 4 + oy, ember);
  pc.line(6, 7 + oy, 9, 7 + oy, ember);
  pc.set(8, 6 + oy, air ? ember : coal);
  // Patitas
  if (air) {
    pc.set(3, 10, coalL);
    pc.set(8, 10, coalL);
  } else {
    const f = frame % 2;
    pc.rect(3 + f, 10, 2, 1, coalL);
    pc.rect(7 - f, 10, 2, 1, coalL);
  }
  pc.outline(K);
  return pc;
}

function smokePuff(frame: number): PixelCanvas {
  // Humito: una bocanada de vapor con carita dormilona. Mullida: si la pisas
  // te lanza muy alto. 0/1 ondula. Mira a la derecha.
  const pc = new PixelCanvas(15, 11);
  const body = hex('#e2e8f0');
  const shade = hex('#94a3b8');
  const blobs: Array<[number, number, number]> =
    frame % 2 === 0
      ? [[4, 6, 3.6], [8, 4, 4.2], [11.5, 6.5, 3.2], [7, 7.5, 3.4]]
      : [[4, 5.5, 3.4], [8, 4.5, 4], [11, 6, 3.6], [7.5, 7.5, 3.2]];
  for (const [x, y, r] of blobs) pc.disc(x, y, r + 0.3, shade);
  for (const [x, y, r] of blobs) pc.disc(x, y - 0.6, r - 0.3, body);
  pc.set(6, 2, WHITE);
  pc.set(7, 2, WHITE);
  // Ojos entrecerrados y mejillas
  pc.line(8, 5, 9, 5, K);
  pc.line(11, 5, 12, 5, K);
  pc.set(8, 7, hex('#f9a8d4'));
  pc.set(12, 7, hex('#f9a8d4'));
  pc.set(10, 7, K);
  pc.outline(K);
  return pc;
}

function ironExpress(frame: number): PixelCanvas {
  // Expreso de Hierro: una locomotora de vapor con cara, quitapiedras dorado,
  // cabina y chimenea. 0/1 parado (humea), 2 embistiendo (ceño fruncido y
  // vapor hacia atrás), 3 volcado: patas arriba, con las ruedas al aire, los
  // ojos en espiral y la caldera abajo (es lo que se pisa). Mira a la derecha.
  if (frame === 3) {
    const up = locomotive(0, true);
    const pc = new PixelCanvas(up.w, up.h);
    for (let y = 0; y < up.h; y++) {
      for (let x = 0; x < up.w; x++) if (up.alpha(x, y) > 0) pc.set(x, up.h - 1 - y, up.get(x, y));
    }
    // Ojos mareados y boca torcida en el frente (ahora cabeza abajo)
    pc.rect(41, 17, 5, 6, IRON);
    pc.set(42, 19, K);
    pc.set(43, 20, K);
    pc.set(43, 19, WHITE);
    pc.set(42, 20, WHITE);
    pc.line(41, 22, 45, 21, K);
    return pc;
  }
  return locomotive(frame, false);
}

function locomotive(frame: number, tipped: boolean): PixelCanvas {
  const W = 48;
  const H = 32;
  const pc = new PixelCanvas(W, H);
  const body = tipped ? hex('#334155') : hex('#1f2937');
  const bodyL = tipped ? hex('#64748b') : hex('#374151');
  const trim = tipped ? hex('#a8a29e') : BRASS;
  const trimL = tipped ? hex('#d6d3d1') : BRASS_L;
  const red = tipped ? hex('#9f5f5f') : RED;
  const charging = frame === 2;
  // Cabina (atrás, a la izquierda)
  pc.rect(1, 4, 13, 18, red);
  pc.rect(1, 4, 13, 2, RED_L);
  pc.rect(0, 2, 15, 2, IRON_D);
  pc.rect(4, 8, 7, 6, hex('#0f172a'));
  pc.rect(5, 9, 2, 2, hex('#fef08a'));
  // Caldera
  pc.rect(14, 9, 26, 13, body);
  pc.rect(14, 9, 26, 3, bodyL);
  for (const x of [20, 28, 36]) pc.rect(x, 9, 2, 13, trim);
  // Domo y chimenea
  pc.rect(24, 5, 6, 4, trim);
  pc.rect(25, 4, 4, 1, trimL);
  pc.rect(33, 1, 5, 8, IRON_D);
  pc.rect(32, 0, 7, 2, IRON);
  // Frente: la cara de la locomotora
  pc.rect(40, 8, 6, 15, IRON);
  pc.rect(40, 8, 6, 1, IRON_L);
  pc.rect(42, 10, 3, 3, WHITE);
  pc.set(44, 11, K);
  if (charging) {
    pc.line(41, 9, 45, 10, K);
    pc.rect(43, 17, 3, 2, RED_D);
  } else {
    pc.rect(43, 18, 3, 1, K);
  }
  // Faro
  pc.rect(42, 5, 4, 3, trimL);
  pc.set(45, 6, WHITE);
  // Bastidor, ruedas y biela
  pc.rect(2, 22, 42, 3, IRON_D);
  wheel(pc, 8, 26, 4.4, frame);
  wheel(pc, 20, 26, 4.4, frame + 1);
  wheel(pc, 32, 26, 4.4, frame + 2);
  pc.line(8, 26 + (frame % 2), 32, 26 + (frame % 2), trim);
  // Quitapiedras
  for (let k = 0; k < 4; k++) pc.line(44, 21 + k, 47, 28, k % 2 ? trim : trimL);
  // Vapor
  if (charging) {
    for (const [x, y, r] of [[30, 2, 2], [25, 1, 2.5], [19, 2, 2]] as Array<[number, number, number]>) pc.disc(x, y, r, hex('#e2e8f0'));
  } else if (!tipped) {
    const up = frame % 2;
    pc.disc(35, 0 + up, 1.6, hex('#e2e8f0'));
  }
  pc.outline(K);
  return pc;
}

function cart(): PixelCanvas {
  // Vagoneta: un cajón de hierro con remaches y dos ruedas
  const pc = new PixelCanvas(16, 9);
  pc.rect(0, 0, 16, 5, WOOD_L);
  pc.rect(0, 0, 16, 1, hex('#d97706'));
  pc.rect(1, 1, 14, 4, WOOD);
  for (const x of [2, 7, 13]) pc.rect(x, 1, 1, 4, IRON_L);
  pc.rect(0, 4, 16, 2, IRON);
  wheel(pc, 4, 7, 2, 0);
  wheel(pc, 12, 7, 2, 1);
  pc.outline(K);
  return pc;
}

function whistle(): PixelCanvas {
  // El silbato de plata de la Jefa de Estación (objeto de la misión)
  const pc = new PixelCanvas(13, 10);
  const silver = hex('#cbd5e1');
  const silverL = hex('#f8fafc');
  pc.rect(1, 3, 8, 5, silver);
  pc.disc(8, 6, 3, silver);
  pc.rect(2, 3, 6, 1, silverL);
  pc.set(8, 5, silverL);
  pc.rect(0, 4, 2, 3, hex('#94a3b8'));
  pc.disc(8, 6, 1, IRON_D);
  // Cordón rojo
  pc.line(3, 3, 7, 0, RED);
  pc.line(7, 0, 12, 2, RED);
  pc.outline(K);
  return pc;
}

function signalPost(): PixelCanvas {
  // Semáforo de vía: poste con dos luces (verde y roja) y escalerita
  const pc = new PixelCanvas(10, 34);
  pc.rect(4, 6, 2, 28, IRON);
  pc.rect(4, 6, 1, 28, IRON_L);
  for (let y = 12; y < 32; y += 3) pc.set(6, y, IRON_D);
  pc.rect(1, 0, 8, 12, IRON_D);
  pc.disc(5, 3, 2, hex('#22c55e'));
  pc.set(4, 2, hex('#bbf7d0'));
  pc.disc(5, 8, 2, RED_D);
  pc.rect(0, 32, 10, 2, IRON);
  pc.outline(K);
  return pc;
}

function waterTower(): PixelCanvas {
  // Depósito de agua: tanque de duelas sobre patas, con su caño basculante
  const pc = new PixelCanvas(28, 40);
  const tank = hex('#0e7490');
  const tankL = hex('#22d3ee');
  pc.rect(3, 4, 22, 16, tank);
  for (let x = 4; x < 25; x += 3) pc.rect(x, 4, 1, 16, mix(tank, K, 0.25));
  pc.rect(3, 4, 22, 2, tankL);
  pc.rect(2, 8, 24, 1, IRON_D);
  pc.rect(2, 16, 24, 1, IRON_D);
  // Techo cónico
  for (let y = 0; y < 4; y++) pc.rect(8 - y * 2, y, 12 + y * 4, 1, hex('#7c2d12'));
  // Patas y travesaños
  for (const x of [5, 13, 21]) pc.rect(x, 20, 2, 20, WOOD);
  pc.line(6, 22, 21, 36, WOOD_L);
  pc.line(21, 22, 6, 36, WOOD_L);
  // Caño
  pc.rect(24, 12, 4, 2, IRON);
  pc.rect(26, 14, 2, 6, IRON);
  pc.outline(K);
  return pc;
}

function coalWagon(): PixelCanvas {
  // Vagón de carbón con montaña de carbón y ruedas
  const pc = new PixelCanvas(30, 18);
  pc.rect(1, 6, 28, 8, hex('#57534e'));
  pc.rect(1, 6, 28, 1, hex('#a8a29e'));
  for (const x of [6, 14, 22]) pc.rect(x, 6, 1, 8, hex('#292524'));
  for (let x = 2; x < 28; x++) {
    const h = 3 + Math.round(Math.sin(x * 0.7) * 1.2 + (x > 8 && x < 22 ? 2 : 0));
    for (let y = 6 - h; y < 6; y++) pc.set(x, y, (x + y) % 4 === 0 ? hex('#52525b') : hex('#18181b'));
  }
  pc.rect(0, 13, 30, 2, IRON_D);
  wheel(pc, 7, 15, 2.6, 0);
  wheel(pc, 22, 15, 2.6, 1);
  pc.outline(K);
  return pc;
}

export function buildRailwayArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_rail_runner${f}`, pc: railRunner(f), mirror: true });
    out.push({ name: `b_iron_express${f}`, pc: ironExpress(f), mirror: true });
  }
  for (let f = 0; f < 3; f++) out.push({ name: `e_coal_imp${f}`, pc: coalImp(f), mirror: true });
  out.push({ name: 'e_smoke_puff0', pc: smokePuff(0), mirror: true });
  out.push({ name: 'e_smoke_puff1', pc: smokePuff(1), mirror: true });
  out.push({ name: 'o_cart', pc: cart(), mirror: false });
  out.push({ name: 'o_quest_whistle', pc: whistle(), mirror: false });
  out.push({ name: 'd_signal_post', pc: signalPost(), mirror: false });
  out.push({ name: 'd_water_tower', pc: waterTower(), mirror: false });
  out.push({ name: 'd_coal_wagon', pc: coalWagon(), mirror: false });
  return out;
}
