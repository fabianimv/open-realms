// ============================================================================
// Arte de R-11 Bosque de Faroles, dibujado por código (pixel-art): la Polilla,
// el Sombrío (oscuro y alumbrado), el Búho Eclipse, el farol que lanzas, el
// farol de papel de la misión y la decoración (arco de faroles y tótem búho).
// ============================================================================

import { hex, mix, PixelCanvas } from './pixels';
import { PAL } from './palette';
import type { ClockSprite } from './clockArt';

const K = PAL.k;
const WHITE = hex('#ffffff');
const AMBER = hex('#f59e0b');
const AMBER_L = hex('#fde68a');
const AMBER_D = hex('#b45309');
const GOLD = hex('#ffd84d');
const WOOD = hex('#7a4a2a');
const WOOD_D = hex('#4a2a14');
const WOOD_L = hex('#a8703f');
const NIGHT = hex('#1e1b4b');

function moth(up: boolean): PixelCanvas {
  // Polilla: cuerpo peludo color avena, alas lila con un ojo dorado y antenas
  // plumosas. Mira a la derecha.
  const pc = new PixelCanvas(15, 13);
  const wing = hex('#c4b5fd');
  const wingD = hex('#8b7bd8');
  const fuzz = hex('#e7dcc0');
  const fuzzD = hex('#b8a780');
  // Alas: arriba o abajo según el aleteo
  const wy = up ? 0 : 5;
  for (let y = 0; y < 7; y++) {
    for (let x = 0; x < 9; x++) {
      const d = Math.hypot((x - 4) / 4.4, (y - 3) / 3.4);
      if (d > 1) continue;
      pc.set(x + 1, wy + y, d > 0.75 ? wingD : wing);
    }
  }
  // Ojo de ala
  pc.set(4, wy + 3, GOLD);
  pc.set(5, wy + 3, AMBER_D);
  pc.set(4, wy + 2, AMBER_L);
  // Cuerpo
  for (let y = 4; y < 10; y++) pc.rect(7, y, 5, 1, y % 2 ? fuzzD : fuzz);
  pc.rect(11, 4, 3, 4, fuzz);
  pc.set(12, 5, K);
  // Antenas plumosas
  pc.set(12, 3, fuzzD);
  pc.set(13, 2, fuzzD);
  pc.set(14, 1, fuzz);
  pc.set(13, 1, fuzz);
  // Patitas
  pc.set(8, 10, fuzzD);
  pc.set(10, 10, fuzzD);
  pc.outline(K);
  return pc;
}

function shadeling(lit: boolean): PixelCanvas {
  // Sombrío: una sombra alta con dos ojos que brillan. En la oscuridad no se le
  // puede hacer daño; alumbrado se pone pálido, cierra los ojos y se encoge.
  const pc = new PixelCanvas(13, 16);
  const body = lit ? hex('#8a7fb8', 200) : hex('#1b1233');
  const rim = lit ? hex('#c4bce6', 220) : hex('#4c3a7a');
  const top = lit ? 3 : 0;
  for (let y = top; y < 16; y++) {
    for (let x = 0; x < 13; x++) {
      const half = y < top + 5 ? Math.sqrt(Math.max(0, 25 - (y - top - 5) ** 2)) * 1.1 : 5.5;
      if (Math.abs(x - 6) > half) continue;
      // Borde de abajo en jirones
      if (y >= 14 && (x + (y === 15 ? 1 : 0)) % 3 === 0) continue;
      pc.set(x, y, Math.abs(x - 6) > half - 1 ? rim : body);
    }
  }
  if (lit) {
    // Ojos cerrados de deslumbrado
    pc.rect(3, top + 5, 2, 1, NIGHT);
    pc.rect(8, top + 5, 2, 1, NIGHT);
    pc.set(6, top + 8, NIGHT);
  } else {
    pc.rect(3, 5, 2, 2, hex('#facc15'));
    pc.rect(8, 5, 2, 2, hex('#facc15'));
    pc.set(3, 5, WHITE);
    pc.set(8, 5, WHITE);
    pc.rect(5, 9, 3, 1, hex('#ef4444'));
  }
  // Bracitos
  pc.set(0, top + 8, rim);
  pc.set(12, top + 8, rim);
  return pc;
}

