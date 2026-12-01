// ============================================================================
// REINOS ABIERTOS 2.0 (Rust Native) - Generador de los 3 Reinos Abiertos
// ============================================================================

use crate::types::*;

struct Rng(u32);

impl Rng {
    fn new(seed: u32) -> Self {
        Self(seed.max(1))
    }

    fn next_f32(&mut self) -> f32 {
        self.0 = self.0.wrapping_add(0x6D2B_79F5);
        let mut t = self.0;
        t = (t ^ (t >> 15)).wrapping_mul(t | 1);
        t ^= t.wrapping_add((t ^ (t >> 7)).wrapping_mul(t | 61));
        ((t ^ (t >> 14)) as f32) / 4294967296.0
    }
}

struct Grid {
    cols: usize,
    rows: usize,
    tiles: Vec<u8>,
}

impl Grid {
    fn new(cols: usize, rows: usize) -> Self {
        Self {
            cols,
            rows,
            tiles: vec![tile::AIR; cols * rows],
        }
    }

    fn get(&self, c: i32, r: i32) -> u8 {
        if c < 0 || r < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return tile::BEDROCK;
        }
        self.tiles[r as usize * self.cols + c as usize]
    }

    fn set(&mut self, c: i32, r: i32, t: u8) {
        if c < 0 || r < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return;
        }
        let idx = r as usize * self.cols + c as usize;
        if self.tiles[idx] == tile::BEDROCK && t != tile::BEDROCK {
            if c <= 1 || c >= self.cols as i32 - 2 || r >= self.rows as i32 - 2 {
                return;
            }
        }
        self.tiles[idx] = t;
    }

    fn rect(&mut self, c0: i32, r0: i32, w: i32, h: i32, t: u8) {
        for r in r0..(r0 + h) {
            for c in c0..(c0 + w) {
                self.set(c, r, t);
            }
        }
    }

    fn ellipse(&mut self, cx: f32, cy: f32, rx: f32, ry: f32, t: u8) {
        let r0 = (cy - ry).floor() as i32;
        let r1 = (cy + ry).ceil() as i32;
        let c0 = (cx - rx).floor() as i32;
        let c1 = (cx + rx).ceil() as i32;
        for r in r0..=r1 {
            for c in c0..=c1 {
                let dx = (c as f32 - cx) / rx;
                let dy = (r as f32 - cy) / ry;
                if dx * dx + dy * dy <= 1.0 {
                    self.set(c, r, t);
                }
            }
        }
    }
}

fn empty_world(realm: RealmId, level_index: usize, cols: usize, rows: usize) -> RealmWorld {
    let ec = cols.div_ceil(EXPLORE_CELL);
    let er = rows.div_ceil(EXPLORE_CELL);
    RealmWorld {
        realm,
        level_index,
        cols,
        rows,
        tiles: vec![tile::AIR; cols * rows],
        paint: vec![paint::NONE; cols * rows],
        tile_damage: vec![0; cols * rows],
        explored: vec![0; ec * er],
        explored_cols: ec,
        explored_rows: er,
        tile_version: 0,
        explored_version: 0,
        player: Player {
            x: 0.0,
            y: 0.0,
            w: 20.0,
            h: 28.0,
            vx: 0.0,
            vy: 0.0,
            facing: 1.0,
            on_ground: false,
            coyote: 0,
            jump_buffer: 0,
            air_jumps: 0,
            jump_rising: false,
            hp: 6,
            max_hp: 6,
            invuln: 60,
            climbing: false,
            swimming: false,
            gliding: false,
            stuck: StuckState::None,
            magnet_cling: false,
            oxygen: 1200,
            max_oxygen: 1200,
            polarity: 1,
            polarity_cooldown: 0,
            paint_color: paint::BLUE,
            seeds: 5,
            tool_cooldown: 0,
            drilling: 0,
            dash_timer: 0,
            dash_cooldown: 0,
            slamming: false,
            anim: 0,
            last_safe_x: 0.0,
            last_safe_y: 0.0,
            death_timer: 0,
        },
        upgrades: Upgrades::default(),
        enemies: Vec::new(),
        guardian: None,
        pickups: Vec::new(),
        fragments: Vec::new(),
        fragments_needed: 6,
        relics_total: 3,
        relics_collected: 0,
        shrines: Vec::new(),
        beacons: Vec::new(),
        zones: Vec::new(),
        sunflowers: Vec::new(),
        projectiles: Vec::new(),
        particles: Vec::new(),
        float_texts: Vec::new(),
        portal_x: 0.0,
        portal_y: 0.0,
        portal_open: false,
        respawn_shrine: 0,
        orbs: 0,
        score: 0,
        clock: 0,
        day_length: 4200,
        has_day_night: false,
        is_night: false,
        camera_x: 0.0,
        camera_y: 0.0,
        shake: 0.0,
        frame: 0,
        hint: String::new(),
        hint_timer: 300,
        cleared: false,
        clear_timer: 0,
        request_next: false,
        prev_jump: false,
        prev_fire: false,
        prev_spin: false,
        prev_up: false,
        prev_run: false,
        next_id: 1,
        deaths: 0,
        return_hold: 0,
        backdrop_row: Vec::new(),
        dirty_tiles: Vec::new(),
        dirty_paint: Vec::new(),
        dirty_explore: Vec::new(),
    }
}

