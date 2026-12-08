// ============================================================================
// R-11 Bosque de Faroles: luz y sombra.
//  - X lanza un FAROL en arco (▲ alto, ▼ corto). Se queda donde cae: en el
//    suelo, sobre una plataforma o colgado de una pared. Tienes 2 encendidos a
//    la vez: al lanzar un tercero se apaga el más viejo.
//  - La luz de un farol (3,5 casillas) enciende los BLOQUES DE LUZ (LUMEN):
//    plataformas que se pisan desde arriba. Lejos de la luz son un contorno.
//  - Y disuelve los BLOQUES DE SOMBRA (UMBRA): muros que solo existen en la
//    oscuridad. Nunca te encierran: si estás dentro de uno cuando vuelve la
//    oscuridad, espera a que salgas.
//  - Y es el DESTELLO: un fogonazo de luz alrededor tuyo (una vez por salto).
//    Enciende bloques, derrota polillas y deja a los sombríos a merced.
//  - Las Polillas Lunares buscan tus faroles y los apagan. Los Sombríos solo
//    se pueden pisar alumbrados. Al Búho Eclipse lo encandila la luz.
// ============================================================================

use crate::types::*;

/// Faroles encendidos a la vez
pub const MAX_FAROLES: usize = 2;
/// Medio lado del farol (px)
pub const FAROL_R: f32 = 7.0;
const FAROL_G: f32 = 0.32;
const FAROL_MAX_FALL: f32 = 8.0;
/// Radio de la luz de un farol
pub const LIGHT_R: f32 = 3.5 * TS;
/// Radio del destello (Y)
pub const FLASH_R: f32 = 3.5 * TS;
pub const FLASH_FRAMES: i32 = 50;
pub const FLASH_COOL: i32 = 150;
/// Distancia a la que una polilla ve un farol
pub const MOTH_SEEK: f32 = 9.0 * TS;
/// El Búho Eclipse: cuánto dura encandilado y a qué distancia apaga tus
/// faroles al despertar
pub const OWL_STUN: i32 = 170;
pub const OWL_BLOW_R: f32 = 6.0 * TS;
/// Cuánto baja el Búho desde su vuelo hasta el suelo de la arena
pub const OWL_DROP: f32 = 7.0 * TS;

/// Velocidad inicial del farol según la dirección: normal, ▲ y ▼.
pub fn throw_velocity(facing: f32, up: bool, down: bool) -> (f32, f32) {
    if up {
        (facing * 3.6, -9.0)
    } else if down {
        (facing * 2.2, -2.5)
    } else {
        (facing * 3.6, -5.0)
    }
}

impl RealmWorld {
    /// ¿Algún farol o el destello alumbran el punto (x, y)? `extra` agranda el radio.
    pub fn lit_at(&self, x: f32, y: f32, extra: f32) -> bool {
        if self.faroles.iter().any(|f| (f.x - x).hypot(f.y - y) <= LIGHT_R + extra) {
            return true;
        }
        self.flash_timer > 0 && (self.pcx() - x).hypot(self.pcy() - y) <= FLASH_R + extra
    }

    /// X: lanza un farol.
    pub(super) fn throw_farol(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput) {
        if self.faroles.len() >= MAX_FAROLES {
            let old = self.faroles.remove(0);
            self.fx(fxk::DUST, old.x, old.y, fxc::STONE, 6);
        }
        let f = self.player.facing;
        let (vx, vy) = throw_velocity(f, input.up, input.down);
        let mut x = self.pcx() + f * 10.0;
        let y = self.player.y + 8.0;
        // Pegado a una pared: sale desde tu centro
        let c = ((x + f * FAROL_R) / TS).floor() as i32;
        if self.solid_at(c, (y / TS).floor() as i32) {
            x = self.pcx();
        }
        let id = self.next_id;
        self.next_id += 1;
        self.faroles.push(Farol {
            id,
            x,
            y,
            vx: vx + self.player.vx * 0.25,
            vy,
            rest: 0,
            wall: 0.0,
            age: 0,
        });
        self.faroles_thrown += 1;
        self.fx(fxk::SPARKLE, x, y, fxc::GOLD, 4);
        events.push(RealmEvent::Sfx("farol_throw"));
    }

    /// Y: destello de luz alrededor del jugador.
    pub(super) fn lantern_flash(&mut self, events: &mut Vec<RealmEvent>) {
        let airborne = !self.player.on_ground && !self.player.climbing && !self.player.swimming;
        if self.flash_cool > 0 || (airborne && self.flash_spent) {
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        self.flash_timer = FLASH_FRAMES;
        self.flash_cool = FLASH_COOL;
        if airborne {
            self.flash_spent = true;
        }
        self.flashes += 1;
        let (px, py) = (self.pcx(), self.pcy());
        self.fx(fxk::RING, px, py, fxc::YELLOW, 22);
        self.fx(fxk::SPARKLE, px, py, fxc::WHITE, 14);
        events.extend([RealmEvent::Sfx("flash"), RealmEvent::Haptic("light")]);
        // Las polillas no soportan el fogonazo
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || e.kind != EnemyKind::Moth {
                continue;
            }
            let (ex, ey) = (e.x + e.w * 0.5, e.y + e.h * 0.5);
            if (ex - px).hypot(ey - py) <= FLASH_R + 12.0 {
                let dir = if ex >= px { 1.0 } else { -1.0 };
                self.damage_enemy(events, idx, 2, dir);
            }
        }
    }

