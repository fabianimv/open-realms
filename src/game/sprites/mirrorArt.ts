// ============================================================================
// Arte de R-9 Palacio de los Espejos, dibujado por código (pixel-art): el
// Mímico (tu reflejo de cristal), el Prisma flotante, el Arlequín de Cristal,
// la Lupa de Cuarzo de la misión y el marco de espejo de la plaza.
// ============================================================================

import { fromAscii } from './atlas';
import { PLAYER } from './art';
import { hex, mix, PixelCanvas, type RGBA } from './pixels';
import { PAL, PLAYER_PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const GOLD = hex('#ffd84d');
const GOLD_D = hex('#b7791f');
const VIOLET = hex('#8b5cf6');
const VIOLET_D = hex('#5b2a9e');
const CYAN = hex('#5ee0f2');
const CYAN_D = hex('#1b8aa6');
const SILVER = hex('#dfe6ff');

/** Rampa de vidrio: de sombra violeta a reflejo blanco. */
const GLASS_RAMP: RGBA[] = [hex('#2e2560'), hex('#4d3f99'), hex('#7c6fd0'), hex('#a9b4f0'), hex('#d8e2ff'), hex('#f4f7ff')];

/**
 * El Mímico es tu propio reflejo: la misma silueta de Rumbo pasada a
 * vidrio azogado (por luminancia), con un brillo diagonal que lo recorre.
 */
function mimic(frame: string): PixelCanvas {
  const src = fromAscii(PLAYER[frame], true, PLAYER_PAL);
  const pc = new PixelCanvas(src.w, src.h);
  for (let y = 0; y < src.h; y++) {
    for (let x = 0; x < src.w; x++) {
      const [r, g, b, a] = src.get(x, y);
      if (a === 0) continue;
      const lum = (0.3 * r + 0.59 * g + 0.11 * b) / 255;
      let c = GLASS_RAMP[Math.min(GLASS_RAMP.length - 1, Math.floor(lum * GLASS_RAMP.length))];
      if (lum < 0.12) c = hex('#1e1846');
      // Reflejo diagonal sobre el vidrio
      const d = (x - y + 64) % 9;
      if (d === 0) c = mix(c, WHITE, 0.55);
      else if (d === 1) c = mix(c, WHITE, 0.25);
      pc.set(x, y, [c[0], c[1], c[2], 235]);
    }
  }
  return pc;
}

function prism(charging: boolean): PixelCanvas {
  // Prisma flotante: un cristal tallado con un ojo; al cargar, sus caras se
  // encienden con los colores del arcoíris
  const pc = new PixelCanvas(13, 13);
  const faces = charging
    ? [hex('#f87171'), hex('#fbbf24'), hex('#4ade80'), hex('#60a5fa'), hex('#c084fc')]
    : [hex('#a5b4fc'), hex('#c7d2fe'), hex('#e0e7ff'), hex('#a5b4fc'), hex('#818cf8')];
  for (let y = 0; y < 13; y++) {
    for (let x = 0; x < 13; x++) {
      const m = Math.abs(x - 6) + Math.abs(y - 6);
      if (m > 6) continue;
      const band = Math.min(faces.length - 1, Math.floor(((x + 12 - y) / 25) * faces.length));
      pc.set(x, y, faces[band]);
    }
  }
  // Aristas de la talla
  pc.line(6, 0, 6, 12, mix(faces[2], WHITE, 0.5));
  pc.line(0, 6, 12, 6, mix(faces[2], K, 0.25));
  // Ojo
  pc.rect(5, 5, 3, 3, WHITE);
  pc.set(6, 6, charging ? hex('#dc2626') : K);
  pc.set(2, 4, WHITE);
  pc.outline(hex('#312e81'));
  return pc;
}

function harlequin(dazed: boolean): PixelCanvas {
  // Arlequín de Cristal: rombos de vidrio violeta y cian, gorro de dos puntas
  // con cascabeles, antifaz y gorguera. Aturdido, el vidrio se triza y se apaga.
  const pc = new PixelCanvas(30, 30);
  const a = dazed ? hex('#6b6488') : VIOLET;
  const b = dazed ? hex('#7d93a0') : CYAN;
  const aD = dazed ? hex('#4a4466') : VIOLET_D;
  const bD = dazed ? hex('#4e6470') : CYAN_D;
  // Cuerpo en rombos
  for (let y = 12; y < 25; y++) {
    const half = 7 + Math.floor((y - 12) / 3);
    for (let x = 15 - half; x < 15 + half; x++) {
      const diamond = (Math.floor((x + y) / 4) + Math.floor((x - y + 40) / 4)) % 2 === 0;
      const edge = (x + y) % 4 === 0 || (x - y + 40) % 4 === 0;
      pc.set(x, y, diamond ? (edge ? aD : a) : edge ? bD : b);
    }
  }
  // Piernas con zapatos de punta
  pc.rect(9, 25, 4, 4, a);
  pc.rect(17, 25, 4, 4, b);
  pc.rect(6, 28, 7, 2, aD);
  pc.rect(17, 28, 7, 2, bD);
  pc.set(5, 27, aD);
  pc.set(24, 27, bD);
  // Brazos: uno sostiene un espejito de mano
  pc.rect(4, 14, 4, 3, b);
  pc.rect(2, 16, 3, 5, b);
  pc.rect(22, 14, 4, 3, a);
  pc.rect(25, 12, 3, 4, a);
  pc.disc(27, 9, 2.6, dazed ? hex('#9aa3b8') : SILVER);
  pc.set(26, 8, WHITE);
  pc.rect(27, 12, 1, 2, GOLD_D);
  // Gorguera de cristal
  for (let x = 7; x < 23; x += 2) {
    pc.set(x, 11, SILVER);
    pc.set(x + 1, 12, mix(SILVER, a, 0.35));
  }
  // Cabeza y antifaz
  pc.disc(15, 7, 4.6, hex('#f4f1ff'));
  if (dazed) {
    for (const ex of [13, 17]) {
      pc.set(ex - 1, 6, K);
      pc.set(ex + 1, 6, K);
      pc.set(ex, 7, K);
      pc.set(ex - 1, 8, K);
      pc.set(ex + 1, 8, K);
    }
    pc.line(13, 10, 17, 10, K);
  } else {
    pc.rect(11, 6, 9, 3, K);
    pc.set(13, 7, CYAN);
    pc.set(17, 7, CYAN);
    pc.set(12, 6, VIOLET);
    pc.set(18, 6, VIOLET);
    // Sonrisa
    pc.line(13, 10, 17, 10, hex('#be185d'));
    pc.set(12, 9, hex('#be185d'));
    pc.set(18, 9, hex('#be185d'));
  }
  // Gorro de dos puntas con cascabeles
  pc.rect(10, 1, 11, 3, a);
  pc.rect(15, 1, 6, 3, b);
  pc.line(10, 2, 5, 0, a);
  pc.line(20, 2, 25, 0, b);
  pc.disc(4, 1, 1.6, dazed ? GOLD_D : GOLD);
  pc.disc(26, 1, 1.6, dazed ? GOLD_D : GOLD);
  // Grietas al quedar aturdido
  if (dazed) {
    pc.line(9, 14, 13, 19, WHITE);
    pc.line(13, 19, 11, 23, WHITE);
    pc.line(21, 13, 18, 18, WHITE);
    pc.line(18, 18, 20, 22, WHITE);
  } else {
    pc.set(10, 15, WHITE);
    pc.set(19, 17, WHITE);
  }
  pc.outline(K);
  return pc;
}

function lens(): PixelCanvas {
  // Lupa de Cuarzo: aro dorado, vidrio cian y mango de madera
  const pc = new PixelCanvas(12, 12);
  pc.line(7, 7, 10, 10, hex('#7a4a2a'));
  pc.line(8, 7, 11, 10, hex('#5b3a22'));
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 9; x++) {
      const d = Math.hypot(x - 4, y - 4);
      if (d <= 2.6) pc.set(x, y, hex('#a5f3fc', 220));
      else if (d <= 4.1) pc.set(x, y, x + y < 8 ? hex('#fff4c0') : GOLD);
    }
  }
  pc.set(3, 3, WHITE);
  pc.set(2, 4, WHITE);
  pc.outline(K);
  return pc;
}

export function buildMirrorArt(): ClockSprite[] {
  return [
    { name: 'e_mimic0', pc: mimic('run0'), mirror: true },
    { name: 'e_mimic1', pc: mimic('run2'), mirror: true },
    { name: 'e_prism0', pc: prism(false), mirror: true },
    { name: 'e_prism1', pc: prism(true), mirror: true },
    { name: 'b_glass_harlequin0', pc: harlequin(false), mirror: true },
    { name: 'b_glass_harlequin1', pc: harlequin(true), mirror: true },
    { name: 'o_quest_lens', pc: lens(), mirror: false },
  ];
}
