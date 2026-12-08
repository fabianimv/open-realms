// ============================================================================
// R-18 RIELES DEL EXPRESO: todo va sobre rieles.
//  - Y: VAGONETA. Parado sobre una vía, te subes a una vagoneta que corre sola
//    por los rieles (◀ ▶ cambia el sentido, A salta con ella, otra Y te baja).
//    Rompe los bloques de carbón, arrolla a los bichos y rebota en los topes y
//    en las paredes. Si cae fuera de la vía, descarrila.
//  - X: RIEL. Tiende 3 tramos de riel desde el final de la vía que tienes bajo
//    los pies, hacia donde miras (los 12 más viejos se recogen solos). Junto a
//    una AGUJA, X la cambia: recta o en subida.
//  - Aguja en subida: la vagoneta que pasa por encima sale lanzada muy alto.
//  - El Expreso de Hierro embiste de lado a lado por su cochera y ningún golpe
//    lo frena. Si pasa por la aguja puesta en subida, descarrila: volcado, se
//    le pisa la caldera.
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Cochera del Expreso: suelo, topes de los extremos y columna de la aguja
pub const ARENA_FLOOR: i32 = 80;
pub const ARENA_L: i32 = 296;
pub const ARENA_R: i32 = 352;
pub const SWITCH_COL: i32 = 324;
/// Velocidad de la vagoneta y del lanzamiento de la aguja en subida
pub const CART_SPEED: f32 = 6.6;
pub const SWITCH_LAUNCH: f32 = 17.5;
/// Enfriamiento de X, tramos por pulsación, alcance para encontrar el final
/// de la vía y rieles tendidos a la vez
pub const RAIL_COOL: i32 = 14;
pub const LAY_LEN: i32 = 3;
pub const LAY_REACH: i32 = 6;
pub const MAX_LAID: usize = 12;
/// El Expreso: velocidad (fase 1 / fase 2), pausa al llegar al tope y
/// tiempo volcado tras descarrilar
pub const EXPRESS_SPEED: [f32; 2] = [3.0, 4.3];
pub const EXPRESS_PAUSE: [i32; 2] = [60, 34];
pub const EXPRESS_STUN: i32 = 200;
pub const EXPRESS_W: f32 = 96.0;
pub const EXPRESS_H: f32 = 60.0;

impl RealmWorld {
    /// Fila de la casilla bajo los pies del jugador
    fn rail_feet_row(&self) -> i32 {
        ((self.player.y + self.player.h + 1.0) / TS).floor() as i32
    }

    /// Casilla de vía bajo los pies (primero al centro, después en los bordes)
    pub fn rail_under(&self) -> Option<(i32, i32, u8)> {
        let p = &self.player;
        let fr = self.rail_feet_row();
        for x in [p.x + p.w * 0.5, p.x + 3.0, p.x + p.w - 3.0] {
            let c = (x / TS).floor() as i32;
            let t = self.tile_at(c, fr);
            if is_rail(t) {
                return Some((c, fr, t));
            }
        }
        None
    }

    fn rail_hint(&mut self, text: &str) {
        if self.rail_hint_cool == 0 {
            self.show_hint(text, 200);
            self.rail_hint_cool = 160;
        }
    }

    /// En la vagoneta: sobre la vía corre sola; en el aire conserva su impulso
    pub(super) fn cart_drive(&mut self, dir_x: f32) {
        let on_rail = self.player.on_ground && self.rail_under().is_some();
        if on_rail {
            if dir_x != 0.0 && dir_x != self.cart_dir {
                self.cart_dir = dir_x;
            }
            self.player.vx = self.cart_dir * CART_SPEED;
        } else if !self.player.on_ground {
            self.player.vx = self.cart_vx;
        }
        self.player.facing = self.cart_dir;
        self.player.dash_timer = 0;
        self.cart_vx = self.player.vx;
    }

    fn leave_cart(&mut self) {
        self.cart_on = false;
        self.cart_vx = 0.0;
    }

