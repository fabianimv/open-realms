// ============================================================================
// R-20 BOSQUE DE LAS ESTACIONES: el año gira cuando tú quieres.
//  - X: la ESTACIÓN SIGUIENTE (primavera → verano → otoño → invierno → ...).
//  - Y: la ESTACIÓN ANTERIOR.
//  - Primavera: los capullos se abren en flores que se pisan.
//  - Verano: las copas de los robles se llenan de hojas y se caminan.
//  - Otoño: caen las hojas y se juntan en montones que te lanzan muy alto.
//  - Invierno: las charcas se hielan (se camina y se patina encima) y se
//    juntan ventisqueros de nieve.
//  - Bichos de temporada: el abejorro (vuela en primavera y verano, duerme
//    en invierno), el erizo (en otoño rueda hecho bola de púas, en invierno
//    hiberna) y el escarchín (en invierno patina y lanza bolas de nieve).
//  - El Ciervo Anciano embiste por su claro y salta la charca. Si la charca
//    está helada resbala y cae de lado: písale el lomo. Al levantarse brama
//    y llama al verano.
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Tipos de casilla de temporada
pub const FLOWER: u8 = 0;
pub const CANOPY: u8 = 1;
pub const LEAF: u8 = 2;
pub const DRIFT: u8 = 3;
pub const POND: u8 = 4;

pub const SPRING: i32 = 0;
pub const SUMMER: i32 = 1;
pub const AUTUMN: i32 = 2;
pub const WINTER: i32 = 3;
pub const SEASON_NAMES: [&str; 4] = ["SPRING", "SUMMER", "AUTUMN", "WINTER"];
/// Enfriamiento entre un cambio de estación y otro
pub const SEASON_COOL: i32 = 24;

/// Claro del Ciervo: columnas, suelo, charca y tamaño del Ciervo
pub const ARENA_L: i32 = 266;
pub const ARENA_R: i32 = 304;
pub const ARENA_FLOOR: i32 = 70;
pub const POND_C0: i32 = 281;
pub const POND_C1: i32 = 286;
pub const STAG_W: f32 = 84.0;
pub const STAG_H: f32 = 76.0;
/// Tiempo caído (fase 1 / fase 2), velocidad de la embestida y espera antes
/// de embestir
pub const STAG_STUN: [i32; 2] = [230, 170];
pub const STAG_CHARGE: [f32; 2] = [3.6, 4.8];
pub const STAG_WAIT: [i32; 2] = [80, 50];

/// La casilla que toca a cada tipo en cada estación
pub fn slot_tile(kind: u8, season: i32) -> u8 {
    match kind {
        FLOWER => {
            if season == SPRING {
                tile::BLOOM
            } else {
                tile::BUD
            }
        }
        CANOPY => {
            if season == SUMMER {
                tile::CANOPY
            } else {
                tile::BOUGH
            }
        }
        LEAF => {
            if season == AUTUMN {
                tile::LEAF_PILE
            } else {
                tile::AIR
            }
        }
        DRIFT => {
            if season == WINTER {
                tile::SNOW
            } else {
                tile::AIR
            }
        }
        _ => {
            if season == WINTER {
                tile::FROZEN
            } else {
                tile::WATER
            }
        }
    }
}

/// Casillas que la estación puede cambiar (lo que construyes no se toca)
fn seasonal(t: u8) -> bool {
    matches!(
        t,
        tile::AIR
            | tile::BUD
            | tile::BLOOM
            | tile::CANOPY
            | tile::BOUGH
            | tile::LEAF_PILE
            | tile::SNOW
            | tile::WATER
            | tile::FROZEN
    )
}

impl RealmWorld {
    /// Pone las casillas de la estación de una vez, sin efectos (al cargar
    /// una partida y para depurar)
    pub fn set_season_now(&mut self) {
        if self.season_cells.is_empty() {
            return;
        }
        self.season = self.season.rem_euclid(4);
        self.season_apply(&mut Vec::new(), false);
    }

