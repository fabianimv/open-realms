// ============================================================================
// Art of R-21 Snow Globe Village, drawn in code (pixel-art): the Sled Hare,
// the Gumdrop, the Snow Sprite, the Gingerbread Golem, the little sled of the
// quest and the decoration (a sled and a stack of presents).
// ============================================================================

import { hex, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const SNOW = hex('#f1f5f9');
const SNOW_D = hex('#cbd5e1');
const RED = hex('#dc2626');
const RED_L = hex('#f87171');
const RED_D = hex('#991b1b');
const GREEN = hex('#16a34a');
const GOLD = hex('#facc15');
const GINGER = hex('#b45309');
const GINGER_L = hex('#d97706');
const GINGER_D = hex('#7c2d12');
const ICING = hex('#fdf2f8');
const PINK = hex('#f472b6');
const WOOD = hex('#92400e');
const WOOD_L = hex('#b45309');

function sledHare(frame: number): PixelCanvas {
  // Sled hare: a white hare with long ears and a red scarf. 0/1 hops, 2/3
  // rides its little wooden sled (ears blown back). Faces right.
  const pc = new PixelCanvas(16, 13);
  const fur = SNOW;
  const furD = SNOW_D;
  const sled = frame >= 2;
  const hop = frame === 1 ? -1 : 0;
  const oy = sled ? 1 : 2 + hop;
  if (sled) {
    // Sled: runners and a red seat
    pc.rect(1, 11, 14, 1, WOOD);
    pc.set(15, 10, WOOD);
    pc.set(0, 10, WOOD);
    pc.rect(2, 9, 12, 2, RED);
    pc.rect(2, 9, 12, 1, RED_L);
  }
  // Body
  for (let y = oy + 3; y < oy + 9; y++) {
    for (let x = 2; x < 12; x++) {
      const dx = (x - 7) / 5;
      const dy = (y - (oy + 6)) / 3;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, y === oy + 3 ? WHITE : fur);
    }
  }
  // Tail
  pc.disc(2, oy + 5, 1.2, WHITE);
  // Head
  pc.disc(11, oy + 3, 2.4, fur);
  pc.set(13, oy + 3, PINK);
  pc.set(12, oy + 2, K);
  // Ears: up when hopping, blown back on the sled
  if (sled) {
    pc.line(10, oy + 1, 6, oy - 1 + (frame === 3 ? 1 : 0), fur);
    pc.line(10, oy + 2, 6, oy + (frame === 3 ? 1 : 0), furD);
  } else {
    pc.line(10, oy + 1, 9, oy - 3, fur);
    pc.line(11, oy + 1, 12, oy - 3, fur);
    pc.set(9, oy - 2, PINK);
  }
  // Scarf
  pc.rect(9, oy + 5, 3, 1, RED);
  pc.set(8, oy + 6, RED_D);
  // Feet
  if (!sled) {
    pc.rect(4 - hop, 11 + hop, 2, 1, furD);
    pc.rect(9, 11 + hop, 2, 1, furD);
  }
  pc.outline(K);
  return pc;
}

function gumdrop(frame: number): PixelCanvas {
  // Gumdrop: a jelly candy with sugar sparkles and a cheeky face. 0/1
  // wobbles, 2 crouches (squashed), 3 in the air (stretched).
  const pc = new PixelCanvas(12, 13);
  const body = hex('#ec4899');
  const bodyL = hex('#f9a8d4');
  const bodyD = hex('#be185d');
  const squash = frame === 2 ? 2 : frame === 1 ? 1 : 0;
  const stretch = frame === 3 ? 1 : 0;
  const top = 2 + squash - stretch;
  const half = 5 + (squash > 1 ? 1 : 0) - stretch;
  for (let y = top; y < 12; y++) {
    const t = (y - top) / (12 - top);
    const w = Math.round(1 + t * (half - 1));
    for (let x = 6 - w; x < 6 + w; x++) pc.set(x, y, x < 5 ? bodyL : y > 9 ? bodyD : body);
  }
  // Sugar sparkles
  for (const [x, y] of [[4, top + 2], [8, top + 4], [5, 10]]) pc.set(x, y, WHITE);
  // Face
  const ey = Math.min(10, top + 5);
  pc.set(5, ey, K);
  pc.set(8, ey, K);
  pc.set(6, ey + 2, frame === 3 ? K : bodyD);
  pc.set(7, ey + 2, bodyD);
  pc.outline(K);
  return pc;
}

