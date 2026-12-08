// ============================================================================
// R-19 PUERTO DE MAREAS: la marea sube y baja cuando tú quieres.
//  - X: MAREA ALTA. La caracola lunar sube la marea un nivel (baja, media o
//    alta) y el agua sube fila a fila por todo el mar del puerto.
//  - Y: MAREA BAJA. La baja un nivel: el fondo del mar queda en seco y se
//    puede caminar por las cuevas y las bodegas.
//  - Las BALSAS flotan sobre el agua: si estás encima, la marea te sube.
//  - Las ALMEJAS GIGANTES sólo se abren bajo el agua.
//  - Bichos anfibios: el saltarín del fango, la estrella de marea (bajo el
//    agua gira como una sierra) y el pez sierra (en seco queda varado).
//  - El Rey Campana es intocable en el agua. Si bajas la marea mientras
//    nada, queda varado boca arriba: písale la panza. Después toca su
//    campana y la marea vuelve a subir.
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Columnas del mar del puerto (donde sube y baja la marea)
pub const SEA_C0: i32 = 42;
pub const SEA_C1: i32 = 297;
/// Fila de la superficie del agua con marea baja, media y alta
pub const TIDE_ROWS: [i32; 3] = [91, 85, 79];
/// Fotogramas por fila que sube o baja el agua y enfriamiento de la caracola
pub const TIDE_TICK: i32 = 6;
pub const TIDE_COOL: i32 = 20;
/// Laguna de la Campana: columnas, suelo y tamaño del Rey
pub const ARENA_L: i32 = 262;
pub const ARENA_R: i32 = 289;
pub const ARENA_FLOOR: i32 = 90;
pub const KING_W: f32 = 88.0;
pub const KING_H: f32 = 60.0;
/// Tiempo varado (fase 1 / fase 2), velocidad nadando y espera en seco antes
/// de tocar la campana
pub const KING_STUN: [i32; 2] = [240, 180];
pub const KING_SPEED: [f32; 2] = [1.5, 2.2];
pub const KING_DRY_WAIT: i32 = 110;

/// Arma la lista de casillas que cubre la marea y pone el agua de la marea
/// media (la del mapa recién creado).
pub fn init_tides(w: &mut RealmWorld) {
    let r0 = TIDE_ROWS[2] - 1;
    w.tide_cells.clear();
    for r in r0..(w.rows as i32 - 1) {
        for c in SEA_C0..=SEA_C1 {
            let i = r as usize * w.cols + c as usize;
            let t = w.tiles[i];
            if t == tile::AIR || t == tile::WATER || t == tile::RAFT {
                w.tide_cells.push(i as u32);
            }
        }
    }
    w.tide_level = 1;
    w.set_tide_now();
    w.dirty_tiles.clear();
}

impl RealmWorld {
    /// Pone el agua, las balsas y las almejas de `tide_level` de una vez, sin
    /// mover a nadie (al crear el mapa y al cargar una partida)
    pub fn set_tide_now(&mut self) {
        if self.tide_cells.is_empty() {
            return;
        }
        self.tide_level = self.tide_level.clamp(0, 2);
        self.tide_row = TIDE_ROWS[self.tide_level as usize];
        self.tide_tick = 0;
        for k in 0..self.tide_cells.len() {
            let i = self.tide_cells[k] as usize;
            if self.tiles[i] == tile::RAFT {
                self.tiles[i] = tile::AIR;
            }
        }
        for rf in self.rafts.iter_mut() {
            rf.row = -1;
        }
        self.tide_apply(&mut Vec::new(), false);
    }

