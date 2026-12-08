// ============================================================================
// Bestiario (3.19): fichas de todas las especies de enemigos y de los
// guardianes. Una especie se descubre al verla en pantalla; el motor avisa
// cada derrota con un evento `kill` y aquí se lleva la cuenta.
// ============================================================================

import type { BestiaryEntry, EnemyKind, EnemyView, GuardianKind, RealmView, SaveProgress } from './types';

export interface BeastInfo {
  kind: EnemyKind;
  name: string;
  /** Reinos donde vive (índices); el primero es su hogar */
  realms: number[];
  tip: string;
  /** No se puede derrotar (sólo se esquiva) */
  invincible?: boolean;
}

export interface GuardianInfo {
  kind: GuardianKind;
  name: string;
  realm: number;
  sprite: string;
  tip: string;
}

export const BEASTS: BeastInfo[] = [
  // R-1 Raíces Hondas
  { kind: 'mole', name: 'Topo', realms: [0], tip: 'Camina por la tierra y los túneles. Písalo o usa el taladro.' },
  { kind: 'beetle', name: 'Escarabajo', realms: [0, 7, 8, 10], tip: 'Avanza de lado a lado sin parar. Un buen pisotón lo detiene.' },
  { kind: 'bat', name: 'Murciélago', realms: [0, 4, 5, 6, 7, 8, 9, 10, 11, 12], tip: 'Cuelga en las cuevas y se lanza cuando pasas cerca. Vive en casi todos los reinos.' },
  { kind: 'chomper', name: 'Planta Mordisco', realms: [0], tip: 'No se mueve, pero escupe semillas. Acércate entre disparo y disparo.' },
  { kind: 'shade', name: 'Sombra Nocturna', realms: [0], tip: 'Sólo sale de noche. Si ves sus ojos en la oscuridad, prepárate para saltar.' },
  // R-2 Archipiélago Tinta
  { kind: 'eraser', name: 'Borrador de Tinta', realms: [1], tip: 'Patrulla las islas del archipiélago. Pisotón y listo.' },
  { kind: 'inkling', name: 'Saltarín de Tinta', realms: [1], tip: 'Brinca de pronto cuando te acercas: espera a que aterrice.' },
  { kind: 'gull', name: 'Gaviota', realms: [1], tip: 'Planea sobre el mar y baja en picada. Písala en el aire.' },
  { kind: 'ink_shark', name: 'Tiburón de Tinta', realms: [1], tip: 'Bajo la tinta sólo asoma su aleta; salta del mar para morderte.' },
  // R-3 Fosa Magnética
  { kind: 'crab', name: 'Cangrejo', realms: [2, 3, 7, 8, 9], tip: 'Embiste de lado cuando te ve. Salta sobre él en plena carrera.' },
  { kind: 'drone', name: 'Dron', realms: [2], tip: 'Vuela de patrulla por la fosa industrial.' },
  { kind: 'jelly', name: 'Medusa', realms: [2, 9], tip: 'Flota en el agua subiendo y bajando.' },
  { kind: 'puffer', name: 'Pez Globo', realms: [2], tip: 'Se infla con púas cuando te acercas: así no se pisa. Espera a que se desinfle.' },
  { kind: 'eel', name: 'Anguila Eléctrica', realms: [2], tip: 'Cargada de electricidad no se toca: písala cuando esté tranquila.' },
  { kind: 'turret', name: 'Torreta', realms: [2], tip: 'Dispara desde su base fija. Acércate entre disparo y disparo.' },
  // R-4 Cumbres del Trueno
  { kind: 'gargoyle', name: 'Gárgola', realms: [3], tip: 'Duerme hecha piedra y se lanza en picada cuando pasas.' },
  { kind: 'storm_cloud', name: 'Nube de Tormenta', realms: [3], tip: 'Flota sobre ti y suelta rayos. No te quedes debajo.' },
  { kind: 'hawk', name: 'Halcón', realms: [3], tip: 'Vuela alto y se lanza en picada hacia ti.' },
  // R-5 Relojería Eterna
  { kind: 'pendulum', name: 'Péndulo Cuchilla', realms: [4], tip: 'Ningún golpe lo rompe: detén el tiempo (X) para pasar.', invincible: true },
  { kind: 'windup', name: 'Soldadito de Cuerda', realms: [4], tip: 'Marcha rápido y se para a darse cuerda: ése es tu momento.' },
  { kind: 'cuckoo', name: 'Cucú', realms: [4], tip: 'Sale de su reloj y dispara engranajes.' },
  // R-6 Sinfonía Celeste
  { kind: 'note_hopper', name: 'Corchea Saltarina', realms: [5], tip: 'Brinca al compás de la música.' },
  { kind: 'cymbal', name: 'Platillos', realms: [5], tip: 'Flotan y chocan con una onda que duele. Aléjate cuando se junten.' },
  // R-7 Glaciar Aurora
  { kind: 'penguin', name: 'Pingüino', realms: [6], tip: 'Camina tranquilo y de pronto se lanza de panza por el hielo.' },
  { kind: 'snowman', name: 'Muñeco de Nieve', realms: [6], tip: 'Lanza bolas de nieve en arco.' },
  { kind: 'icicle', name: 'Carámbano', realms: [6], tip: 'Cuelga del techo y cae cuando pasas debajo.' },
  // R-8 Forja de Magma
  { kind: 'salamander', name: 'Salamandra', realms: [7], tip: 'Camina por la roca caliente y escupe bolas de magma.' },
  // R-9 Palacio de los Espejos
  { kind: 'mimic', name: 'Reflejo', realms: [8], tip: 'Tu sombra de cristal: cerca de ti copia tus pasos al revés.' },
  { kind: 'prism', name: 'Prisma Vigía', realms: [8], tip: 'Flota y dispara rayos de luz que tus espejos pueden desviar.' },
  // R-10 Laguna de Pompas
  { kind: 'urchin', name: 'Erizo de Espuma', realms: [9], tip: 'Sus púas no se pisan: atrápalo en una pompa (X).' },
  { kind: 'bubble_fish', name: 'Pez Pompero', realms: [9], tip: 'Sopla pompas que te encierran y te elevan.' },
  // R-11 Bosque de Faroles
  { kind: 'moth', name: 'Polilla Lunar', realms: [10], tip: 'Revolotea hacia tus faroles y los apaga.' },
  { kind: 'shadeling', name: 'Sombrío', realms: [10], tip: 'Pura sombra: sólo se le pisa si un farol o tu destello lo alumbra.' },
  // R-12 Jardín del Gigante
  { kind: 'ant', name: 'Hormiga Obrera', realms: [11], tip: 'Camina y acelera cuando te ve.' },
  { kind: 'ladybug', name: 'Mariquita', realms: [11], tip: 'Revolotea sobre su casa y se lanza en picada si pasas por debajo.' },
  { kind: 'snail', name: 'Caracol', realms: [11], tip: 'Su concha aguanta todo, salvo el pie de un gigante.' },
  // R-13 Observatorio Invertido
  { kind: 'selenite', name: 'Selenita', realms: [12], tip: 'Piedrita lunar que anda por los techos; una estrella fugaz (Y) la hace caer.' },
  { kind: 'orbiter', name: 'Orbitón', realms: [12], tip: 'Planetita que gira en órbita y te sigue un poco.' },
  { kind: 'meteorin', name: 'Meteorín', realms: [12], tip: 'Cada tanto invierte su gravedad: cae hacia arriba y anda por el techo.' },
  // R-14 Taller de Papel
  { kind: 'paper_crane', name: 'Grulla de Papel', realms: [13], tip: 'Flota quieta y se lanza en picada si pasas debajo.' },
  { kind: 'paper_frog', name: 'Rana de Papel', realms: [13], tip: 'Cada tanto da un salto hacia ti: espera a que aterrice.' },
  { kind: 'paper_plane', name: 'Avión de Papel', realms: [13], tip: 'Planea de lado a lado. Písalo en el aire.' },
  { kind: 'sand_fish', name: 'Pez de Arena', realms: [14], tip: 'Nada bajo la arena suelta y salta si pasas cerca. Cávale encima para sacarlo.' },
  { kind: 'roller_beetle', name: 'Escarabajo Rodador', realms: [14], tip: 'Se hace bola y rueda hacia ti. Después queda mareado: písalo.' },
  { kind: 'vulture', name: 'Buitre de las Dunas', realms: [14], tip: 'Vuela en círculos y suelta terrones que se vuelven arena.' },
  { kind: 'dream_sheep', name: 'Oveja Soñadora', realms: [15], tip: 'Da saltitos hacia ti. Dormida es una nube mullida donde pararse.' },
  { kind: 'nightmare', name: 'Pesadillo', realms: [15], tip: 'Se lanza en picada si pasas debajo. Dormido, su nube queda flotando.' },
  { kind: 'alarm_clock', name: 'Despertador Andante', realms: [15], tip: 'Cada tanto suena y despierta a los dormidos de alrededor.' },
  { kind: 'firecracker', name: 'Petardito', realms: [16], tip: 'Si te ve, enciende su mecha y corre hacia ti. Písalo antes de que explote.' },
  { kind: 'spark_sprite', name: 'Chispa Bailarina', realms: [16], tip: 'Revolotea y enciende las mechas que toca. Una chispa (X) la apaga.' },
  { kind: 'pinwheel', name: 'Molinete', realms: [16], tip: 'Girando no se pisa: espera a que se maree y salta encima.' },
  { kind: 'rail_runner', name: 'Correvías', realms: [17], tip: 'Va y viene por los rieles y da la vuelta al final de la vía. Písalo o arróllalo con la vagoneta.' },
  { kind: 'coal_imp', name: 'Carbonilla', realms: [17], tip: 'Un terrón con brasas por ojos que salta hacia ti cuando te acercas.' },
  { kind: 'smoke_puff', name: 'Humito', realms: [17], tip: 'Flota sobre las vías. Si lo pisas, te lanza muy alto como una caldera.' },
];