    /// Apaga el farol `id` (polillas, agua, el aleteo del Búho...).
    pub(super) fn snuff_farol(&mut self, events: &mut Vec<RealmEvent>, id: u32, by_moth: bool) {
        let Some(i) = self.faroles.iter().position(|f| f.id == id) else {
            return;
        };
        let f = self.faroles.remove(i);
        self.fx(fxk::DUST, f.x, f.y, fxc::STONE, 8);
        if by_moth {
            self.faroles_lost += 1;
            self.text(f.x, f.y - 14.0, "FWOOSH!", fxc::PURPLE);
            if self.faroles_lost == 1 {
                self.show_hint("A moth put out your lantern! Defeat it or dazzle it with a flash (Y)", 260);
            }
        }
        if (f.x - self.pcx()).abs() < 700.0 && (f.y - self.pcy()).abs() < 420.0 {
            events.push(RealmEvent::Sfx("farol_out"));
        }
    }

    fn farol_blocked(&self, x: f32, y: f32) -> bool {
        let c0 = ((x - FAROL_R + 1.0) / TS).floor() as i32;
        let c1 = ((x + FAROL_R - 1.0) / TS).floor() as i32;
        let r0 = ((y - FAROL_R + 1.0) / TS).floor() as i32;
        let r1 = ((y + FAROL_R - 1.0) / TS).floor() as i32;
        (r0..=r1).any(|r| (c0..=c1).any(|c| self.solid_at(c, r)))
    }

    /// ¿Hay apoyo bajo el farol (suelo o plataforma)?
    fn farol_supported(&self, x: f32, y: f32) -> bool {
        let r = ((y + FAROL_R + 1.0) / TS).floor() as i32;
        let c0 = ((x - FAROL_R + 1.0) / TS).floor() as i32;
        let c1 = ((x + FAROL_R - 1.0) / TS).floor() as i32;
        (c0..=c1).any(|c| {
            let t = self.tile_at(c, r);
            is_solid(t) || is_one_way(t, self.is_night)
        })
    }

    fn step_faroles(&mut self, events: &mut Vec<RealmEvent>) {
        let mut out: Vec<u32> = Vec::new();
        let mut hits: Vec<(usize, f32)> = Vec::new();
        for i in 0..self.faroles.len() {
            let mut f = self.faroles[i].clone();
            f.age += 1;
            match f.rest {
                1 => {
                    if !self.farol_supported(f.x, f.y) {
                        f.rest = 0;
                        f.vy = 0.5;
                    }
                }
                2 => {
                    let c = ((f.x + f.wall * (FAROL_R + 2.0)) / TS).floor() as i32;
                    let r = (f.y / TS).floor() as i32;
                    if !self.solid_at(c, r) {
                        f.rest = 0;
                        f.vx = 0.0;
                        f.vy = 0.5;
                    }
                }
                _ => {}
            }
            if f.rest == 0 {
                f.vy = (f.vy + FAROL_G).min(FAROL_MAX_FALL);
                // Horizontal: si choca con una pared, se cuelga de ella
                if f.vx != 0.0 {
                    let nx = f.x + f.vx;
                    if self.farol_blocked(nx, f.y) {
                        let side = if f.vx > 0.0 { 1.0 } else { -1.0 };
                        let c = ((nx + side * FAROL_R) / TS).floor() as i32;
                        f.x = if side > 0.0 {
                            c as f32 * TS - FAROL_R - 0.5
                        } else {
                            (c + 1) as f32 * TS + FAROL_R + 0.5
                        };
                        if self.farol_blocked(f.x, f.y) {
                            // Encajado: se suelta y cae
                            f.vx = 0.0;
                        } else {
                            f.rest = 2;
                            f.wall = side;
                            f.vx = 0.0;
                            f.vy = 0.0;
                            events.push(RealmEvent::Sfx("farol_hang"));
                        }
                    } else {
                        f.x = nx;
                    }
                }
                if f.rest == 0 {
                    let ny = f.y + f.vy;
                    if f.vy > 0.0 {
                        let br = ((ny + FAROL_R) / TS).floor() as i32;
                        let c0 = ((f.x - FAROL_R + 1.0) / TS).floor() as i32;
                        let c1 = ((f.x + FAROL_R - 1.0) / TS).floor() as i32;
                        let land = (c0..=c1).any(|c| {
                            let t = self.tile_at(c, br);
                            is_solid(t)
                                || (is_one_way(t, self.is_night)
                                    && f.y + FAROL_R <= br as f32 * TS + 1.0)
                        });
                        if land {
                            f.y = br as f32 * TS - FAROL_R;
                            f.rest = 1;
                            f.vx = 0.0;
                            f.vy = 0.0;
                        } else {
                            f.y = ny;
                        }
                    } else if self.farol_blocked(f.x, ny) {
                        f.vy = 0.0;
                    } else {
                        f.y = ny;
                    }
                }
                // Un farol en vuelo golpea a los enemigos que toca
                if f.rest == 0 {
                    for (idx, e) in self.enemies.iter().enumerate() {
                        if e.alive
                            && e.hurt_timer == 0
                            && f.x + FAROL_R > e.x
                            && f.x - FAROL_R < e.x + e.w
                            && f.y + FAROL_R > e.y
                            && f.y - FAROL_R < e.y + e.h
                        {
                            hits.push((idx, if f.vx >= 0.0 { 1.0 } else { -1.0 }));
                            f.vx *= -0.3;
                            f.vy = f.vy.min(-2.0);
                            break;
                        }
                    }
                }
            }
            // El agua, la lava, los pinchos y el vacío lo apagan
            let t = self.tile_at((f.x / TS).floor() as i32, (f.y / TS).floor() as i32);
            if is_water(t) || is_hazard_sea(t) || t == tile::SPIKES || f.y > self.rows as f32 * TS {
                out.push(f.id);
            }
            self.faroles[i] = f;
        }
        for (idx, dir) in hits {
            self.damage_enemy(events, idx, 1, dir);
        }
        for id in out {
            if let Some(i) = self.faroles.iter().position(|f| f.id == id) {
                let f = self.faroles.remove(i);
                self.fx(fxk::SPLASH, f.x, f.y, fxc::SKY, 6);
                events.push(RealmEvent::Sfx("farol_out"));
            }
        }
    }

