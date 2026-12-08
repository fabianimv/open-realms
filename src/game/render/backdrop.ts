// Máscara de pared de fondo (3.11.1).
//
// Decide qué casillas vacías muestran una pared detrás (cueva, madera, metal…)
// en lugar del cielo. Se calcula una sola vez por mundo con las casillas
// originales del mapa, así que no cambia al perforar ni al romper bloques:
//   1. Huecos cerrados: aire sin salida al cielo (salas secretas, Cuevas de Vetas).
//   2. Roca que se abre después (tapones de vetas, atajos, grietas): si estaba
//      encajonada entre más roca, al abrirla se ve la pared y no el cielo.
//   3. Pozos angostos bajo el nivel del suelo y lo que cuelga de ellos (solo en
//      reinos con suelo firme; en R-2, R-3 y R-4 hay islas que flotan sobre el
//      cielo o el mar).
import { isSolidTile, type RealmId, type RealmView } from '../types';

const GAP_REALMS: ReadonlySet<RealmId> = new Set<RealmId>(['roots', 'clock', 'music', 'ice', 'volcano', 'mirror', 'bubble', 'lantern', 'garden', 'observatory', 'workshop', 'dunes', 'dreams']);

let cachedFor: RealmView | null = null;
let cached: Uint8Array = new Uint8Array(0);

export function backdropMask(w: RealmView): Uint8Array {
  if (cachedFor === w && cached.length === w.tiles.length) return cached;
  cached = computeBackdropMask(w.realm, w.cols, w.rows, w.baseTiles ?? w.tiles, w.surface);
  cachedFor = w;
  return cached;
}

export function computeBackdropMask(realm: RealmId, cols: number, rows: number, tiles: Uint8Array, surface: Int16Array): Uint8Array {
  const n = cols * rows;
  const solid = new Uint8Array(n);
  for (let i = 0; i < n; i++) solid[i] = isSolidTile(tiles[i]) ? 1 : 0;

  // Aire conectado con el cielo (desde la fila de arriba)
  const sky = new Uint8Array(n);
  const stack: number[] = [];
  for (let c = 0; c < cols; c++) {
    if (!solid[c]) {
      sky[c] = 1;
      stack.push(c);
    }
  }
  while (stack.length > 0) {
    const i = stack.pop()!;
    const c = i % cols;
    const visit = (j: number) => {
      if (!solid[j] && !sky[j]) {
        sky[j] = 1;
        stack.push(j);
      }
    };
    if (c > 0) visit(i - 1);
    if (c < cols - 1) visit(i + 1);
    if (i >= cols) visit(i - cols);
    if (i + cols < n) visit(i + cols);
  }

  const mask = new Uint8Array(n);
  // 1. Huecos cerrados
  for (let i = 0; i < n; i++) if (!solid[i] && !sky[i]) mask[i] = 1;

  const solidNear = (c: number, r: number, dir: number, reach: number): number => {
    for (let d = 1; d <= reach; d++) {
      const cc = c + dir * d;
      if (cc < 0 || cc >= cols) return -1;
      if (solid[r * cols + cc]) return cc;
    }
    return -1;
  };

  // 2. Roca encajonada: si se abre, detrás queda pared
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c;
      if (!solid[i]) continue;
      if (solidNear(c, r, -1, 2) < 0 || solidNear(c, r, 1, 2) < 0) continue;
      const below = i + cols;
      if (solid[below] || mask[below]) mask[i] = 1;
    }
  }

  // 3. Pozos angostos bajo el suelo y lo que cuelga de ellos
  if (GAP_REALMS.has(realm)) {
    for (let r = 1; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        if (solid[i] || mask[i]) continue;
        const above = i - cols;
        if (mask[above] && !solid[above]) {
          mask[i] = 1;
          continue;
        }
        // Suelo a ambos lados (no el marco del mapa) y a la misma altura: un pozo,
        // no el callejón entre dos torres
        const cl = solidNear(c, r, -1, 3);
        const cr = cl <= 0 ? -1 : solidNear(c, r, 1, 3);
        if (cr <= 0 || cr >= cols - 1) continue;
        if (r > surface[cl] && r > surface[cr] && Math.abs(surface[cl] - surface[cr]) <= 2) mask[i] = 1;
      }
    }
  }
  return mask;
}