export const GUARDIANS: GuardianInfo[] = [
  { kind: 'king_mole', name: 'TOPO REY TALADRO', realm: 0, sprite: 'b_king_mole0', tip: 'Salta y provoca sismos.' },
  { kind: 'chroma_kraken', name: 'KRAKEN CROMÁTICO', realm: 1, sprite: 'b_kraken0', tip: 'Sólo le duele el color de su aura.' },
  { kind: 'magnet_leviathan', name: 'NÚCLEO LEVIATÁN', realm: 2, sprite: 'b_leviathan0', tip: 'Cambia de polaridad y dispara anillos.' },
  { kind: 'storm_titan', name: 'TITÁN DEL TRUENO', realm: 3, sprite: 'b_titan0', tip: 'Haz que su rayo caiga en un pararrayos para aturdirlo.' },
  { kind: 'clock_master', name: 'GRAN RELOJERO', realm: 4, sprite: 'b_clock_master0', tip: 'Detén el tiempo para que caiga al suelo.' },
  { kind: 'maestro', name: 'MAESTRO SINFÓNICO', realm: 5, sprite: 'b_maestro0', tip: 'Haz sonar las 3 campanas a la vez: un acorde perfecto lo aturde.' },
  { kind: 'yeti', name: 'YETI GLACIAL', realm: 6, sprite: 'b_yeti0', tip: 'Enciende los 3 braseros de su cueva a la vez.' },
  { kind: 'magma_colossus', name: 'COLOSO DE MAGMA', realm: 7, sprite: 'b_magma_colossus0', tip: 'Derríbalo con una Erupción mientras está en el aire.' },
  { kind: 'glass_harlequin', name: 'ARLEQUÍN DE CRISTAL', realm: 8, sprite: 'b_glass_harlequin0', tip: 'Devuélvele su propia luz con dos espejos.' },
  { kind: 'foam_whale', name: 'BALLENA DE ESPUMA', realm: 9, sprite: 'b_foam_whale0', tip: 'Písale el lomo cuando baja en picada.' },
  { kind: 'eclipse_owl', name: 'BÚHO ECLIPSE', realm: 10, sprite: 'b_eclipse_owl0', tip: 'Encandílalo con un farol o tu destello.' },
  { kind: 'armored_beetle', name: 'ESCARABAJO ACORAZADO', realm: 11, sprite: 'b_armored_beetle0', tip: 'Hazte gigante y frena su embestida.' },
  { kind: 'wandering_comet', name: 'COMETA ERRANTE', realm: 12, sprite: 'b_wandering_comet0', tip: 'Derríbalo con una estrella fugaz.' },
  { kind: 'paper_monarch', name: 'GRULLA MONARCA', realm: 13, sprite: 'b_paper_monarch0', tip: 'Pega una hoja en su camino: se estrella y cae arrugada.' },
  { kind: 'hourglass_scorpion', name: 'ESCORPIÓN DEL RELOJ', realm: 14, sprite: 'b_hourglass_scorpion0', tip: 'Échale arena al montículo cuando va bajo tierra: se atasca y sale aturdido.' },
  { kind: 'insomniac', name: 'EL INSOMNE', realm: 15, sprite: 'b_insomniac0', tip: 'Cántale una canción de cuna cuando bostece: se duerme y cae. Písalo o dale un susto.' },
  { kind: 'powder_phoenix', name: 'FÉNIX DE PÓLVORA', realm: 16, sprite: 'b_powder_phoenix0', tip: 'Enciende la mecha de la torre donde se posa: el mortero lo derriba.' },
  { kind: 'iron_express', name: 'EXPRESO DE HIERRO', realm: 17, sprite: 'b_iron_express0', tip: 'Pon la aguja en subida (X) justo antes de que pase: descarrila y le pisas la caldera.' },
];