    /// ¿Algo (tú, un enemigo o un farol) ocupa la casilla?
    fn cell_occupied(&self, idx: usize) -> bool {
        if self.player_overlaps_cell(idx) {
            return true;
        }
        let (c, r) = ((idx % self.cols) as f32 * TS, (idx / self.cols) as f32 * TS);
        let inside = |x: f32, y: f32, w: f32, h: f32| {
            x + w - 1.0 > c && x + 1.0 < c + TS && y + h - 1.0 > r && y + 1.0 < r + TS
        };
        self.enemies
            .iter()
            .any(|e| e.alive && inside(e.x, e.y, e.w, e.h))
            || self.faroles.iter().any(|f| {
                inside(f.x - FAROL_R, f.y - FAROL_R, FAROL_R * 2.0, FAROL_R * 2.0)
            })
    }

    /// Enciende y apaga los bloques de luz y de sombra según la luz de ahora.
    fn update_light(&mut self, events: &mut Vec<RealmEvent>) {
        let mut sources: Vec<(f32, f32, f32)> =
            self.faroles.iter().map(|f| (f.x, f.y, LIGHT_R)).collect();
        if self.flash_timer > 0 {
            sources.push((self.pcx(), self.pcy(), FLASH_R));
        }
        let mut lit_on = false;
        for k in 0..self.light_cells.len() {
            let idx = self.light_cells[k];
            let t = self.tiles[idx];
            if !is_light_tile(t) {
                continue;
            }
            let (c, r) = ((idx % self.cols) as i32, (idx / self.cols) as i32);
            let (cx, cy) = (c as f32 * TS + 16.0, r as f32 * TS + 16.0);
            let lit = sources.iter().any(|&(x, y, rr)| (x - cx).hypot(y - cy) <= rr);
            let want = match (t, lit) {
                (tile::LUMEN | tile::LUMEN_OFF, true) => tile::LUMEN,
                (tile::LUMEN | tile::LUMEN_OFF, false) => tile::LUMEN_OFF,
                (_, true) => tile::UMBRA_OFF,
                (_, false) => tile::UMBRA,
            };
            if want == t {
                continue;
            }
            // La sombra no te encierra (ni a los enemigos ni a los faroles)
            if want == tile::UMBRA && self.cell_occupied(idx) {
                continue;
            }
            if want == tile::LUMEN {
                lit_on = true;
            }
            self.set_tile(c, r, want);
        }
        if lit_on && self.light_sfx_cool == 0 {
            self.light_sfx_cool = 24;
            events.push(RealmEvent::Sfx("lumen"));
        }
    }

