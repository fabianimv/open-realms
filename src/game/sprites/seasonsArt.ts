// ============================================================================
// Arte de R-20 Bosque de las Estaciones, dibujado por código (pixel-art): el
// Abejorro, el Erizo, el Escarchín, el Ciervo Anciano, la cometa de la misión
// y la decoración (espantapájaros y casita de pájaros).
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const WOOD = hex('#92400e');
const WOOD_L = hex('#b45309');
const WOOD_D = hex('#5b2a0a');
const STRAW = hex('#eab308');
const STRAW_L = hex('#fde047');
const LEAF = hex('#16a34a');
const LEAF_L = hex('#4ade80');
const AUTUMN = hex('#ea580c');
const AUTUMN_L = hex('#fb923c');
const PINK = hex('#f472b6');
const PINK_L = hex('#fbcfe8');
const ICE = hex('#bae6fd');
const ICE_L = hex('#f0f9ff');
const ICE_D = hex('#38bdf8');

function bumblebee(frame: number): PixelCanvas {
  // Abejorro: redondo, a rayas amarillas y negras, con alas transparentes.
  // 0/1 vuela (alas arriba y abajo), 2 duerme en el suelo con las alas
  // plegadas, 3 se lanza (inclinado hacia adelante). Mira a la derecha.
  const pc = new PixelCanvas(14, 12);
  const yel = hex('#facc15');
  const yelL = hex('#fef08a');
  const brown = hex('#3f2a14');
  const sleep = frame === 2;
  const dive = frame === 3;
  const oy = sleep ? 3 : 2;
  // Alas
  const wing = hex('#e0f2fe', 210);
  if (!sleep) {
    const up = frame === 0 || dive;
    pc.disc(5, up ? 1 : 3, 2.2, wing);
    pc.disc(8, up ? 1 : 3, 2.2, wing);
  } else {
    pc.rect(4, oy - 1, 5, 2, wing);
  }
  // Cuerpo a rayas
  for (let y = oy; y < oy + 7; y++) {
    for (let x = 2; x < 12; x++) {
      const dx = (x - 6.8) / 5.2;
      const dy = (y - (oy + 3)) / 3.4;
      if (dx * dx + dy * dy > 1) continue;
      const stripe = x === 5 || x === 8;
      pc.set(x, y + (dive && x > 8 ? -1 : 0), stripe ? brown : y === oy + 1 ? yelL : yel);
    }
  }
  // Aguijón y antenas
  pc.set(1, oy + 3, brown);
  pc.line(10, oy, 12, oy - 2, brown);
  // Ojo (cerrado si duerme)
  if (sleep) {
    pc.line(9, oy + 3, 10, oy + 3, K);
  } else {
    pc.set(10, oy + 2, WHITE);
    pc.set(10, oy + 3, K);
  }
  pc.outline(K);
  return pc;
}

function hedgehog(frame: number): PixelCanvas {
  // Erizo: lomo de púas castañas y carita clara con nariz negra. 0/1 camina,
  // 2 hecho bola de púas (rueda), 3 hiberna enroscado con las púas escarchadas.
  const pc = new PixelCanvas(15, 12);
  const spine = hex('#7c4a1e');
  const spineL = hex('#b07a45');
  const face = hex('#f5deb3');
  if (frame === 2) {
    // Bola de púas que gira
    const rot = 0.4;
    pc.disc(7, 6, 4.6, spine);
    for (let k = 0; k < 10; k++) {
      const a = rot + (k * Math.PI * 2) / 10;
      pc.line(7 + Math.round(Math.cos(a) * 4), 6 + Math.round(Math.sin(a) * 4), 7 + Math.round(Math.cos(a) * 6.4), 6 + Math.round(Math.sin(a) * 5.4), spineL);
    }
    pc.disc(7, 6, 2, spineL);
    pc.set(8, 5, face);
    pc.outline(K);
    return pc;
  }
  const sleep = frame === 3;
  // Lomo de púas
  for (let x = 1; x < 11; x++) {
    const h = Math.round(Math.sin(((x - 0.5) / 10.5) * Math.PI) * 5);
    for (let y = 10 - h - 1; y < 10; y++) pc.set(x, y, (x + y) % 2 === 0 ? spineL : spine);
    if (x % 2 === 1) pc.set(x, 10 - h - 2, sleep ? ICE_L : spineL);
  }
  if (sleep) {
    // Enroscado: la carita escondida y la escarcha encima
    pc.rect(9, 6, 3, 4, face);
    pc.line(10, 7, 11, 7, K);
    pc.line(2, 2, 8, 2, ICE_L);
  } else {
    // Carita y hocico
    pc.rect(10, 5, 3, 5, face);
    pc.rect(13, 7, 1, 2, face);
    pc.set(14, 7, K);
    pc.set(11, 6, K);
    // Patitas
    const step = frame % 2;
    pc.set(3 + step, 10, K);
    pc.set(8 - step, 10, K);
  }
  pc.outline(K);
  return pc;
}