    /// Cambia cada casilla de temporada según `season`
    fn season_apply(&mut self, _events: &mut Vec<RealmEvent>, show: bool) {
        let s = self.season;
        let cols = self.cols;
        let (pc, pr) = ((self.pcx() / TS).floor() as i32, (self.pcy() / TS).floor() as i32);
        let swimming = is_water(self.tile_at(pc, pr));
        let (vx0, vy0) = (self.camera_x, self.camera_y);
        let color = [fxc::PINK, fxc::GREEN, fxc::ORANGE, fxc::ICE][s as usize];
        let mut shown = 0;
        for k in 0..self.season_cells.len() {
            let (i, kind) = self.season_cells[k];
            let i = i as usize;
            let t = self.tiles[i];
            if !seasonal(t) {
                continue;
            }
            let (c, r) = ((i % cols) as i32, (i / cols) as i32);
            let mut want = slot_tile(kind, s);
            // Si estás nadando debajo, el hielo te deja un agujero para respirar
            if want == tile::FROZEN && swimming && (c - pc).abs() <= 1 && pr >= r {
                want = tile::WATER;
            }
            if t == want {
                continue;
            }
            self.set_tile(c, r, want);
            if show && shown < 36 && (c + r) % 3 == 0 {
                let (x, y) = (c as f32 * TS + TS * 0.5, r as f32 * TS + TS * 0.5);
                if x > vx0 - 64.0 && x < vx0 + 900.0 && y > vy0 - 64.0 && y < vy0 + 480.0 {
                    let kind = if s == AUTUMN { fxk::DEBRIS } else { fxk::SPARKLE };
                    self.fx(kind, x, y, color, 2);
                    shown += 1;
                }
            }
        }
        self.lift_out_of_season();
    }