function eclipseOwl(pose: 0 | 1 | 2): PixelCanvas {
  // Búho Eclipse: plumaje índigo, pecho con una media luna dorada y ojos que
  // son dos eclipses (disco negro con corona de oro). pose 0 = planea con las
  // alas abiertas, 1 = encandilado (ojos en espiral, alas caídas), 2 = picada
  // (alas plegadas hacia atrás).
  const pc = new PixelCanvas(36, 28);
  const plume = hex('#3730a3');
  const plumeL = hex('#6366f1');
  const plumeD = hex('#1e1b4b');
  const belly = hex('#c7b98a');
  const bellyD = hex('#8f7f52');
  const cx = 18;
  // Alas
  if (pose === 0) {
    for (let k = 0; k < 13; k++) {
      const yTop = 6 + Math.round(k * 0.45);
      const yBot = 15 + Math.round(k * 0.2) - (k > 9 ? k - 9 : 0);
      for (let y = yTop; y < yBot; y++) {
        const c = y === yTop ? plumeL : (y - yTop) % 3 === 2 ? plumeD : plume;
        pc.set(cx - 7 - k, y, c);
        pc.set(cx + 6 + k, y, c);
      }
    }
  } else if (pose === 1) {
    for (let k = 0; k < 8; k++) {
      for (let y = 12 + k; y < 22 + Math.round(k * 0.4); y++) {
        const c = (y + k) % 3 === 0 ? plumeD : plume;
        pc.set(cx - 7 - k, y, c);
        pc.set(cx + 6 + k, y, c);
      }
    }
  } else {
    for (let k = 0; k < 9; k++) {
      for (let y = 4 + k; y < 10 + k; y++) {
        const c = y === 4 + k ? plumeL : plume;
        pc.set(cx - 7 - Math.round(k * 0.6), y, c);
        pc.set(cx + 6 + Math.round(k * 0.6), y, c);
      }
    }
  }
  // Cuerpo ovalado
  for (let y = 3; y < 26; y++) {
    for (let x = cx - 9; x < cx + 9; x++) {
      const d = Math.hypot((x - cx + 0.5) / 8.5, (y - 15) / 11.5);
      if (d > 1) continue;
      let c = d > 0.86 ? plumeD : plume;
      // Pecho claro con plumas en escamas
      const chest = Math.hypot((x - cx + 0.5) / 5.5, (y - 18) / 6.5) <= 1;
      if (chest) c = (x + y * 2) % 4 === 0 ? bellyD : belly;
      pc.set(x, y, c);
    }
  }
  // Media luna dorada en el pecho
  for (let y = 15; y < 23; y++) {
    for (let x = cx - 4; x < cx + 4; x++) {
      const a = Math.hypot(x - cx + 0.5, y - 19);
      const b = Math.hypot(x - cx + 2, y - 18);
      if (a <= 3.4 && b > 2.8) pc.set(x, y, GOLD);
    }
  }
  // Orejas de pluma
  pc.set(cx - 7, 2, plume);
  pc.set(cx - 8, 1, plumeL);
  pc.set(cx + 6, 2, plume);
  pc.set(cx + 7, 1, plumeL);
  // Ojos-eclipse
  for (const ex of [cx - 4, cx + 3]) {
    for (let y = 5; y < 12; y++) {
      for (let x = ex - 3; x <= ex + 3; x++) {
        const d = Math.hypot(x - ex, y - 8);
        if (d > 3.3) continue;
        if (pose === 1) {
          // Espiral de mareo
          const ang = Math.atan2(y - 8, x - ex);
          const s = (ang + Math.PI) / (Math.PI * 2) * 3 + d;
          pc.set(x, y, Math.floor(s) % 2 ? WHITE : hex('#fbbf24'));
        } else pc.set(x, y, d > 2.3 ? (x < ex ? AMBER_L : GOLD) : K);
      }
    }
    if (pose !== 1) pc.set(ex - 1, 7, hex('#fef3c7'));
  }
  // Pico
  pc.set(cx - 1, 11, hex('#f59e0b'));
  pc.set(cx, 11, hex('#f59e0b'));
  pc.set(cx - 1, 12, AMBER_D);
  pc.set(cx, 12, AMBER_D);
  // Garras
  pc.rect(cx - 5, 26, 3, 2, hex('#facc15'));
  pc.rect(cx + 2, 26, 3, 2, hex('#facc15'));
  pc.outline(K);
  return pc;
}

