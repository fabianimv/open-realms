// ============================================================================
// Arte de R-8 Forja de Magma, dibujado por código (pixel-art): la salamandra,
// el Coloso de Magma, el martillo de obsidiana de la misión, el yunque y el
// horno de la Aldea de la Forja.
// ============================================================================

import { hex, PixelCanvas, shade } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const MAGMA = hex('#ff7a12');
const MAGMA_L = hex('#ffd34d');
const MAGMA_D = hex('#c2410c');
const OBSIDIAN = hex('#2a1e2a');
const OBSIDIAN_L = hex('#4a3a4e');
const IRON = hex('#4b5563');
const IRON_D = hex('#2b313b');

function salamander(charging: boolean): PixelCanvas {
  // Salamandra de magma: lomo negro con manchas encendidas; al cargar se infla
  // y le brilla la garganta antes de escupir
  const pc = new PixelCanvas(18, 11);
  const body = hex('#3a1e1a');
  const spot = charging ? MAGMA_L : MAGMA;
  // Cola enroscada
  pc.rect(0, 6, 4, 2, body);
  pc.set(0, 5, body);
  pc.set(1, 4, body);
  // Cuerpo
  pc.rect(3, 4, 10, 4, body);
  pc.rect(4, 3, 8, 1, body);
  // Cabeza
  pc.rect(12, 3, 5, 4, body);
  pc.rect(13, 2, 3, 1, body);
  // Manchas de magma en el lomo
  for (const x of [5, 8, 11]) pc.rect(x, 3, 2, 1, spot);
  pc.set(2, 6, spot);
  // Ojo
  pc.set(15, 3, MAGMA_L);
  pc.set(16, 3, K);
  // Garganta brillante al cargar
  if (charging) {
    pc.rect(13, 7, 4, 2, MAGMA);
    pc.set(14, 7, MAGMA_L);
    pc.set(17, 5, MAGMA_L);
  } else {
    pc.rect(13, 6, 3, 1, hex('#7a2a14'));
  }
  // Patas
  for (const x of [4, 10]) {
    pc.rect(x, 8, 2, 2, body);
    pc.set(x - 1, 9, body);
  }
  pc.outline(K);
  return pc;
}

function colossus(dazed: boolean): PixelCanvas {
  // Coloso de Magma: gigante de roca negra con grietas de lava y un núcleo
  // ardiente en el pecho. Derribado, la coraza se agrieta y el fuego se apaga.
  const pc = new PixelCanvas(32, 32);
  const rock = dazed ? hex('#4a3a40') : OBSIDIAN;
  const rockL = dazed ? hex('#5e4c52') : OBSIDIAN_L;
  const crack = dazed ? hex('#7a3a20') : MAGMA;
  // Torso, cabeza y hombros enormes
  pc.rect(7, 10, 18, 15, rock);
  pc.disc(16, 7, 6, rock);
  pc.disc(6, 12, 5, rockL);
  pc.disc(26, 12, 5, rockL);
  // Brazos y puños
  pc.rect(1, 13, 6, 11, rock);
  pc.rect(25, 13, 6, 11, rock);
  pc.rect(0, 22, 8, 5, rockL);
  pc.rect(24, 22, 8, 5, rockL);
  // Piernas
  pc.rect(8, 25, 6, 7, rock);
  pc.rect(18, 25, 6, 7, rock);
  pc.rect(7, 30, 8, 2, rockL);
  pc.rect(17, 30, 8, 2, rockL);
  // Grietas de lava
  pc.line(9, 12, 12, 18, crack);
  pc.line(23, 11, 20, 19, crack);
  pc.line(3, 15, 5, 20, crack);
  pc.line(28, 15, 26, 21, crack);
  pc.line(10, 26, 11, 30, crack);
  pc.line(21, 26, 20, 30, crack);
  // Núcleo del pecho
  if (dazed) {
    pc.disc(16, 17, 3.2, hex('#5a2a20'));
    pc.set(16, 17, hex('#a8501e'));
  } else {
    pc.disc(16, 17, 3.6, MAGMA);
    pc.disc(16, 17, 2, MAGMA_L);
    pc.set(15, 16, WHITE);
  }
  // Cara
  if (dazed) {
    for (const ex of [13, 19]) {
      pc.set(ex - 1, 5, K);
      pc.set(ex + 1, 5, K);
      pc.set(ex, 6, K);
      pc.set(ex - 1, 7, K);
      pc.set(ex + 1, 7, K);
    }
    pc.rect(14, 9, 4, 1, K);
  } else {
    pc.rect(11, 5, 4, 2, MAGMA_L);
    pc.rect(17, 5, 4, 2, MAGMA_L);
    pc.set(13, 6, MAGMA_D);
    pc.set(18, 6, MAGMA_D);
    pc.line(10, 4, 14, 5, K);
    pc.line(17, 5, 21, 4, K);
    pc.rect(13, 9, 6, 2, MAGMA_D);
    pc.rect(14, 9, 4, 1, MAGMA);
  }
  // Cuernos de obsidiana con puntas encendidas
  pc.line(11, 3, 8, 0, rockL);
  pc.line(21, 3, 24, 0, rockL);
  if (!dazed) {
    pc.set(8, 0, MAGMA);
    pc.set(24, 0, MAGMA);
  }
  pc.outline(K);
  return pc;
}