    /// El Búho Eclipse queda encandilado si un farol o tu destello lo alumbran.
    fn dazzle_owl(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g) = self.guardian.as_ref() else {
            return;
        };
        if g.kind != GuardianKind::EclipseOwl
            || !g.active
            || g.defeated
            || g.stun > 0
            || self.owl_cool > 0
        {
            return;
        }
        let (gx, gy, reach) = (g.x + g.w * 0.5, g.y + g.h * 0.5, g.w * 0.3);
        if !self.lit_at(gx, gy, reach) {
            return;
        }
        if let Some(g) = self.guardian.as_mut() {
            g.stun = OWL_STUN;
            g.state = 4;
            g.state_timer = 0;
            g.vy = 0.0;
        }
        self.text(gx, gy - 30.0, "DAZZLED!", fxc::YELLOW);
        self.fx(fxk::SPARKLE, gx, gy, fxc::YELLOW, 16);
        events.extend([RealmEvent::Sfx("owl_dazzle"), RealmEvent::Haptic("medium")]);
    }

    /// El Búho despierta y apaga de un aletazo los faroles cercanos.
    pub(super) fn owl_gust(&mut self, events: &mut Vec<RealmEvent>, gx: f32, gy: f32) {
        let ids: Vec<u32> = self
            .faroles
            .iter()
            .filter(|f| (f.x - gx).hypot(f.y - gy) <= OWL_BLOW_R)
            .map(|f| f.id)
            .collect();
        for id in ids {
            self.snuff_farol(events, id, false);
        }
        self.owl_cool = 90;
        self.fx(fxk::RING, gx, gy, fxc::PURPLE, 24);
        self.fx(fxk::DUST, gx, gy + 20.0, fxc::STONE, 14);
        events.push(RealmEvent::Sfx("owl_hoot"));
    }

    /// Pista de los bloques de luz la primera vez que te acercas a uno.
    fn light_hint(&mut self) {
        if self.farol_hinted || self.frame % 20 != 0 {
            return;
        }
        let (pc, pr) = ((self.pcx() / TS) as i32, (self.pcy() / TS) as i32);
        let near = self.light_cells.iter().any(|&i| {
            let (c, r) = ((i % self.cols) as i32, (i / self.cols) as i32);
            (c - pc).abs() <= 5 && (r - pr).abs() <= 4
        });
        if near {
            self.farol_hinted = true;
            self.show_hint(
                "Light blocks appear and shadow blocks melt near a lantern: throw it with X",
                300,
            );
        }
    }

    pub(super) fn update_lantern(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Lantern {
            return;
        }
        if self.flash_timer > 0 {
            self.flash_timer -= 1;
        }
        if self.flash_cool > 0 {
            self.flash_cool -= 1;
        }
        if self.light_sfx_cool > 0 {
            self.light_sfx_cool -= 1;
        }
        if self.owl_cool > 0 {
            self.owl_cool -= 1;
        }
        if self.player.on_ground || self.player.climbing || self.player.swimming {
            self.flash_spent = false;
        }
        self.step_faroles(events);
        self.update_light(events);
        self.dazzle_owl(events);
        self.light_hint();
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const LANTERN_LEVEL: usize = 10;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 640.0, 360.0);
        }
    }

    /// Pone al jugador parado en la columna `c` con los pies sobre la fila `foot`.
    fn put(w: &mut RealmWorld, c: f32, foot: i32) {
        w.player.x = c * TS - w.player.w * 0.5;
        w.player.y = foot as f32 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.invuln = 600;
        idle(w, 4);
    }

    fn press(w: &mut RealmWorld, input: RealmInput) {
        w.step(input, 640.0, 360.0);
    }

    fn hold(w: &mut RealmWorld, input: RealmInput, n: usize) {
        for _ in 0..n {
            w.step(input, 640.0, 360.0);
        }
    }

    fn throw(w: &mut RealmWorld, facing: f32, up: bool, down: bool) {
        w.player.facing = facing;
        w.player.tool_cooldown = 0;
        press(w, RealmInput { fire: true, up, down, ..Default::default() });
        idle(w, 1);
    }

    /// Espera a que todos los faroles se queden quietos.
    fn settle(w: &mut RealmWorld) {
        for _ in 0..200 {
            if w.faroles.iter().all(|f| f.rest != 0) {
                break;
            }
            idle(w, 1);
        }
    }

    fn t(w: &RealmWorld, c: i32, r: i32) -> u8 {
        w.tiles[r as usize * w.cols + c as usize]
    }

    fn feet_row(w: &RealmWorld) -> f32 {
        (w.player.y + w.player.h) / TS
    }

    #[test]
    fn lantern_world_builds_dark_and_spawns_on_ground() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        assert_eq!(w.realm, RealmId::Lantern);
        idle(&mut w, 60);
        assert!(w.player.on_ground);
        assert_eq!(w.fragments.len(), 6);
        assert!(w.light_cells.len() > 60, "light tiles: {}", w.light_cells.len());
        // Sin faroles: todo apagado
        assert!(w.light_cells.iter().all(|&i| matches!(w.tiles[i], tile::LUMEN_OFF | tile::UMBRA)));
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::EclipseOwl);
    }

    #[test]
    fn farol_flies_in_an_arc_and_rests_on_the_ground() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 30.5, 80);
        throw(&mut w, 1.0, false, false);
        assert_eq!(w.faroles.len(), 1);
        assert_eq!(w.faroles_thrown, 1);
        settle(&mut w);
        let f = &w.faroles[0];
        assert_eq!(f.rest, 1);
        let dist = f.x / TS - 30.5;
        assert!(dist > 3.0 && dist < 6.0, "lands {dist} tiles away");
        assert!((f.y + FAROL_R - 80.0 * TS).abs() < 1.0);
        // ▲ va más alto y más cerca; ▼ cae casi a tus pies
        throw(&mut w, 1.0, true, false);
        let mut top = f32::MAX;
        for _ in 0..80 {
            idle(&mut w, 1);
            top = top.min(w.faroles.last().unwrap().y);
        }
        assert!(80.0 - top / TS > 3.6, "▲ goes up {} tiles", 80.0 - top / TS);
        // El tercero apaga al más viejo
        let first = w.faroles[0].id;
        throw(&mut w, -1.0, false, true);
        assert_eq!(w.faroles.len(), MAX_FAROLES);
        assert!(w.faroles.iter().all(|f| f.id != first));
    }

    #[test]
    fn farol_hangs_on_a_wall() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        // Tronco del Nido de las Polillas
        put(&mut w, 262.5, 80);
        throw(&mut w, 1.0, true, false);
        settle(&mut w);
        let f = &w.faroles[0];
        assert_eq!(f.rest, 2, "hangs on the wall");
        assert_eq!(f.wall, 1.0);
        assert!(80.0 - f.y / TS > 2.5, "hangs {} tiles away", 80.0 - f.y / TS);
    }

    #[test]
    fn light_bridge_appears_near_a_farol_and_carries_you() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let (c0, c1) = bridge(&w);
        assert!(c1 - c0 + 1 >= 14, "the bridge is {} long", c1 - c0 + 1);
        // Parado en los tablones del puente viejo
        put(&mut w, c0 as f32 - 1.5, 80);
        assert!(w.player.on_ground);
        assert_eq!(t(&w, c0 + 2, 80), tile::LUMEN_OFF);
        throw(&mut w, 1.0, false, false);
        settle(&mut w);
        let f = w.faroles[0].clone();
        assert_eq!(f.rest, 1, "the lantern rests on the bridge it lights");
        assert!(f.y < 80.0 * TS);
        let fc = (f.x / TS) as i32;
        assert_eq!(t(&w, fc, 80), tile::LUMEN);
        assert_eq!(t(&w, fc - 2, 80), tile::LUMEN);
        assert_eq!(t(&w, c0, 80), tile::LUMEN, "lights from the first plank of light");
        assert_eq!(t(&w, fc + 5, 80), tile::LUMEN_OFF);
        // Camina hasta el farol y lanza otro desde ahí: el puente no se corta
        let mut crossed = false;
        for _ in 0..400 {
            let last = w.faroles.last().unwrap().clone();
            let ahead = w.pcx() < last.x;
            press(&mut w, RealmInput { right: ahead, ..Default::default() });
            assert!(feet_row(&w) < 80.2, "falls into the ravine at x = {}", w.pcx() / TS);
            if !ahead && w.player.on_ground && w.faroles.len() < 3 && w.pcx() / TS < c1 as f32 {
                w.player.vx = 0.0;
                throw(&mut w, 1.0, false, false);
                settle(&mut w);
                for _ in 0..40 {
                    press(&mut w, RealmInput { right: true, ..Default::default() });
                    assert!(feet_row(&w) < 80.2, "falls into the ravine at x = {}", w.pcx() / TS);
                }
            }
            if w.pcx() / TS > c1 as f32 + 1.5 && w.player.on_ground {
                crossed = true;
                break;
            }
        }
        assert!(crossed, "crosses the Bridge of Light (x = {})", w.pcx() / TS);
        assert!((feet_row(&w) - 80.0).abs() < 0.05);
    }

    /// Columnas del Puente de Luz (la primera fila de LUMEN a ras del suelo).
    pub fn bridge(w: &RealmWorld) -> (i32, i32) {
        let row = 80usize;
        let cols: Vec<i32> = (0..w.cols)
            .filter(|&c| w.tiles[row * w.cols + c] == tile::LUMEN_OFF)
            .map(|c| c as i32)
            .collect();
        let c0 = cols[0];
        let mut c1 = c0;
        while cols.contains(&(c1 + 1)) {
            c1 += 1;
        }
        (c0, c1)
    }

    #[test]
    fn shadow_wall_dissolves_in_light_and_never_traps_you() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        // Túnel del Gran Árbol
        let (c0, r) = (0..w.cols as i32)
            .find_map(|c| (t(&w, c, 79) == tile::UMBRA).then_some((c, 79)))
            .unwrap();
        put(&mut w, c0 as f32 - 2.5, 80);
        // Sin luz, la sombra te frena
        hold(&mut w, RealmInput { right: true, ..Default::default() }, 40);
        assert!(w.pcx() / TS < c0 as f32, "the shadow is a wall");
        throw(&mut w, 1.0, false, false);
        settle(&mut w);
        assert_eq!(t(&w, c0, r), tile::UMBRA_OFF);
        hold(&mut w, RealmInput { right: true, ..Default::default() }, 25);
        let inside = (w.pcx() / TS) as i32;
        assert!(inside >= c0, "enters the tunnel");
        // Se apaga el farol (lo apaga una polilla): la sombra no te encierra
        let id = w.faroles[0].id;
        let mut ev = Vec::new();
        w.snuff_farol(&mut ev, id, false);
        idle(&mut w, 3);
        assert!(w.player.on_ground);
        let cell = ((w.player.y + w.player.h - 4.0) / TS) as i32;
        let pc = (w.pcx() / TS) as i32;
        assert_ne!(t(&w, pc, cell), tile::UMBRA, "doesn't get trapped");
    }

    #[test]
    fn flash_lights_blocks_once_per_jump_and_defeats_moths() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let (c0, _) = bridge(&w);
        put(&mut w, c0 as f32 - 1.5, 80);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert!(w.flash_timer > 0);
        idle(&mut w, 1);
        assert_eq!(t(&w, c0 + 1, 80), tile::LUMEN, "the flash lights the bridge");
        // En enfriamiento no hay otro
        let n = w.flashes;
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert_eq!(w.flashes, n);
        idle(&mut w, FLASH_COOL as usize);
        assert_eq!(t(&w, c0 + 1, 80), tile::LUMEN_OFF, "and it goes out");
        // Una polilla cerca: el destello la derrota
        let m = w.enemies.iter().position(|e| e.kind == EnemyKind::Moth).unwrap();
        w.enemies[m].x = w.pcx() + 40.0;
        w.enemies[m].y = w.pcy() - 30.0;
        w.enemies[m].home_x = w.enemies[m].x;
        w.enemies[m].home_y = w.enemies[m].y;
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert!(!w.enemies[m].alive, "the moth falls with the flash");
        // En el aire, una sola vez por salto
        idle(&mut w, FLASH_COOL as usize + 2);
        hold(&mut w, RealmInput { jump: true, ..Default::default() }, 4);
        w.flash_cool = 0;
        press(&mut w, RealmInput { jump: true, spin: true, ..Default::default() });
        let n = w.flashes;
        w.flash_cool = 0;
        hold(&mut w, RealmInput { jump: true, ..Default::default() }, 2);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert_eq!(w.flashes, n, "only one per jump");
    }

    #[test]
    fn moth_seeks_and_snuffs_your_farol() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 30.5, 80);
        throw(&mut w, 1.0, false, false);
        settle(&mut w);
        let (fx, fy) = (w.faroles[0].x, w.faroles[0].y);
        let m = w.enemies.iter().position(|e| e.kind == EnemyKind::Moth).unwrap();
        {
            let e = &mut w.enemies[m];
            e.x = fx + 5.0 * TS;
            e.y = fy - 3.0 * TS;
            e.home_x = e.x;
            e.home_y = e.y;
            e.state = 0;
            e.timer = 0;
        }
        w.player.invuln = 99_999;
        let mut gone = false;
        for _ in 0..400 {
            idle(&mut w, 1);
            if w.faroles.is_empty() {
                gone = true;
                break;
            }
        }
        assert!(gone, "the moth puts out the lantern");
        assert_eq!(w.faroles_lost, 1);
    }

    #[test]
    fn shadeling_only_takes_damage_in_the_light() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let s = w.enemies.iter().position(|e| e.kind == EnemyKind::Shadeling).unwrap();
        // Lejos de todo, en el suelo de la aldea
        let (sx, sy) = (36.0 * TS, 80.0 * TS - w.enemies[s].h);
        {
            let e = &mut w.enemies[s];
            e.x = sx;
            e.y = sy;
            e.home_x = sx;
            e.home_y = sy;
        }
        put(&mut w, 31.5, 80);
        w.player.invuln = 99_999;
        // A oscuras: el pisotón rebota sin hacerle nada
        let e = w.enemies[s].clone();
        w.player.x = e.x + e.w * 0.5 - w.player.w * 0.5;
        w.player.y = e.y - w.player.h - 6.0;
        w.player.vy = 4.0;
        idle(&mut w, 3);
        assert_eq!(w.enemies[s].hp, w.enemies[s].max_hp, "in the dark it's untouchable");
        assert!(w.player.vy < 0.0, "you bounce");
        // Con un destello queda alumbrado y el pisotón le duele
        idle(&mut w, 20);
        let e = w.enemies[s].clone();
        w.player.x = e.x + e.w * 0.5 - w.player.w * 0.5;
        w.player.y = e.y - w.player.h - 40.0;
        w.player.vy = 0.0;
        w.flash_cool = 0;
        w.flash_spent = false;
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        let mut hurt = false;
        for _ in 0..20 {
            idle(&mut w, 1);
            hurt |= w.enemies[s].hp < w.enemies[s].max_hp || !w.enemies[s].alive;
        }
        assert!(hurt, "lit up, the stomp hurts it");
    }

    #[test]
    fn shadow_trapdoor_drops_you_into_the_village_cellar() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let c = (1..60)
            .find(|&c| t(&w, c, 80) == tile::UMBRA)
            .expect("shadow trapdoor in the village");
        put(&mut w, c as f32 + 0.5, 80);
        assert!(w.player.on_ground, "the shadow holds you up");
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        idle(&mut w, 40);
        assert!(feet_row(&w) > 82.0, "you fall into the basement ({})", feet_row(&w));
        assert!(w.secrets.iter().any(|s| s.found));
    }

    /// Sube la Torre del Faro lanzando faroles hacia arriba (▲): cada farol
    /// enciende el escalón siguiente.
    #[test]
    fn lighthouse_is_climbed_with_upward_faroles() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let fi = w
            .fragments
            .iter()
            .position(|f| f.hint.contains("Lighthouse Tower"))
            .unwrap();
        // Escalones de luz de la torre, de abajo hacia arriba
        let mut steps: Vec<(i32, i32, i32)> = Vec::new();
        for r in (40..80).rev() {
            let mut c = 165;
            while c < 178 {
                if t(&w, c, r) == tile::LUMEN_OFF {
                    let s = c;
                    while t(&w, c, r) == tile::LUMEN_OFF {
                        c += 1;
                    }
                    steps.push((s, c - 1, r));
                }
                c += 1;
            }
        }
        assert!(steps.len() >= 6, "steps: {steps:?}");
        w.player.invuln = 99_999;
        put(&mut w, (steps[0].0 as f32 + steps[0].1 as f32) * 0.5 - 4.0, 80);
        for k in 0..steps.len() {
            let (s0, s1, r) = steps[k];
            let mid = (s0 + s1) as f32 * 0.5 + 0.5;
            let dir = if mid > w.pcx() / TS { 1.0 } else { -1.0 };
            throw(&mut w, dir, true, false);
            settle(&mut w);
            let f = w.faroles.last().unwrap().clone();
            assert_eq!(f.rest, 1, "lantern {k} lands on the step");
            assert!(((f.y + FAROL_R) / TS - r as f32).abs() < 0.05, "step {k}: {}", (f.y + FAROL_R) / TS);
            // Salta hacia el escalón
            let mut on = false;
            for i in 0..90 {
                let toward = mid - w.pcx() / TS;
                let input = RealmInput {
                    jump: i < 18,
                    right: toward > 0.4,
                    left: toward < -0.4,
                    ..Default::default()
                };
                press(&mut w, input);
                if i > 10 && w.player.on_ground && (feet_row(&w) - r as f32).abs() < 0.05 {
                    on = true;
                    break;
                }
            }
            assert!(on, "climbs to step {k} (row {r}); feet at {}", feet_row(&w));
        }
        // Arriba, la sala del farol
        let f = w.fragments[fi].clone();
        for i in 0..90 {
            let toward = f.x / TS - w.pcx() / TS;
            press(&mut w, RealmInput {
                jump: i < 18,
                right: toward > 0.3,
                left: toward < -0.3,
                ..Default::default()
            });
            if w.fragments[fi].taken {
                break;
            }
        }
        idle(&mut w, 20);
        assert!(w.fragments[fi].taken, "takes the tower fragment");
    }

    /// Cruza un puente de luz que termina en la columna `c1` (fila `row`):
    /// camina hasta el último farol y lanza otro desde ahí.
    fn cross_light_bridge(w: &mut RealmWorld, c1: i32, row: i32) -> bool {
        for _ in 0..600 {
            let past = w.pcx() / TS > c1 as f32;
            let ahead = past
                || match w.faroles.last() {
                    Some(f) => w.pcx() < f.x,
                    None => false,
                };
            press(w, RealmInput { right: ahead, ..Default::default() });
            if feet_row(w) > row as f32 + 0.2 {
                return false;
            }
            if !ahead && w.player.on_ground && w.pcx() / TS < c1 as f32 {
                w.player.vx = 0.0;
                throw(w, 1.0, false, false);
                settle(w);
                for _ in 0..40 {
                    press(w, RealmInput { right: true, ..Default::default() });
                    if feet_row(w) > row as f32 + 0.2 {
                        return false;
                    }
                }
            }
            if w.pcx() / TS > c1 as f32 + 1.5 && w.player.on_ground {
                return true;
            }
        }
        false
    }

    #[test]
    fn cave_of_shadows_is_crossed_with_faroles() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        w.player.invuln = 99_999;
        for e in w.enemies.iter_mut() {
            e.alive = false;
            e.respawn_timer = i32::MAX;
        }
        let fi = w.fragments.iter().position(|f| f.hint.contains("Cave")).unwrap();
        // La trampilla de la Hondonada se abre con un destello
        let c = (110..160).find(|&c| t(&w, c, 80) == tile::UMBRA).unwrap();
        put(&mut w, c as f32 + 1.0, 80);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        idle(&mut w, 60);
        assert!(w.player.on_ground);
        let row = feet_row(&w).round() as i32;
        assert!(row > 88, "falls into the cave ({row})");
        // El puente de luz de la cueva
        let c0 = (c..c + 20).find(|&cc| t(&w, cc, row) == tile::LUMEN_OFF).unwrap();
        let mut c1 = c0;
        while matches!(t(&w, c1 + 1, row), tile::LUMEN_OFF | tile::LUMEN) {
            c1 += 1;
        }
        assert!(c1 - c0 + 1 >= 16, "bridge of {}", c1 - c0 + 1);
        // Hasta la orilla y un farol corto (▼) para encender el comienzo
        for _ in 0..200 {
            if w.pcx() / TS > c0 as f32 - 0.6 {
                break;
            }
            press(&mut w, RealmInput { right: true, ..Default::default() });
        }
        w.player.vx = 0.0;
        idle(&mut w, 4);
        throw(&mut w, 1.0, false, true);
        settle(&mut w);
        assert_eq!(t(&w, c0, row), tile::LUMEN);
        assert!(cross_light_bridge(&mut w, c1, row), "crosses the bridge (x = {})", w.pcx() / TS);
        // El muro de sombra: un farol lo disuelve y se pasa
        throw(&mut w, 1.0, false, false);
        settle(&mut w);
        let f = w.fragments[fi].clone();
        for i in 0..160 {
            let toward = f.x / TS - w.pcx() / TS;
            press(&mut w, RealmInput {
                right: toward > 0.2,
                left: toward < -0.2,
                jump: i % 30 < 14,
                ..Default::default()
            });
            if w.fragments[fi].taken {
                break;
            }
        }
        assert!(w.fragments[fi].taken, "takes the cave feather (x = {})", w.pcx() / TS);
    }

    #[test]
    fn moth_nest_is_climbed_hanging_faroles_on_the_trunk() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        w.player.invuln = 99_999;
        for e in w.enemies.iter_mut() {
            e.alive = false;
            e.respawn_timer = i32::MAX;
        }
        let fi = w.fragments.iter().position(|f| f.hint.contains("Nest")).unwrap();
        let mut steps: Vec<i32> = (40..80).rev().filter(|&r| t(&w, 263, r) == tile::LUMEN_OFF).collect();
        assert!(steps.len() >= 5, "steps {steps:?}");
        steps.sort_by(|a, b| b.cmp(a));
        put(&mut w, 263.5, 80);
        for (k, &r) in steps.iter().enumerate() {
            throw(&mut w, 1.0, true, false);
            settle(&mut w);
            assert_eq!(w.faroles.last().unwrap().rest, 2, "lantern {k} hangs on the trunk");
            assert_eq!(t(&w, 263, r), tile::LUMEN, "lantern {k} lights the step");
            let mut on = false;
            for i in 0..80 {
                let toward = 263.5 - w.pcx() / TS;
                press(&mut w, RealmInput {
                    jump: i < 22,
                    right: toward > 0.3,
                    left: toward < -0.3,
                    ..Default::default()
                });
                if i > 8 && w.player.on_ground && (feet_row(&w) - r as f32).abs() < 0.05 {
                    on = true;
                    break;
                }
            }
            assert!(on, "climbs to step {k} (row {r}); feet at {}", feet_row(&w));
        }
        let f = w.fragments[fi].clone();
        for i in 0..120 {
            let toward = f.x / TS - w.pcx() / TS;
            press(&mut w, RealmInput {
                jump: i < 22,
                right: toward > 0.3,
                left: toward < -0.3,
                ..Default::default()
            });
            if w.fragments[fi].taken {
                break;
            }
        }
        assert!(w.fragments[fi].taken, "takes the nest feather");
    }

    #[test]
    fn lake_island_is_reached_on_light_lily_pads() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        w.player.invuln = 99_999;
        for e in w.enemies.iter_mut() {
            e.alive = false;
            e.respawn_timer = i32::MAX;
        }
        let fi = w.fragments.iter().position(|f| f.hint.contains("Lake")).unwrap();
        // Nenúfares de luz sobre el agua, de izquierda a derecha
        let mut pads: Vec<(i32, i32, i32)> = Vec::new();
        for r in 70..80 {
            let mut c = 180;
            while c < 215 {
                if t(&w, c, r) == tile::LUMEN_OFF {
                    let s0 = c;
                    while t(&w, c, r) == tile::LUMEN_OFF {
                        c += 1;
                    }
                    pads.push((s0, c - 1, r));
                }
                c += 1;
            }
        }
        pads.sort();
        assert_eq!(pads.len(), 2, "lily pads {pads:?}");
        let shore = (170..pads[0].0).rev().find(|&c| t(&w, c, 80) == tile::GRASS).unwrap();
        put(&mut w, shore as f32 + 0.5, 80);
        for (k, &(s0, s1, r)) in pads.iter().enumerate() {
            let mid = (s0 + s1) as f32 * 0.5 + 0.5;
            // Desde el borde derecho del nenúfar anterior
            if k > 0 {
                for _ in 0..60 {
                    let to = pads[k - 1].1 as f32 + 0.4 - w.pcx() / TS;
                    if to.abs() < 0.2 {
                        break;
                    }
                    press(&mut w, RealmInput { right: to > 0.0, left: to < 0.0, ..Default::default() });
                }
                w.player.vx = 0.0;
                idle(&mut w, 3);
            }
            throw(&mut w, 1.0, false, false);
            settle(&mut w);
            assert_eq!(t(&w, s0 + 1, r), tile::LUMEN, "lantern {k} lights the lily pad");
            let mut on = false;
            for i in 0..90 {
                let toward = mid - w.pcx() / TS;
                press(&mut w, RealmInput {
                    jump: i < 22,
                    right: toward > 0.3,
                    left: toward < -0.3,
                    ..Default::default()
                });
                if i > 8 && w.player.on_ground && (feet_row(&w) - r as f32).abs() < 0.05 {
                    on = true;
                    break;
                }
            }
            assert!(on, "jumps to lily pad {k}; feet at {}", feet_row(&w));
        }
        // Al borde del último nenúfar y salto a la isla
        let edge = pads[pads.len() - 1].1 as f32 + 0.4;
        for _ in 0..60 {
            let to = edge - w.pcx() / TS;
            if to.abs() < 0.2 {
                break;
            }
            press(&mut w, RealmInput { right: to > 0.0, left: to < 0.0, ..Default::default() });
        }
        let f = w.fragments[fi].clone();
        for i in 0..120 {
            let toward = f.x / TS - w.pcx() / TS;
            press(&mut w, RealmInput {
                jump: i < 22,
                right: toward > 0.3,
                left: toward < -0.3,
                ..Default::default()
            });
            if w.fragments[fi].taken {
                break;
            }
        }
        assert!(w.fragments[fi].taken, "takes the island feather");
    }

    fn wake_owl(w: &mut RealmWorld) {
        if let Some(g) = w.guardian.as_mut() {
            g.active = true;
            g.state = 0;
            g.state_timer = 0;
            g.x = g.home_x;
            g.y = g.home_y;
        }
    }

    #[test]
    fn owl_glides_out_of_reach_and_swoops_at_you() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let gc = (w.guardian.as_ref().unwrap().home_x / TS) as i32;
        put(&mut w, gc as f32 - 3.5, 80);
        w.player.invuln = 99_999;
        wake_owl(&mut w);
        let g = w.guardian.clone().unwrap();
        assert!(80.0 - (g.y + g.h) / TS >= 5.0, "flies out of your reach");
        let mut low = f32::MAX;
        for _ in 0..500 {
            idle(&mut w, 1);
            let g = w.guardian.as_ref().unwrap();
            low = low.min(80.0 - (g.y + g.h) / TS);
        }
        assert!(low < 0.5, "on the dive it drops to ground level ({low})");
    }

    #[test]
    fn owl_is_dazzled_by_a_farol_falls_and_takes_stomps() {
        let mut w = build_realm_world(LANTERN_LEVEL);
        idle(&mut w, 10);
        let gc = (w.guardian.as_ref().unwrap().home_x / TS) as i32;
        put(&mut w, gc as f32 - 3.5, 80);
        w.player.invuln = 99_999;
        wake_owl(&mut w);
        idle(&mut w, 2);
        // Sin luz, el pisotón no le hace nada
        let hp0 = w.guardian.as_ref().unwrap().hp;
        {
            let g = w.guardian.clone().unwrap();
            w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
            w.player.y = g.y - w.player.h - 2.0;
            w.player.vy = 5.0;
        }
        idle(&mut w, 2);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0, "in the dark it doesn't hurt");
        // Un farol en el suelo: cuando baja en picada queda encandilado
        put(&mut w, gc as f32 - 3.5, 80);
        throw(&mut w, 1.0, false, true);
        settle(&mut w);
        let mut dazzled = false;
        for _ in 0..900 {
            idle(&mut w, 1);
            if w.guardian.as_ref().unwrap().stun > 0 {
                dazzled = true;
                break;
            }
            // Que el farol siga encendido (sin polillas en la arena)
            if w.faroles.is_empty() {
                throw(&mut w, 1.0, false, true);
                settle(&mut w);
            }
        }
        assert!(dazzled, "the lantern dazzles it");
        idle(&mut w, 60);
        let g = w.guardian.clone().unwrap();
        assert!(((g.y + g.h) / TS - 80.0).abs() < 0.1, "falls to the ground");
        // Pisotón
        w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
        w.player.y = g.y - w.player.h - 2.0;
        w.player.vy = 5.0;
        idle(&mut w, 3);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0 - 2);
        // Al despertar apaga los faroles cercanos y vuelve a subir
        for _ in 0..(OWL_STUN as usize + 60) {
            idle(&mut w, 1);
        }
        assert!(w.faroles.is_empty(), "the wing flap puts out the lanterns");
        assert_eq!(w.guardian.as_ref().unwrap().stun, 0);
    }
}