function snowSprite(frame: number): PixelCanvas {
  // Snow sprite: a little ball of swirling snow with a frosty face and
  // a tail of flakes. 0/1 swirls, 2/3 swept by the tilt (stretched back).
  const pc = new PixelCanvas(14, 12);
  const swept = frame >= 2;
  const cx = swept ? 9 : 7;
  pc.disc(cx, 6, 4, SNOW);
  pc.disc(cx - 1, 5, 2, WHITE);
  // Swirl and flakes
  const flakes = swept
    ? [[2, 4], [4, 7], [1, 8], [3, 2], [5, 10]]
    : frame === 0
      ? [[2, 2], [12, 3], [1, 8], [11, 10]]
      : [[3, 1], [13, 6], [2, 10], [10, 11]];
  for (const [x, y] of flakes) pc.set(x, y, hex('#bae6fd'));
  if (swept) {
    pc.line(cx - 4, 5, cx - 7, 4, SNOW_D);
    pc.line(cx - 4, 7, cx - 7, 8, SNOW_D);
  }
  // Face
  pc.set(cx + 1, 5, hex('#0ea5e9'));
  pc.set(cx + 3, 5, hex('#0ea5e9'));
  pc.set(cx + 2, 7, hex('#38bdf8'));
  pc.outline(hex('#64748b'));
  return pc;
}

function golemBody(pc: PixelCanvas, ox: number, oy: number, lift: number, step: number): void {
  // Standing Gingerbread Golem, facing right: a huge gingerbread man with
  // white icing, gumdrop buttons and a candy-cane club on its back
  // Legs (one lifted to stomp)
  const legL = lift > 0 ? 6 : step;
  pc.rect(ox + 8, oy + 30 - legL, 8, 12 - (lift > 0 ? 2 : 0), GINGER);
  pc.rect(ox + 21, oy + 30 + (lift > 0 ? 0 : -step), 8, 12, GINGER);
  pc.rect(ox + 8, oy + 40 - legL - (lift > 0 ? 2 : 0), 8, 1, ICING);
  pc.rect(ox + 21, oy + 40 - (lift > 0 ? 0 : step), 8, 1, ICING);
  // Body
  for (let y = oy + 13; y < oy + 32; y++) {
    for (let x = ox + 4; x < ox + 33; x++) {
      const dx = (x - (ox + 18.5)) / 14.5;
      const dy = (y - (oy + 22)) / 10;
      if (dx * dx + dy * dy > 1) continue;
      pc.set(x, y, x < ox + 10 ? GINGER_L : y > oy + 28 ? GINGER_D : GINGER);
    }
  }
  // Arms
  pc.rect(ox + 1, oy + 15, 5, 11, GINGER);
  pc.rect(ox + 31, oy + 15 - (lift > 0 ? 4 : 0), 5, 11, GINGER);
  pc.rect(ox + 1, oy + 17, 5, 1, ICING);
  pc.rect(ox + 31, oy + 17 - (lift > 0 ? 4 : 0), 5, 1, ICING);
  // Gumdrop buttons
  pc.disc(ox + 18, oy + 18, 1.6, RED);
  pc.disc(ox + 18, oy + 23, 1.6, GREEN);
  pc.disc(ox + 18, oy + 28, 1.6, GOLD);
  // Head
  pc.disc(ox + 19, oy + 7, 7, GINGER);
  pc.disc(ox + 16, oy + 5, 3, GINGER_L);
  // Icing zigzag on the head and face
  for (let x = ox + 13; x < ox + 26; x += 2) pc.set(x, oy + 1 + ((x - ox) % 4 === 0 ? 1 : 0), ICING);
  pc.disc(ox + 21, oy + 6, 1.4, WHITE);
  pc.disc(ox + 25, oy + 6, 1.4, WHITE);
  pc.set(ox + 22, oy + 6, K);
  pc.set(ox + 25, oy + 6, K);
  pc.line(ox + 20, oy + 10, ox + 25, oy + 10, ICING);
  pc.set(ox + 20, oy + 9, ICING);
  pc.set(ox + 25, oy + 9, ICING);
  // Candy-cane club on its back
  pc.line(ox + 3, oy + 2, ox + 3, oy + 13, WHITE);
  for (let y = oy + 3; y < oy + 13; y += 3) pc.set(ox + 3, y, RED);
  pc.line(ox + 3, oy + 2, ox + 6, oy + 1, RED);
}

