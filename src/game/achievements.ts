// ============================================================================
// Logros: se evalúan en el cliente a partir de la vista del mundo y se guardan
// en el progreso. Los contadores acumulados suman sólo lo nuevo de cada sesión
// (así continuar una partida guardada no cuenta dos veces lo mismo).
// ============================================================================

import { BEASTS, onScreen, recordBestiary, speciesSeen, totalKills, type BeastInfo } from './bestiary';
import { realmMedal } from './medals';
import { fragmentsCollected } from './realmBridge';
import { REALM_COUNT, T, type PlayerStats, type RealmRecord, type RealmView, type SaveProgress } from './types';

export interface AchievementDef {
  id: string;
  title: string;
  desc: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'primer_cofre', title: '¡Un tesoro!', desc: 'Abre tu primer cofre' },
  { id: 'cazatesoros', title: 'Cazatesoros', desc: 'Abre 15 cofres' },
  { id: 'arquitecto', title: 'Arquitecto', desc: 'Construye 50 bloques' },
  { id: 'cliente', title: 'Cliente frecuente', desc: 'Compra 5 cosas en las tiendas' },
  { id: 'samaritano', title: 'Buen samaritano', desc: 'Completa una misión de un aldeano' },
  { id: 'heroe', title: 'Héroe del pueblo', desc: 'Completa 3 misiones de aldeanos' },
  { id: 'explorador', title: 'Explorador', desc: 'Explora el 50% de un reino' },
  { id: 'coleccionista', title: 'Coleccionista', desc: 'Junta las 5 reliquias de un reino' },
  { id: 'ojo_halcon', title: 'Ojo de halcón', desc: 'Descubre todos los secretos de un reino' },
  { id: 'imparable', title: 'Imparable', desc: 'Logra un combo x5' },
  { id: 'matagigantes', title: 'Matagigantes', desc: 'Derrota a un guardián' },
  { id: 'leyenda', title: 'Leyenda de los Reinos', desc: `Completa los ${REALM_COUNT} reinos` },
  { id: 'rico', title: 'Bolsillos llenos', desc: 'Ten 300 orbes a la vez' },
  { id: 'contrarreloj', title: 'Contrarreloj', desc: 'Supera un desafío de anillos' },
  { id: 'abismo', title: 'Hasta el fondo', desc: 'Toca el fondo de la Fosa Abisal' },
  { id: 'estrellas', title: 'Bajo las estrellas', desc: 'Explora Raíces Hondas de noche' },
  { id: 'fragmentos', title: 'Rompecabezas', desc: 'Reúne los 6 objetivos de un reino' },
  { id: 'sobreviviente', title: 'Corazón de hierro', desc: 'Llega a 10 corazones' },
  { id: 'pescador', title: 'Paciencia de pescador', desc: 'Pesca 10 peces' },
  { id: 'pez_dorado', title: '¡Pez dorado!', desc: 'Pesca un pez dorado' },
  { id: 'tarzan', title: 'Rey de la liana', desc: 'Usa el gancho 50 veces' },
  { id: 'cazaestrellas', title: 'Cazaestrellas', desc: 'Atrapa 20 estrellas fugaces' },
  { id: 'pararrayos', title: 'Domador de rayos', desc: 'Carga los 6 pararrayos de las Cumbres' },
  { id: 'cronos', title: 'Señor del tiempo', desc: 'Detén el tiempo 25 veces' },
  { id: 'eco', title: 'Equipo con mi eco', desc: 'Tu eco sostiene 5 compuertas' },
  { id: 'relojero', title: 'Tic-tac final', desc: 'Derrota al Gran Relojero' },
  { id: 'pianista', title: 'Pianista', desc: 'Toca 60 notas en el teclado gigante' },
  { id: 'campanero', title: 'Campanero', desc: 'Haz sonar las 6 campanas de la Sinfonía' },
  { id: 'maestro', title: '¡Bravo, maestro!', desc: 'Derrota al Maestro Sinfónico' },
  { id: 'rompehielos', title: 'Constructor de hielo', desc: 'Congela 80 casillas de agua' },
  { id: 'fogatero', title: 'Fogatero', desc: 'Enciende los 6 braseros del Glaciar' },
  { id: 'yeti', title: 'Cazador de leyendas', desc: 'Derrota al Yeti Glacial' },
  { id: 'volcan', title: 'Corazón volcánico', desc: 'Lanza 30 Erupciones en la Forja de Magma' },
  { id: 'derribo', title: 'Derribo de altura', desc: 'Derriba al Coloso de Magma en pleno salto' },
  { id: 'coloso', title: 'Forjador de leyendas', desc: 'Derrota al Coloso de Magma' },
  { id: 'otro_lado', title: 'Al otro lado', desc: 'Cruza un espejo del Palacio de los Espejos' },
  { id: 'azogue', title: 'Viajero del azogue', desc: 'Cruza 50 espejos' },
  { id: 'luz_devuelta', title: 'Luz devuelta', desc: 'Refleja 10 rayos enemigos por tus espejos' },
  { id: 'arlequin', title: 'Cristal trizado', desc: 'Derrota al Arlequín de Cristal' },
  { id: 'en_pompa', title: 'Pasajero de espuma', desc: 'Viaja montado en una pompa' },
  { id: 'atrapapompas', title: 'Atrapapompas', desc: 'Encierra 30 enemigos en pompas' },
  { id: 'plop', title: '¡Plop, plop!', desc: 'Revienta 10 pompas con un enemigo adentro en R-10' },
  { id: 'ballena', title: 'Lomo de espuma', desc: 'Derrota a la Ballena de Espuma' },
  { id: 'farolero', title: 'Farolero', desc: 'Lanza 40 faroles en el Bosque de Faroles' },
  { id: 'sin_sombras', title: 'Sin sombras', desc: 'Derrota 15 Sombríos alumbrándolos' },
  { id: 'puente_luz', title: 'Camino de luz', desc: 'Camina sobre un puente de luz encendido' },
  { id: 'buho', title: 'Fin del eclipse', desc: 'Derrota al Búho Eclipse' },
  { id: 'ratonera', title: 'Del tamaño de un ratón', desc: 'Cruza una ratonera siendo diminuto' },
  { id: 'migas', title: 'Sólo quedan migas', desc: 'Rompe 40 galletas gigantes' },
  { id: 'pisadas', title: 'Pisadas de gigante', desc: 'Aplasta 30 zarzas o bichos siendo gigante' },
  { id: 'escarabajo', title: 'Caparazón boca arriba', desc: 'Derrota al Escarabajo Acorazado' },
  { id: 'al_reves', title: 'El mundo al revés', desc: 'Camina por el techo con la gravedad invertida' },
  { id: 'volteretas', title: 'Volteretas estelares', desc: 'Voltea 25 enemigos con estrellas fugaces' },
  { id: 'meteoritos', title: 'Lluvia de meteoritos', desc: 'Rompe 15 rocas de meteorito con una caída fuerte' },
  { id: 'cometa', title: 'Cometa apagado', desc: 'Derrota al Cometa Errante' },
  { id: 'bolsillos', title: 'Bolsillos de papel', desc: 'Lleva 3 hojas de papel a la vez' },
  { id: 'tijeretazo', title: 'Tijeretazo', desc: 'Recorta 30 hojas de papel con las tijeras' },
  { id: 'origamista', title: 'Cazador de origamis', desc: 'Recorta 15 origamis con las tijeras' },
  { id: 'monarca', title: 'Origami desdoblado', desc: 'Derrota a la Grulla Monarca' },
  { id: 'saco_lleno', title: 'Saco lleno', desc: 'Lleva 5 puñados de arena a la vez' },
  { id: 'excavador', title: 'Excavador de dunas', desc: 'Cava 60 puñados de arena suelta con la pala' },
  { id: 'sepulturero', title: 'Bajo la arena', desc: 'Entierra 10 bichos vertiéndoles arena encima' },
  { id: 'escorpion', title: 'Reloj detenido', desc: 'Derrota al Escorpión del Reloj' },
  { id: 'cuenta_ovejas', title: 'Cuenta ovejas', desc: 'Duerme 25 bichos con la canción de cuna' },
  { id: 'despegue', title: 'Despegue onírico', desc: 'Sal volando 10 veces desde un bicho dormido' },
  { id: 'jardin_suenos', title: 'Jardín de sueños', desc: 'Vuelve flores 40 espinas de pesadilla' },
  { id: 'insomne', title: 'Dulces sueños', desc: 'Derrota a El Insomne' },
  { id: 'bala_humana', title: 'Bala de cañón humana', desc: 'Vuela 5 veces sobre un mortero' },
  { id: 'polvorin', title: 'Polvorín', desc: 'Revienta 40 cajas de pólvora' },
  { id: 'palmeras', title: 'Cielo de palmeras', desc: 'Lanza 30 cohetes' },
  { id: 'fenix', title: 'Fénix apagado', desc: 'Derrota al Fénix de Pólvora' },
  { id: 'cambio_de_via', title: 'Cambio de vía', desc: 'Salta 15 veces por una aguja en subida' },
  { id: 'carbonero', title: 'Carbonero', desc: 'Rompe 4 muros de carbón con la vagoneta' },
  { id: 'arrollador', title: '¡Paso, paso!', desc: 'Arrolla 10 bichos con la vagoneta' },
  { id: 'expreso', title: 'Fin de trayecto', desc: 'Derrota al Expreso de Hierro' },
  { id: 'prisma', title: 'Arcoíris imparable', desc: 'Arrolla 10 enemigos con la Estrella Prisma' },
  { id: 'fiebre_oro', title: 'Fiebre del oro', desc: 'Derrota 10 enemigos dorados' },
  { id: 'gladiador', title: 'Gladiador', desc: 'Supera un Desafío de Combate' },
  { id: 'veterano', title: 'Veterano de la arena', desc: 'Supera 10 Desafíos de Combate' },
  { id: 'topo', title: 'Topo imparable', desc: 'Rompe 150 bloques con el Super Taladro' },
  { id: 'buscavetas', title: 'Buscavetas', desc: 'Rompe 40 vetas en los reinos' },
  { id: 'joyero', title: 'Joyero', desc: 'Rompe 20 vetas de gemas' },
  { id: 'turbotaladro', title: 'Doble perforación', desc: 'Encuentra el Turbotaladro en una Cueva de Vetas' },
  { id: 'furia', title: 'Furia domada', desc: 'Gana la revancha furiosa de un guardián (toca su gong)' },
  { id: 'domador', title: 'Domador de furias', desc: 'Gana la revancha furiosa en 6 reinos' },
  { id: 'sin_miedo', title: 'Sin miedo a nada', desc: `Gana la revancha furiosa en los ${REALM_COUNT} reinos` },
  { id: 'naturalista', title: 'Naturalista', desc: 'Descubre 20 especies del Bestiario' },
  { id: 'enciclopedia', title: 'Enciclopedia viviente', desc: `Descubre las ${BEASTS.length} especies del Bestiario` },
  { id: 'gran_cazador', title: 'Gran cazador', desc: 'Derrota 500 enemigos (cuenta el Bestiario)' },
  { id: 'perfeccionista', title: 'Perfeccionista', desc: 'Gana la medalla de oro en un reino' },
  { id: 'leyenda_dorada', title: 'Leyenda dorada', desc: `Gana la medalla de oro en los ${REALM_COUNT} reinos` },
];