fn add_enemy(w: &mut RealmWorld, kind: EnemyKind, cx: f32, foot_y: f32, dir: f32) {
    let (ew, eh, hp) = kind.stats();
    let x = cx - ew * 0.5;
    let y = foot_y - eh;
    let id = w.next_id;
    w.next_id += 1;
    w.enemies.push(Enemy {
        id,
        kind,
        x,
        y,
        w: ew,
        h: eh,
        vx: 0.0,
        vy: 0.0,
        hp,
        alive: true,
        dir,
        home_x: x,
        home_y: y,
        tick: (cx as u32) % 97,
        hurt_timer: 0,
        night_only: kind == EnemyKind::Shade,
    });
}

fn add_pickup(w: &mut RealmWorld, kind: PickupKind, tile_c: i32, tile_r: i32, respawn: i32) {
    let id = w.next_id;
    w.next_id += 1;
    w.pickups.push(Pickup {
        id,
        kind,
        x: tile_c as f32 * TS + TS * 0.5,
        y: tile_r as f32 * TS + TS * 0.5,
        taken: false,
        respawn,
        respawn_timer: 0,
        bob: (tile_c * 7 + tile_r * 13) % 60,
    });
}

fn add_fragment(w: &mut RealmWorld, tile_c: i32, tile_r: i32, hint: &'static str) {
    let id = w.next_id;
    w.next_id += 1;
    w.fragments.push(Fragment {
        id,
        x: tile_c as f32 * TS + TS * 0.5,
        y: tile_r as f32 * TS + TS * 0.5,
        taken: false,
        hint,
    });
}

fn add_shrine(w: &mut RealmWorld, g: &mut Grid, tile_c: i32, foot_row: i32, name: &'static str) {
    let ft = g.get(tile_c, foot_row);
    let solid_floor = if ft != tile::AIR && ft != tile::WATER && ft != tile::VINE {
        if ft == tile::CLOUD { tile::ROCK } else { ft }
    } else {
        tile::STONE
    };
    for c in (tile_c - 2)..=(tile_c + 2) {
        g.set(c, foot_row, solid_floor);
        for r in (foot_row - 3)..foot_row {
            if g.get(c, r) != tile::WATER {
                g.set(c, r, tile::AIR);
            }
        }
    }
    let id = w.shrines.len();
    w.shrines.push(Shrine {
        id,
        x: tile_c as f32 * TS + TS * 0.5,
        y: foot_row as f32 * TS,
        active: id == 0,
        name,
    });
}

fn orb_arc(w: &mut RealmWorld, c0: i32, r0: i32, count: i32, dc: i32, dr: i32) {
    for i in 0..count {
        add_pickup(w, PickupKind::Orb, c0 + i * dc, r0 + i * dr, 0);
    }
}

fn place_player_at_shrine(w: &mut RealmWorld, shrine_idx: usize) {
    let s = &w.shrines[shrine_idx];
    w.player.x = s.x - w.player.w * 0.5 + 22.0;
    w.player.y = s.y - w.player.h;
    w.player.last_safe_x = w.player.x;
    w.player.last_safe_y = w.player.y;
    w.respawn_shrine = shrine_idx;
}

