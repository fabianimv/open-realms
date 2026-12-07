// ============================================================================
// Construcción del atlas de sprites (RGBA puro). El renderer lo sube una vez
// a la GPU como SkImage y dibuja todo con drawAtlas + filtrado Nearest.
// ============================================================================

import { PixelCanvas, type RGBA } from './pixels';
import { PAL } from './palette';

export interface Frame {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AtlasData {
  width: number;
  height: number;
  pixels: Uint8Array;
  frames: Map<string, Frame>;
}

const OUTLINE: RGBA = PAL.k;

export function fromAscii(rows: string[], outline = true, pal: Record<string, RGBA> = PAL): PixelCanvas {
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const pc = new PixelCanvas(w, h);
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.' || ch === ' ') continue;
      const c = pal[ch];
      if (c) pc.set(x, y, c);
    }
  }
  if (outline) pc.outline(OUTLINE);
  return pc;
}

export class AtlasBuilder {
  private items: Array<{ name: string; pc: PixelCanvas }> = [];

  add(name: string, pc: PixelCanvas): void {
    this.items.push({ name, pc });
  }

  /** Agrega el sprite y su versión espejada (sufijo _l). */
  addMirrored(name: string, pc: PixelCanvas): void {
    this.add(name, pc);
    const m = new PixelCanvas(pc.w, pc.h);
    m.blit(pc, 0, 0, true);
    this.add(name + '_l', m);
  }

  build(width = 512): AtlasData {
    // Empaquetado por estantes (orden por alto descendente), 1 px de separación
    const sorted = [...this.items].sort((a, b) => b.pc.h - a.pc.h || b.pc.w - a.pc.w);
    const frames = new Map<string, Frame>();
    let x = 1;
    let y = 1;
    let shelfH = 0;
    for (const it of sorted) {
      if (x + it.pc.w + 1 > width) {
        x = 1;
        y += shelfH + 2;
        shelfH = 0;
      }
      frames.set(it.name, { x, y, w: it.pc.w, h: it.pc.h });
      x += it.pc.w + 2;
      shelfH = Math.max(shelfH, it.pc.h);
    }
    let height = 1;
    while (height < y + shelfH + 2) height *= 2;
    const atlas = new PixelCanvas(width, height);
    for (const it of sorted) {
      const f = frames.get(it.name)!;
      atlas.blit(it.pc, f.x, f.y);
    }
    return { width, height, pixels: atlas.data, frames };
  }
}