    /// Agua, balsas y almejas según `tide_row`. Con `carry`, la balsa lleva a
    /// quien esté parado encima.
    fn tide_apply(&mut self, events: &mut Vec<RealmEvent>, carry: bool) {
        let surf = self.tide_row;
        let cols = self.cols;
        for k in 0..self.tide_cells.len() {
            let i = self.tide_cells[k] as usize;
            let t = self.tiles[i];
            if t == tile::AIR || t == tile::WATER {
                let r = (i / cols) as i32;
                let want = if r >= surf { tile::WATER } else { tile::AIR };
                if t != want {
                    self.set_tile((i % cols) as i32, r, want);
                }
            }
        }
        for k in 0..self.rafts.len() {
            let rf = self.rafts[k].clone();
            let want = (surf - 1).clamp(rf.top, rf.floor);
            if want == rf.row {
                continue;
            }
            if carry && rf.row >= 0 {
                let dy = (want - rf.row) as f32 * TS;
                let (x0, x1) = (rf.c as f32 * TS, (rf.c + rf.w) as f32 * TS);
                let top = rf.row as f32 * TS;
                let p = &self.player;
                let on = p.x + p.w > x0 + 2.0
                    && p.x < x1 - 2.0
                    && (p.y + p.h - top).abs() < 6.0
                    && p.vy >= -0.5;
                if on {
                    self.player.y += dy;
                    if dy < 0.0 {
                        self.raft_lifts += 1;
                    }
                }
                for e in self.enemies.iter_mut() {
                    if e.alive && e.x + e.w > x0 && e.x < x1 && (e.y + e.h - top).abs() < 6.0 {
                        e.y += dy;
                    }
                }
            }
            if rf.row >= 0 {
                for c in rf.c..rf.c + rf.w {
                    if self.tile_at(c, rf.row) == tile::RAFT {
                        let v = if rf.row >= surf { tile::WATER } else { tile::AIR };
                        self.set_tile(c, rf.row, v);
                    }
                }
            }
            for c in rf.c..rf.c + rf.w {
                let t = self.tile_at(c, want);
                if t == tile::AIR || t == tile::WATER {
                    self.set_tile(c, want, tile::RAFT);
                }
            }
            self.rafts[k].row = want;
        }
        self.update_clams(events);
    }

    /// Las almejas gigantes se abren bajo el agua y se cierran en seco (si
    /// estás adentro te empujan afuera)
    fn update_clams(&mut self, events: &mut Vec<RealmEvent>) {
        let mut opened = false;
        let mut closed = false;
        for k in 0..self.clams.len() {
            let (c, r) = self.clams[k];
            let open = r >= self.tide_row;
            let t = self.tile_at(c, r);
            if open && t == tile::CLAM {
                self.set_tile(c, r, tile::CLAM_OPEN);
                opened = true;
            } else if !open && t == tile::CLAM_OPEN {
                let (x0, y0) = (c as f32 * TS, r as f32 * TS);
                let p = &self.player;
                if p.x + p.w > x0 && p.x < x0 + TS && p.y + p.h > y0 && p.y < y0 + TS {
                    let left = self.pcx() < x0 + TS * 0.5;
                    self.player.x = if left { x0 - self.player.w - 1.0 } else { x0 + TS + 1.0 };
                }
                self.set_tile(c, r, tile::CLAM);
                closed = true;
            }
        }
        let near = self
            .clams
            .iter()
            .any(|&(c, r)| (c as f32 * TS - self.pcx()).abs() < 600.0 && (r as f32 * TS - self.pcy()).abs() < 400.0);
        if near && opened {
            events.push(RealmEvent::Sfx("clam_open"));
        } else if near && closed {
            events.push(RealmEvent::Sfx("clam_shut"));
        }
    }

    /// X sube la marea un nivel; Y la baja
    pub(super) fn tide_tool(&mut self, events: &mut Vec<RealmEvent>, up: bool) {
        if self.tide_cool > 0 {
            return;
        }
        self.tide_cool = TIDE_COOL;
        let (x, y) = (self.pcx(), self.player.y - 10.0);
        let lvl = self.tide_level + if up { 1 } else { -1 };
        if !(0..=2).contains(&lvl) {
            let msg = if up { "HIGHEST TIDE!" } else { "LOWEST TIDE!" };
            self.text(x, y, msg, fxc::SKY);
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }
        self.tide_level = lvl;
        self.tide_shifts += 1;
        let label = ["LOW TIDE", "MID TIDE", "HIGH TIDE"][lvl as usize];
        self.text(x, y, label, fxc::SKY);
        let cy = self.pcy();
        self.fx(fxk::RING, x, cy, fxc::SKY, 14);
        self.fx(fxk::SPARKLE, x, cy, fxc::WHITE, 8);
        events.push(RealmEvent::Sfx(if up { "tide_rise" } else { "tide_fall" }));
    }

