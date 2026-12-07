// ============================================================================
// Arte de R-10 Laguna de Pompas, dibujado por código (pixel-art): el Erizo de
// Espuma, el Pez Pompero, la Ballena de Espuma, el soplador de nácar de la
// misión y la decoración de la aldea (tina de burbujas y varita gigante).
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const PINK = hex('#f9a8d4');
const PINK_D = hex('#db5c9a');
const TEAL = hex('#5eead4');
const TEAL_D = hex('#14a090');
const SKY = hex('#7dd3fc');
const SKY_D = hex('#2b8fc9');
const PEARL = hex('#fdf4ff');
const GOLD = hex('#ffd84d');

function urchin(spiky: boolean): PixelCanvas {
  // Erizo de Espuma: bola lila con púas de espuma; cerca de ti las eriza
  const pc = new PixelCanvas(15, 13);
  const body = hex('#a78bfa');
  const bodyD = hex('#6d4fc9');
  const spike = spiky ? hex('#fde7f3') : hex('#d9c8ff');
  // Púas alrededor (más largas si está erizado)
  const len = spiky ? 3 : 1.6;
  for (let i = 0; i < 11; i++) {
    const ang = Math.PI + (i / 10) * Math.PI;
    for (let k = 4; k <= 4 + len; k += 0.5) {
      const x = Math.round(7 + Math.cos(ang) * (k + 0.5));
      const y = Math.round(8 + Math.sin(ang) * k);
      pc.set(x, y, k > 4 + len - 1 ? spike : mix(spike, body, 0.4));
    }
  }
  // Cuerpo
  for (let y = 3; y < 12; y++) {
    for (let x = 1; x < 14; x++) {
      const d = Math.hypot((x - 7) / 6, (y - 8) / 4.6);
      if (d <= 1) pc.set(x, y, x + y < 14 ? mix(body, WHITE, 0.25) : y > 9 ? bodyD : body);
    }
  }
  // Patitas
  pc.set(4, 12, bodyD);
  pc.set(10, 12, bodyD);
  // Ojos (hacia la derecha) y mejillas
  pc.set(9, 6, WHITE);
  pc.set(9, 7, K);
  pc.set(12, 6, WHITE);
  pc.set(12, 7, K);
  pc.set(8, 9, PINK);
  pc.set(13, 9, PINK);
  pc.set(11, 9, spiky ? K : PINK_D);
  pc.outline(K);
  return pc;
}

function bubbleFish(puff: boolean): PixelCanvas {
  // Pez Pompero: pez globo turquesa con aletas rosadas; antes de soplar infla
  // los cachetes y frunce la boca
  const pc = new PixelCanvas(16, 13);
  const ry = puff ? 5.4 : 4.6;
  const rx = puff ? 6.4 : 5.8;
  // Cola
  for (let y = 3; y < 10; y++) {
    const w = Math.max(0, 3 - Math.abs(y - 6.5) * 0.7);
    for (let x = 0; x < w + 1; x++) pc.set(x, y, y % 2 ? PINK : PINK_D);
  }
  // Cuerpo
  for (let y = 0; y < 13; y++) {
    for (let x = 2; x < 16; x++) {
      const d = Math.hypot((x - 8.5) / rx, (y - 6.5) / ry);
      if (d > 1) continue;
      let c = y > 8 ? mix(TEAL, PEARL, 0.55) : TEAL;
      if (x + y < 10) c = mix(TEAL, WHITE, 0.35);
      if (y < 3 && x % 3 === 0) c = TEAL_D;
      pc.set(x, y, c);
    }
  }
  // Aleta dorsal y lateral
  pc.set(7, 0, PINK);
  pc.set(8, 0, PINK);
  pc.set(8, 1, PINK_D);
  pc.set(6, 7, PINK);
  pc.set(7, 8, PINK_D);
  // Ojo
  pc.set(11, 4, WHITE);
  pc.set(12, 4, WHITE);
  pc.set(12, 5, K);
  pc.set(11, 5, WHITE);
  // Boca: fruncida al inflarse, con una pompita lista
  if (puff) {
    pc.set(14, 7, PINK_D);
    pc.set(15, 7, PINK_D);
  } else {
    pc.set(14, 8, K);
    pc.set(13, 8, K);
  }
  pc.outline(K);
  return pc;
}