function frostling(frame: number): PixelCanvas {
  // Escarchín: un duendecito de nieve con gorro de carámbano. 0/1 medio
  // derretido (charquito con ojos tristes), 2 patina en invierno (gorro alto,
  // bufanda), 3 lanza una bola de nieve con el brazo en alto.
  const pc = new PixelCanvas(13, 14);
  if (frame <= 1) {
    // Medio derretido: una gota aplastada
    const wob = frame;
    pc.rect(1, 10, 11, 3, ICE);
    pc.rect(2 + wob, 7, 8, 3, ICE);
    pc.rect(3, 4 + wob, 6, 3, ICE_L);
    pc.line(1, 12, 11, 12, ICE_D);
    pc.set(5, 8, K);
    pc.set(8, 8, K);
    pc.set(4, 7, ICE_D);
    pc.set(9, 7, ICE_D);
    pc.outline(K);
    return pc;
  }
  const throwing = frame === 3;
  // Cuerpo de nieve
  pc.disc(6, 9, 3.6, ICE_L);
  pc.disc(6, 5, 2.6, WHITE);
  // Gorro de carámbano
  pc.line(4, 2, 6, 0, ICE_D);
  pc.line(8, 2, 6, 0, ICE_D);
  pc.rect(4, 2, 5, 1, ICE_D);
  // Ojos y boca
  pc.set(5, 5, K);
  pc.set(7, 5, K);
  pc.set(6, 6, hex('#fb923c'));
  // Bufanda roja
  pc.rect(3, 7, 7, 1, hex('#dc2626'));
  pc.set(9, 8, hex('#dc2626'));
  // Brazos de ramita y la bola de nieve
  if (throwing) {
    pc.line(9, 8, 11, 4, WOOD);
    pc.disc(11, 2, 1.4, WHITE);
  } else {
    pc.line(9, 9, 12, 8, WOOD);
  }
  pc.line(3, 9, 0, 8, WOOD);
  // Patines
  pc.rect(2, 13, 9, 1, ICE_D);
  pc.outline(K);
  return pc;
}

function stagBody(pc: PixelCanvas, ox: number, oy: number, bellow: boolean): void {
  // Cuerpo del Ciervo Anciano de pie, mirando a la derecha
  const fur = hex('#8b5a2b');
  const furL = hex('#b7834f');
  const furD = hex('#5c3a1a');
  const belly = hex('#e8d3b0');
  // Patas
  for (const x of [6, 10, 24, 28]) {
    pc.rect(ox + x, oy + 26, 2, 10, furD);
    pc.rect(ox + x, oy + 35, 2, 1, K);
  }
  // Tronco
  for (let y = 15; y < 28; y++) {
    for (let x = 4; x < 32; x++) {
      const dx = (x - 18) / 14;
      const dy = (y - 21) / 6.5;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(ox + x, oy + y, y > 24 ? belly : y < 18 ? furL : fur);
    }
  }
  // Manchas claras del lomo
  for (const [x, y] of [[10, 17], [15, 16], [21, 17], [25, 18]]) pc.set(ox + x, oy + y, belly);
  // Cola
  pc.rect(ox + 3, oy + 16, 2, 3, belly);
  // Cuello y cabeza
  const hy = bellow ? 6 : 9;
  pc.rect(ox + 28, oy + hy + 4, 5, 10, fur);
  pc.rect(ox + 29, oy + hy + 4, 3, 10, furL);
  pc.rect(ox + 30, oy + hy, 8, 6, fur);
  pc.rect(ox + 37, oy + hy + 2, 3, 4, furL);
  pc.set(ox + 39, oy + hy + 3, K);
  pc.set(ox + 33, oy + hy + 1, WHITE);
  pc.set(ox + 33, oy + hy + 2, K);
  // Oreja
  pc.rect(ox + 29, oy + hy - 1, 2, 2, furL);
  if (bellow) {
    // Boca abierta y aliento
    pc.rect(ox + 38, oy + hy + 5, 2, 2, K);
    pc.set(ox + 41, oy + hy + 4, WHITE);
    pc.set(ox + 41, oy + hy + 6, WHITE);
  }
  // Barba de musgo
  pc.rect(ox + 33, oy + hy + 6, 3, 2, hex('#65a30d'));
}