// ----------------------------------------------------------------------------
// R-1: RAÍCES HONDAS (240 x 80)
// ----------------------------------------------------------------------------
fn build_roots() -> RealmWorld {
    let cols = 240;
    let rows = 80;
    let mut w = empty_world(RealmId::Roots, 0, cols, rows);
    w.has_day_night = true;
    w.day_length = 4200;
    w.clock = 200;
    w.hint = "Excava con X, planta enredaderas con Y, Dash con B • Reúne 6 fragmentos y vence al Topo Rey".to_string();

    let mut g = Grid::new(cols, rows);
    let mut rng = Rng::new(104729);
    let mut surface_row = vec![0i16; cols];

    // Terreno base excavable + subsuelo con veta de mineral y piedra
    for c in 0..(cols as i32) {
        let cf = c as f32;
        let surf = (30.0 + (cf * 0.04).sin() * 3.0 + (cf * 0.11).cos() * 2.0 + (cf * 0.015).sin() * 2.0).round() as i32;
        let surf = surf.clamp(22, 38);
        surface_row[c as usize] = surf as i16;
        for r in surf..(rows as i32) {
            if r >= rows as i32 - 2 || c <= 1 || c >= cols as i32 - 2 {
                g.set(c, r, tile::BEDROCK);
            } else if r == surf {
                g.set(c, r, tile::GRASS);
            } else if r < surf + 7 {
                g.set(c, r, tile::DIRT);
            } else {
                let n = rng.next_f32();
                if n < 0.08 {
                    g.set(c, r, tile::ORE);
                } else if r > 56 && n < 0.24 {
                    g.set(c, r, tile::STONE);
                } else {
                    g.set(c, r, tile::DIRT);
                }
            }
        }
    }

    // Cuevas naturales excavadas y cámaras cristalinas
    let caves: [(f32, f32, f32, f32); 9] = [
        (36.0, 44.0, 12.0, 4.5),
        (78.0, 48.0, 15.0, 5.5),
        (124.0, 42.0, 14.0, 5.0),
        (168.0, 49.0, 16.0, 5.5),
        (206.0, 43.0, 12.0, 4.5),
        (56.0, 65.0, 18.0, 6.0),
        (114.0, 67.0, 22.0, 6.0),
        (180.0, 66.0, 18.0, 6.0),
        (134.0, 56.0, 10.0, 3.8),
    ];
    for (cx, cy, rx, ry) in caves {
        g.ellipse(cx, cy, rx, ry, tile::AIR);
        // Suelo firme dentro de cada cueva para caminar
        g.rect((cx - rx * 0.7) as i32, (cy + ry * 0.5) as i32, (rx * 1.4) as i32, 1, tile::DIRT);
    }

    // Cámara blindada de piedra (requiere Taladro de Diamante)
    g.rect(170, 61, 18, 12, tile::STONE);
    g.rect(173, 64, 12, 6, tile::AIR);
    for c in 174..=183 {
        g.set(c, 69, tile::CRYSTAL);
    }

    // Árbol Gigante en col 115..123 + copa alta con enredaderas
    g.rect(116, 11, 5, 22, tile::ROOT);
    g.rect(108, 10, 22, 2, tile::GRASS);
    g.rect(111, 7, 16, 2, tile::GRASS);
    for r in 12..30 {
        g.set(115, r, tile::VINE);
        g.set(121, r, tile::VINE);
    }

    // Plataformas de Luciérnagas nocturnas hacia las alturas
    for i in 0..8 {
        g.rect(24 + i * 9, 20 - (i % 4) * 3, 5, 1, tile::NIGHT_PLAT);
    }
    for i in 0..7 {
        g.rect(148 + i * 9, 21 - (i % 3) * 3, 5, 1, tile::NIGHT_PLAT);
    }

    // Girasoles impulsores en la superficie
    for c in [32, 68, 102, 140, 188, 214] {
        let sr = surface_row[c as usize] as i32;
        g.rect(c - 1, sr - 2, 3, 2, tile::AIR);
        g.set(c, sr, tile::GRASS);
        let id = w.next_id;
        w.next_id += 1;
        w.sunflowers.push(Sunflower {
            id,
            x: c as f32 * TS + TS * 0.5,
            y: sr as f32 * TS,
        });
    }

    // Explanada del Portal y Santuario Central (cols 88..100)
    let center_r = surface_row[94] as i32;
    g.rect(86, center_r - 5, 18, 5, tile::AIR);
    g.rect(86, center_r, 18, 2, tile::STONE);

    // 6 Santuarios distribuidos por todo el reino
    add_shrine(&mut w, &mut g, 94, center_r, "ALTAR CENTRAL");
    add_shrine(&mut w, &mut g, 24, surface_row[24] as i32, "PRADERA OESTE");
    add_shrine(&mut w, &mut g, 212, surface_row[212] as i32, "BOSQUE ESTE");
    add_shrine(&mut w, &mut g, 56, 68, "GRUTA PROFUNDA");
    add_shrine(&mut w, &mut g, 118, 7, "COPA DEL ÁRBOL");
    add_shrine(&mut w, &mut g, 198, 68, "FONDO CRISTAL");

    // 2 Mejoras Permanentes
    add_pickup(&mut w, PickupKind::UpDoubleJump, 78, 49, 0);
    add_pickup(&mut w, PickupKind::UpDiamondDrill, 58, 66, 0);

    // 6 Fragmentos + 3 Reliquias Doradas opcionales
    add_fragment(&mut w, 36, 44, "Cueva Oeste");
    add_fragment(&mut w, 124, 42, "Caverna Central");
    add_fragment(&mut w, 179, 67, "Cámara de Piedra");
    add_fragment(&mut w, 119, 5, "Cima del Árbol Gigante");
    add_fragment(&mut w, 80, 12, "Puente de Luciérnagas");
    add_fragment(&mut w, 206, 43, "Hondonada Este");

    add_pickup(&mut w, PickupKind::Relic, 28, 12, 0);
    add_pickup(&mut w, PickupKind::Relic, 114, 67, 0);
    add_pickup(&mut w, PickupKind::Relic, 196, 13, 0);

    // Semillas, Corazones y Orbes
    for c in [45, 92, 136, 168, 205] {
        let sr = surface_row[c as usize] as i32;
        add_pickup(&mut w, PickupKind::Seed, c, sr - 1, 240);
        add_pickup(&mut w, PickupKind::Heart, c + 3, sr - 1, 360);
    }
    orb_arc(&mut w, 40, surface_row[40] as i32 - 2, 5, 2, 0);
    orb_arc(&mut w, 108, 65, 6, 2, 0);
    orb_arc(&mut w, 152, 18, 5, 3, -1);

    // Enemigos (Topos en superficie/cuevas y Sombras nocturnas)
    for c in [48, 76, 108, 144, 168, 204] {
        let sr = surface_row[c as usize] as i32;
        add_enemy(&mut w, EnemyKind::Mole, c as f32 * TS, sr as f32 * TS, 1.0);
    }
    for (c, r) in [(54, 68), (116, 70), (164, 51)] {
        add_enemy(&mut w, EnemyKind::Mole, c as f32 * TS, r as f32 * TS, -1.0);
    }
    for (c, r) in [(62, 22), (104, 18), (154, 20), (196, 20)] {
        add_enemy(&mut w, EnemyKind::Shade, c as f32 * TS, r as f32 * TS, 1.0);
    }

    // Guardián del Reino: TOPO REY TALADRO (despierta junto al Altar Central al reunir los 6 fragmentos!)
    w.guardian = Some(Guardian {
        kind: GuardianKind::KingMole,
        name: "TOPO REY TALADRO",
        x: 90.0 * TS,
        y: (center_r as f32 * TS) - 44.0,
        w: 44.0,
        h: 44.0,
        vx: 1.6,
        vy: 0.0,
        hp: 10,
        max_hp: 10,
        active: false,
        defeated: false,
        phase: 1,
        state_timer: 0,
        hurt_timer: 0,
        polarity: 1,
        needed_color: paint::NONE,
        home_x: 94.0 * TS,
        home_y: (center_r as f32 * TS) - 44.0,
    });

    // Portal sobre el Altar Central
    w.portal_x = w.shrines[0].x;
    w.portal_y = w.shrines[0].y;

    w.tiles = g.tiles;
    w.backdrop_row = surface_row;
    place_player_at_shrine(&mut w, 0);
    w
}