    /// ¿El centro del bicho está bajo el agua?
    fn enemy_wet(&self, idx: usize) -> bool {
        let e = &self.enemies[idx];
        let c = ((e.x + e.w * 0.5) / TS).floor() as i32;
        let r = ((e.y + e.h * 0.5) / TS).floor() as i32;
        is_water(self.tile_at(c, r))
    }

    /// Mueve a un bicho nadador sin sacarlo del agua ni meterlo en la roca.
    /// Devuelve si chocó de costado.
    fn swim_move(&mut self, idx: usize, vx: f32, vy: f32) -> bool {
        let (x, y, w, h) = {
            let e = &self.enemies[idx];
            (e.x, e.y, e.w, e.h)
        };
        let mut blocked = false;
        if vx != 0.0 {
            let nx = x + vx;
            let c_edge = ((nx + if vx > 0.0 { w } else { 0.0 }) / TS).floor() as i32;
            let r_top = ((y + 2.0) / TS).floor() as i32;
            let r_bot = ((y + h - 2.0) / TS).floor() as i32;
            if self.solid_at(c_edge, r_top) || self.solid_at(c_edge, r_bot) {
                blocked = true;
            } else {
                self.enemies[idx].x = nx;
            }
        }
        if vy != 0.0 {
            let ny = y + vy;
            let cx = self.enemies[idx].x + w * 0.5;
            let c = (cx / TS).floor() as i32;
            let r_mid = ((ny + h * 0.5) / TS).floor() as i32;
            let r_top = ((ny + 1.0) / TS).floor() as i32;
            let r_bot = ((ny + h - 1.0) / TS).floor() as i32;
            if is_water(self.tile_at(c, r_mid)) && !self.solid_at(c, r_top) && !self.solid_at(c, r_bot) {
                self.enemies[idx].y = ny;
            }
        }
        let e = &mut self.enemies[idx];
        e.vx = vx;
        e.vy = 0.0;
        e.on_ground = false;
        blocked
    }

    /// Saltarín del fango: en seco salta hacia ti; en el agua nada hacia ti
    pub(super) fn mudskipper_step(&mut self, events: &mut Vec<RealmEvent>, idx: usize, dx: f32, dy: f32) {
        let near = dx.abs() < 280.0 && dy.abs() < 200.0;
        if self.enemy_wet(idx) {
            let (dir, tick, hurt) = {
                let e = &mut self.enemies[idx];
                if near && e.hurt_timer == 0 {
                    e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                }
                e.state = 1;
                (e.dir, e.tick, e.hurt_timer)
            };
            let vx = if hurt > 0 { 0.0 } else { dir * if near { 2.3 } else { 1.2 } };
            let vy = if near { (dy * 0.03).clamp(-1.2, 1.2) } else { (tick as f32 * 0.06).sin() * 0.5 };
            if self.swim_move(idx, vx, vy) {
                let e = &mut self.enemies[idx];
                e.dir = -e.dir;
            }
            return;
        }
        let mut hopped = false;
        {
            let e = &mut self.enemies[idx];
            if e.on_ground && e.hurt_timer == 0 {
                e.timer += 1;
                if near && e.timer >= 70 {
                    e.timer = 0;
                    e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    e.vy = -7.0;
                    e.on_ground = false;
                    hopped = true;
                }
            }
        }
        let speed = if self.enemies[idx].on_ground { 0.6 } else { 2.4 };
        self.walker_step(idx, speed);
        let e = &mut self.enemies[idx];
        e.state = if e.on_ground { 0 } else { 2 };
        if hopped && dx.abs() < 400.0 {
            events.push(RealmEvent::Sfx("bounce"));
        }
    }