function antlers(pc: PixelCanvas, ox: number, oy: number, bloom: boolean): void {
  // Cornamenta de rama vieja con hojas, flores y musgo
  const bark = hex('#6b4423');
  const barkL = hex('#a0724a');
  const branch = (pts: number[][]) => {
    for (let i = 0; i + 1 < pts.length; i++) pc.line(ox + pts[i][0], oy + pts[i][1], ox + pts[i + 1][0], oy + pts[i + 1][1], bark);
  };
  branch([[31, 8], [28, 4], [24, 1]]);
  branch([[28, 4], [29, 0]]);
  branch([[34, 8], [36, 3], [40, 0]]);
  branch([[36, 3], [35, 0]]);
  pc.set(ox + 26, oy + 2, barkL);
  pc.set(ox + 38, oy + 1, barkL);
  // Hojas y flores en las puntas
  const tips = [[24, 1], [29, 0], [35, 0], [40, 0]];
  tips.forEach(([x, y], i) => {
    pc.disc(ox + x, oy + y + 1, 1.3, i % 2 === 0 ? LEAF : LEAF_L);
    if (bloom) pc.set(ox + x, oy + y, i % 2 === 0 ? PINK : AUTUMN_L);
  });
}

function elderStag(frame: number): PixelCanvas {
  // Ciervo Anciano: un ciervo enorme y viejo con cornamenta de ramas en
  // flor. 0/1 de pie (respira), 2 caído de lado sobre el hielo, 3 bramando.
  const pc = new PixelCanvas(44, 40);
  if (frame === 2) {
    // Caído de lado: el cuerpo acostado, las patas al aire y estrellitas
    const fur = hex('#8b5a2b');
    const furL = hex('#b7834f');
    const belly = hex('#e8d3b0');
    for (let y = 22; y < 36; y++) {
      for (let x = 4; x < 34; x++) {
        const dx = (x - 19) / 15;
        const dy = (y - 30) / 6;
        if (dx * dx + dy * dy > 1) continue;
        pc.set(x, y, y < 27 ? belly : y > 33 ? furL : fur);
      }
    }
    // Patas al aire
    for (const [x0, x1] of [[9, 7], [14, 13], [22, 23], [27, 29]]) {
      pc.line(x0, 25, x1, 16, hex('#5c3a1a'));
      pc.set(x1, 15, K);
    }
    // Cabeza caída y cornamenta en el suelo
    pc.rect(33, 29, 8, 6, fur);
    pc.rect(39, 31, 3, 3, furL);
    pc.line(35, 30, 37, 32, K);
    pc.line(35, 32, 37, 30, K);
    pc.line(34, 29, 38, 22, hex('#6b4423'));
    pc.line(38, 22, 42, 20, hex('#6b4423'));
    pc.disc(42, 20, 1.3, LEAF);
    // Hielo bajo el cuerpo
    pc.rect(2, 37, 40, 2, ICE);
    pc.line(4, 37, 38, 37, ICE_L);
    pc.outline(K);
    return pc;
  }
  const bellow = frame === 3;
  const breathe = frame === 1 ? 1 : 0;
  stagBody(pc, 0, 3 + breathe - (bellow ? 1 : 0), bellow);
  antlers(pc, 0, (bellow ? 0 : 3) + breathe, true);
  pc.outline(K);
  return pc;
}