// ----------------------------------------------------------------------------
// R-2: ARCHIPIÉLAGO TINTA (260 x 70)
// ----------------------------------------------------------------------------
fn build_ink() -> RealmWorld {
    let cols = 260;
    let rows = 70;
    let mut w = empty_world(RealmId::Ink, 1, cols, rows);
    w.hint = "X dispara pintura, Y cambia color (Azul rebota, Naranja turbo, Verde pega) • Enciende 6 Faros y vence al Kraken".to_string();

    let mut g = Grid::new(cols, rows);
    // Bordes y mar de tinta abajo
    for c in 0..(cols as i32) {
        g.set(c, rows as i32 - 1, tile::BEDROCK);
        g.set(c, rows as i32 - 2, tile::INK_SEA);
        g.set(c, rows as i32 - 3, tile::INK_SEA);
    }
    for r in 0..(rows as i32) {
        g.set(0, r, tile::BEDROCK);
        g.set(cols as i32 - 1, r, tile::BEDROCK);
    }

    // Islas flotantes principales
    let islands: [(i32, i32, i32, i32); 12] = [
        (10, 48, 20, 5),
        (36, 44, 16, 4),
        (58, 39, 18, 4),
        (82, 46, 20, 5),
        (114, 40, 26, 6), // Isla Central Arena
        (148, 45, 18, 4),
        (172, 38, 18, 4),
        (196, 44, 20, 5),
        (222, 38, 22, 5),
        (46, 22, 18, 3),  // Islas Altas
        (124, 18, 24, 4),
        (188, 20, 18, 3),
    ];
    for (c, r, width, h) in islands {
        g.rect(c, r, width, h, tile::ROCK);
        g.rect(c - 1, r, width + 2, 1, tile::PLANK);
    }

    // Torres verticales para trepar con Tinta Verde
    g.rect(76, 18, 3, 24, tile::ROCK);
    g.rect(164, 16, 3, 24, tile::ROCK);
    g.rect(112, 16, 2, 24, tile::ROCK);

    // Nubes y puentes de pintura pre-pintados como tutorial interactivo
    for i in 0..5 {
        g.rect(32 + i * 10, 31 - (i % 2) * 3, 5, 1, tile::CLOUD);
    }
    for c in 22..=26 {
        w.paint[48 * cols + c] = paint::BLUE;
    }
    for c in 40..=48 {
        w.paint[44 * cols + c] = paint::ORANGE;
    }

    // Corrientes ascendentes para planear (mantener A en el aire)
    for (c, r, width, h) in [(66, 20, 6, 22), (104, 18, 6, 24), (156, 18, 6, 26), (210, 18, 6, 24)] {
        w.zones.push(Zone {
            x: c as f32 * TS,
            y: r as f32 * TS,
            w: width as f32 * TS,
            h: h as f32 * TS,
            kind: ZoneKind::Updraft,
            force: 0.72,
        });
    }

    // 5 Santuarios
    add_shrine(&mut w, &mut g, 18, 48, "MUELLE OESTE");
    add_shrine(&mut w, &mut g, 66, 39, "MIRADOR DEL VIENTO");
    add_shrine(&mut w, &mut g, 126, 40, "ISLA CENTRAL");
    add_shrine(&mut w, &mut g, 134, 18, "ATALAYA ALTA");
    add_shrine(&mut w, &mut g, 230, 38, "ARCHIPIÉLAGO ESTE");

    // 2 Mejoras de Tinta
    add_pickup(&mut w, PickupKind::UpPaintOrange, 48, 42, 0);
    add_pickup(&mut w, PickupKind::UpPaintGreen, 90, 44, 0);

    // 6 Faros Cromáticos (encender disparando pintura del color correcto)
    let beacon_defs: [(i32, i32, u8); 6] = [
        (28, 46, paint::BLUE),
        (54, 20, paint::BLUE),
        (92, 44, paint::ORANGE),
        (178, 36, paint::ORANGE),
        (132, 16, paint::GREEN),
        (234, 36, paint::GREEN),
    ];
    for (bc, br, color) in beacon_defs {
        let id = w.next_id;
        w.next_id += 1;
        w.beacons.push(Beacon {
            id,
            x: bc as f32 * TS + TS * 0.5,
            y: br as f32 * TS,
            color,
            lit: false,
        });
    }

    // 3 Reliquias Doradas opcionales
    add_pickup(&mut w, PickupKind::Relic, 74, 16, 0);
    add_pickup(&mut w, PickupKind::Relic, 162, 14, 0);
    add_pickup(&mut w, PickupKind::Relic, 196, 18, 0);

    // Orbes y corazones
    orb_arc(&mut w, 38, 41, 6, 2, 0);
    orb_arc(&mut w, 118, 36, 6, 2, 0);
    add_pickup(&mut w, PickupKind::Heart, 122, 39, 320);
    add_pickup(&mut w, PickupKind::Heart, 198, 43, 320);

    // Enemigos: Gaviotas y Borradores de pintura
    for c in [44, 62, 88, 152, 180, 204, 228] {
        add_enemy(&mut w, EnemyKind::Eraser, c as f32 * TS, 36.0 * TS, 1.0);
    }
    for (c, r) in [(52, 26), (96, 28), (144, 24), (192, 28)] {
        add_enemy(&mut w, EnemyKind::Gull, c as f32 * TS, r as f32 * TS, -1.0);
    }

    // Guardián del Reino: KRAKEN CROMÁTICO
    w.guardian = Some(Guardian {
        kind: GuardianKind::ChromaKraken,
        name: "KRAKEN CROMÁTICO",
        x: 126.0 * TS,
        y: 31.0 * TS,
        w: 50.0,
        h: 46.0,
        vx: 1.8,
        vy: 0.4,
        hp: 12,
        max_hp: 12,
        active: false,
        defeated: false,
        phase: 1,
        state_timer: 0,
        hurt_timer: 0,
        polarity: 1,
        needed_color: paint::BLUE,
        home_x: 126.0 * TS,
        home_y: 32.0 * TS,
    });

    w.portal_x = w.shrines[0].x;
    w.portal_y = w.shrines[0].y;
    w.tiles = g.tiles;
    place_player_at_shrine(&mut w, 0);
    w
}