    /// Si la nieve, el hielo o las hojas aparecieron donde estabas, te deja
    /// parado encima (y a los bichos también)
    fn lift_out_of_season(&mut self) {
        for _ in 0..12 {
            let p = &self.player;
            let c0 = ((p.x + 2.0) / TS).floor() as i32;
            let c1 = ((p.x + p.w - 2.0) / TS).floor() as i32;
            let r0 = ((p.y + 2.0) / TS).floor() as i32;
            let r1 = ((p.y + p.h - 1.0) / TS).floor() as i32;
            let mut top: Option<i32> = None;
            for r in r0..=r1 {
                for c in c0..=c1 {
                    if self.player_solid(c, r) {
                        top = Some(top.map_or(r, |t: i32| t.min(r)));
                    }
                }
            }
            match top {
                None => break,
                Some(r) => {
                    self.player.y = r as f32 * TS - self.player.h - 0.01;
                    self.player.vy = 0.0;
                    self.player.on_ground = true;
                }
            }
        }
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive {
                continue;
            }
            for _ in 0..12 {
                let e = &self.enemies[idx];
                let c = ((e.x + e.w * 0.5) / TS).floor() as i32;
                let r = ((e.y + e.h - 2.0) / TS).floor() as i32;
                if !is_solid(self.tile_at(c, r)) {
                    break;
                }
                let e = &mut self.enemies[idx];
                e.y = r as f32 * TS - e.h;
                e.vy = 0.0;
            }
        }
    }

    /// X pasa a la estación siguiente; Y vuelve a la anterior
    pub(super) fn season_tool(&mut self, events: &mut Vec<RealmEvent>, forward: bool) {
        if self.season_cool > 0 {
            return;
        }
        self.season_cool = SEASON_COOL;
        self.season = (self.season + if forward { 1 } else { 3 }).rem_euclid(4);
        self.season_shifts += 1;
        let s = self.season as usize;
        let (x, y) = (self.pcx(), self.player.y - 10.0);
        let color = [fxc::PINK, fxc::GREEN, fxc::ORANGE, fxc::ICE][s];
        self.text(x, y, SEASON_NAMES[s], color);
        let cy = self.pcy();
        self.fx(fxk::RING, x, cy, color, 16);
        self.fx(fxk::SPARKLE, x, cy, fxc::WHITE, 8);
        events.push(RealmEvent::Sfx(["season_spring", "season_summer", "season_autumn", "season_winter"][s]));
        self.season_apply(events, true);
        if self.season_shifts <= 4 {
            let tip = [
                "SPRING: the buds open into flowers you can stand on",
                "SUMMER: the oak canopies grow thick enough to walk on",
                "AUTUMN: the leaves pile up on the ground. Jump on a pile to fly high!",
                "WINTER: the ponds freeze over and snowdrifts pile up",
            ][s];
            self.show_hint(tip, 220);
        }
    }

    /// Abejorro: vuela y se lanza hacia ti (más lento en otoño); en invierno
    /// duerme en el suelo
    pub(super) fn bumblebee_step(&mut self, idx: usize, dx: f32, dy: f32) {
        if self.season == WINTER {
            self.enemies[idx].state = 2;
            self.walker_step(idx, 0.0);
            return;
        }
        let sp = if self.season == AUTUMN { 1.5 } else { 3.0 };
        let e = &mut self.enemies[idx];
        if e.state == 1 {
            e.timer += 1;
            e.x += e.vx;
            e.y += e.vy;
            if e.timer > 55 || e.hurt_timer > 0 {
                e.state = 0;
                e.timer = -70;
            }
        } else {
            e.state = 0;
            e.timer += 1;
            let t = e.tick as f32;
            let tx = e.home_x + (t * 0.02).sin() * 44.0;
            let ty = e.home_y + (t * 0.08).sin() * 10.0;
            e.x += ((tx - e.x) * 0.05).clamp(-2.0, 2.0);
            e.y += ((ty - e.y) * 0.05).clamp(-2.0, 2.0);
            e.vy = 0.0;
            if e.timer >= 0 && dx.abs() < 220.0 && dy.abs() < 170.0 && e.hurt_timer == 0 {
                let d = dx.hypot(dy).max(1.0);
                e.vx = dx / d * sp;
                e.vy = dy / d * sp;
                e.state = 1;
                e.timer = 0;
            }
        }
        let vx = if e.state == 1 { e.vx } else { dx };
        if vx.abs() > 0.3 {
            e.dir = vx.signum();
        }
        e.on_ground = false;
    }

    /// Erizo: camina; en otoño rueda hecho bola de púas hacia ti; en
    /// invierno hiberna
    pub(super) fn hedgehog_step(&mut self, idx: usize, dx: f32, dy: f32) {
        match self.season {
            AUTUMN => {
                {
                    let e = &mut self.enemies[idx];
                    e.state = 1;
                    if e.on_ground && e.hurt_timer == 0 && dx.abs() < 320.0 && dy.abs() < 120.0 {
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    }
                }
                self.walker_step(idx, 2.7);
            }
            WINTER => {
                self.enemies[idx].state = 2;
                self.walker_step(idx, 0.0);
            }
            _ => {
                self.enemies[idx].state = 0;
                self.walker_step(idx, 0.8);
            }
        }
    }

    /// Escarchín: en invierno patina rápido y lanza bolas de nieve; el resto
    /// del año anda despacio, medio derretido
    pub(super) fn frostling_step(&mut self, events: &mut Vec<RealmEvent>, idx: usize, dx: f32, dy: f32) {
        if self.season != WINTER {
            let e = &mut self.enemies[idx];
            e.state = 0;
            e.timer = 0;
            self.walker_step(idx, 0.5);
            return;
        }
        let near = dx.abs() < 360.0 && dy.abs() < 200.0;
        let throw = {
            let e = &mut self.enemies[idx];
            e.timer += 1;
            if near && e.on_ground && e.hurt_timer == 0 && e.timer % 30 == 0 {
                e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
            }
            e.state = if e.timer % 120 >= 100 { 2 } else { 1 };
            near && e.timer % 120 == 110
        };
        let speed = if self.enemies[idx].state == 2 {
            0.0
        } else if near {
            2.3
        } else {
            1.4
        };
        self.walker_step(idx, speed);
        if throw {
            let (ex, ey) = {
                let e = &self.enemies[idx];
                (e.x + e.w * 0.5, e.y + 4.0)
            };
            self.spawn_enemy_shot(ProjectileKind::Snowball, ex, ey, (dx / 46.0).clamp(-5.0, 5.0), -6.0, paint::NONE);
            events.push(RealmEvent::Sfx("snow_throw"));
        }
    }

    /// ¿La charca del claro está helada?
    fn pond_frozen(&self) -> bool {
        (POND_C0..=POND_C1).all(|c| self.tile_at(c, ARENA_FLOOR) == tile::FROZEN)
    }

    /// Bellotas que caen de las copas cuando el Ciervo brama en su furia
    fn drop_acorns(&mut self, px: f32) {
        let lo = ARENA_L as f32 * TS + 16.0;
        let hi = (ARENA_R + 1) as f32 * TS - 16.0;
        for (k, off) in [-96.0f32, 0.0, 96.0].iter().enumerate() {
            let id = self.next_id;
            self.next_id += 1;
            self.projectiles.push(Projectile {
                id,
                kind: ProjectileKind::Acorn,
                x: (px + off).clamp(lo, hi),
                y: (ARENA_FLOOR - 9) as f32 * TS - k as f32 * 40.0,
                vx: 0.0,
                vy: 0.5,
                color: paint::NONE,
                life: 200,
                max_life: 200,
                player_owned: false,
                radius: 9.0,
            });
        }
    }

    /// El Ciervo Anciano: espera, embiste, salta la charca o resbala en ella
    /// si está helada, cae de lado y brama para llamar al verano
    fn update_stag(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::ElderStag || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let px = self.pcx();
        let floor_y = ARENA_FLOOR as f32 * TS - g.h;
        let lo = ARENA_L as f32 * TS + 4.0;
        let hi = (ARENA_R + 1) as f32 * TS - g.w - 4.0;
        let (p0, p1) = (POND_C0 as f32 * TS, (POND_C1 + 1) as f32 * TS);
        let frozen = self.pond_frozen();
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut slipped = false;
        let mut bellow = false;
        let mut acorns = false;
        let mut shake = 0.0f32;
        let face = |g: &Guardian| if px > g.x + g.w * 0.5 { 1.0 } else { -1.0 };
        match g.state {
            0 => {
                // Te mira, se acerca despacio sin pisar la charca y escarba
                g.y = floor_y;
                g.vy = 0.0;
                g.stun = 0;
                g.vx = face(&g);
                let nx = (g.x + g.vx * 0.6).clamp(lo, hi);
                let over_pond = nx + g.w > p0 && nx < p1;
                if !over_pond {
                    g.x = nx;
                }
                if g.state_timer >= STAG_WAIT[ph] {
                    g.state = 1;
                    g.state_timer = 0;
                    g.vx = face(&g);
                    sfx.push("stag_charge");
                }
            }
            1 => {
                // Embestida
                let dir = if g.vx < 0.0 { -1.0 } else { 1.0 };
                let nx = g.x + dir * STAG_CHARGE[ph];
                let front = if dir > 0.0 { nx + g.w } else { nx };
                let was_off = g.x + g.w <= p0 + 1.0 || g.x >= p1 - 1.0;
                if was_off && front > p0 && front < p1 {
                    if frozen {
                        // ¡Resbala en el hielo!
                        g.state = 2;
                        g.state_timer = 0;
                        g.vx = dir * STAG_CHARGE[ph] * 1.5;
                        sfx.push("stag_slip");
                    } else {
                        // Salta la charca
                        g.state = 5;
                        g.state_timer = 0;
                        g.vx = dir * 7.2;
                        g.vy = -10.0;
                        sfx.push("jump");
                    }
                    g.x = nx;
                } else if nx <= lo || nx >= hi {
                    g.x = nx.clamp(lo, hi);
                    g.state = 0;
                    g.state_timer = 0;
                    shake = 7.0;
                    sfx.push("bump");
                    if g.phase == 2 {
                        acorns = true;
                    }
                } else {
                    g.x = nx;
                }
                if self.frame % 6 == 0 {
                    let fx = if dir > 0.0 { g.x } else { g.x + g.w };
                    self.fx(fxk::DUST, fx, g.y + g.h, fxc::CREAM, 2);
                }
            }
            2 => {
                // Patina por el hielo dando vueltas hasta caer de lado
                g.x = (g.x + g.vx).clamp(lo, hi);
                g.vx *= 0.985;
                let past = g.x >= p1 || g.x + g.w <= p0;
                if past || g.vx.abs() < 1.2 || g.x <= lo || g.x >= hi || g.state_timer > 80 {
                    g.state = 3;
                    g.state_timer = 0;
                    g.stun = STAG_STUN[ph];
                    g.vx = 0.0;
                    slipped = true;
                }
                if self.frame % 4 == 0 {
                    self.fx(fxk::SPARKLE, g.x + g.w * 0.5, g.y + g.h, fxc::ICE, 2);
                }
            }
            3 => {
                // Caído de lado: se le pisa el lomo
                g.y = floor_y;
                g.vx = 0.0;
                g.stun -= 1;
                if g.stun <= 0 {
                    g.stun = 0;
                    g.state = 4;
                    g.state_timer = 0;
                }
            }
            4 => {
                // Se levanta y brama: llega el verano
                g.y = floor_y;
                g.vx = 0.0;
                g.stun = 0;
                if g.state_timer == 24 {
                    bellow = true;
                    if g.phase == 2 {
                        acorns = true;
                    }
                }
                if g.state_timer >= 60 {
                    g.state = 0;
                    g.state_timer = 0;
                }
            }
            _ => {
                // En el aire, saltando la charca
                g.x = (g.x + g.vx).clamp(lo, hi);
                g.vy = (g.vy + 0.5).min(12.0);
                g.y += g.vy;
                if g.y >= floor_y {
                    g.y = floor_y;
                    g.vy = 0.0;
                    g.state = 1;
                    g.state_timer = 0;
                    shake = 4.0;
                    sfx.push("land");
                }
            }
        }
        if g.state != 3 && g.vx.abs() > 0.1 {
            self.stag_dir = g.vx.signum();
        }
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        self.guardian = Some(g);
        if shake > 0.0 {
            self.shake = self.shake.max(shake);
        }
        if slipped {
            self.stag_slips += 1;
            self.shake = self.shake.max(8.0);
            self.fx(fxk::SPARKLE, gx, gy + 60.0, fxc::ICE, 16);
            self.text(gx, gy - 20.0, "SLIPPED!", fxc::ICE);
            sfx.push("stag_slip");
            events.push(RealmEvent::Haptic("heavy"));
            if self.stag_slips == 1 {
                self.show_hint("It slipped on the ice! Stomp its back before it gets up", 240);
            }
        }
        if bellow {
            self.season = SUMMER;
            self.season_cool = SEASON_COOL;
            self.season_apply(events, true);
            self.fx(fxk::RING, gx, gy + 20.0, fxc::GREEN, 20);
            self.fx(fxk::DEBRIS, gx, gy, fxc::GREEN, 14);
            self.text(gx, gy - 24.0, "BELLOW! SUMMER!", fxc::GREEN);
            sfx.push("stag_bellow");
            if self.stag_slips <= 1 {
                self.show_hint(
                    "The Stag bellowed and called the summer. Bring back the winter and wait across the pond!",
                    260,
                );
            }
        }
        if acorns {
            self.drop_acorns(px);
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
    }

    pub(super) fn update_seasons(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Seasons {
            return;
        }
        if self.season_cool > 0 {
            self.season_cool -= 1;
        }
        // Pasos sobre el hielo de las charcas
        if self.player.on_ground && self.player.vx.abs() > 1.0 && self.frame % 20 == 0 {
            let c = (self.pcx() / TS).floor() as i32;
            let r = ((self.player.y + self.player.h + 2.0) / TS).floor() as i32;
            if self.tile_at(c, r) == tile::FROZEN {
                self.ice_steps += 1;
            }
        }
        self.update_stag(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const SEASONS_LEVEL: usize = 19;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 760.0, 360.0);
        }
    }

    fn press(w: &mut RealmWorld, input: RealmInput) {
        w.step(input, 760.0, 360.0);
        w.step(RealmInput::default(), 760.0, 360.0);
    }

    /// Pone al jugador con el centro en la columna `c` y los pies en la fila `foot`
    fn put(w: &mut RealmWorld, c: f32, foot: i32) {
        w.player.x = c * TS - w.player.w * 0.5;
        w.player.y = foot as f32 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.on_ground = true;
        w.player.invuln = 600;
        w.camera_x = w.player.x - 380.0;
        w.camera_y = w.player.y - 180.0;
        idle(w, 3);
    }

    fn grove() -> RealmWorld {
        let mut w = build_realm_world(SEASONS_LEVEL);
        idle(&mut w, 5);
        w
    }

    fn no_enemies(w: &mut RealmWorld) {
        for e in w.enemies.iter_mut() {
            e.alive = false;
            e.respawn_timer = 1_000_000;
        }
    }

    fn count(w: &RealmWorld, t: u8) -> usize {
        w.tiles.iter().filter(|&&v| v == t).count()
    }

    fn slots(w: &RealmWorld, kind: u8) -> Vec<(i32, i32)> {
        w.season_cells
            .iter()
            .filter(|&&(_, k)| k == kind)
            .map(|&(i, _)| ((i as usize % w.cols) as i32, (i as usize / w.cols) as i32))
            .collect()
    }

    fn x_btn() -> RealmInput {
        RealmInput { fire: true, ..Default::default() }
    }

    fn y_btn() -> RealmInput {
        RealmInput { spin: true, ..Default::default() }
    }

    /// Gira el año con X hasta llegar a `s`
    fn season_to(w: &mut RealmWorld, s: i32) {
        while w.season != s {
            idle(w, SEASON_COOL as usize + 1);
            press(w, x_btn());
        }
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = grove();
        assert_eq!(w.realm, RealmId::Seasons);
        assert_eq!(w.season, SPRING);
        for (kind, n) in [(FLOWER, 12), (CANOPY, 40), (LEAF, 6), (DRIFT, 12), (POND, 40)] {
            assert!(slots(&w, kind).len() >= n, "slot {}: {}", kind, slots(&w, kind).len());
        }
        assert!(count(&w, tile::BLOOM) >= 12);
        assert!(count(&w, tile::BOUGH) >= 40);
        assert_eq!(count(&w, tile::CANOPY), 0);
        assert_eq!(count(&w, tile::LEAF_PILE), 0);
        assert!(count(&w, tile::BARK) >= 20);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 2);
        for k in [EnemyKind::Bumblebee, EnemyKind::Hedgehog, EnemyKind::Frostling] {
            assert!(w.enemies.iter().filter(|e| e.kind == k).count() >= 4, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::ElderStag);
        assert!(w.gong_x > 0.0);
        // La charca del claro es agua en primavera
        assert!((POND_C0..=POND_C1).all(|c| w.tile_at(c, ARENA_FLOOR) == tile::WATER));
    }

    #[test]
    fn the_year_turns_and_the_tiles_follow() {
        let mut w = grove();
        no_enemies(&mut w);
        put(&mut w, 8.5, 78);
        let (fc, fr) = slots(&w, FLOWER)[0];
        let (cc, cr) = slots(&w, CANOPY)[0];
        let (lc, lr) = slots(&w, LEAF)[0];
        let (dc, dr) = slots(&w, DRIFT)[0];
        let (pc, pr) = slots(&w, POND)[0];
        assert_eq!(w.tile_at(fc, fr), tile::BLOOM);
        press(&mut w, x_btn());
        assert_eq!(w.season, SUMMER);
        assert_eq!(w.season_shifts, 1);
        assert_eq!(w.tile_at(fc, fr), tile::BUD);
        assert_eq!(w.tile_at(cc, cr), tile::CANOPY);
        // Enfriamiento: otro X enseguida no cambia nada
        press(&mut w, x_btn());
        assert_eq!(w.season, SUMMER);
        season_to(&mut w, AUTUMN);
        assert_eq!(w.tile_at(cc, cr), tile::BOUGH);
        assert_eq!(w.tile_at(lc, lr), tile::LEAF_PILE);
        season_to(&mut w, WINTER);
        assert_eq!(w.tile_at(lc, lr), tile::AIR);
        assert_eq!(w.tile_at(dc, dr), tile::SNOW);
        assert_eq!(w.tile_at(pc, pr), tile::FROZEN);
        season_to(&mut w, SPRING);
        assert_eq!(w.tile_at(dc, dr), tile::AIR);
        assert_eq!(w.tile_at(pc, pr), tile::WATER);
        assert_eq!(w.tile_at(fc, fr), tile::BLOOM);
        // Y vuelve atrás: de primavera a invierno
        idle(&mut w, SEASON_COOL as usize + 1);
        press(&mut w, y_btn());
        assert_eq!(w.season, WINTER);
        assert_eq!(w.season_shifts, 5);
        // Un bloque construido no se lo lleva la estación
        let (bc, br) = slots(&w, DRIFT)[1];
        w.set_tile(bc, br, tile::BUILT);
        season_to(&mut w, SPRING);
        assert_eq!(w.tile_at(bc, br), tile::BUILT);
    }

    #[test]
    fn a_leaf_pile_throws_you_high() {
        let mut w = grove();
        no_enemies(&mut w);
        put(&mut w, 8.5, 78);
        season_to(&mut w, AUTUMN);
        let (lc, lr) = slots(&w, LEAF)[0];
        w.player.x = lc as f32 * TS + TS * 0.5 - w.player.w * 0.5;
        w.player.y = (lr - 2) as f32 * TS - w.player.h;
        w.player.vy = 2.0;
        w.player.on_ground = false;
        let mut top = w.player.y;
        for _ in 0..50 {
            idle(&mut w, 1);
            top = top.min(w.player.y);
        }
        assert!(w.leaf_bounces >= 1, "bounced");
        assert!(top < (lr - 7) as f32 * TS, "it throws you high: {}", top / TS);
    }

    #[test]
    fn the_ice_lifts_you_and_leaves_a_hole_to_breathe() {
        let mut w = grove();
        no_enemies(&mut w);
        put(&mut w, 8.5, 78);
        season_to(&mut w, AUTUMN);
        // Parado en la orilla del lago: el ventisquero aparece y te sube
        let drift = slots(&w, DRIFT);
        let (dc, dr) = *drift.iter().max_by_key(|&&(_, r)| r).unwrap();
        w.player.x = dc as f32 * TS + TS * 0.5 - w.player.w * 0.5;
        w.player.y = (dr + 1) as f32 * TS - w.player.h;
        w.player.vy = 0.0;
        idle(&mut w, SEASON_COOL as usize + 1);
        press(&mut w, x_btn());
        assert_eq!(w.season, WINTER);
        let p = &w.player;
        let (c0, c1) = (((p.x + 2.0) / TS).floor() as i32, ((p.x + p.w - 2.0) / TS).floor() as i32);
        let (r0, r1) = (((p.y + 2.0) / TS).floor() as i32, ((p.y + p.h - 1.0) / TS).floor() as i32);
        for r in r0..=r1 {
            for c in c0..=c1 {
                assert!(!is_solid(w.tile_at(c, r)), "not stuck in the snow at {},{}", c, r);
            }
        }
        // Nadando bajo la charca: el hielo deja un agujero encima
        season_to(&mut w, SPRING);
        let (pc, pr) = slots(&w, POND)[10];
        w.player.x = pc as f32 * TS + TS * 0.5 - w.player.w * 0.5;
        w.player.y = (pr + 3) as f32 * TS;
        w.player.vy = 0.0;
        idle(&mut w, 1);
        w.season = AUTUMN;
        w.season_cool = 0;
        w.player.x = pc as f32 * TS + TS * 0.5 - w.player.w * 0.5;
        w.player.y = (pr + 3) as f32 * TS;
        w.season_tool(&mut Vec::new(), true);
        assert_eq!(w.season, WINTER);
        assert_eq!(w.tile_at(pc, pr), tile::WATER, "a hole to breathe");
        assert_eq!(w.tile_at(pc + 6, pr), tile::FROZEN);
    }

    #[test]
    fn the_bugs_follow_the_seasons() {
        let mut w = grove();
        put(&mut w, 8.5, 78);
        let find = |w: &RealmWorld, k: EnemyKind| w.enemies.iter().position(|e| e.kind == k && e.alive).unwrap();
        let bee = find(&w, EnemyKind::Bumblebee);
        let hog = find(&w, EnemyKind::Hedgehog);
        let frost = find(&w, EnemyKind::Frostling);
        let watch = |w: &mut RealmWorld, idx: usize| {
            // Cámara y jugador cerca del bicho para que se mueva
            let e = w.enemies[idx].clone();
            w.player.x = e.x + 160.0;
            w.player.y = e.y + e.h - w.player.h;
            w.player.invuln = 600;
            w.camera_x = w.player.x - 380.0;
            w.camera_y = w.player.y - 180.0;
            idle(w, 20);
        };
        watch(&mut w, hog);
        assert_eq!(w.enemies[hog].state, 0, "the hedgehog walks in spring");
        season_to(&mut w, AUTUMN);
        watch(&mut w, hog);
        assert_eq!(w.enemies[hog].state, 1, "it rolls into a spiky ball in autumn");
        season_to(&mut w, WINTER);
        watch(&mut w, hog);
        assert_eq!(w.enemies[hog].state, 2, "it hibernates in winter");
        watch(&mut w, bee);
        assert_eq!(w.enemies[bee].state, 2, "the bee sleeps in winter");
        watch(&mut w, frost);
        assert_ne!(w.enemies[frost].state, 0, "the frostling is lively in winter");
        season_to(&mut w, SPRING);
        watch(&mut w, frost);
        assert_eq!(w.enemies[frost].state, 0, "and slow the rest of the year");
    }

    fn wake(w: &mut RealmWorld) {
        no_enemies(w);
        if let Some(g) = w.guardian.as_mut() {
            g.active = true;
            g.state = 0;
            g.state_timer = 0;
            g.x = g.home_x;
            g.y = g.home_y;
        }
        put_west(w);
        idle(w, 2);
        assert!(w.guardian.as_ref().unwrap().active);
    }

    /// Deja al jugador del lado oeste de la charca, lejos del Ciervo
    fn put_west(w: &mut RealmWorld) {
        w.player.x = (ARENA_L + 2) as f32 * TS;
        w.player.y = ARENA_FLOOR as f32 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.on_ground = true;
        w.player.invuln = 600;
    }

    fn calm(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            put_west(w);
            idle(w, 1);
        }
    }

    fn winter_now(w: &mut RealmWorld) {
        while w.season != WINTER {
            calm(w, SEASON_COOL as usize + 1);
            w.season_tool(&mut Vec::new(), w.season != SPRING);
        }
    }

    #[test]
    fn the_stag_leaps_the_water_and_slips_on_the_ice() {
        let mut w = grove();
        wake(&mut w);
        let hp = w.guardian.as_ref().unwrap().hp;
        // Con la charca de agua, la salta
        let mut leapt = false;
        for _ in 0..400 {
            calm(&mut w, 1);
            leapt |= w.guardian.as_ref().unwrap().state == 5;
        }
        assert!(leapt, "it leaps over the water");
        assert_eq!(w.stag_slips, 0);
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp, "untouchable while it stands");
        // Vuelve a su lado de la charca
        w.guardian.as_mut().unwrap().x = (POND_C1 + 4) as f32 * TS;
        w.guardian.as_mut().unwrap().state = 0;
        winter_now(&mut w);
        let mut down = false;
        for _ in 0..400 {
            calm(&mut w, 1);
            if w.guardian.as_ref().unwrap().state == 3 {
                down = true;
                break;
            }
        }
        assert!(down && w.stag_slips == 1, "it slips on the ice");
        let g = w.guardian.as_ref().unwrap();
        assert!(g.stun > 0 && (g.y + g.h - ARENA_FLOOR as f32 * TS).abs() < 1.0);
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp - 2);
        // Al levantarse brama y llega el verano
        for _ in 0..400 {
            calm(&mut w, 1);
            if w.season == SUMMER {
                break;
            }
        }
        assert_eq!(w.season, SUMMER, "its bellow calls the summer");
        assert!((POND_C0..=POND_C1).all(|c| w.tile_at(c, ARENA_FLOOR) == tile::WATER));
    }

    /// 3.27.1: crates built over the pond by mistake come back with a slam
    /// (▼ in the air), the pond gets its water or ice back and the Stag slips
    #[test]
    fn crates_over_the_pond_come_back_with_a_slam() {
        let mut w = grove();
        no_enemies(&mut w);
        for c in POND_C0..=POND_C1 {
            w.set_tile(c, ARENA_FLOOR, tile::BUILT);
        }
        w.player.blocks = 0;
        // Two slams, each one over three crates
        for c in [POND_C0 + 1, POND_C1 - 1] {
            w.player.x = (c as f32 + 0.5) * TS - w.player.w * 0.5;
            w.player.y = (ARENA_FLOOR - 3) as f32 * TS - w.player.h;
            w.player.vx = 0.0;
            w.player.vy = 0.0;
            w.player.on_ground = false;
            w.player.swimming = false;
            w.player.invuln = 600;
            let mut evs = w.step(RealmInput { down: true, ..Default::default() }, 760.0, 360.0);
            for _ in 0..30 {
                evs.extend(w.step(RealmInput::default(), 760.0, 360.0));
            }
            assert!(evs.iter().any(|e| matches!(e, RealmEvent::Sfx("break_block"))), "the slam breaks the crates");
        }
        assert_eq!(w.player.blocks, 6, "the six crates go back to your pack");
        assert!(
            (POND_C0..=POND_C1).all(|c| w.tile_at(c, ARENA_FLOOR) == tile::WATER),
            "the pond has its water back"
        );
        // A crate taken back in winter leaves ice, so the Stag slips again
        winter_now(&mut w);
        w.set_tile(POND_C0 + 2, ARENA_FLOOR, tile::BUILT);
        assert!(!w.pond_frozen());
        w.player.x = (POND_C0 as f32 + 2.5) * TS - w.player.w * 0.5;
        w.player.y = (ARENA_FLOOR - 3) as f32 * TS - w.player.h;
        w.player.vy = 0.0;
        w.player.on_ground = false;
        w.player.swimming = false;
        w.step(RealmInput { down: true, ..Default::default() }, 760.0, 360.0);
        idle(&mut w, 30);
        assert!(w.pond_frozen(), "the pond is frozen again");
    }

    #[test]
    fn the_stag_can_be_beaten_and_drops_acorns_in_its_fury() {
        let mut w = grove();
        wake(&mut w);
        for round in 0..12 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            // Que vuelva a su lado de la charca y que llegue el invierno
            {
                let g = w.guardian.as_mut().unwrap();
                g.x = (POND_C1 + 4) as f32 * TS;
                g.y = ARENA_FLOOR as f32 * TS - g.h;
                g.vy = 0.0;
                g.state = 0;
                g.state_timer = 0;
            }
            winter_now(&mut w);
            for _ in 0..400 {
                calm(&mut w, 1);
                if w.guardian.as_ref().unwrap().state == 3 {
                    break;
                }
            }
            calm(&mut w, 10);
            // Pisotones sobre el lomo
            for _ in 0..4 {
                let g = w.guardian.as_ref().unwrap().clone();
                if g.defeated || g.stun <= 0 {
                    break;
                }
                w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
                w.player.y = g.y - w.player.h - 6.0;
                w.player.vy = 6.0;
                w.player.on_ground = false;
                idle(&mut w, 2);
                idle(&mut w, 30);
            }
            assert!(round < 11, "the Stag should have fallen");
        }
        assert!(w.guardian.as_ref().unwrap().defeated, "beaten");
        assert!(w.stag_slips >= 2);
        // En su furia caen bellotas cuando choca o brama
        let mut w = grove();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        let mut acorns = false;
        for _ in 0..600 {
            calm(&mut w, 1);
            acorns |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Acorn);
        }
        assert!(acorns, "in its fury acorns fall");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = grove();
        no_enemies(&mut w);
        put(&mut w, 8.5, 78);
        season_to(&mut w, WINTER);
        w.leaf_bounces = 7;
        w.ice_steps = 12;
        w.stag_slips = 1;
        let shifts = w.season_shifts;
        let s = w.to_save_string();
        let mut w2 = build_realm_world(SEASONS_LEVEL);
        assert!(w2.apply_save(&s));
        assert_eq!(w2.season, WINTER);
        assert_eq!((w2.season_shifts, w2.leaf_bounces, w2.ice_steps, w2.stag_slips), (shifts, 7, 12, 1));
        assert_eq!(count(&w2, tile::FROZEN), count(&w, tile::FROZEN));
        assert_eq!(count(&w2, tile::SNOW), count(&w, tile::SNOW));
        assert_eq!(count(&w2, tile::BUD), count(&w, tile::BUD));
        // Una partida vieja (sin la clave nueva) carga en primavera
        let old: String = s.split('\n').filter(|l| !l.starts_with("est=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(SEASONS_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!(w3.season, SPRING);
        assert_eq!(w3.season_shifts, 0);
        assert_eq!(count(&w3, tile::BLOOM), count(&build_realm_world(SEASONS_LEVEL), tile::BLOOM));
        assert_eq!(count(&w3, tile::FROZEN), 0);
    }
}