function foamWhale(diving: boolean): PixelCanvas {
  // Ballena de Espuma: lomo azul con una corona de espuma (el punto débil),
  // vientre perlado a rayas y cola alzada. Al picar abre la boca.
  const pc = new PixelCanvas(50, 30);
  const back = hex('#3b82c4');
  const backL = hex('#6cb4e8');
  const backD = hex('#24578f');
  const belly = hex('#e6f2ff');
  const bellyD = hex('#b9d3ee');
  // Cuerpo (de 4 a 44), con la cabeza a la derecha
  for (let y = 6; y < 28; y++) {
    for (let x = 4; x < 47; x++) {
      const t = (x - 4) / 42;
      const top = 6 + Math.round((1 - Math.sin(t * Math.PI * 0.95 + 0.1)) * 7);
      const bot = 27 - Math.round(Math.max(0, t - 0.75) * 10) - Math.round(Math.max(0, 0.25 - t) * 16);
      if (y < top || y > bot) continue;
      const mid = top + (bot - top) * 0.58;
      let c = y < mid ? back : (y - Math.round(mid)) % 3 === 0 ? bellyD : belly;
      if (y < mid && y < top + 2) c = backL;
      if (y < mid && y > mid - 2) c = backD;
      pc.set(x, y, c);
    }
  }
  // Cola alzada a la izquierda
  for (let k = 0; k < 8; k++) {
    pc.rect(4 - Math.floor(k / 3), 13 - k, 3, 1, k > 5 ? backL : back);
  }
  pc.rect(0, 3, 4, 3, back);
  pc.rect(4, 2, 4, 3, back);
  pc.set(0, 2, backL);
  pc.set(7, 1, backL);
  // Aleta
  pc.rect(22, 21, 6, 2, backD);
  pc.rect(24, 23, 5, 2, backD);
  // Corona de espuma sobre el lomo: aquí la pisas
  for (let i = 0; i < 6; i++) {
    const cx = 16 + i * 4;
    const cy = 7 - (i % 2);
    pc.disc(cx, cy, 2.4, i % 2 ? PEARL : WHITE);
    pc.set(cx - 1, cy - 1, WHITE);
  }
  pc.set(27, 3, PINK);
  pc.set(19, 4, SKY);
  // Ojo y boca
  pc.rect(38, 13, 3, 3, WHITE);
  pc.set(39, 14, K);
  pc.set(40, 13, K);
  if (diving) {
    pc.rect(37, 19, 10, 4, hex('#7f1d4d'));
    pc.rect(38, 19, 8, 1, PINK);
    pc.set(45, 20, WHITE);
  } else {
    pc.line(36, 19, 46, 18, backD);
    pc.set(43, 17, PINK);
  }
  // Espiráculo con un chorrito
  pc.set(33, 6, backD);
  pc.set(33, 4, SKY);
  pc.set(32, 3, SKY);
  pc.set(34, 3, SKY);
  pc.set(33, 2, PEARL);
  pc.outline(K);
  return pc;
}

function blower(): PixelCanvas {
  // Soplador de nácar: un aro de perla con mango dorado y una pompita
  const pc = new PixelCanvas(12, 14);
  pc.rect(5, 7, 2, 7, GOLD);
  pc.rect(5, 12, 2, 1, hex('#b7791f'));
  for (let y = 0; y < 8; y++) {
    for (let x = 1; x < 11; x++) {
      const d = Math.hypot(x - 6, y - 3.8);
      if (d <= 3.9 && d > 2.4) pc.set(x, y, x + y < 9 ? PEARL : hex('#f0abfc'));
      else if (d <= 2.4) pc.set(x, y, hex('#bae6fd', 120));
    }
  }
  pc.set(4, 2, WHITE);
  pc.outline(K);
  pc.set(10, 0, SKY);
  pc.set(11, 1, SKY);
  return pc;
}