function golem(frame: number): PixelCanvas {
  // Gingerbread Golem: 0/1 walks, 2 lifts a foot to stomp, 3 knocked flat on
  // its back (icing cracked, stars around)
  if (frame === 3) {
    const pc = new PixelCanvas(46, 22);
    // Lying body
    for (let y = 6; y < 20; y++) {
      for (let x = 6; x < 36; x++) {
        const dx = (x - 21) / 15;
        const dy = (y - 13) / 7;
        if (dx * dx + dy * dy > 1) continue;
        pc.set(x, y, y < 10 ? GINGER_L : GINGER);
      }
    }
    pc.disc(16, 10, 1.6, RED);
    pc.disc(22, 10, 1.6, GREEN);
    pc.disc(28, 10, 1.6, GOLD);
    // Head on the ground
    pc.disc(39, 13, 6, GINGER);
    pc.line(36, 9, 37, 11, K);
    pc.line(37, 9, 36, 11, K);
    pc.line(40, 9, 41, 11, K);
    pc.line(41, 9, 40, 11, K);
    // Cracked icing
    pc.line(10, 7, 14, 9, ICING);
    pc.line(14, 9, 13, 12, ICING);
    pc.line(30, 7, 27, 10, ICING);
    // Legs and arms up
    pc.rect(4, 2, 5, 9, GINGER);
    pc.rect(11, 1, 5, 8, GINGER);
    pc.rect(26, 2, 5, 7, GINGER);
    pc.rect(4, 2, 5, 1, ICING);
    pc.rect(11, 1, 5, 1, ICING);
    // Snow under it
    pc.rect(0, 20, 46, 2, SNOW);
    pc.outline(K);
    return pc;
  }
  const pc = new PixelCanvas(38, 43);
  golemBody(pc, 0, 0, frame === 2 ? 1 : 0, frame === 1 ? 1 : 0);
  pc.outline(K);
  return pc;
}

function toySled(): PixelCanvas {
  // Little Skip's sled (quest item): red with a gold trim and a rope
  const pc = new PixelCanvas(16, 10);
  pc.rect(1, 8, 14, 1, WOOD);
  pc.set(15, 7, WOOD);
  pc.set(15, 6, WOOD);
  pc.rect(2, 4, 12, 3, RED);
  pc.rect(2, 4, 12, 1, RED_L);
  pc.rect(2, 7, 12, 1, GOLD);
  pc.line(14, 4, 15, 1, hex('#a16207'));
  pc.outline(K);
  return pc;
}

function sledDecor(): PixelCanvas {
  // A wooden sled leaning on the snow, with a red blanket
  const pc = new PixelCanvas(28, 14);
  pc.rect(2, 12, 24, 1, WOOD);
  pc.line(26, 12, 27, 9, WOOD);
  pc.line(1, 12, 0, 10, WOOD);
  for (const x of [5, 13, 21]) pc.rect(x, 9, 1, 3, WOOD_L);
  pc.rect(3, 6, 22, 3, WOOD_L);
  pc.rect(3, 6, 22, 1, hex('#d97706'));
  pc.rect(8, 3, 10, 3, RED);
  pc.rect(8, 3, 10, 1, RED_L);
  for (let x = 8; x < 18; x += 2) pc.set(x, 5, WHITE);
  pc.outline(K);
  return pc;
}

function giftStack(): PixelCanvas {
  // A pile of wrapped presents with ribbons and bows
  const pc = new PixelCanvas(26, 24);
  const box = (x: number, y: number, w: number, h: number, c: string, rib: string) => {
    pc.rect(x, y, w, h, hex(c));
    pc.rect(x, y, w, 1, hex('#ffffff', 120));
    pc.rect(x + Math.floor(w / 2), y, 2, h, hex(rib));
    pc.rect(x, y + Math.floor(h / 2), w, 1, hex(rib));
  };
  box(1, 12, 12, 12, '#dc2626', '#facc15');
  box(13, 14, 12, 10, '#16a34a', '#f8fafc');
  box(6, 3, 11, 9, '#3b82f6', '#f472b6');
  // Bow on top
  pc.disc(10, 2, 1.6, hex('#f472b6'));
  pc.disc(13, 2, 1.6, hex('#f472b6'));
  pc.set(11, 3, hex('#be185d'));
  pc.outline(K);
  return pc;
}

export function buildGlobeArt(): ClockSprite[] {
  const out: ClockSprite[] = [];
  for (let f = 0; f < 4; f++) {
    out.push({ name: `e_sled_hare${f}`, pc: sledHare(f), mirror: true });
    out.push({ name: `e_gumdrop${f}`, pc: gumdrop(f), mirror: true });
    out.push({ name: `e_snow_sprite${f}`, pc: snowSprite(f), mirror: true });
    out.push({ name: `b_golem${f}`, pc: golem(f), mirror: true });
  }
  out.push({ name: 'o_quest_sled', pc: toySled(), mirror: false });
  out.push({ name: 'd_sled', pc: sledDecor(), mirror: false });
  out.push({ name: 'd_gift_stack', pc: giftStack(), mirror: false });
  return out;
}

/** Colors of the gift boxes (box, ribbon), chosen by the cell */
export const GIFT_COLORS: [string, string][] = [
  ['#dc2626', '#facc15'],
  ['#16a34a', '#f8fafc'],
  ['#3b82f6', '#f472b6'],
  ['#a855f7', '#fde047'],
];