function popcount(n: number): number {
  let c = 0;
  while (n) {
    c += n & 1;
    n >>>= 1;
  }
  return c;
}

interface Snapshot {
  chests: number;
  blocks: number;
  buys: number;
  questDone: boolean;
  bossDown: boolean;
  rings: number;
  fish: number;
  goldenFish: number;
  stars: number;
  hooks: number;
  freezes: number;
  echoOpens: number;
  pianoNotes: number;
  frozen: number;
  eruptions: number;
  starKills: number;
  goldenKills: number;
  brawls: number;
  drills: number;
  veins: number;
  gems: number;
  warps: number;
  reflects: number;
  traps: number;
  rides: number;
  faroles: number;
  shades: number;
  cookies: number;
  crushes: number;
  flipped: number;
  meteors: number;
  papers: number;
  origami: number;
  sandDug: number;
  buried: number;
  sleeps: number;
  launches: number;
  powder: number;
  cannonLaunches: number;
  rockets: number;
  coal: number;
  switches: number;
}

/** R-11: ¿el jugador está parado sobre un puente de luz encendido? */
function onLight(w: RealmView): boolean {
  const p = w.player;
  const r = Math.floor((p.y + p.h + 2) / 32);
  for (const x of [p.x + 2, p.x + p.w - 2]) {
    const c = Math.floor(x / 32);
    if (c >= 0 && c < w.cols && r >= 0 && r < w.rows && w.tiles[r * w.cols + c] === T.LUMEN) return true;
  }
  return false;
}