const BY_KIND = new Map<string, BeastInfo>(BEASTS.map((b) => [b.kind, b]));

export function beastInfo(kind: string): BeastInfo | undefined {
  return BY_KIND.get(kind);
}

/** Sprite de la ficha (el primer cuadro, mirando a la derecha) */
export function beastSprite(kind: string): string {
  return `e_${kind}0`;
}

export function speciesSeen(prog: SaveProgress): number {
  const b = prog.bestiary ?? {};
  return BEASTS.filter((x) => b[x.kind]).length;
}

export function totalKills(prog: SaveProgress): number {
  let n = 0;
  for (const e of Object.values(prog.bestiary ?? {})) n += e.kills;
  return n;
}

/** ¿El enemigo se ve en pantalla? (la cámara más un pequeño margen) */
export function onScreen(w: RealmView, e: EnemyView, viewW: number, viewH: number): boolean {
  const x = e.x + e.w / 2 - w.cameraX;
  const y = e.y + e.h / 2 - w.cameraY;
  return x > -8 && x < viewW + 8 && y > -8 && y < viewH + 8;
}

/**
 * Suma especies vistas y derrotas al progreso. Devuelve el progreso nuevo (o
 * el mismo si nada cambió) y las especies descubiertas ahora.
 */
export function recordBestiary(
  prog: SaveProgress,
  seen: Iterable<string>,
  kills: ReadonlyArray<{ kind: string; golden: boolean }>
): { progress: SaveProgress; discovered: BeastInfo[] } {
  const prev = prog.bestiary ?? {};
  const next: Record<string, BestiaryEntry> = { ...prev };
  const discovered: BeastInfo[] = [];
  let changed = false;
  const touch = (kind: string): BestiaryEntry | null => {
    const info = BY_KIND.get(kind);
    if (!info) return null;
    changed = true;
    const cur = next[kind];
    if (!cur) {
      discovered.push(info);
      next[kind] = { kills: 0, golden: 0 };
    } else if (cur === prev[kind]) {
      next[kind] = { ...cur };
    }
    return next[kind];
  };
  for (const kind of seen) if (!next[kind]) touch(kind);
  for (const k of kills) {
    const e = touch(k.kind);
    if (!e) continue;
    e.kills++;
    if (k.golden) e.golden++;
  }
  if (!changed) return { progress: prog, discovered };
  return { progress: { ...prog, bestiary: next }, discovered };
}

/** Limpia el bestiario leído del almacenamiento */
export function sanitizeBestiary(raw: unknown): Record<string, BestiaryEntry> {
  const out: Record<string, BestiaryEntry> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [kind, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!BY_KIND.has(kind) || !v || typeof v !== 'object') continue;
    const o = v as Partial<BestiaryEntry>;
    const kills = typeof o.kills === 'number' && o.kills > 0 ? Math.floor(o.kills) : 0;
    const golden = typeof o.golden === 'number' && o.golden > 0 ? Math.min(kills, Math.floor(o.golden)) : 0;
    out[kind] = { kills, golden };
  }
  return out;
}