function tub(): PixelCanvas {
  // Tina de burbujas de la aldea: esmalte rosado, borde blanco, patas doradas
  // y pompas celestes que se escapan de la espuma
  const pc = new PixelCanvas(32, 22);
  const enamel = hex('#f7b6d2');
  const enamelD = hex('#d77aa6');
  for (let y = 10; y < 18; y++) {
    const inset = y > 15 ? y - 15 : 0;
    pc.rect(3 + inset, y, 26 - inset * 2, 1, y > 14 ? enamelD : enamel);
  }
  pc.rect(5, 11, 2, 4, hex('#fde4ef'));
  pc.rect(2, 8, 28, 2, WHITE);
  pc.rect(2, 9, 28, 1, hex('#e9d5ff'));
  pc.rect(5, 18, 2, 3, GOLD);
  pc.rect(25, 18, 2, 3, GOLD);
  pc.rect(4, 20, 4, 1, hex('#b7791f'));
  pc.rect(24, 20, 4, 1, hex('#b7791f'));
  // Espuma: bolitas blancas con contorno celeste
  for (let i = 0; i < 7; i++) {
    const cx = 5 + i * 3.6;
    const cy = 6 - (i % 3);
    const r = 2.2 + (i % 2) * 0.5;
    for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) {
      for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d <= r - 0.6) pc.set(x, y, i % 2 ? PEARL : WHITE);
        else if (d <= r + 0.4 && pc.alpha(x, y) === 0) pc.set(x, y, hex('#a5d8f0'));
      }
    }
  }
  pc.outline(K);
  // Pompas sueltas (sin contorno negro)
  for (const [cx, cy, r] of [[25, 1.5, 1.6], [20, 0.5, 1]] as Array<[number, number, number]>) {
    for (let y = 0; y < 4; y++) {
      for (let x = 17; x < 28; x++) {
        const d = Math.hypot(x - cx, y - cy);
        if (d <= r + 0.4 && d > r - 0.7) pc.set(x, y, SKY);
      }
    }
  }
  return pc;
}

function wand(): PixelCanvas {
  // Varita gigante de hacer pompas clavada en la arena, con una pompa a medio salir
  const pc = new PixelCanvas(20, 42);
  pc.rect(9, 16, 2, 26, hex('#b7791f'));
  pc.rect(9, 16, 1, 26, GOLD);
  for (let y = 0; y < 18; y++) {
    for (let x = 1; x < 19; x++) {
      const d = Math.hypot(x - 10, y - 8.5);
      if (d <= 8 && d > 6.4) pc.set(x, y, x < 10 ? hex('#f472b6') : PINK_D);
      else if (d <= 6.4) pc.set(x, y, hex('#e0f2fe', 90));
    }
  }
  pc.set(6, 5, WHITE);
  pc.set(7, 4, WHITE);
  pc.outline(K);
  // Pompa que se escapa
  for (let y = 0; y < 8; y++) {
    for (let x = 12; x < 20; x++) {
      const d = Math.hypot(x - 16, y - 3.5);
      if (d <= 3.4 && d > 2.4) pc.set(x, y, mix(SKY, hex('#f5d0fe'), x / 20));
    }
  }
  pc.set(15, 2, WHITE);
  pc.set(2, 30, SKY_D);
  return pc;
}

export function buildBubbleArt(): ClockSprite[] {
  return [
    { name: 'e_urchin0', pc: urchin(false), mirror: true },
    { name: 'e_urchin1', pc: urchin(true), mirror: true },
    { name: 'e_bubble_fish0', pc: bubbleFish(false), mirror: true },
    { name: 'e_bubble_fish1', pc: bubbleFish(true), mirror: true },
    { name: 'b_foam_whale0', pc: foamWhale(false), mirror: true },
    { name: 'b_foam_whale1', pc: foamWhale(true), mirror: true },
    { name: 'o_quest_blower', pc: blower(), mirror: false },
    { name: 'd_tub', pc: tub(), mirror: false },
    { name: 'd_wand', pc: wand(), mirror: false },
  ];
}