// ----------------------------------------------------------------------------
// R-3: FOSA MAGNÉTICA (240 x 90)
// ----------------------------------------------------------------------------
fn build_magnet() -> RealmWorld {
    let cols = 240;
    let rows = 90;
    let mut w = empty_world(RealmId::Magnet, 2, cols, rows);
    w.hint = "Y cambia polaridad (opuestos atraen, iguales lanzan), X pulso EMP, ▼ sismo • Reúne 6 fragmentos y derrota al Leviatán".to_string();

    let mut g = Grid::new(cols, rows);
    // Paredes y fondo sólido de la Fosa
    for r in 0..(rows as i32) {
        g.set(0, r, tile::BEDROCK);
        g.set(cols as i32 - 1, r, tile::BEDROCK);
    }
    for c in 0..(cols as i32) {
        g.set(c, rows as i32 - 1, tile::BEDROCK);
        g.set(c, rows as i32 - 2, tile::STONE);
    }

    // Plataformas industriales de superficie (rows 28..34)
    g.rect(8, 30, 30, 4, tile::METAL);
    g.rect(50, 26, 26, 3, tile::METAL);
    g.rect(92, 24, 30, 3, tile::METAL);
    g.rect(140, 26, 28, 3, tile::METAL);
    g.rect(186, 28, 36, 4, tile::METAL);

    // Imanes rojos y azules aéreos para volar/columpiarse por la bóveda superior
    for i in 0..8 {
        let mc = 36 + i * 22;
        let mr = 14 + (i % 3) * 3;
        g.rect(mc, mr, 4, 2, if i % 2 == 0 { tile::MAGNET_RED } else { tile::MAGNET_BLUE });
    }
    // Pista magnética inferior en la mitad
    for c in 76..=88 {
        g.set(c, 36, if c % 2 == 0 { tile::MAGNET_RED } else { tile::MAGNET_BLUE });
    }

    // Mar Abisal y Fosa Submarina (rows 46..87)
    for r in 46..(rows as i32 - 2) {
        for c in 2..(cols as i32 - 2) {
            g.set(c, r, tile::WATER);
        }
    }
    // Estructuras de coral, plataformas sumergidas y cámaras abisales
    g.rect(18, 56, 24, 3, tile::CORAL);
    g.rect(62, 64, 28, 3, tile::CORAL);
    g.rect(104, 72, 34, 4, tile::METAL); // Arena profunda del Leviatán
    g.rect(152, 62, 26, 3, tile::CORAL);
    g.rect(192, 54, 24, 3, tile::CORAL);
    g.rect(108, 48, 22, 2, tile::PLANK);

    // Columnas de Burbujas (recargan oxígeno al bucear)
    for c in [26, 70, 118, 162, 202] {
        w.zones.push(Zone {
            x: c as f32 * TS,
            y: 46.0 * TS,
            w: 3.0 * TS,
            h: 36.0 * TS,
            kind: ZoneKind::Bubbles,
            force: 0.45,
        });
    }

    // 5 Santuarios
    add_shrine(&mut w, &mut g, 16, 30, "CUBIERTA OESTE");
    add_shrine(&mut w, &mut g, 106, 24, "PASARELA MAGNÉTICA");
    add_shrine(&mut w, &mut g, 204, 28, "MUELLE DE ACERO");
    add_shrine(&mut w, &mut g, 28, 56, "ARRECIFE ALTO");
    add_shrine(&mut w, &mut g, 118, 72, "FOSA ABISAL");

    // 2 Mejoras
    add_pickup(&mut w, PickupKind::UpMagnetBoots, 62, 24, 0);
    add_pickup(&mut w, PickupKind::UpOxygen, 74, 62, 0);

    // 6 Fragmentos + 3 Reliquias Doradas
    add_fragment(&mut w, 38, 12, "Imán Alfa");
    add_fragment(&mut w, 104, 12, "Bóveda Magnética");
    add_fragment(&mut w, 170, 15, "Torres de Acero");
    add_fragment(&mut w, 30, 54, "Gruta Coralina");
    add_fragment(&mut w, 166, 60, "Trinchera Este");
    add_fragment(&mut w, 120, 82, "Fondo Abisal");

    add_pickup(&mut w, PickupKind::Relic, 82, 34, 0);
    add_pickup(&mut w, PickupKind::Relic, 206, 52, 0);
    add_pickup(&mut w, PickupKind::Relic, 148, 12, 0);

    // Enemigos: Drones magnéticos, Cangrejos y Medusas
    for c in [56, 98, 148, 196] {
        add_enemy(&mut w, EnemyKind::Crab, c as f32 * TS, 24.0 * TS, 1.0);
        add_enemy(&mut w, EnemyKind::Drone, c as f32 * TS, 16.0 * TS, -1.0);
    }
    for (c, r) in [(44, 58), (88, 66), (138, 62), (182, 58), (112, 80)] {
        add_enemy(&mut w, EnemyKind::Jelly, c as f32 * TS, r as f32 * TS, 1.0);
    }

    // Guardián del Reino: NÚCLEO LEVIATÁN
    w.guardian = Some(Guardian {
        kind: GuardianKind::MagnetLeviathan,
        name: "NÚCLEO LEVIATÁN",
        x: 20.0 * TS,
        y: 23.0 * TS,
        w: 48.0,
        h: 48.0,
        vx: 1.5,
        vy: 0.0,
        hp: 14,
        max_hp: 14,
        active: false,
        defeated: false,
        phase: 1,
        state_timer: 0,
        hurt_timer: 0,
        polarity: 1,
        needed_color: paint::NONE,
        home_x: 16.0 * TS,
        home_y: 25.0 * TS,
    });

    orb_arc(&mut w, 24, 27, 5, 2, 0);
    orb_arc(&mut w, 110, 69, 6, 2, 0);

    w.portal_x = w.shrines[0].x;
    w.portal_y = w.shrines[0].y;
    w.tiles = g.tiles;
    place_player_at_shrine(&mut w, 0);
    w
}

pub fn build_realm_world(level_index: usize) -> RealmWorld {
    match level_index % 3 {
        0 => build_roots(),
        1 => build_ink(),
        _ => build_magnet(),
    }
}