function farol(f: number): PixelCanvas {
  // Farol de mano: marco de hierro, tapa con asa, vidrio cálido y una llama
  // que titila (2 cuadros)
  const pc = new PixelCanvas(9, 12);
  const iron = hex('#3f3f46');
  const ironL = hex('#71717a');
  pc.rect(3, 0, 3, 1, ironL);
  pc.set(2, 1, iron);
  pc.set(6, 1, iron);
  pc.rect(1, 2, 7, 2, iron);
  pc.rect(1, 2, 7, 1, ironL);
  for (let y = 4; y < 10; y++) {
    pc.set(1, y, iron);
    pc.set(7, y, iron);
    for (let x = 2; x < 7; x++) pc.set(x, y, mix(AMBER_L, AMBER, (y - 4) / 6));
  }
  pc.rect(4, 4, 1, 6, iron);
  // Llama
  pc.set(f ? 3 : 5, 5, WHITE);
  pc.set(f ? 3 : 5, 6, hex('#fff7c2'));
  pc.set(f ? 3 : 5, 7, hex('#f97316'));
  pc.rect(1, 10, 7, 2, iron);
  pc.rect(1, 10, 7, 1, ironL);
  return pc;
}

function paperLantern(): PixelCanvas {
  // Farol de papel: globo rojo con costillas, tapas doradas y borla
  const pc = new PixelCanvas(11, 16);
  const red = hex('#ef4444');
  const redD = hex('#b91c1c');
  const redL = hex('#fca5a5');
  pc.rect(4, 0, 3, 1, GOLD);
  pc.rect(3, 1, 5, 1, hex('#b7791f'));
  for (let y = 2; y < 12; y++) {
    const half = Math.round(Math.sin(((y - 1.5) / 10.5) * Math.PI) * 4.6);
    for (let x = 5 - half; x <= 5 + half; x++) {
      let c = y % 3 === 1 ? redD : red;
      if (x === 5 - half + 1 && y > 3 && y < 10) c = redL;
      if (Math.abs(x - 5) < 2 && y > 4 && y < 9) c = mix(red, AMBER_L, 0.6);
      pc.set(x, y, c);
    }
  }
  pc.rect(3, 12, 5, 1, hex('#b7791f'));
  pc.rect(4, 13, 3, 1, GOLD);
  pc.set(5, 14, GOLD);
  pc.set(5, 15, hex('#b7791f'));
  pc.outline(K);
  return pc;
}