function hammer(): PixelCanvas {
  const pc = new PixelCanvas(12, 12);
  // Mango de madera y cabeza de obsidiana con filo encendido
  pc.line(2, 10, 7, 5, hex('#7a4a2a'));
  pc.line(3, 10, 8, 5, hex('#5b3a22'));
  pc.rect(5, 1, 6, 4, OBSIDIAN);
  pc.rect(6, 1, 4, 1, OBSIDIAN_L);
  pc.rect(10, 1, 1, 4, MAGMA);
  pc.set(10, 2, MAGMA_L);
  pc.outline(K);
  return pc;
}

function anvil(): PixelCanvas {
  const pc = new PixelCanvas(20, 13);
  // Yunque sobre un tocón, con una pieza al rojo vivo
  pc.rect(2, 2, 15, 3, IRON);
  pc.rect(2, 2, 15, 1, hex('#9ca3af'));
  pc.rect(17, 3, 3, 1, IRON);
  pc.rect(6, 5, 7, 3, IRON_D);
  pc.rect(4, 8, 11, 1, IRON);
  pc.rect(5, 9, 9, 4, hex('#6b4226'));
  pc.rect(5, 9, 9, 1, hex('#8a5a32'));
  pc.rect(7, 1, 6, 1, MAGMA);
  pc.set(9, 0, MAGMA_L);
  pc.outline(K);
  return pc;
}

function furnace(): PixelCanvas {
  const pc = new PixelCanvas(22, 30);
  const brick = hex('#6b3424');
  const brickD = hex('#4a2018');
  // Chimenea
  pc.rect(8, 0, 6, 10, brickD);
  pc.rect(7, 0, 8, 2, hex('#3a2a2e'));
  // Cuerpo de ladrillo
  pc.rect(1, 9, 20, 21, brick);
  for (let y = 11; y < 30; y += 3) {
    pc.rect(1, y, 20, 1, brickD);
    for (let x = y % 2 ? 4 : 1; x < 21; x += 6) pc.set(x, y + 1, brickD);
  }
  // Boca del horno con fuego
  pc.rect(5, 17, 12, 10, hex('#1a1014'));
  pc.disc(11, 24, 4.5, MAGMA_D);
  pc.disc(11, 25, 3.2, MAGMA);
  pc.disc(11, 26, 1.8, MAGMA_L);
  pc.rect(5, 27, 12, 2, hex('#3a2a2e'));
  pc.rect(4, 16, 14, 1, shade(brick, 1.3));
  pc.outline(K);
  return pc;
}

export function buildVolcanoArt(): ClockSprite[] {
  return [
    { name: 'e_salamander0', pc: salamander(false), mirror: true },
    { name: 'e_salamander1', pc: salamander(true), mirror: true },
    { name: 'b_magma_colossus0', pc: colossus(false), mirror: true },
    { name: 'b_magma_colossus1', pc: colossus(true), mirror: true },
    { name: 'o_quest_hammer', pc: hammer(), mirror: false },
    { name: 'd_anvil', pc: anvil(), mirror: false },
    { name: 'd_furnace', pc: furnace(), mirror: false },
  ];
}