    /// Estrella de marea: bajo el agua gira (no se pisa) y te sigue; en seco
    /// se arrastra despacio
    pub(super) fn tidestar_step(&mut self, idx: usize, dx: f32, dy: f32) {
        let near = dx.abs() < 260.0 && dy.abs() < 220.0;
        if self.enemy_wet(idx) {
            let (vx, vy) = {
                let e = &mut self.enemies[idx];
                e.state = 1;
                let t = e.tick as f32;
                if near {
                    ((dx * 0.02).clamp(-1.0, 1.0), (dy * 0.02).clamp(-0.9, 0.9))
                } else {
                    ((t * 0.03).sin() * 0.6, (t * 0.05).cos() * 0.3)
                }
            };
            if vx.abs() > 0.05 {
                self.enemies[idx].dir = vx.signum();
            }
            self.swim_move(idx, vx, vy);
            return;
        }
        {
            let e = &mut self.enemies[idx];
            e.state = 0;
            if near && e.on_ground && e.hurt_timer == 0 {
                e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
            }
        }
        self.walker_step(idx, 0.6);
    }

    /// Pez sierra: patrulla el agua y embiste si te ve de frente; en seco
    /// queda varado dando coletazos
    pub(super) fn sawfish_step(&mut self, events: &mut Vec<RealmEvent>, idx: usize, dx: f32, dy: f32) {
        if self.enemy_wet(idx) {
            let (vx, vy) = {
                let e = &mut self.enemies[idx];
                if e.state == 0 || e.state == 3 {
                    e.state = 1;
                    e.timer = -30;
                }
                e.timer += 1;
                if e.state == 2 {
                    if e.timer >= 45 {
                        e.state = 1;
                        e.timer = -70;
                    }
                } else {
                    let ahead = (dx > 0.0) == (e.dir > 0.0);
                    if ahead && dx.abs() < 240.0 && dy.abs() < 48.0 && e.timer >= 0 && e.hurt_timer == 0 {
                        e.state = 2;
                        e.timer = 0;
                        if dx.abs() < 500.0 {
                            events.push(RealmEvent::Sfx("saw_lunge"));
                        }
                    }
                }
                let speed = if e.hurt_timer > 0 {
                    0.0
                } else if e.state == 2 {
                    4.4
                } else {
                    1.3
                };
                let near = dx.abs() < 300.0 && dy.abs() < 200.0;
                let vy = if near && e.state != 2 { (dy * 0.01).clamp(-0.4, 0.4) } else { 0.0 };
                (e.dir * speed, vy)
            };
            if self.swim_move(idx, vx, vy) {
                let e = &mut self.enemies[idx];
                e.dir = -e.dir;
                if e.state == 2 {
                    e.state = 1;
                    e.timer = -70;
                }
            }
            return;
        }
        // Varado: cae al fondo y da coletazos sin avanzar
        {
            let e = &mut self.enemies[idx];
            if e.state != 3 {
                e.state = 3;
                e.timer = 0;
            }
            e.timer += 1;
            if e.on_ground && e.timer % 50 == 0 {
                e.vy = -3.5;
                e.on_ground = false;
                e.dir = -e.dir;
            }
        }
        self.walker_step(idx, 0.0);
    }