function lanternArch(): PixelCanvas {
  // Arco de faroles: dos postes de madera, un travesaño curvo y tres faroles de
  // papel colgando (naranja, amarillo y rojo)
  const pc = new PixelCanvas(40, 46);
  pc.rect(3, 8, 3, 38, WOOD);
  pc.rect(3, 8, 1, 38, WOOD_L);
  pc.rect(34, 8, 3, 38, WOOD);
  pc.rect(34, 8, 1, 38, WOOD_L);
  for (let x = 0; x < 40; x++) {
    const y = 6 + Math.round(Math.abs(x - 19.5) * 0.12);
    pc.rect(x, y - (x > 2 && x < 37 ? 2 : 0), 1, 3, WOOD);
    pc.set(x, y - (x > 2 && x < 37 ? 2 : 0), WOOD_L);
  }
  pc.rect(0, 9, 40, 1, WOOD_D);
  const colors = [hex('#f97316'), hex('#facc15'), hex('#ef4444')];
  [10, 20, 30].forEach((lx, i) => {
    const top = 10;
    const len = i === 1 ? 6 : 3;
    for (let k = 0; k < len; k++) pc.set(lx, top + k, hex('#3f3f46'));
    const cy = top + len + 5;
    for (let y = cy - 5; y <= cy + 5; y++) {
      for (let x = lx - 4; x <= lx + 4; x++) {
        const d = Math.hypot((x - lx) / 4.2, (y - cy) / 5.2);
        if (d > 1) continue;
        let c = (y - cy) % 3 === 0 ? mix(colors[i], K, 0.3) : colors[i];
        if (Math.abs(x - lx) <= 1 && Math.abs(y - cy) <= 2) c = mix(colors[i], AMBER_L, 0.65);
        pc.set(x, y, c);
      }
    }
    pc.rect(lx - 2, cy - 6, 5, 1, hex('#b7791f'));
    pc.rect(lx - 2, cy + 6, 5, 1, hex('#b7791f'));
    pc.set(lx, cy + 7, GOLD);
  });
  pc.outline(K);
  return pc;
}

function owlTotem(): PixelCanvas {
  // Tótem búho: poste tallado con dos caras de búho apiladas y ojos-eclipse
  const pc = new PixelCanvas(18, 42);
  const wood = hex('#6b4a2e');
  const woodL = hex('#8f6a44');
  const woodD = hex('#45301c');
  pc.rect(5, 10, 8, 32, wood);
  pc.rect(5, 10, 2, 32, woodL);
  pc.rect(11, 10, 2, 32, woodD);
  for (const top of [0, 18]) {
    // Cabeza
    for (let y = top; y < top + 14; y++) {
      for (let x = 1; x < 17; x++) {
        const d = Math.hypot((x - 8.5) / 7.6, (y - top - 7) / 6.6);
        if (d <= 1) pc.set(x, y, d > 0.85 ? woodD : x < 7 ? woodL : wood);
      }
    }
    pc.set(2, top, wood);
    pc.set(15, top, wood);
    // Ojos-eclipse
    for (const ex of [5, 12]) {
      pc.rect(ex - 2, top + 4, 4, 4, top === 0 ? GOLD : AMBER);
      pc.rect(ex - 1, top + 5, 2, 2, K);
    }
    pc.set(8, top + 9, AMBER_D);
    pc.set(9, top + 9, AMBER_D);
    pc.set(8, top + 10, AMBER_D);
    // Alas talladas
    pc.rect(1, top + 12, 3, 4, woodD);
    pc.rect(14, top + 12, 3, 4, woodD);
  }
  pc.outline(K);
  return pc;
}

export function buildLanternArt(): ClockSprite[] {
  return [
    { name: 'e_moth0', pc: moth(true), mirror: true },
    { name: 'e_moth1', pc: moth(false), mirror: true },
    { name: 'e_shadeling0', pc: shadeling(false), mirror: true },
    { name: 'e_shadeling1', pc: shadeling(true), mirror: true },
    { name: 'b_eclipse_owl0', pc: eclipseOwl(0), mirror: true },
    { name: 'b_eclipse_owl1', pc: eclipseOwl(1), mirror: true },
    { name: 'b_eclipse_owl2', pc: eclipseOwl(2), mirror: true },
    { name: 'o_farol0', pc: farol(0), mirror: false },
    { name: 'o_farol1', pc: farol(1), mirror: false },
    { name: 'o_quest_paper_lantern', pc: paperLantern(), mirror: false },
    { name: 'd_lantern_arch', pc: lanternArch(), mirror: false },
    { name: 'd_owl_totem', pc: owlTotem(), mirror: false },
  ];
}