    /// Y: sube a la vagoneta (parado sobre una vía) o bájate de un salto
    pub(super) fn cart_tool(&mut self, events: &mut Vec<RealmEvent>) {
        if self.cart_on {
            self.leave_cart();
            self.player.vy = self.player.vy.min(-7.0);
            self.player.on_ground = false;
            let (x, y) = (self.pcx(), self.player.y + self.player.h);
            self.fx(fxk::DUST, x, y, fxc::STONE, 6);
            events.push(RealmEvent::Sfx("cart_exit"));
            return;
        }
        if !self.player.on_ground || self.rail_under().is_none() {
            events.push(RealmEvent::Sfx("goal_locked"));
            self.rail_hint("The mine cart only runs on rails: stand on a track and press Y");
            return;
        }
        self.cart_on = true;
        self.cart_dir = if self.player.facing < 0.0 { -1.0 } else { 1.0 };
        self.cart_vx = self.cart_dir * CART_SPEED;
        self.cart_rides += 1;
        let (x, y) = (self.pcx(), self.player.y + self.player.h);
        self.fx(fxk::SPARKLE, x, y, fxc::YELLOW, 6);
        events.extend([RealmEvent::Sfx("cart_board"), RealmEvent::Haptic("light")]);
        if self.cart_rides == 1 {
            self.show_hint("All aboard! ◀ ▶ changes direction • A jumps with it • Y gets off", 260);
        }
    }

    /// X: cambia la aguja que tengas al lado o tiende rieles desde el final de
    /// la vía hacia donde miras
    pub(super) fn rail_tool(&mut self, events: &mut Vec<RealmEvent>, _input: RealmInput) {
        if self.rail_cool > 0 {
            return;
        }
        self.rail_cool = RAIL_COOL;
        let dir: i32 = if self.player.facing < 0.0 { -1 } else { 1 };
        let pc = (self.pcx() / TS).floor() as i32;
        let fr = self.rail_feet_row();
        // 1. Una aguja bajo tus pies o al lado
        for dc in [0, dir, -dir] {
            let c = pc + dc;
            let t = self.tile_at(c, fr);
            if t == tile::SWITCH || t == tile::SWITCH_UP {
                self.flip_switch(events, c, fr);
                return;
            }
        }
        // 2. Tender rieles desde el final de la vía
        let mut laid = 0;
        for k in 0..=LAY_REACH {
            let c = pc + k * dir;
            let t = self.tile_at(c, fr);
            if is_rail(t) {
                continue;
            }
            if t == tile::AIR && is_rail(self.tile_at(c - dir, fr)) {
                for j in 0..LAY_LEN {
                    let cc = c + j * dir;
                    if self.tile_at(cc, fr) != tile::AIR {
                        break;
                    }
                    self.lay_rail(cc, fr);
                    laid += 1;
                }
            }
            break;
        }
        if laid > 0 {
            events.push(RealmEvent::Sfx("rail_lay"));
            if self.rails_laid == laid {
                self.show_hint("Rail laid! The mine cart runs on it • the oldest ones get picked up on their own", 240);
            }
        } else {
            events.push(RealmEvent::Sfx("goal_locked"));
            self.rail_hint("Rails are laid from the end of a track: stand on it facing the gap and press X");
        }
    }