function kite(): PixelCanvas {
  // La cometa de Fern (objeto de la misión): un rombo de colores con cola
  const pc = new PixelCanvas(14, 16);
  for (let y = 0; y < 10; y++) {
    const half = y < 5 ? y : 9 - y;
    for (let x = 5 - half; x <= 5 + half; x++) {
      const left = x < 5;
      const top = y < 5;
      pc.set(x, y, top ? (left ? PINK : STRAW) : left ? LEAF_L : AUTUMN);
    }
  }
  pc.line(5, 0, 5, 9, WOOD_D);
  pc.line(1, 4, 9, 4, WOOD_D);
  // Cola con lazos
  pc.line(5, 10, 8, 15, WOOD_D);
  pc.set(6, 11, PINK_L);
  pc.set(7, 13, AUTUMN_L);
  pc.set(9, 15, ICE_D);
  pc.outline(K);
  return pc;
}

function scarecrow(): PixelCanvas {
  // Espantapájaros con sombrero de paja, camisa a cuadros y un cuervo
  const pc = new PixelCanvas(24, 34);
  pc.rect(11, 8, 2, 26, WOOD);
  pc.rect(2, 13, 20, 2, WOOD);
  // Cabeza de saco y sombrero
  pc.disc(12, 7, 3.6, hex('#e7c98a'));
  pc.set(11, 7, K);
  pc.set(13, 7, K);
  pc.line(10, 9, 14, 9, WOOD_D);
  pc.rect(6, 3, 12, 1, STRAW);
  pc.rect(8, 0, 8, 3, STRAW);
  pc.rect(8, 2, 8, 1, hex('#dc2626'));
  // Camisa a cuadros con paja en los puños
  for (let y = 12; y < 22; y++) {
    for (let x = 4; x < 20; x++) {
      if (y > 16 && (x < 8 || x > 15)) continue;
      pc.set(x, y, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0 ? hex('#2563eb') : hex('#1e3a8a'));
    }
  }
  for (const x of [2, 3, 20, 21]) pc.set(x, 14, STRAW_L);
  pc.rect(9, 22, 6, 3, STRAW);
  // Cuervo en el brazo
  pc.rect(18, 9, 4, 3, hex('#1f2937'));
  pc.set(22, 10, hex('#f59e0b'));
  pc.set(20, 9, WHITE);
  pc.outline(K);
  return pc;
}

function birdhouse(): PixelCanvas {
  // Casita de pájaros en un poste, con techo rojo y un pajarito asomado
  const pc = new PixelCanvas(16, 30);
  pc.rect(7, 14, 2, 16, WOOD);
  pc.rect(7, 14, 1, 16, WOOD_L);
  pc.rect(3, 5, 10, 10, hex('#fbbf24'));
  pc.rect(3, 5, 10, 1, hex('#fde68a'));
  for (let i = 0; i < 6; i++) pc.line(8 - i - 2, i, 8 + i + 1, i, hex('#dc2626'));
  pc.disc(8, 9, 2, hex('#3f2a14'));
  pc.set(8, 9, hex('#60a5fa'));
  pc.set(9, 9, hex('#f59e0b'));
  pc.rect(6, 12, 5, 1, WOOD_D);
  pc.outline(K);
  return pc;
}

export function buildSeasonsArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_bumblebee${f}`, pc: bumblebee(f), mirror: true });
    out.push({ name: `e_hedgehog${f}`, pc: hedgehog(f), mirror: true });
    out.push({ name: `e_frostling${f}`, pc: frostling(f), mirror: true });
    out.push({ name: `b_elder_stag${f}`, pc: elderStag(f), mirror: true });
  }
  out.push({ name: 'o_quest_leaf_kite', pc: kite(), mirror: false });
  out.push({ name: 'd_scarecrow', pc: scarecrow(), mirror: false });
  out.push({ name: 'd_birdhouse', pc: birdhouse(), mirror: false });
  return out;
}