    /// El Rey Campana: nada por su laguna, queda varado si la marea lo deja
    /// en seco y toca su campana para que el agua vuelva
    fn update_king(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::BellshellKing || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let (px, py) = (self.pcx(), self.pcy());
        let floor = ARENA_FLOOR as f32 * TS;
        let lo = ARENA_L as f32 * TS + 4.0;
        let hi = (ARENA_R + 1) as f32 * TS - g.w - 4.0;
        let surf_y = self.tide_row as f32 * TS;
        let wet = g.y + g.h * 0.5 > surf_y + 4.0;
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut pearl: Option<(f32, f32, f32, f32)> = None;
        let mut stranded = false;
        let mut tolled = false;
        let fall = |g: &mut Guardian| {
            g.vy = (g.vy + 0.5).min(10.0);
            g.y += g.vy;
            if g.y + g.h >= floor {
                g.y = floor - g.h;
                g.vy = 0.0;
                g.on_ground = true;
            } else {
                g.on_ground = false;
            }
        };
        match g.state {
            0 => {
                if !wet {
                    if g.polarity == 1 {
                        // El agua se fue mientras nadaba: ¡varado!
                        g.state = 1;
                        g.state_timer = 0;
                        g.stun = KING_STUN[ph];
                        g.vy = 0.0;
                        g.polarity = 0;
                        stranded = true;
                    } else {
                        g.state = 3;
                        g.state_timer = 0;
                    }
                } else {
                    g.polarity = 1;
                    g.stun = 0;
                    let sp = KING_SPEED[ph];
                    let tx = (px - g.w * 0.5).clamp(lo, hi);
                    let (y_lo, y_hi) = (surf_y + 8.0, floor - g.h);
                    let ty = if y_lo > y_hi { y_hi } else { (py - g.h * 0.5).clamp(y_lo, y_hi) };
                    g.vx = (tx - g.x).clamp(-sp, sp);
                    g.x += g.vx;
                    g.y += (ty - g.y).clamp(-sp * 0.7, sp * 0.7);
                    g.y = g.y.min(floor - g.h);
                    if g.vx.abs() > 0.2 {
                        self.king_dir = g.vx.signum();
                    }
                    // En su furia escupe perlas
                    if g.phase == 2 && g.state_timer % 90 == 45 {
                        let (cx, cy) = (g.x + g.w * 0.5, g.y + 14.0);
                        let (ddx, ddy) = (px - cx, py - cy);
                        let d = (ddx * ddx + ddy * ddy).sqrt().max(1.0);
                        pearl = Some((cx, cy, ddx / d * 3.6, ddy / d * 3.6));
                    }
                    if self.frame % 11 == 0 {
                        let (bx, by) = (g.x + g.w * 0.5, g.y);
                        self.fx(fxk::SPLASH, bx, by, fxc::SKY, 1);
                    }
                }
            }
            1 => {
                // Varado boca arriba: se le pisa la panza
                fall(&mut g);
                g.vx = 0.0;
                if wet {
                    // Volvió el agua antes de tiempo: se da vuelta y nada
                    g.state = 0;
                    g.state_timer = 0;
                    g.stun = 0;
                    g.polarity = 1;
                } else {
                    g.stun -= 1;
                    if g.stun <= 0 {
                        g.stun = 0;
                        g.state = 2;
                        g.state_timer = 0;
                    }
                }
            }
            2 => {
                // Se da vuelta y toca su campana: la marea sube
                fall(&mut g);
                g.vx = 0.0;
                g.stun = 0;
                if g.state_timer == 24 {
                    tolled = true;
                }
                if g.state_timer >= 54 {
                    g.state = 3;
                    g.state_timer = 0;
                }
            }
            _ => {
                // En seco: camina hacia ti con su campana a cuestas
                g.state = 3;
                g.stun = 0;
                if wet {
                    g.state = 0;
                    g.state_timer = 0;
                    g.polarity = 1;
                } else {
                    fall(&mut g);
                    let tx = (px - g.w * 0.5).clamp(lo, hi);
                    g.vx = (tx - g.x).clamp(-1.1, 1.1);
                    g.x += g.vx;
                    if g.vx.abs() > 0.2 {
                        self.king_dir = g.vx.signum();
                    }
                    if g.phase == 2 && g.state_timer % 70 == 35 {
                        let (cx, cy) = (g.x + g.w * 0.5, g.y + 10.0);
                        let vx = ((px - cx) / 55.0).clamp(-4.0, 4.0);
                        pearl = Some((cx, cy, vx, -6.5));
                    }
                    if g.state_timer >= KING_DRY_WAIT {
                        g.state = 2;
                        g.state_timer = 0;
                    }
                }
            }
        }
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        self.guardian = Some(g);
        if stranded {
            self.king_strands += 1;
            self.shake = self.shake.max(8.0);
            self.fx(fxk::SPLASH, gx, gy + 40.0, fxc::SKY, 14);
            self.text(gx, gy - 20.0, "STRANDED!", fxc::YELLOW);
            sfx.push("king_stranded");
            events.push(RealmEvent::Haptic("heavy"));
            if self.king_strands == 1 {
                self.show_hint("Stranded on its back! Stomp its belly before it rings its bell", 240);
            }
        }
        if tolled {
            self.tide_level = 2;
            self.tide_cool = TIDE_COOL;
            self.fx(fxk::RING, gx, gy + 10.0, fxc::GOLD, 20);
            self.text(gx, gy - 24.0, "DONG! HIGH TIDE!", fxc::GOLD);
            sfx.push("bell_toll");
            if self.king_strands <= 1 {
                self.show_hint("The King rang its bell and the tide is rising. Lower it again (Y) while it swims!", 260);
            }
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
        if let Some((x, y, vx, vy)) = pearl {
            events.push(RealmEvent::Sfx("boss_shot"));
            let id = self.next_id;
            self.next_id += 1;
            self.projectiles.push(Projectile {
                id,
                kind: ProjectileKind::Pearl,
                x,
                y,
                vx,
                vy,
                color: paint::NONE,
                life: 200,
                max_life: 200,
                player_owned: false,
                radius: 8.0,
            });
        }
    }

    pub(super) fn update_tides(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Tides {
            return;
        }
        if self.tide_cool > 0 {
            self.tide_cool -= 1;
        }
        let target = TIDE_ROWS[self.tide_level.clamp(0, 2) as usize];
        if self.tide_row != target {
            self.tide_tick += 1;
            if self.tide_tick >= TIDE_TICK {
                self.tide_tick = 0;
                self.tide_row += (target - self.tide_row).signum();
                self.tide_apply(events, true);
            }
        } else {
            self.tide_tick = 0;
        }
        // Almejas cruzadas nadando
        let c = (self.pcx() / TS).floor() as i32;
        let r = (self.pcy() / TS).floor() as i32;
        let inside = self.tile_at(c, r) == tile::CLAM_OPEN;
        if inside && !self.in_clam {
            self.clam_swims += 1;
        }
        self.in_clam = inside;
        self.update_king(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const TIDES_LEVEL: usize = 18;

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

    fn harbor() -> RealmWorld {
        let mut w = build_realm_world(TIDES_LEVEL);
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

    fn x_btn() -> RealmInput {
        RealmInput { fire: true, ..Default::default() }
    }

    fn y_btn() -> RealmInput {
        RealmInput { spin: true, ..Default::default() }
    }

    /// Cambia la marea con la caracola y espera a que el agua llegue
    fn tide_to(w: &mut RealmWorld, level: i32) {
        while w.tide_level != level {
            let up = level > w.tide_level;
            idle(w, TIDE_COOL as usize + 1);
            press(w, if up { x_btn() } else { y_btn() });
        }
        idle(w, (TIDE_TICK * 14) as usize);
        assert_eq!(w.tide_row, TIDE_ROWS[level as usize]);
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = harbor();
        assert_eq!(w.realm, RealmId::Tides);
        assert_eq!(w.tide_level, 1);
        assert_eq!(w.tide_row, TIDE_ROWS[1]);
        assert!(w.tide_cells.len() > 2000, "tide cells: {}", w.tide_cells.len());
        assert!(count(&w, tile::WATER) > 800, "water: {}", count(&w, tile::WATER));
        assert!(w.rafts.len() >= 2 && count(&w, tile::RAFT) >= 8);
        assert!(w.clams.len() >= 2);
        assert!(count(&w, tile::HULL) >= 20);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 3);
        for k in [EnemyKind::Mudskipper, EnemyKind::Tidestar, EnemyKind::Sawfish] {
            assert!(w.enemies.iter().filter(|e| e.kind == k).count() >= 4, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::BellshellKing);
        assert!(w.gong_x > 0.0);
        // Ningún santuario queda bajo el agua, ni con marea alta
        for s in &w.shrines {
            assert!(s.y / TS <= TIDE_ROWS[2] as f32 - 1.0, "shrine {} floods", s.name);
        }
    }

    #[test]
    fn the_shell_raises_and_lowers_the_tide_row_by_row() {
        let mut w = harbor();
        no_enemies(&mut w);
        put(&mut w, 8.5, 75);
        let water0 = count(&w, tile::WATER);
        press(&mut w, x_btn());
        assert_eq!(w.tide_level, 2);
        assert_eq!(w.tide_shifts, 1);
        // El agua sube de a una fila
        idle(&mut w, TIDE_TICK as usize + 1);
        assert_eq!(w.tide_row, TIDE_ROWS[1] - 1);
        idle(&mut w, (TIDE_TICK * 8) as usize);
        assert_eq!(w.tide_row, TIDE_ROWS[2]);
        assert!(count(&w, tile::WATER) > water0 + 600);
        // Más alta no se puede
        idle(&mut w, TIDE_COOL as usize + 1);
        press(&mut w, x_btn());
        assert_eq!(w.tide_level, 2);
        // Marea baja: el fondo queda en seco
        tide_to(&mut w, 0);
        assert!(count(&w, tile::WATER) < water0);
        assert_eq!(w.tile_at(51, 89), tile::AIR, "the tide pools' sea floor dries up");
        assert!(w.tide_shifts >= 3);
    }

    #[test]
    fn a_raft_lifts_you_as_the_tide_rises() {
        let mut w = harbor();
        no_enemies(&mut w);
        tide_to(&mut w, 0);
        let rf = w.rafts[0].clone();
        assert_eq!(rf.row, rf.floor, "with low tide the raft rests on the bottom");
        put(&mut w, rf.c as f32 + rf.w as f32 * 0.5, rf.row);
        assert!(w.player.on_ground);
        let y0 = w.player.y;
        tide_to(&mut w, 2);
        let rf2 = w.rafts[0].clone();
        assert!(rf2.row < rf.row - 6, "the raft floats up ({} -> {})", rf.row, rf2.row);
        assert!(w.player.y < y0 - 6.0 * TS, "and carries you with it");
        assert!((w.player.y + w.player.h - rf2.row as f32 * TS).abs() < 8.0);
        assert!(w.raft_lifts >= 6);
        for c in rf2.c..rf2.c + rf2.w {
            assert_eq!(w.tile_at(c, rf2.row), tile::RAFT);
            assert_ne!(w.tile_at(c, rf.row), tile::RAFT);
        }
    }

    #[test]
    fn clams_only_open_underwater() {
        let mut w = harbor();
        no_enemies(&mut w);
        let (c, r) = w.clams[0];
        assert_eq!(w.tile_at(c, r), tile::CLAM_OPEN, "with mid tide the clam is open");
        tide_to(&mut w, 0);
        assert_eq!(w.tile_at(c, r), tile::CLAM);
        assert!(w.solid_at(c, r));
        tide_to(&mut w, 2);
        assert_eq!(w.tile_at(c, r), tile::CLAM_OPEN);
        assert!(!w.solid_at(c, r));
        // Cruzarla nadando cuenta
        w.player.x = c as f32 * TS + 16.0 - w.player.w * 0.5;
        w.player.y = r as f32 * TS + 16.0 - w.player.h * 0.5;
        w.player.invuln = 600;
        idle(&mut w, 2);
        assert_eq!(w.clam_swims, 1);
    }

    #[test]
    fn amphibians_swim_in_water_and_get_stranded_on_land() {
        let mut w = harbor();
        put(&mut w, 8.5, 75);
        tide_to(&mut w, 2);
        let saw = w.enemies.iter().position(|e| e.kind == EnemyKind::Sawfish && !e.arena).unwrap();
        let star = w.enemies.iter().position(|e| e.kind == EnemyKind::Tidestar && !e.arena).unwrap();
        // Bajo el agua la estrella gira (no se pisa) y el pez nada
        for i in [saw, star] {
            let e = &w.enemies[i];
            w.player.x = e.x + 200.0;
            w.player.y = e.y;
            w.camera_x = w.player.x - 380.0;
            w.camera_y = w.player.y - 180.0;
            w.player.invuln = 600;
            idle(&mut w, 4);
            assert!(w.enemies[i].state == 1 || w.enemies[i].state == 2, "{:?} swims", w.enemies[i].kind);
        }
        // Con marea baja quedan en seco: el pez sierra varado, la estrella se arrastra
        tide_to(&mut w, 0);
        for i in [saw, star] {
            let e = &w.enemies[i];
            w.player.x = e.x + 200.0;
            w.player.y = e.y;
            w.camera_x = w.player.x - 380.0;
            w.camera_y = w.player.y - 180.0;
            w.player.invuln = 600;
            idle(&mut w, 60);
        }
        assert_eq!(w.enemies[saw].state, 3, "the sawfish is stranded");
        assert_eq!(w.enemies[star].state, 0, "the tidestar crawls");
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
        put_safe(w);
        idle(w, 2);
        assert!(w.guardian.as_ref().unwrap().active);
    }

    /// Deja al jugador a salvo en la escalera del este de la laguna
    fn put_safe(w: &mut RealmWorld) {
        w.player.x = 297.5 * TS - w.player.w * 0.5;
        w.player.y = 77.0 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.invuln = 600;
    }

    fn calm(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            put_safe(w);
            idle(w, 1);
        }
    }

    #[test]
    fn the_king_is_untouchable_in_water_and_stranded_at_low_tide() {
        let mut w = harbor();
        wake(&mut w);
        calm(&mut w, 120);
        let g = w.guardian.as_ref().unwrap().clone();
        assert_eq!(g.state, 0, "it swims with mid tide");
        let hp = g.hp;
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp, "untouchable in the water");
        // Marea baja: queda varado
        while w.tide_level > 0 {
            calm(&mut w, TIDE_COOL as usize + 1);
            w.tide_tool(&mut Vec::new(), false);
        }
        let mut stranded = false;
        for _ in 0..200 {
            calm(&mut w, 1);
            if w.guardian.as_ref().unwrap().state == 1 {
                stranded = true;
                break;
            }
        }
        assert!(stranded && w.king_strands == 1);
        calm(&mut w, 30);
        let g = w.guardian.as_ref().unwrap();
        assert!(g.stun > 0 && (g.y + g.h - ARENA_FLOOR as f32 * TS).abs() < 1.0);
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp - 2);
        // Al final toca la campana y la marea sube sola
        for _ in 0..400 {
            calm(&mut w, 1);
            if w.tide_level == 2 {
                break;
            }
        }
        assert_eq!(w.tide_level, 2, "the bell raises the tide");
    }

    #[test]
    fn the_king_can_be_beaten_and_spits_pearls_in_its_fury() {
        let mut w = harbor();
        wake(&mut w);
        let mut pearls = false;
        for round in 0..12 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            // Espera a que nade y baja la marea
            for _ in 0..300 {
                calm(&mut w, 1);
                if w.guardian.as_ref().unwrap().state == 0 && w.tide_row <= TIDE_ROWS[1] {
                    break;
                }
            }
            while w.tide_level > 0 {
                calm(&mut w, TIDE_COOL as usize + 1);
                w.tide_tool(&mut Vec::new(), false);
            }
            for _ in 0..300 {
                calm(&mut w, 1);
                pearls |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Pearl);
                if w.guardian.as_ref().unwrap().state == 1 {
                    break;
                }
            }
            calm(&mut w, 20);
            // Pisotones sobre la panza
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
            assert!(round < 11, "the King should have fallen");
        }
        assert!(w.guardian.as_ref().unwrap().defeated, "beaten");
        assert!(w.king_strands >= 2);
        // En su furia escupe perlas
        let mut w = harbor();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        for _ in 0..400 {
            calm(&mut w, 1);
            pearls |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Pearl);
        }
        assert!(pearls, "in its fury it spits pearls");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = harbor();
        no_enemies(&mut w);
        put(&mut w, 8.5, 75);
        tide_to(&mut w, 0);
        w.raft_lifts = 7;
        w.clam_swims = 2;
        w.king_strands = 1;
        let shifts = w.tide_shifts;
        let raft_row = w.rafts[0].row;
        let s = w.to_save_string();
        let mut w2 = build_realm_world(TIDES_LEVEL);
        assert!(w2.apply_save(&s));
        assert_eq!(w2.tide_level, 0);
        assert_eq!(w2.tide_row, TIDE_ROWS[0]);
        assert_eq!((w2.tide_shifts, w2.raft_lifts, w2.clam_swims, w2.king_strands), (shifts, 7, 2, 1));
        assert_eq!(w2.rafts[0].row, raft_row);
        assert_eq!(count(&w2, tile::RAFT), count(&w, tile::RAFT));
        assert_eq!(count(&w2, tile::WATER), count(&w, tile::WATER));
        let (c, r) = w2.clams[0];
        assert_eq!(w2.tile_at(c, r), tile::CLAM);
        // Una partida vieja (sin la clave nueva) carga con la marea media
        let old: String = s.split('\n').filter(|l| !l.starts_with("tid=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(TIDES_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!(w3.tide_level, 1);
        assert_eq!(w3.tide_shifts, 0);
        assert_eq!(count(&w3, tile::WATER), count(&build_realm_world(TIDES_LEVEL), tile::WATER));
    }
}
