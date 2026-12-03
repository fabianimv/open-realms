// ============================================================================
// R-5 Relojería Eterna: el tiempo como herramienta.
//  - X congela el tiempo unos segundos: enemigos, péndulos, disparos, cintas
//    y el Gran Relojero se detienen (y los congelados no hacen daño).
//  - Y es el ECO: vuelves a donde estabas hace 2 s y en tu lugar queda un eco
//    que sigue pisando las placas. ¡Trabaja en equipo con tu yo del pasado!
//  - Placas de presión abren compuertas (algunas necesitan dos placas a la vez).
//  - Cintas transportadoras que te arrastran (si el tiempo corre).
// ============================================================================

use crate::types::*;

/// Frames que recuerda la relojería (2 s a 60 Hz)
pub const HISTORY_LEN: usize = 120;
pub const FREEZE_FRAMES: i32 = 210;
pub const FREEZE_COOLDOWN: i32 = 240;
pub const ECHO_FRAMES: i32 = 300;
pub const ECHO_COOLDOWN: i32 = 150;
const GATE_HOLD: i32 = 40;
const BELT_SPEED: f32 = 1.8;

impl RealmWorld {
    pub fn frozen(&self) -> bool {
        self.time_freeze > 0
    }

    /// X: detiene el tiempo.
    pub(super) fn freeze_time(&mut self, events: &mut Vec<RealmEvent>) {
        if self.time_freeze > 0 {
            return;
        }
        let (x, y) = (self.pcx(), self.pcy());
        if self.freeze_cool > 0 {
            self.text(x, self.player.y - 12.0, "RELOJ RECARGANDO", fxc::STONE);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        self.time_freeze = FREEZE_FRAMES;
        self.freezes_used += 1;
        self.shake = self.shake.max(3.0);
        self.fx(fxk::RING, x, y, fxc::GOLD, 24);
        self.fx(fxk::SPARKLE, x, y, fxc::ICE, 16);
        events.extend([RealmEvent::Sfx("time_stop"), RealmEvent::Haptic("medium")]);
        if self.freezes_used == 1 {
            self.show_hint(
                "¡TIEMPO DETENIDO! Los enemigos congelados no hacen daño y los péndulos se paran",
                260,
            );
        }
    }

    /// Y: vuelve 2 s atrás y deja un eco que sigue pisando las placas.
    pub(super) fn time_echo(&mut self, events: &mut Vec<RealmEvent>) {
        let (x, y) = (self.pcx(), self.pcy());
        if self.echo_cool > 0 {
            self.text(x, self.player.y - 12.0, "ECO RECARGANDO", fxc::STONE);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        let Some((ox, oy)) = self.rewind_target() else {
            events.push(RealmEvent::Sfx("bump"));
            return;
        };
        if (ox - self.player.x).abs() < 6.0 && (oy - self.player.y).abs() < 6.0 {
            self.text(x, self.player.y - 12.0, "¡MUÉVETE PRIMERO!", fxc::STONE);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        if self.box_blocked(ox, oy) {
            self.text(
                x,
                self.player.y - 12.0,
                "¡EL PASADO ESTÁ BLOQUEADO!",
                fxc::RED,
            );
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }
        self.echo = Some((self.player.x, self.player.y, ECHO_FRAMES));
        let p = &mut self.player;
        p.x = ox;
        p.y = oy;
        p.vx = 0.0;
        p.vy = 0.0;
        p.hooked = false;
        p.climbing = false;
        p.slamming = false;
        p.dash_timer = 0;
        p.stuck = StuckState::None;
        p.invuln = p.invuln.max(20);
        self.history.clear();
        self.history_head = 0;
        self.echo_cool = ECHO_COOLDOWN;
        self.echoes_used += 1;
        let (nx, ny) = (self.pcx(), self.pcy());
        self.fx(fxk::RING, x, y, fxc::PURPLE, 18);
        self.fx(fxk::RING, nx, ny, fxc::GOLD, 18);
        for k in 1..6 {
            let t = k as f32 / 6.0;
            self.fx(
                fxk::SPARKLE,
                x + (nx - x) * t,
                y + (ny - y) * t,
                fxc::PURPLE,
                2,
            );
        }
        events.extend([RealmEvent::Sfx("echo"), RealmEvent::Haptic("light")]);
        if self.echoes_used == 1 {
            self.show_hint(
                "¡ECO! Volviste 2 s atrás y tu eco se quedó donde estabas: ¡pisa placas por ti!",
                300,
            );
        }
    }

    /// Posición a la que te llevaría el eco (la más antigua recordada).
    pub fn rewind_target(&self) -> Option<(f32, f32)> {
        if self.history.len() < 20 {
            return None;
        }
        if self.history.len() < HISTORY_LEN {
            Some(self.history[0])
        } else {
            Some(self.history[self.history_head])
        }
    }

    fn box_blocked(&self, x: f32, y: f32) -> bool {
        let p = &self.player;
        let c0 = ((x + 3.0) / TS).floor() as i32;
        let c1 = ((x + p.w - 3.0) / TS).floor() as i32;
        let r0 = ((y + 3.0) / TS).floor() as i32;
        let r1 = ((y + p.h - 3.0) / TS).floor() as i32;
        (r0..=r1).any(|r| (c0..=c1).any(|c| self.solid_at(c, r)))
    }

    /// ¿La caja (x, y, w, h) pisa la placa (c, r)?
    fn stands_on(x: f32, y: f32, w: f32, h: f32, c: i32, r: i32) -> bool {
        let foot_r = ((y + h + 2.0) / TS).floor() as i32;
        let (bx0, bx1) = (c as f32 * TS, (c + 1) as f32 * TS);
        foot_r == r && x + w - 4.0 > bx0 && x + 4.0 < bx1
    }

    pub(super) fn update_clock(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Clock {
            return;
        }
        // Relojes
        if self.time_freeze > 0 {
            self.time_freeze -= 1;
            if self.time_freeze == 60 {
                events.push(RealmEvent::Sfx("tick"));
            }
            if self.time_freeze == 0 {
                self.freeze_cool = FREEZE_COOLDOWN;
                events.push(RealmEvent::Sfx("time_resume"));
            }
        } else if self.freeze_cool > 0 {
            self.freeze_cool -= 1;
        }
        if self.echo_cool > 0 {
            self.echo_cool -= 1;
        }
        if let Some((ex, ey, t)) = self.echo {
            self.echo = if t > 1 { Some((ex, ey, t - 1)) } else { None };
            if t == 1 {
                let (w, h) = (self.player.w, self.player.h);
                self.fx(fxk::SPARKLE, ex + w * 0.5, ey + h * 0.5, fxc::PURPLE, 8);
            }
        }

        // Memoria de posiciones (se borra si te teletransportas o mueres)
        let pos = (self.player.x, self.player.y);
        let last = if self.history.is_empty() {
            None
        } else if self.history.len() < HISTORY_LEN {
            self.history.last().copied()
        } else {
            Some(self.history[(self.history_head + HISTORY_LEN - 1) % HISTORY_LEN])
        };
        if self.player.death_timer > 0
            || last.is_some_and(|(lx, ly)| (lx - pos.0).abs() > 90.0 || (ly - pos.1).abs() > 90.0)
        {
            self.history.clear();
            self.history_head = 0;
        }
        if self.history.len() < HISTORY_LEN {
            self.history.push(pos);
        } else {
            self.history[self.history_head] = pos;
            self.history_head = (self.history_head + 1) % HISTORY_LEN;
        }

        // Cintas transportadoras (sólo si el tiempo corre)
        if !self.frozen() && self.player.on_ground && !self.player.hooked {
            let p = &self.player;
            let c = ((p.x + p.w * 0.5) / TS).floor() as i32;
            let r = ((p.y + p.h + 2.0) / TS).floor() as i32;
            let push = match self.tile_at(c, r) {
                tile::BELT_R => BELT_SPEED,
                tile::BELT_L => -BELT_SPEED,
                _ => 0.0,
            };
            if push != 0.0 {
                let nx = self.player.x + push;
                if !self.box_blocked(nx, self.player.y) {
                    self.player.x = nx;
                }
            }
        }

        // Placas y compuertas
        let (px, py, pw, ph, grounded) = {
            let p = &self.player;
            (p.x, p.y, p.w, p.h, p.on_ground)
        };
        let echo = self.echo;
        for gi in 0..self.time_gates.len() {
            let (mut by_player, mut by_echo) = (0, 0);
            let n = self.time_gates[gi].plates.len();
            for &(c, r) in &self.time_gates[gi].plates {
                let me = grounded && Self::stands_on(px, py, pw, ph, c, r);
                let ghost = echo.is_some_and(|(ex, ey, _)| Self::stands_on(ex, ey, pw, ph, c, r));
                if me {
                    by_player += 1;
                }
                if ghost || me {
                    by_echo += 1;
                }
            }
            let need = if self.time_gates[gi].need_all { n } else { 1 };
            let active = by_echo >= need;
            let echo_helped = active && by_player < need;
            let g = &mut self.time_gates[gi];
            if active {
                g.hold = GATE_HOLD;
                if !g.open {
                    g.open = true;
                    let cells = g.gates.clone();
                    for (c, r) in cells {
                        self.set_tile(c, r, tile::GATE_OPEN);
                    }
                    let (c, r) = self.time_gates[gi].gates[0];
                    self.fx(
                        fxk::DUST,
                        c as f32 * TS + 16.0,
                        r as f32 * TS,
                        fxc::GOLD,
                        10,
                    );
                    events.push(RealmEvent::Sfx("gate_open"));
                }
                // El eco la sostiene sin ti: cuenta una vez por compuerta abierta
                if echo_helped && !self.time_gates[gi].echo_credit {
                    self.time_gates[gi].echo_credit = true;
                    self.echo_opens += 1;
                    let (c, r) = self.time_gates[gi].gates[0];
                    self.text(
                        c as f32 * TS + 16.0,
                        r as f32 * TS - 10.0,
                        "¡TU ECO LA SOSTIENE!",
                        fxc::PURPLE,
                    );
                    events.push(RealmEvent::Sfx("echo_open"));
                }
            } else {
                if g.hold > 0 {
                    g.hold -= 1;
                }
                let any_open = g.gates.iter().any(|&(c, r)| {
                    self.tiles[r as usize * self.cols + c as usize] == tile::GATE_OPEN
                });
                if g.hold == 0 && any_open {
                    // No se cierra encima de nadie
                    let cells = self.time_gates[gi].gates.clone();
                    let blocked = cells.iter().any(|&(c, r)| {
                        let (bx, by) = (c as f32 * TS, r as f32 * TS);
                        px + pw > bx && px < bx + TS && py + ph > by && py < by + TS
                    });
                    if !blocked {
                        self.time_gates[gi].open = false;
                        self.time_gates[gi].echo_credit = false;
                        for (c, r) in cells {
                            self.set_tile(c, r, tile::GATE);
                        }
                        events.push(RealmEvent::Sfx("gate_close"));
                    }
                }
            }
        }
    }

    /// Placas pisadas ahora mismo (para dibujarlas hundidas).
    pub fn plates_down(&self) -> Vec<(i32, i32)> {
        let p = &self.player;
        let mut out = Vec::new();
        for g in &self.time_gates {
            for &(c, r) in &g.plates {
                let me = p.on_ground && Self::stands_on(p.x, p.y, p.w, p.h, c, r);
                let ghost = self
                    .echo
                    .is_some_and(|(ex, ey, _)| Self::stands_on(ex, ey, p.w, p.h, c, r));
                if me || ghost {
                    out.push((c, r));
                }
            }
        }
        out
    }
}