    fn lay_rail(&mut self, c: i32, r: i32) {
        self.set_tile(c, r, tile::LAID_RAIL);
        self.laid_rails.push((c, r));
        self.rails_laid += 1;
        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 4.0);
        self.fx(fxk::SPARKLE, x, y, fxc::WHITE, 3);
        while self.laid_rails.len() > MAX_LAID {
            let (oc, or) = self.laid_rails.remove(0);
            if self.tile_at(oc, or) == tile::LAID_RAIL {
                self.set_tile(oc, or, tile::AIR);
                let (x, y) = (oc as f32 * TS + 16.0, or as f32 * TS + 4.0);
                self.fx(fxk::DUST, x, y, fxc::STONE, 4);
            }
        }
    }

    /// Cambia la aguja de (c, r): recta ↔ en subida
    pub fn flip_switch(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32) {
        let t = self.tile_at(c, r);
        let up = t == tile::SWITCH;
        self.set_tile(c, r, if up { tile::SWITCH_UP } else { tile::SWITCH });
        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS);
        self.fx(fxk::SPARKLE, x, y - 8.0, if up { fxc::GREEN } else { fxc::RED }, 6);
        self.text(x, y - 26.0, if up { "SWITCH: UPHILL" } else { "SWITCH: STRAIGHT" }, if up { fxc::GREEN } else { fxc::RED });
        events.push(RealmEvent::Sfx("switch_flip"));
    }

    /// Rompe la columna de carbón de `c` que toca el cuerpo del jugador
    fn smash_coal(&mut self, events: &mut Vec<RealmEvent>, c: i32, r0: i32, r1: i32) -> bool {
        let mut broke = 0;
        let (mut top, mut bot) = (r0, r1);
        while self.tile_at(c, top - 1) == tile::COAL {
            top -= 1;
        }
        while self.tile_at(c, bot + 1) == tile::COAL {
            bot += 1;
        }
        for r in top..=bot {
            if self.tile_at(c, r) == tile::COAL {
                self.set_tile(c, r, tile::AIR);
                let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 16.0);
                self.fx(fxk::DEBRIS, x, y, fxc::STONE, 8);
                broke += 1;
            }
        }
        if broke > 0 {
            self.coal_smashed += 1;
            self.shake = self.shake.max(6.0);
            events.extend([RealmEvent::Sfx("coal_smash"), RealmEvent::Haptic("medium")]);
            if self.coal_smashed == 1 {
                self.show_hint("CRACK! The launched mine cart breaks the coal blocks", 220);
            }
        }
        broke > 0
    }

    fn update_cart(&mut self, events: &mut Vec<RealmEvent>) {
        if !self.cart_on {
            return;
        }
        if self.player.swimming || self.player.climbing || self.player.hooked {
            self.leave_cart();
            return;
        }
        if self.player.on_ground {
            match self.rail_under() {
                Some((_, _, t)) => {
                    if t == tile::SWITCH_UP && self.switch_lock == 0 {
                        // Aguja en subida: ¡arriba!
                        self.player.vy = -SWITCH_LAUNCH;
                        self.player.on_ground = false;
                        self.player.jump_rising = false;
                        self.switch_lock = 20;
                        self.switch_jumps += 1;
                        let (x, y) = (self.pcx(), self.player.y + self.player.h);
                        self.fx(fxk::RING, x, y, fxc::GREEN, 12);
                        self.fx(fxk::SPARKLE, x, y, fxc::YELLOW, 8);
                        events.extend([RealmEvent::Sfx("switch_launch"), RealmEvent::Haptic("medium")]);
                        if self.switch_jumps == 1 {
                            self.show_hint("Switch set uphill! The mine cart jumps to the track above", 220);
                        }
                    } else if self.player.vx.abs() < 0.5 {
                        // Chocó: el carbón se rompe; lo demás la hace rebotar
                        let dir = self.cart_dir;
                        let p = &self.player;
                        let fc = ((if dir > 0.0 { p.x + p.w + 2.0 } else { p.x - 2.0 }) / TS).floor() as i32;
                        let r0 = ((p.y + 2.0) / TS).floor() as i32;
                        let r1 = ((p.y + p.h - 2.0) / TS).floor() as i32;
                        if !self.smash_coal(events, fc, r0, r1) {
                            self.cart_dir = -dir;
                            self.cart_vx = self.cart_dir * CART_SPEED;
                            let (x, y) = (self.pcx() + dir * 14.0, self.pcy());
                            self.fx(fxk::SPARKLE, x, y, fxc::YELLOW, 5);
                            events.push(RealmEvent::Sfx("cart_bump"));
                        }
                    }
                }
                None => {
                    // Fuera de la vía: descarrila
                    self.leave_cart();
                    self.player.vx *= 0.3;
                    let (x, y) = (self.pcx(), self.player.y + self.player.h);
                    self.fx(fxk::DEBRIS, x, y - 8.0, fxc::BROWN, 10);
                    events.extend([RealmEvent::Sfx("cart_crash"), RealmEvent::Haptic("medium")]);
                    self.rail_hint("The mine cart derailed! Stand on a track and press Y for another");
                    return;
                }
            }
            if self.frame % 6 == 0 {
                let (x, y) = (self.pcx() - self.cart_dir * 12.0, self.player.y + self.player.h);
                self.fx(fxk::SPARKLE, x, y, fxc::YELLOW, 1);
            }
        }
        // Arrolla a los bichos que toca (la vagoneta va bajo tus pies)
        let p = &self.player;
        let (x0, x1, y0, y1) = (p.x - 4.0, p.x + p.w + 4.0, p.y, p.y + p.h + 6.0);
        let dir = self.cart_dir;
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || e.hurt_timer > 0 {
                continue;
            }
            if e.x + e.w > x0 && e.x < x1 && e.y + e.h > y0 && e.y < y1 {
                self.damage_enemy(events, idx, 99, dir);
                self.cart_rams += 1;
                events.push(RealmEvent::Sfx("cart_ram"));
            }
        }
    }

    /// Correvías: corre por los rieles y da la vuelta al final de la vía
    pub(super) fn rail_runner_step(&mut self, idx: usize) {
        let (on_ground, dir, fx, fr) = {
            let e = &self.enemies[idx];
            let fx = if e.dir > 0.0 { e.x + e.w + 2.0 } else { e.x - 2.0 };
            (e.on_ground, e.dir, fx, ((e.y + e.h + 2.0) / TS).floor() as i32)
        };
        let ahead = self.tile_at((fx / TS).floor() as i32, fr);
        let under = {
            let e = &self.enemies[idx];
            self.tile_at(((e.x + e.w * 0.5) / TS).floor() as i32, fr)
        };
        if on_ground && is_rail(under) && !is_rail(ahead) {
            self.enemies[idx].dir = -dir;
        }
        self.walker_step(idx, 2.7);
        if self.enemies[idx].tick % 7 == 0 && on_ground {
            let e = &self.enemies[idx];
            let (x, y) = (e.x + e.w * 0.5 - e.dir * 10.0, e.y + e.h);
            self.fx(fxk::SPARKLE, x, y, fxc::YELLOW, 1);
        }
    }

    /// Carbonilla: camina y, si estás cerca, salta hacia ti
    pub(super) fn coal_imp_step(&mut self, events: &mut Vec<RealmEvent>, idx: usize, dx: f32, dy: f32) {
        let mut hopped = false;
        {
            let e = &mut self.enemies[idx];
            if e.on_ground && e.hurt_timer == 0 {
                e.timer += 1;
                let near = dx.abs() < 230.0 && dy.abs() < 120.0;
                if near && e.timer >= 90 {
                    e.timer = 0;
                    e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    e.vy = -7.5;
                    e.on_ground = false;
                    hopped = true;
                }
            }
        }
        let speed = if self.enemies[idx].on_ground { 0.9 } else { 2.6 };
        self.walker_step(idx, speed);
        // Estado para el dibujo: 1 en el aire, 0 en el suelo
        let e = &mut self.enemies[idx];
        e.state = if e.on_ground { 0 } else { 1 };
        if hopped {
            let e = &self.enemies[idx];
            let (x, y) = (e.x + e.w * 0.5, e.y + e.h);
            self.fx(fxk::DUST, x, y, fxc::STONE, 4);
            if dx.abs() < 400.0 {
                events.push(RealmEvent::Sfx("bounce"));
            }
        }
    }

    /// Humito: flota ondulando sobre su casa y te sigue despacio si pasas cerca
    pub(super) fn smoke_puff_step(&mut self, idx: usize, dx: f32, dy: f32) {
        let e = &mut self.enemies[idx];
        let t = e.tick as f32;
        let near = dx.abs() < 240.0 && dy.abs() < 200.0;
        let (tx, ty) = if near {
            (e.x + dx.signum() * 1.1, e.y + dy.signum() * 0.5)
        } else {
            (e.home_x + (t * 0.02).sin() * 48.0, e.home_y + (t * 0.05).sin() * 10.0)
        };
        let (mx, my) = ((tx - e.x).clamp(-1.4, 1.4), (ty - e.y).clamp(-1.0, 1.0));
        // No se aleja demasiado de su casa
        if (e.x + mx - e.home_x).abs() < 7.0 * TS {
            e.x += mx;
        }
        if (e.y + my - e.home_y).abs() < 4.0 * TS {
            e.y += my;
        }
        if mx.abs() > 0.05 {
            e.dir = mx.signum();
        }
    }

    fn update_express(&mut self, events: &mut Vec<RealmEvent>) {
        let (px, py) = (self.pcx(), self.pcy());
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::IronExpress || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let floor = ARENA_FLOOR as f32 * TS;
        let lo = (ARENA_L + 1) as f32 * TS + 2.0;
        let hi = ARENA_R as f32 * TS - g.w - 2.0;
        let gx = g.x + g.w * 0.5;
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut coal: Option<(f32, f32, f32, f32)> = None;
        let mut derail = false;
        let mut landed = false;
        match g.state {
            1 => {
                // Embiste hacia el tope
                let dir = self.express_dir;
                g.vx = dir * EXPRESS_SPEED[ph];
                g.x += g.vx;
                g.y = floor - g.h;
                g.stun = 0;
                if g.x <= lo || g.x >= hi {
                    g.x = g.x.clamp(lo, hi);
                    g.state = 0;
                    g.state_timer = 0;
                    self.express_dir = -dir;
                    self.shake = self.shake.max(5.0);
                    sfx.push("express_brake");
                }
                // La aguja en subida lo hace descarrilar
                let c = ((g.x + g.w * 0.5) / TS).floor() as i32;
                if c == SWITCH_COL && self.tile_at(SWITCH_COL, ARENA_FLOOR) == tile::SWITCH_UP {
                    g.state = 3;
                    g.state_timer = 0;
                    g.vy = -11.0;
                    derail = true;
                }
                // En su furia lanza carbón encendido por la chimenea
                if g.phase == 2 && g.state == 1 && g.state_timer % 48 == 24 {
                    let (cx, cy) = (g.x + g.w * 0.5 + dir * 30.0, g.y - 6.0);
                    let vx = ((px - cx) / 50.0).clamp(-4.5, 4.5);
                    coal = Some((cx, cy, vx, -9.5));
                }
                if self.frame % 5 == 0 {
                    let (sx, sy) = (g.x + g.w * 0.5 + dir * 30.0, g.y - 4.0);
                    self.fx(fxk::DUST, sx, sy, fxc::WHITE, 2);
                }
            }
            3 => {
                // Sale volando por la aguja y cae volcado
                g.vy = (g.vy + 0.5).min(12.0);
                g.y += g.vy;
                g.x = (g.x + self.express_dir * EXPRESS_SPEED[ph] * 0.8).clamp(lo, hi);
                if g.y + g.h >= floor && g.vy > 0.0 {
                    g.y = floor - g.h;
                    g.vy = 0.0;
                    g.state = 4;
                    g.state_timer = 0;
                    g.stun = EXPRESS_STUN;
                    landed = true;
                }
            }
            4 => {
                // Volcado: humea; se le pisa la caldera
                g.y = floor - g.h;
                g.stun -= 1;
                if self.frame % 9 == 0 {
                    let (sx, sy) = (g.x + g.w * 0.5, g.y + 10.0);
                    self.fx(fxk::DUST, sx, sy, fxc::STONE, 2);
                }
                if g.stun <= 0 {
                    g.stun = 0;
                    g.state = 0;
                    g.state_timer = 0;
                    sfx.push("express_whistle");
                }
            }
            _ => {
                // Parado: silba y elige hacia dónde embestir
                g.state = 0;
                g.y = floor - g.h;
                g.vx = 0.0;
                g.stun = 0;
                if g.state_timer == 2 {
                    sfx.push("express_whistle");
                }
                if g.state_timer >= EXPRESS_PAUSE[ph] {
                    let mut dir = if px > gx { 1.0 } else { -1.0 };
                    if g.x <= lo + 1.0 {
                        dir = 1.0;
                    } else if g.x >= hi - 1.0 {
                        dir = -1.0;
                    }
                    self.express_dir = dir;
                    g.state = 1;
                    g.state_timer = 0;
                }
            }
        }
        self.guardian = Some(g.clone());
        if derail {
            // La aguja vuelve a quedar recta
            self.set_tile(SWITCH_COL, ARENA_FLOOR, tile::SWITCH);
            self.express_derails += 1;
            let (x, y) = (SWITCH_COL as f32 * TS + 16.0, floor);
            self.fx(fxk::RING, x, y, fxc::GREEN, 14);
            sfx.push("switch_launch");
            self.text(x, y - 90.0, "DERAILED!", fxc::YELLOW);
        }
        if landed {
            let x = g.x + g.w * 0.5;
            self.shake = self.shake.max(12.0);
            self.fx(fxk::DEBRIS, x, floor - 10.0, fxc::STONE, 16);
            self.fx(fxk::DUST, x, floor - 6.0, fxc::WHITE, 14);
            sfx.push("express_crash");
            events.push(RealmEvent::Haptic("heavy"));
            if self.express_derails == 1 {
                self.show_hint("Tipped over! Stomp its boiler before it gets back on the track", 220);
            }
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
        if let Some((x, y, vx, vy)) = coal {
            events.push(RealmEvent::Sfx("boss_shot"));
            let id = self.next_id;
            self.next_id += 1;
            self.projectiles.push(Projectile {
                id,
                kind: ProjectileKind::Coal,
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
        let _ = py;
    }

    pub(super) fn update_railway(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Railway {
            return;
        }
        if self.rail_cool > 0 {
            self.rail_cool -= 1;
        }
        if self.rail_hint_cool > 0 {
            self.rail_hint_cool -= 1;
        }
        if self.switch_lock > 0 && !self.player.on_ground {
            // Se libera al volver a tocar el suelo
        } else if self.switch_lock > 0 {
            self.switch_lock -= 1;
        }
        self.update_cart(events);
        self.update_express(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const RAILWAY_LEVEL: usize = 17;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 760.0, 360.0);
        }
    }

    fn hold(w: &mut RealmWorld, input: RealmInput, n: usize) {
        for _ in 0..n {
            w.step(input, 760.0, 360.0);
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

    fn peaks() -> RealmWorld {
        let mut w = build_realm_world(RAILWAY_LEVEL);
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

    fn feet(w: &RealmWorld) -> f32 {
        (w.player.y + w.player.h) / TS
    }

    fn face(w: &mut RealmWorld, right: bool) {
        w.player.facing = if right { 1.0 } else { -1.0 };
    }

    fn x_btn() -> RealmInput {
        RealmInput { fire: true, ..Default::default() }
    }

    fn y_btn() -> RealmInput {
        RealmInput { spin: true, ..Default::default() }
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = peaks();
        assert_eq!(w.realm, RealmId::Railway);
        assert!(count(&w, tile::RAIL) >= 120, "rails: {}", count(&w, tile::RAIL));
        assert!(count(&w, tile::SWITCH) + count(&w, tile::SWITCH_UP) >= 4);
        assert!(count(&w, tile::COAL) >= 10);
        assert!(count(&w, tile::BUMPER) >= 4);
        assert!(count(&w, tile::TRESTLE) >= 20);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 3);
        for k in [EnemyKind::RailRunner, EnemyKind::CoalImp, EnemyKind::SmokePuff] {
            assert!(w.enemies.iter().filter(|e| e.kind == k).count() >= 4, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::IronExpress);
        assert_eq!(w.tile_at(SWITCH_COL, ARENA_FLOOR), tile::SWITCH);
        assert!(w.gong_x > 0.0);
    }

    #[test]
    fn the_cart_runs_along_the_rails_and_bounces_off_bumpers() {
        let mut w = peaks();
        no_enemies(&mut w);
        // Vía de la estación: 36..=48, tope en 49
        put(&mut w, 40.5, 80);
        face(&mut w, true);
        press(&mut w, y_btn());
        assert!(w.cart_on && w.cart_rides == 1);
        let x0 = w.player.x;
        idle(&mut w, 10);
        assert!(w.player.x > x0 + 50.0, "runs on its own");
        let mut bounced = false;
        for _ in 0..70 {
            idle(&mut w, 1);
            bounced |= w.cart_dir < 0.0;
        }
        assert!(bounced, "bounces off the buffer");
        assert!(w.cart_on);
        // ◀ ▶ cambia el sentido
        let d = w.cart_dir;
        hold(&mut w, RealmInput { right: d < 0.0, left: d > 0.0, ..Default::default() }, 2);
        assert_eq!(w.cart_dir, -d);
        // Y: se baja
        press(&mut w, y_btn());
        assert!(!w.cart_on);
    }

    #[test]
    fn you_need_a_rail_to_board() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 12.5, 80);
        press(&mut w, y_btn());
        assert!(!w.cart_on);
    }

    #[test]
    fn leaving_the_rails_derails_the_cart() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 38.5, 80);
        face(&mut w, false);
        press(&mut w, y_btn());
        assert!(w.cart_on);
        idle(&mut w, 30);
        assert!(!w.cart_on, "derails when it reaches the grass");
    }

    #[test]
    fn a_raised_switch_launches_the_cart_to_the_upper_track() {
        let mut w = peaks();
        no_enemies(&mut w);
        // Patio de Maniobras: aguja en 70, vía alta en la fila 72
        assert_eq!(w.tile_at(70, 80), tile::SWITCH);
        put(&mut w, 69.5, 80);
        face(&mut w, true);
        press(&mut w, x_btn());
        assert_eq!(w.tile_at(70, 80), tile::SWITCH_UP);
        put(&mut w, 60.5, 80);
        face(&mut w, true);
        press(&mut w, y_btn());
        assert!(w.cart_on);
        let mut top = 99.0_f32;
        for _ in 0..90 {
            idle(&mut w, 1);
            top = top.min(feet(&w));
        }
        assert!(w.switch_jumps >= 1);
        assert!(top < 72.5, "goes up to the high track ({top})");
        assert!(w.cart_on && w.player.on_ground && (feet(&w) - 72.0).abs() < 0.1, "lands on the high track ({})", feet(&w));
    }

    #[test]
    fn the_rack_railway_climbs_to_the_water_tower() {
        let mut w = peaks();
        no_enemies(&mut w);
        assert_eq!(w.tile_at(208, 80), tile::SWITCH_UP);
        assert_eq!(w.tile_at(224, 72), tile::SWITCH_UP);
        put(&mut w, 200.5, 80);
        face(&mut w, true);
        press(&mut w, y_btn());
        let mut top = 99.0_f32;
        for _ in 0..300 {
            idle(&mut w, 1);
            top = top.min(feet(&w));
            if w.tile_at(238, 62) == tile::AIR {
                break;
            }
        }
        idle(&mut w, 4);
        assert!(w.switch_jumps >= 2, "two switch jumps ({})", w.switch_jumps);
        assert!(top < 64.5, "reaches the high track ({top})");
        assert_eq!(w.tile_at(238, 62), tile::AIR, "breaks the Water Tank's coal door");
        assert!(w.cart_on && (feet(&w) - 64.0).abs() < 0.1, "stays on the high track ({})", feet(&w));
    }

    #[test]
    fn you_can_lay_rails_from_the_end_of_the_track() {
        let mut w = peaks();
        no_enemies(&mut w);
        // Viaducto: la vía izquierda termina en 110 (fila 74), hueco hasta 121
        assert!(is_rail(w.tile_at(110, 74)) && w.tile_at(111, 74) == tile::AIR);
        put(&mut w, 108.5, 74);
        face(&mut w, true);
        press(&mut w, x_btn());
        for c in 111..=113 {
            assert_eq!(w.tile_at(c, 74), tile::LAID_RAIL);
        }
        // Con la vía más larga, sigue tendiendo
        put(&mut w, 112.5, 74);
        idle(&mut w, RAIL_COOL as usize);
        press(&mut w, x_btn());
        assert_eq!(w.tile_at(116, 74), tile::LAID_RAIL);
        // Sin vía bajo los pies no se tiende
        put(&mut w, 12.5, 80);
        idle(&mut w, RAIL_COOL as usize);
        let n = w.rails_laid;
        press(&mut w, x_btn());
        assert_eq!(w.rails_laid, n);
        // Los más viejos se recogen
        for c in 0..MAX_LAID as i32 {
            w.lay_rail(20 + c, 60);
        }
        assert_eq!(w.laid_rails.len(), MAX_LAID);
        assert_eq!(w.tile_at(111, 74), tile::AIR, "the first one was already picked up");
    }

    #[test]
    fn the_cart_crosses_the_viaduct_on_laid_rails() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 108.5, 74);
        face(&mut w, true);
        for k in 0..3 {
            put(&mut w, 108.5 + (k * 3) as f32, 74);
            idle(&mut w, RAIL_COOL as usize);
            press(&mut w, x_btn());
        }
        assert_eq!(w.tile_at(119, 74), tile::LAID_RAIL);
        put(&mut w, 99.5, 74);
        face(&mut w, true);
        press(&mut w, y_btn());
        assert!(w.cart_on);
        let mut jumped = false;
        for _ in 0..160 {
            let jump = w.player.x / TS > 118.5 && w.player.on_ground && !jumped;
            jumped |= jump;
            hold(&mut w, RealmInput { jump, ..Default::default() }, 1);
        }
        assert!(w.player.x / TS > 124.0, "crossed the ravine ({})", w.player.x / TS);
        assert!(feet(&w) < 74.5);
    }

    #[test]
    fn the_cart_smashes_coal_and_rams_enemies() {
        let mut w = peaks();
        no_enemies(&mut w);
        let coal0 = count(&w, tile::COAL);
        put(&mut w, 156.5, 80);
        face(&mut w, true);
        press(&mut w, y_btn());
        // Un bicho en la vía
        let i = w.enemies.iter().position(|e| e.kind == EnemyKind::CoalImp).unwrap();
        {
            let e = &mut w.enemies[i];
            e.alive = true;
            e.hp = 2;
            e.x = 160.0 * TS;
            e.y = 80.0 * TS - e.h;
            e.home_x = e.x;
            e.home_y = e.y;
        }
        idle(&mut w, 120);
        assert!(w.cart_rams >= 1 && !w.enemies[i].alive, "runs over the bug");
        assert!(w.coal_smashed >= 1 && count(&w, tile::COAL) < coal0, "breaks the coal");
        // A pie, el carbón no se rompe
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 162.5, 80);
        hold(&mut w, RealmInput { right: true, ..Default::default() }, 40);
        assert_eq!(count(&w, tile::COAL), coal0);
    }

    #[test]
    fn rail_runners_turn_at_the_end_of_the_track() {
        let mut w = peaks();
        let i = w.enemies.iter().position(|e| e.kind == EnemyKind::RailRunner).unwrap();
        let (home, mut dirs) = (w.enemies[i].home_x, 0);
        let mut last = w.enemies[i].dir;
        put(&mut w, 80.5, 72);
        for _ in 0..900 {
            w.player.invuln = 600;
            idle(&mut w, 1);
            let e = &w.enemies[i];
            if e.dir != last {
                dirs += 1;
                last = e.dir;
            }
            assert!((e.x - home).abs() < 40.0 * TS);
        }
        assert!(dirs >= 2, "goes back and forth along the track");
    }

    #[test]
    fn the_smoke_puff_launches_you_high() {
        let mut w = peaks();
        no_enemies(&mut w);
        let i = w.enemies.iter().position(|e| e.kind == EnemyKind::SmokePuff).unwrap();
        let (ex, ey) = (w.enemies[i].x, w.enemies[i].y);
        w.enemies[i].alive = true;
        w.enemies[i].hp = 1;
        w.player.x = ex + 2.0;
        w.player.y = ey - w.player.h - 4.0;
        w.player.vy = 6.0;
        w.player.on_ground = false;
        idle(&mut w, 2);
        assert!(!w.enemies[i].alive);
        assert!(w.player.vy < -12.0, "the puff's boost ({})", w.player.vy);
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

    #[test]
    fn the_express_only_derails_on_a_raised_switch() {
        let mut w = peaks();
        wake(&mut w);
        // Sin la aguja, la locomotora va y viene sin caerse
        let mut stunned = false;
        for _ in 0..500 {
            w.player.invuln = 600;
            put_safe(&mut w);
            idle(&mut w, 1);
            stunned |= w.guardian.as_ref().unwrap().stun > 0;
        }
        assert!(!stunned);
        // Pisarla sin descarrilar no le hace daño
        let hp = w.guardian.as_ref().unwrap().hp;
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp);
        // Con la aguja en subida, descarrila y se vuelve a poner recta
        let mut ev = Vec::new();
        w.flip_switch(&mut ev, SWITCH_COL, ARENA_FLOOR);
        let mut derailed = false;
        for _ in 0..600 {
            put_safe(&mut w);
            idle(&mut w, 1);
            if w.guardian.as_ref().unwrap().state == 4 {
                derailed = true;
                break;
            }
        }
        assert!(derailed && w.express_derails == 1);
        assert_eq!(w.tile_at(SWITCH_COL, ARENA_FLOOR), tile::SWITCH);
        let g = w.guardian.as_ref().unwrap();
        assert!(g.stun > 0 && (g.y + g.h - ARENA_FLOOR as f32 * TS).abs() < 1.0);
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp - 2);
    }

    /// Deja al jugador a salvo sobre la plataforma de señales izquierda
    fn put_safe(w: &mut RealmWorld) {
        w.player.x = 312.5 * TS - w.player.w * 0.5;
        w.player.y = 76.0 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.invuln = 600;
    }

    #[test]
    fn the_express_charges_throws_coal_and_can_be_beaten() {
        let mut w = peaks();
        wake(&mut w);
        let mut coal = false;
        let mut ev = Vec::new();
        for round in 0..12 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            if w.tile_at(SWITCH_COL, ARENA_FLOOR) == tile::SWITCH {
                w.flip_switch(&mut ev, SWITCH_COL, ARENA_FLOOR);
            }
            for _ in 0..700 {
                put_safe(&mut w);
                idle(&mut w, 1);
                coal |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Coal);
                if w.guardian.as_ref().unwrap().state == 4 {
                    break;
                }
            }
            // Pisotones sobre la caldera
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
            assert!(round < 11, "the Express should have fallen");
        }
        let g = w.guardian.as_ref().unwrap();
        assert!(g.defeated, "beaten");
        assert!(w.express_derails >= 2);
        // En su furia (fase 2) lanza carbón encendido mientras embiste
        let mut w = peaks();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        for _ in 0..400 {
            put_safe(&mut w);
            idle(&mut w, 1);
            coal |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Coal);
        }
        assert!(coal, "in its fury it throws coal");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 108.5, 74);
        face(&mut w, true);
        press(&mut w, x_btn());
        assert_eq!(w.tile_at(111, 74), tile::LAID_RAIL);
        w.cart_rides = 4;
        w.rails_laid = 9;
        w.switch_jumps = 3;
        w.coal_smashed = 2;
        w.cart_rams = 5;
        w.express_derails = 1;
        let s = w.to_save_string();
        let mut w2 = build_realm_world(RAILWAY_LEVEL);
        assert!(w2.apply_save(&s));
        assert_eq!(
            (w2.cart_rides, w2.rails_laid, w2.switch_jumps, w2.coal_smashed, w2.cart_rams, w2.express_derails),
            (4, 9, 3, 2, 5, 1)
        );
        assert_eq!(w2.tile_at(111, 74), tile::AIR, "laid rails aren't saved");
        // Una partida vieja (sin la clave nueva) carga igual
        let old: String = s.split('\n').filter(|l| !l.starts_with("rwy=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(RAILWAY_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!(w3.cart_rides, 0);
    }
}