/** R-12: ¿el jugador diminuto está dentro de una ratonera? */
function inMouseHole(w: RealmView): boolean {
  if (w.sizeState >= 0) return false;
  const p = w.player;
  const c = Math.floor((p.x + p.w / 2) / 32);
  const r = Math.floor((p.y + p.h / 2) / 32);
  return c >= 0 && c < w.cols && r >= 0 && r < w.rows && w.tiles[r * w.cols + c] === T.RATONERA;
}

function snap(w: RealmView): Snapshot {
  return {
    chests: w.chestsOpened,
    blocks: w.blocksPlaced,
    buys: w.npcs.reduce((a, n) => a + popcount(n.soldMask), 0),
    questDone: w.questState === 3,
    // 3.16: durante la revancha el guardián ya estaba vencido (no cuenta doble)
    bossDown: w.guardian?.defeated === true || w.fury,
    rings: w.trials.filter((t) => t.done).length,
    fish: w.fishCaught,
    goldenFish: w.goldenFish,
    stars: w.starsCaught,
    hooks: w.hooksUsed,
    freezes: w.freezesUsed,
    echoOpens: w.echoOpens,
    pianoNotes: w.pianoNotes,
    frozen: w.frozenMade,
    eruptions: w.eruptions,
    starKills: w.starKills,
    goldenKills: w.goldenKills,
    brawls: w.brawlWins,
    drills: w.drillBreaks,
    veins: w.veinsBroken,
    gems: w.gemsBroken,
    warps: w.warps,
    reflects: w.reflects,
    traps: w.traps,
    rides: w.rides,
    faroles: w.farolesThrown,
    shades: w.shadesLit,
    cookies: w.cookiesBroken ?? 0,
    crushes: w.giantCrushes ?? 0,
    flipped: w.enemiesFlipped ?? 0,
    meteors: w.meteorsBroken ?? 0,
    papers: w.papersCut ?? 0,
    origami: w.origamiCut ?? 0,
    sandDug: w.sandDug ?? 0,
    buried: w.sandBuried ?? 0,
    sleeps: w.dreamSleeps ?? 0,
    launches: w.dreamLaunches ?? 0,
    powder: w.powderBlown ?? 0,
    cannonLaunches: w.mortarLaunches ?? 0,
    rockets: w.rocketsFired ?? 0,
    coal: w.coalSmashed ?? 0,
    switches: w.switchJumps ?? 0,
  };
}

export class AchievementTracker {
  private base: Snapshot | null = null;
  private world: RealmView | null = null;
  /** 3.19: derrotas avisadas por el motor desde la última revisión */
  private kills: { kind: string; golden: boolean }[] = [];

  noteKill(kind: string, golden: boolean): void {
    if (this.kills.length < 500) this.kills.push({ kind, golden });
  }

  /** Llamar al iniciar/continuar un reino: fija la línea base de la sesión. */
  begin(w: RealmView): void {
    this.world = w;
    this.base = snap(w);
  }

  /**
   * Suma lo nuevo al progreso y devuelve los logros recién desbloqueados.
   * No muta `prog`: devuelve el progreso actualizado (o el mismo si no cambió).
   */
  update(
    w: RealmView,
    progIn: SaveProgress,
    viewW = 700,
    viewH = 360
  ): { progress: SaveProgress; unlocked: AchievementDef[]; medal: number | null; discovered: BeastInfo[] } {
    if (this.world !== w || !this.base) this.begin(w);
    const now = snap(w);
    const b = this.base!;
    // 3.19: Bestiario (especies en pantalla y derrotas avisadas por el motor)
    const seen = w.enemies.filter((e) => onScreen(w, e, viewW, viewH)).map((e) => e.kind);
    const bes = recordBestiary(progIn, seen, this.kills);
    this.kills = [];
    const prog = bes.progress;
    const discovered = bes.discovered;
    const stats: PlayerStats = { ...prog.stats };
    let changed = prog !== progIn;
    const add = (k: keyof PlayerStats, d: number) => {
      if (d > 0) {
        stats[k] += d;
        changed = true;
      }
    };
    add('chests', now.chests - b.chests);
    add('blocks', now.blocks - b.blocks);
    add('buys', now.buys - b.buys);
    add('rings', now.rings - b.rings);
    add('fish', now.fish - b.fish);
    add('goldenFish', now.goldenFish - b.goldenFish);
    add('stars', now.stars - b.stars);
    add('hooks', now.hooks - b.hooks);
    add('freezes', now.freezes - b.freezes);
    add('echoOpens', now.echoOpens - b.echoOpens);
    add('pianoNotes', now.pianoNotes - b.pianoNotes);
    add('frozen', now.frozen - b.frozen);
    add('eruptions', now.eruptions - b.eruptions);
    add('starKills', now.starKills - b.starKills);
    add('goldenKills', now.goldenKills - b.goldenKills);
    add('brawls', now.brawls - b.brawls);
    add('drills', now.drills - b.drills);
    add('veins', now.veins - b.veins);
    add('gems', now.gems - b.gems);
    add('warps', now.warps - b.warps);
    add('reflects', now.reflects - b.reflects);
    add('traps', now.traps - b.traps);
    add('rides', now.rides - b.rides);
    add('faroles', now.faroles - b.faroles);
    add('shades', now.shades - b.shades);
    add('cookies', now.cookies - b.cookies);
    add('crushes', now.crushes - b.crushes);
    add('flipped', now.flipped - b.flipped);
    add('meteors', now.meteors - b.meteors);
    add('papers', now.papers - b.papers);
    add('origami', now.origami - b.origami);
    add('sandDug', now.sandDug - b.sandDug);
    add('buried', now.buried - b.buried);
    add('sleeps', now.sleeps - b.sleeps);
    add('launches', now.launches - b.launches);
    add('powder', now.powder - b.powder);
    add('cannonLaunches', now.cannonLaunches - b.cannonLaunches);
    add('coal', now.coal - b.coal);
    add('switches', now.switches - b.switches);
    if (now.questDone && !b.questDone) add('quests', 1);
    if (now.bossDown && !b.bossDown) add('bosses', 1);
    this.base = now;

    // Medalla del reino: sólo sube
    let realms = prog.realms;
    let medalUp: number | null = null;
    const m = realmMedal(w);
    const prevRec: RealmRecord = prog.realms[w.levelIndex] ?? {
      cleared: false,
      bestScore: 0,
      bestTimeFrames: null,
      bestExploredPct: 0,
      bestRelics: 0,
      bestSecrets: 0,
      medal: 0,
    };
    if (m > (prevRec.medal ?? 0)) {
      realms = { ...prog.realms, [w.levelIndex]: { ...prevRec, medal: m } };
      medalUp = m;
      changed = true;
    }
    // 3.16: trofeo de furia del reino (revancha ganada)
    if (w.furyWins > 0 && !realms[w.levelIndex]?.fury) {
      realms = { ...realms, [w.levelIndex]: { ...prevRec, ...realms[w.levelIndex], fury: true } };
      changed = true;
    }
    const golds = Object.values(realms).filter((r) => (r?.medal ?? 0) >= 3).length;
    const furies = Object.values(realms).filter((r) => r?.fury === true).length;

    const have = new Set(prog.achievements);
    const unlocked: AchievementDef[] = [];
    const cleared = Object.values(prog.realms).filter((r) => r.cleared).length;
    const explored = w.explored.length ? (w.explored.reduce((a, v) => a + (v > 0 ? 1 : 0), 0) * 100) / w.explored.length : 0;
    const prow = (w.player.y + w.player.h / 2) / 32;
    const cond: Record<string, boolean> = {
      primer_cofre: stats.chests >= 1,
      cazatesoros: stats.chests >= 15,
      arquitecto: stats.blocks >= 50,
      cliente: stats.buys >= 5,
      samaritano: stats.quests >= 1,
      heroe: stats.quests >= 3,
      explorador: explored >= 50,
      coleccionista: w.relicsTotal > 0 && w.relics >= w.relicsTotal,
      ojo_halcon: w.secrets.length > 0 && w.secretsFound >= w.secrets.length,
      imparable: w.combo >= 5,
      matagigantes: stats.bosses >= 1,
      leyenda: cleared >= REALM_COUNT,
      rico: w.orbs >= 300,
      contrarreloj: stats.rings >= 1,
      abismo: w.realm === 'magnet' && prow >= 118,
      estrellas: w.realm === 'roots' && w.isNight,
      fragmentos: fragmentsCollected(w) >= w.fragmentsNeeded,
      sobreviviente: w.player.maxHp >= 10,
      pescador: stats.fish >= 10,
      pez_dorado: stats.goldenFish >= 1,
      tarzan: stats.hooks >= 50,
      cazaestrellas: stats.stars >= 20,
      pararrayos: w.realm === 'storm' && w.rods.length > 0 && w.rods.every((r) => r.arena || r.charged),
      cronos: stats.freezes >= 25,
      eco: stats.echoOpens >= 5,
      relojero: w.realm === 'clock' && w.guardian?.defeated === true,
      pianista: stats.pianoNotes >= 60,
      campanero: w.realm === 'music' && w.bellsTotal > 0 && w.bellsRung >= w.bellsTotal,
      maestro: w.realm === 'music' && w.guardian?.defeated === true,
      rompehielos: stats.frozen >= 80,
      fogatero: w.realm === 'ice' && w.bellsTotal > 0 && w.bellsRung >= w.bellsTotal,
      yeti: w.realm === 'ice' && w.guardian?.defeated === true,
      volcan: stats.eruptions >= 30,
      derribo: w.realm === 'volcano' && w.knockdowns >= 1,
      coloso: w.realm === 'volcano' && w.guardian?.defeated === true,
      otro_lado: stats.warps >= 1,
      azogue: stats.warps >= 50,
      luz_devuelta: stats.reflects >= 10,
      en_pompa: stats.rides >= 1,
      atrapapompas: stats.traps >= 30,
      plop: w.realm === 'bubble' && w.pops >= 10,
      ballena: w.realm === 'bubble' && w.guardian?.defeated === true,
      farolero: stats.faroles >= 40,
      sin_sombras: stats.shades >= 15,
      puente_luz: w.realm === 'lantern' && w.player.onGround && onLight(w),
      buho: w.realm === 'lantern' && w.guardian?.defeated === true,
      ratonera: w.realm === 'garden' && inMouseHole(w),
      migas: stats.cookies >= 40,
      pisadas: stats.crushes >= 30,
      escarabajo: w.realm === 'garden' && w.guardian?.defeated === true,
      al_reves: w.realm === 'observatory' && w.gravInv && w.player.onGround && Math.abs(w.player.vx) > 1,
      volteretas: stats.flipped >= 25,
      meteoritos: stats.meteors >= 15,
      cometa: w.realm === 'observatory' && w.guardian?.defeated === true,
      bolsillos: w.realm === 'workshop' && w.paperCarry >= 3,
      tijeretazo: stats.papers >= 30,
      origamista: stats.origami >= 15,
      monarca: w.realm === 'workshop' && w.guardian?.defeated === true,
      saco_lleno: w.realm === 'dunes' && w.sandCarry >= 5,
      excavador: stats.sandDug >= 60,
      sepulturero: stats.buried >= 10,
      escorpion: w.realm === 'dunes' && w.guardian?.defeated === true,
      cuenta_ovejas: stats.sleeps >= 25,
      despegue: stats.launches >= 10,
      jardin_suenos: w.realm === 'dreams' && w.dreamFlowers >= 40,
      insomne: w.realm === 'dreams' && w.guardian?.defeated === true,
      bala_humana: stats.cannonLaunches >= 5,
      polvorin: stats.powder >= 40,
      palmeras: w.realm === 'fireworks' && w.rocketsFired >= 30,
      fenix: w.realm === 'fireworks' && w.guardian?.defeated === true,
      cambio_de_via: stats.switches >= 15,
      carbonero: stats.coal >= 4,
      arrollador: w.realm === 'railway' && w.cartRams >= 10,
      expreso: w.realm === 'railway' && w.guardian?.defeated === true,
      arlequin: w.realm === 'mirror' && w.guardian?.defeated === true,
      prisma: stats.starKills >= 10,
      fiebre_oro: stats.goldenKills >= 10,
      gladiador: stats.brawls >= 1,
      veterano: stats.brawls >= 10,
      topo: stats.drills >= 150,
      buscavetas: stats.veins >= 40,
      joyero: stats.gems >= 20,
      turbotaladro: w.upgrades.turboDrill,
      furia: furies >= 1,
      domador: furies >= 6,
      sin_miedo: furies >= REALM_COUNT,
      naturalista: speciesSeen(prog) >= 20,
      enciclopedia: speciesSeen(prog) >= BEASTS.length,
      gran_cazador: totalKills(prog) >= 500,
      perfeccionista: golds >= 1,
      leyenda_dorada: golds >= REALM_COUNT,
    };
    for (const a of ACHIEVEMENTS) {
      if (!have.has(a.id) && cond[a.id]) unlocked.push(a);
    }
    if (!changed && unlocked.length === 0) return { progress: prog, unlocked, medal: null, discovered };
    return {
      progress: { ...prog, realms, stats, achievements: [...prog.achievements, ...unlocked.map((a) => a.id)] },
      unlocked,
      medal: medalUp,
      discovered,
    };
  }
}
