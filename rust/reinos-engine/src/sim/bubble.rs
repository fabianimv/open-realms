// ============================================================================
// R-10 Laguna de Pompas: pompas de jabón que atrapan enemigos y te llevan.
//  - X sopla una POMPA: avanza, frena y sube. Si toca un enemigo, lo encierra
//    y sube despacio con él: es una plataforma en la que vas montado. Si caes
//    sobre una pompa vacía, revienta y rebotas.
//  - Un pisotón (▼ en el aire), el dash (B), el Super Taladro o la Estrella
//    Prisma revientan la pompa con su enemigo adentro y lo derrotan.
//  - Y te envuelve en una BURBUJA: subes despacio y te mueves con ◀ ▶. Una vez
//    por salto (se recarga en el suelo, en una enredadera o sobre una pompa).
//    A la revienta con un saltito, y si un enemigo te toca solo la revienta.
//  - Los burbujeros (VENT) sueltan pompas que suben recto: párate encima.
//  - Las pompas del Pez Pompero te encierran y te elevan un rato; A la
//    revienta tras un momento.
// ============================================================================

use crate::types::*;

const SHOT_SPEED: f32 = 5.6;
const SHOT_LIFE: i32 = 160;
const SHOT_R: f32 = 13.0;
/// Pompas vacías tuyas a la vez (la más vieja revienta al soplar otra)
const MAX_SHOTS: usize = 3;
const SHOT_RISE: f32 = 0.9;
/// Las pompas vacías suben hasta 5 casillas sobre donde las soplas
const SHOT_HEIGHT: f32 = 5.0 * TS;
const TRAP_LIFE: i32 = 420;
const TRAP_RISE: f32 = 1.1;
/// Las pompas con un enemigo suben hasta 10 casillas
pub const TRAP_HEIGHT: f32 = 10.0 * TS;
pub const VENT_PERIOD: i32 = 110;
pub const VENT_RISE: f32 = 1.6;
/// Las pompas del burbujero suben hasta 12 casillas
pub const VENT_HEIGHT: f32 = 12.0 * TS;
const VENT_R: f32 = 16.0;
/// Fotogramas que la pompa del burbujero flota arriba antes de reventar
const VENT_HOVER: i32 = 90;
const VENT_LIFE: i32 = 600;
pub const FLOAT_FRAMES: i32 = 100;
pub const FLOAT_RISE: f32 = 0.95;
const FLOAT_SIDE: f32 = 2.6;
pub const FORCED_FRAMES: i32 = 80;
/// Fotogramas encerrado antes de poder reventar la pompa del Pez Pompero
pub const FORCED_LOCK: i32 = 24;
const HOSTILE_LIFE: i32 = 220;
const HOSTILE_R: f32 = 12.0;
const POMPA_BOUNCE: f32 = 8.6;
const POMPA_BOUNCE_HELD: f32 = 11.0;

/// Altura del lomo de una pompa (donde apoyas los pies).
pub fn pompa_top(p: &Pompa) -> f32 {
    p.y - p.r * 0.8
}

/// ¿Se tocan un círculo y un rectángulo?
fn circle_rect(cx: f32, cy: f32, r: f32, x: f32, y: f32, w: f32, h: f32) -> bool {
    let nx = cx.clamp(x, x + w);
    let ny = cy.clamp(y, y + h);
    (cx - nx).hypot(cy - ny) < r
}

impl RealmWorld {
    #[allow(clippy::too_many_arguments)]
    fn new_pompa(&mut self, kind: u8, x: f32, y: f32, r: f32, vx: f32, vy: f32, life: i32, top: f32) {
        let id = self.next_id;
        self.next_id += 1;
        self.pompas.push(Pompa {
            id,
            kind,
            x,
            y,
            r,
            vx,
            vy,
            life,
            enemy: -1,
            top,
        });
    }

    /// Índices de los enemigos encerrados en una pompa.
    pub(super) fn trapped_enemies(&self) -> Vec<i32> {
        self.pompas
            .iter()
            .filter(|p| p.kind == pompa::TRAP && p.life >= 0)
            .map(|p| p.enemy)
            .collect()
    }

    /// X: sopla una pompa hacia adelante.
    pub(super) fn blow_pompa(&mut self, events: &mut Vec<RealmEvent>) {
        let shots: Vec<usize> = (0..self.pompas.len())
            .filter(|&i| self.pompas[i].kind == pompa::SHOT && self.pompas[i].life > 0)
            .collect();
        if shots.len() >= MAX_SHOTS {
            self.burst_pompa(events, shots[0], false);
        }
        let f = self.player.facing;
        let (cx, cy) = (self.pcx(), self.pcy() - 2.0);
        // Pegado a una pared, nace sobre ti
        let x = if self.solid_at(((cx + f * 14.0) / TS).floor() as i32, (cy / TS).floor() as i32) {
            cx
        } else {
            cx + f * 14.0
        };
        let vx = f * SHOT_SPEED + self.player.vx * 0.35;
        self.new_pompa(pompa::SHOT, x, cy, 5.0, vx, 0.0, SHOT_LIFE, cy - SHOT_HEIGHT);
        self.pompas_blown += 1;
        self.player.shooting = 10;
        events.push(RealmEvent::Sfx("bubble_blow"));
        if !self.pompa_hinted {
            self.pompa_hinted = true;
            self.show_hint(
                "Trap an enemy in a bubble and ride on top! ▼ in the air pops it",
                280,
            );
        }
    }

    /// Y: te envuelve en una burbuja (o revienta la tuya).
    pub(super) fn bubble_float(&mut self, events: &mut Vec<RealmEvent>) {
        if self.float_timer > 0 {
            if !self.float_forced {
                self.pop_float(events, false);
            }
            return;
        }
        let p = &self.player;
        if p.swimming || p.climbing || p.hooked || p.death_timer > 0 || p.drill_up > 0 {
            return;
        }
        if self.float_spent {
            self.show_hint("The float bubble (Y) recharges when you touch the ground or ride a bubble", 150);
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }
        self.float_timer = FLOAT_FRAMES;
        self.float_forced = false;
        self.float_spent = true;
        self.floats += 1;
        self.riding = None;
        let p = &mut self.player;
        p.vy = p.vy.min(0.0) * 0.4;
        p.slamming = false;
        p.on_ground = false;
        p.dash_timer = 0;
        let (x, y) = (self.pcx(), self.pcy());
        self.fx(fxk::RING, x, y, fxc::PINK, 14);
        events.push(RealmEvent::Sfx("float"));
    }

    /// Revienta la burbuja que te envuelve (con un saltito si `hop`).
    pub(super) fn pop_float(&mut self, events: &mut Vec<RealmEvent>, hop: bool) {
        self.float_timer = 0;
        self.float_forced = false;
        if hop {
            self.player.vy = -6.2;
            self.player.jump_rising = true;
        }
        let (x, y) = (self.pcx(), self.pcy());
        self.fx(fxk::BURST, x, y, fxc::PINK, 10);
        self.fx(fxk::SPARKLE, x, y, fxc::WHITE, 6);
        events.push(RealmEvent::Sfx("bubble_pop"));
    }

    /// A dentro de la burbuja: la revienta (la del Pez Pompero, tras un momento).
    pub(super) fn float_jump(&mut self, events: &mut Vec<RealmEvent>) {
        if !self.float_forced {
            self.pop_float(events, true);
        } else if FORCED_FRAMES - self.float_timer >= FORCED_LOCK {
            self.pop_float(events, false);
        } else {
            let (x, y) = (self.pcx(), self.pcy());
            self.fx(fxk::SPARKLE, x, y, fxc::SKY, 3);
        }
    }

    /// Física dentro de la burbuja (desde `physics`): sube despacio y se
    /// mueve con ◀ ▶. La del Pez Pompero casi no se controla.
    pub(super) fn float_physics(&mut self, dir_x: f32) {
        let (rise, side, acc) = if self.float_forced {
            (1.2, 1.0, 0.08)
        } else {
            (FLOAT_RISE, FLOAT_SIDE, 0.22)
        };
        let p = &mut self.player;
        p.vy += (-rise - p.vy) * 0.12;
        let target = dir_x * side;
        if (p.vx - target).abs() <= acc {
            p.vx = target;
        } else if p.vx < target {
            p.vx += acc;
        } else {
            p.vx -= acc;
        }
        p.slamming = false;
        p.gliding = false;
    }

    /// Aterriza sobre una pompa (después de chocar con las casillas): en las
    /// del burbujero y las que llevan un enemigo vas montado; las vacías
    /// revientan y rebotas. Con un pisotón o el dash revientas cualquiera.
    pub(super) fn pompa_land(
        &mut self,
        events: &mut Vec<RealmEvent>,
        prev_bottom: f32,
        input: RealmInput,
    ) {
        let p = &self.player;
        if self.pompas.is_empty()
            || self.float_timer > 0
            || p.vy < 0.0
            || p.swimming
            || p.climbing
            || p.death_timer > 0
            || (input.down && !p.slamming)
        {
            self.riding = None;
            return;
        }
        let (cx, feet) = (self.pcx(), p.y + p.h);
        let on_tile = p.on_ground;
        let mut best: Option<(usize, f32)> = None;
        for (i, pm) in self.pompas.iter().enumerate() {
            if pm.life <= 0 || pm.kind == pompa::HOSTILE {
                continue;
            }
            let top = pompa_top(pm);
            if (cx - pm.x).abs() > pm.r + 4.0 || prev_bottom > top + 8.0 || feet < top - 1.0 {
                continue;
            }
            if on_tile && top > feet + 0.5 {
                continue;
            }
            // Sin lugar para la cabeza sobre la pompa
            let head = ((top - p.h - 1.0) / TS).floor() as i32;
            let (l, r) = (((p.x + 3.0) / TS).floor() as i32, ((p.x + p.w - 3.0) / TS).floor() as i32);
            if top < feet - 0.5 && (l..=r).any(|c| self.solid_at(c, head)) {
                continue;
            }
            if best.is_none_or(|(_, t)| top < t) {
                best = Some((i, top));
            }
        }
        let Some((i, top)) = best else {
            self.riding = None;
            return;
        };
        let (kind, id) = (self.pompas[i].kind, self.pompas[i].id);
        let hard = p.slamming || p.dash_timer > 0;
        if kind == pompa::SHOT || hard {
            self.burst_pompa(events, i, true);
            let held = input.jump;
            let dj = self.upgrades.double_jump;
            let p = &mut self.player;
            p.y = top - p.h;
            p.vy = -(if held { POMPA_BOUNCE_HELD } else { POMPA_BOUNCE });
            p.jump_rising = held;
            p.slamming = false;
            p.on_ground = false;
            p.air_jumps = if dj { 1 } else { 0 };
            self.riding = None;
            events.push(RealmEvent::Sfx("bounce"));
            return;
        }
        let p = &mut self.player;
        p.y = top - p.h;
        p.vy = 0.0;
        p.on_ground = true;
        self.float_spent = false;
        if self.riding != Some(id) {
            self.rides += 1;
            let (x, y) = (self.pcx(), top);
            self.fx(fxk::RING, x, y, fxc::SKY, 8);
        }
        self.riding = Some(id);
    }

    /// Revienta la pompa `i`. Si lleva un enemigo: con `by_player` lo derrota;
    /// si no, lo suelta.
    pub(super) fn burst_pompa(&mut self, events: &mut Vec<RealmEvent>, i: usize, by_player: bool) {
        if i >= self.pompas.len() || self.pompas[i].life < 0 {
            return;
        }
        let pm = self.pompas[i].clone();
        self.pompas[i].life = -1;
        if self.riding == Some(pm.id) {
            self.riding = None;
        }
        let near = (pm.x - self.pcx()).abs() < 520.0 && (pm.y - self.pcy()).abs() < 320.0;
        if near {
            self.fx(fxk::BURST, pm.x, pm.y, fxc::PINK, 8);
            self.fx(fxk::SPARKLE, pm.x, pm.y, fxc::SKY, 6);
            events.push(RealmEvent::Sfx("bubble_pop"));
        }
        if pm.kind != pompa::TRAP || pm.enemy < 0 {
            return;
        }
        let ei = pm.enemy as usize;
        if ei >= self.enemies.len() || !self.enemies[ei].alive {
            return;
        }
        if by_player {
            let hp = self.enemies[ei].hp.max(1);
            self.enemies[ei].hurt_timer = 0;
            let dir = self.player.facing;
            self.damage_enemy(events, ei, hp, dir);
            self.pops += 1;
            self.text(pm.x, pm.y - pm.r - 8.0, "PLOP!", fxc::PINK);
        } else {
            let e = &mut self.enemies[ei];
            e.vx = 0.0;
            e.vy = -1.0;
            e.on_ground = false;
            e.hurt_timer = 0;
        }
    }

    /// Pompa del Pez Pompero: avanza despacio hacia `dir`.
    pub(super) fn spawn_hostile_pompa(&mut self, x: f32, y: f32, dir: f32) {
        self.new_pompa(pompa::HOSTILE, x, y, HOSTILE_R, dir * 1.7, -0.25, HOSTILE_LIFE, 0.0);
    }

    /// Te encierra una pompa del Pez Pompero.
    fn trap_player(&mut self, events: &mut Vec<RealmEvent>) {
        self.float_timer = FORCED_FRAMES;
        self.float_forced = true;
        self.riding = None;
        let p = &mut self.player;
        p.vx *= 0.3;
        p.vy = -0.5;
        p.climbing = false;
        p.slamming = false;
        p.dash_timer = 0;
        p.hooked = false;
        events.extend([RealmEvent::Sfx("bubble_trap"), RealmEvent::Haptic("medium")]);
        self.show_hint("A bubble trapped you! Press A to pop it", 160);
    }

    /// Actualización por frame de R-10: burbuja, burbujeros y pompas.
    pub(super) fn update_bubble(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Bubble {
            return;
        }
        if self.whale_hint > 0 {
            self.whale_hint -= 1;
        }
        {
            let p = &self.player;
            if (p.on_ground && self.float_timer == 0) || p.climbing || p.swimming {
                self.float_spent = false;
            }
        }

        // Burbuja (Y o la del Pez Pompero)
        if self.float_timer > 0 {
            self.float_timer -= 1;
            let p = &self.player;
            let head = ((p.y - 1.0) / TS).floor() as i32;
            let (l, r) = (((p.x + 3.0) / TS).floor() as i32, ((p.x + p.w - 3.0) / TS).floor() as i32);
            let bonk = p.vy <= 0.0 && (l..=r).any(|c| self.solid_at(c, head));
            if self.float_timer == 0
                || bonk
                || p.swimming
                || p.climbing
                || p.hooked
                || p.dash_timer > 0
                || p.drill_up > 0
                || p.death_timer > 0
            {
                self.pop_float(events, false);
            } else if self.frame % 9 == 0 {
                let (x, y) = (self.pcx(), self.player.y + self.player.h + 4.0);
                self.fx(fxk::SPARKLE, x, y, fxc::SKY, 1);
            }
        }

        // Burbujeros: sueltan una pompa cada tanto (solo cerca de ti)
        let (px, py) = (self.pcx(), self.pcy());
        for vi in 0..self.vents.len() {
            let v = self.vents[vi];
            let (vx, vtop) = (v.c as f32 * TS + TS * 0.5, v.r as f32 * TS);
            let mut t = v.timer + 1;
            if t >= VENT_PERIOD {
                t = 0;
                let near = (vx - px).abs() < 900.0 && (vtop - py).abs() < 640.0;
                let busy = self.pompas.iter().any(|pm| {
                    pm.life > 0 && (pm.x - vx).abs() < 20.0 && pm.y > vtop - 2.0 * TS && pm.y < vtop + TS
                });
                if near && !busy {
                    self.new_pompa(
                        pompa::VENT,
                        vx,
                        vtop + 4.0,
                        6.0,
                        0.0,
                        -VENT_RISE,
                        VENT_LIFE,
                        vtop - VENT_HEIGHT,
                    );
                    if (vx - px).abs() < 360.0 && (vtop - py).abs() < 220.0 {
                        events.push(RealmEvent::Sfx("vent"));
                    }
                }
            }
            self.vents[vi].timer = t;
        }

        // Pompas
        let trapped = self.trapped_enemies();
        let n = self.pompas.len();
        for i in 0..n {
            if self.pompas[i].life < 0 {
                continue;
            }
            self.pompas[i].life -= 1;
            let mut pm = self.pompas[i].clone();
            // Muy lejos de ti: se esfuma (y suelta a su enemigo)
            if (pm.x - px).abs() > 1400.0 || (pm.y - py).abs() > 900.0 {
                self.burst_pompa(events, i, false);
                continue;
            }
            let ridden = self.riding == Some(pm.id);
            let mut stopped = false;
            let mut new_r = pm.r;
            match pm.kind {
                pompa::SHOT => {
                    new_r = (pm.r + 1.2).min(SHOT_R);
                    pm.vx *= 0.93;
                    if pm.vx.abs() < 1.4 {
                        pm.vy = (pm.vy - 0.05).max(-SHOT_RISE);
                    }
                }
                pompa::TRAP => {
                    pm.vx = 0.0;
                    pm.vy = (pm.vy - 0.05).max(-TRAP_RISE);
                }
                pompa::VENT => {
                    new_r = (pm.r + 0.6).min(VENT_R);
                    pm.vy = -VENT_RISE;
                }
                _ => {
                    pm.vy = -0.25 + (pm.life as f32 * 0.1).sin() * 0.3;
                }
            }
            // Paredes
            if pm.vx != 0.0 {
                let nx = pm.x + pm.vx;
                let edge = nx + pm.vx.signum() * pm.r * 0.8;
                if self.solid_at((edge / TS).floor() as i32, (pm.y / TS).floor() as i32) {
                    if pm.kind == pompa::HOSTILE {
                        self.pompas[i] = pm;
                        self.burst_pompa(events, i, false);
                        continue;
                    }
                    pm.vx = 0.0;
                } else {
                    pm.x = nx;
                }
            }
            // Sube hasta su altura o hasta el techo (contando a quien va encima)
            let mut dy = pm.vy;
            if pm.kind != pompa::HOSTILE && dy < 0.0 {
                if pm.y + dy <= pm.top {
                    dy = (pm.top - pm.y).min(0.0);
                    stopped = true;
                }
                let head = pm.y + dy - new_r * 0.9;
                let c = (pm.x / TS).floor() as i32;
                if self.solid_at(c, (head / TS).floor() as i32) {
                    dy = 0.0;
                    new_r = pm.r;
                    stopped = true;
                }
                if ridden {
                    let p = &self.player;
                    let ny = pm.y + dy - new_r * 0.8 - p.h - 1.0;
                    let (l, r) = (((p.x + 3.0) / TS).floor() as i32, ((p.x + p.w - 3.0) / TS).floor() as i32);
                    let hr = (ny / TS).floor() as i32;
                    if (l..=r).any(|cc| self.solid_at(cc, hr)) {
                        dy = 0.0;
                        new_r = pm.r;
                        stopped = true;
                    }
                }
            }
            pm.y += dy;
            pm.r = new_r;
            if stopped {
                pm.vy = 0.0;
                if pm.kind == pompa::VENT && pm.life > VENT_HOVER {
                    pm.life = VENT_HOVER;
                }
            }
            if pm.kind == pompa::HOSTILE
                && self.solid_at((pm.x / TS).floor() as i32, (pm.y / TS).floor() as i32)
            {
                self.pompas[i] = pm;
                self.burst_pompa(events, i, false);
                continue;
            }
            if ridden {
                let h = self.player.h;
                self.player.y = pompa_top(&pm) - h;
            }
            self.pompas[i] = pm.clone();

            let (ppx, ppy, ppw, pph) = (self.player.x, self.player.y, self.player.w, self.player.h);
            let touch = circle_rect(pm.x, pm.y, pm.r, ppx + 2.0, ppy + 2.0, ppw - 4.0, pph - 4.0);
            match pm.kind {
                pompa::TRAP => {
                    let ei = pm.enemy as usize;
                    if ei >= self.enemies.len() || !self.enemies[ei].alive {
                        self.burst_pompa(events, i, false);
                        continue;
                    }
                    {
                        let e = &mut self.enemies[ei];
                        e.x = pm.x - e.w * 0.5;
                        e.y = pm.y - e.h * 0.5;
                        e.vx = 0.0;
                        e.vy = 0.0;
                    }
                    let p = &self.player;
                    let hard = p.dash_timer > 0 || p.drill_up > 0 || p.star_timer > 0;
                    if touch && hard {
                        self.burst_pompa(events, i, true);
                        continue;
                    }
                }
                pompa::SHOT => {
                    // Atrapa al primer enemigo que toca
                    let mut caught: Option<usize> = None;
                    for ei in 0..self.enemies.len() {
                        let e = &self.enemies[ei];
                        if !e.alive
                            || self.enemy_dormant(ei)
                            || e.kind == EnemyKind::Pendulum
                            || trapped.contains(&(ei as i32))
                        {
                            continue;
                        }
                        if circle_rect(pm.x, pm.y, pm.r, e.x, e.y, e.w, e.h) {
                            caught = Some(ei);
                            break;
                        }
                    }
                    if let Some(ei) = caught {
                        let (ex, ey, ew, eh) = {
                            let e = &self.enemies[ei];
                            (e.x + e.w * 0.5, e.y + e.h * 0.5, e.w, e.h)
                        };
                        let q = &mut self.pompas[i];
                        q.kind = pompa::TRAP;
                        q.enemy = ei as i32;
                        q.x = ex;
                        q.y = ey;
                        q.r = ew.max(eh) * 0.5 + 9.0;
                        q.vx = 0.0;
                        q.vy = -0.3;
                        q.life = TRAP_LIFE;
                        q.top = ey - TRAP_HEIGHT;
                        self.traps += 1;
                        self.fx(fxk::SPARKLE, ex, ey, fxc::PINK, 10);
                        self.text(ex, ey - 26.0, "TRAPPED!", fxc::SKY);
                        events.extend([RealmEvent::Sfx("bubble_trap"), RealmEvent::Haptic("light")]);
                        continue;
                    }
                    // Choca con una pompa del Pez Pompero: revientan las dos
                    let hit = (0..self.pompas.len()).find(|&j| {
                        let q = &self.pompas[j];
                        j != i
                            && q.life > 0
                            && q.kind == pompa::HOSTILE
                            && (q.x - pm.x).hypot(q.y - pm.y) < q.r + pm.r
                    });
                    if let Some(j) = hit {
                        self.burst_pompa(events, j, false);
                        self.burst_pompa(events, i, false);
                        continue;
                    }
                    // La Ballena de Espuma no se deja atrapar
                    let whale = self.guardian.as_ref().and_then(|g| {
                        (g.active && !g.defeated && circle_rect(pm.x, pm.y, pm.r, g.x, g.y, g.w, g.h))
                            .then_some((g.x + g.w * 0.5, g.y))
                    });
                    if let Some((gx, gy)) = whale {
                        self.burst_pompa(events, i, false);
                        if self.whale_hint == 0 {
                            self.whale_hint = 150;
                            self.text(gx, gy - 14.0, "STOMP ITS BACK!", fxc::SKY);
                            events.push(RealmEvent::Sfx("goal_locked"));
                        }
                        continue;
                    }
                }
                pompa::HOSTILE => {
                    if touch && self.player.death_timer == 0 {
                        let shielded = self.float_timer > 0 && !self.float_forced;
                        if self.float_forced || self.player.star_timer > 0 || self.player.dash_timer > 0 {
                            self.burst_pompa(events, i, false);
                        } else if shielded {
                            self.burst_pompa(events, i, false);
                            self.pop_float(events, false);
                        } else if self.player.invuln == 0 {
                            self.pompas[i].life = -1;
                            self.trap_player(events);
                        }
                        continue;
                    }
                }
                _ => {}
            }
            if self.pompas[i].life == 0 {
                self.burst_pompa(events, i, false);
            }
        }
        self.pompas.retain(|p| p.life >= 0);
        if let Some(id) = self.riding {
            if !self.pompas.iter().any(|p| p.id == id) {
                self.riding = None;
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const BUBBLE_LEVEL: usize = 9;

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

    fn feet_row(w: &RealmWorld) -> f32 {
        (w.player.y + w.player.h) / TS
    }

    #[test]
    fn bubble_world_builds_and_spawns_on_ground() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        assert_eq!(w.realm, RealmId::Bubble);
        idle(&mut w, 60);
        assert!(w.player.on_ground);
        assert!(w.vents.len() >= 8, "bubble vents: {}", w.vents.len());
        assert_eq!(w.fragments.len(), 6);
        assert!(w.tiles.iter().any(|&t| t == tile::SOAP));
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::FoamWhale);
    }

    #[test]
    fn vent_lifts_you_up_and_you_ride_it() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        // Burbujero del Mirador de la aldea
        let v = *w.vents.iter().min_by_key(|v| v.c).unwrap();
        put(&mut w, v.c as f32 + 0.5, v.r);
        let start = feet_row(&w);
        let mut rode = false;
        let mut best = start;
        for _ in 0..(VENT_PERIOD as usize + 300) {
            idle(&mut w, 1);
            rode |= w.riding.is_some();
            best = best.min(feet_row(&w));
        }
        assert!(rode, "never rode the bubble");
        assert!(start - best > 6.0, "rose {} tiles", start - best);
        assert!(w.rides >= 1);
    }

    #[test]
    fn x_traps_an_enemy_and_its_pompa_carries_you() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        // Un cangrejo justo delante
        let ei = w.enemies.iter().position(|e| e.kind == EnemyKind::Crab && !e.arena).unwrap();
        {
            let e = &mut w.enemies[ei];
            e.x = 221.0 * TS;
            e.y = 80.0 * TS - e.h;
            e.home_x = e.x;
            e.home_y = e.y;
            e.alive = true;
            e.hp = e.max_hp;
        }
        w.player.facing = 1.0;
        w.player.tool_cooldown = 0;
        press(&mut w, RealmInput { fire: true, ..Default::default() });
        idle(&mut w, 30);
        let trap = w.pompas.iter().find(|p| p.kind == pompa::TRAP).cloned();
        let trap = trap.expect("the bubble must trap the crab");
        assert_eq!(trap.enemy, ei as i32);
        assert_eq!(w.traps, 1);
        // Atrapado: no te daña aunque lo toques
        let hp = w.player.hp;
        w.player.invuln = 0;
        idle(&mut w, 20);
        assert_eq!(w.player.hp, hp);
        // Súbete encima: salta y cae sobre la pompa
        let pm = w.pompas.iter().find(|p| p.kind == pompa::TRAP).unwrap().clone();
        w.player.x = pm.x - w.player.w * 0.5;
        w.player.y = pompa_top(&pm) - w.player.h - 30.0;
        w.player.vy = 0.0;
        w.player.on_ground = false;
        idle(&mut w, 20);
        assert!(w.riding.is_some(), "must be riding");
        let y0 = w.player.y;
        idle(&mut w, 60);
        assert!(w.player.y < y0 - 40.0, "the bubble lifts it: {} -> {}", y0, w.player.y);
        // Al final la pompa revienta sola y el cangrejo cae libre (te bajas
        // antes: si no, caerías sobre él)
        put(&mut w, 226.5, 80);
        idle(&mut w, TRAP_LIFE as usize);
        assert!(w.pompas.iter().all(|p| p.kind != pompa::TRAP));
        assert!(w.enemies[ei].alive, "when released it's still alive");
    }

    #[test]
    fn stomping_a_trapped_enemy_pops_and_defeats_it() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        let ei = w.enemies.iter().position(|e| e.kind == EnemyKind::Urchin && !e.arena).unwrap();
        {
            let e = &mut w.enemies[ei];
            e.x = 221.0 * TS;
            e.y = 80.0 * TS - e.h;
            e.alive = true;
            e.hp = e.max_hp;
        }
        w.player.facing = 1.0;
        w.player.tool_cooldown = 0;
        press(&mut w, RealmInput { fire: true, ..Default::default() });
        idle(&mut w, 25);
        let pm = w.pompas.iter().find(|p| p.kind == pompa::TRAP).unwrap().clone();
        w.player.x = pm.x - w.player.w * 0.5;
        w.player.y = pompa_top(&pm) - w.player.h - 60.0;
        w.player.vy = 0.0;
        w.player.on_ground = false;
        hold(&mut w, RealmInput { down: true, ..Default::default() }, 2);
        idle(&mut w, 12);
        assert!(!w.enemies[ei].alive, "the urchin falls when you stomp its bubble");
        assert_eq!(w.pops, 1);
        assert!(w.player.vy < 0.0 || w.player.on_ground);
    }

    #[test]
    fn urchin_spikes_hurt_a_plain_stomp() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        let ei = w.enemies.iter().position(|e| e.kind == EnemyKind::Urchin && !e.arena).unwrap();
        {
            let e = &mut w.enemies[ei];
            e.x = 217.5 * TS - e.w * 0.5;
            e.y = 80.0 * TS - e.h;
            e.alive = true;
            e.hp = e.max_hp;
        }
        w.player.y = 80.0 * TS - e_h(&w, ei) - w.player.h - 40.0;
        w.player.vy = 2.0;
        w.player.invuln = 0;
        let hp = w.player.hp;
        idle(&mut w, 20);
        assert!(w.player.hp < hp, "the spikes prick");
        assert!(w.enemies[ei].alive);
    }

    fn e_h(w: &RealmWorld, i: usize) -> f32 {
        w.enemies[i].h
    }

    #[test]
    fn y_float_rises_once_per_jump_and_a_pops_it() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        let y0 = w.player.y;
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert!(w.float_timer > 0);
        hold(&mut w, RealmInput::default(), 60);
        assert!(w.player.y < y0 - 30.0, "rises with the float bubble: {}", y0 - w.player.y);
        // A la revienta con un saltito
        press(&mut w, RealmInput { jump: true, ..Default::default() });
        assert_eq!(w.float_timer, 0);
        assert!(w.player.vy < -4.0);
        // Sin tocar suelo no se puede volver a usar
        idle(&mut w, 4);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert_eq!(w.float_timer, 0, "one float bubble per jump");
        idle(&mut w, 120);
        assert!(w.player.on_ground);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        assert!(w.float_timer > 0, "recharges on the ground");
        assert_eq!(w.floats, 2);
    }

    #[test]
    fn float_shields_you_from_one_enemy_touch() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        press(&mut w, RealmInput { spin: true, ..Default::default() });
        idle(&mut w, 5);
        let ei = w.enemies.iter().position(|e| e.kind == EnemyKind::Crab && !e.arena).unwrap();
        w.player.invuln = 0;
        {
            let (px, py) = (w.player.x, w.player.y);
            let e = &mut w.enemies[ei];
            e.alive = true;
            e.x = px;
            e.y = py;
        }
        let hp = w.player.hp;
        idle(&mut w, 2);
        assert_eq!(w.player.hp, hp, "the float bubble protects you");
        assert_eq!(w.float_timer, 0, "and pops");
    }

    #[test]
    fn bubble_fish_pompa_traps_you_and_a_frees_you() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        w.player.invuln = 0;
        let (x, y) = (w.pcx() + 40.0, w.pcy());
        w.spawn_hostile_pompa(x, y, -1.0);
        idle(&mut w, 30);
        assert!(w.float_forced && w.float_timer > 0, "traps you");
        let y0 = w.player.y;
        idle(&mut w, 20);
        assert!(w.player.y < y0, "lifts you");
        press(&mut w, RealmInput { jump: true, ..Default::default() });
        assert_eq!(w.float_timer, 0, "A pops it after a moment");
    }

    #[test]
    fn empty_pompa_bounces_you() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 217.5, 80);
        w.player.facing = 1.0;
        w.player.tool_cooldown = 0;
        press(&mut w, RealmInput { fire: true, ..Default::default() });
        idle(&mut w, 30);
        let pm = w.pompas.iter().find(|p| p.kind == pompa::SHOT).unwrap().clone();
        w.player.x = pm.x - w.player.w * 0.5;
        w.player.y = pompa_top(&pm) - w.player.h - 20.0;
        w.player.vy = 1.0;
        w.player.on_ground = false;
        let mut bounced = false;
        for _ in 0..20 {
            idle(&mut w, 1);
            bounced |= w.player.vy < -7.0;
        }
        assert!(bounced, "bounces on the bubble");
        assert!(w.pompas.iter().all(|p| p.kind != pompa::SHOT));
    }

    /// Se para sobre el burbujero (c, r), sube en su pompa hasta que se
    /// detiene y camina hacia `right` para bajarse. Devuelve (columna, fila
    /// de los pies) donde quedó parado.
    fn ride_vent(w: &mut RealmWorld, c: i32, r: i32, right: bool) -> (f32, f32) {
        put(w, c as f32 + 0.5, r);
        let (mut last, mut still, mut rode) = (w.player.y, 0, false);
        for _ in 0..900 {
            idle(w, 1);
            rode |= w.riding.is_some();
            if rode {
                still = if (w.player.y - last).abs() < 0.01 { still + 1 } else { 0 };
                if still > 8 {
                    break;
                }
            }
            last = w.player.y;
        }
        assert!(rode, "never rode the bubble vent's bubble ({c},{r})");
        let input = RealmInput { right, left: !right, ..Default::default() };
        hold(w, input, 22);
        idle(w, 40);
        assert!(w.player.on_ground && w.riding.is_none(), "was left in the air after ({c},{r})");
        (w.pcx() / TS, feet_row(w))
    }

    #[test]
    fn every_vent_ledge_is_reached_by_riding() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        // (burbujero, hacia la derecha, fila de la repisa)
        for (c, r, right, ledge) in [
            (46, 80, true, 72.0),  // Mirador de la aldea
            (86, 76, true, 65.0),  // nido de la Laguna
            (178, 80, true, 68.0), // Torre: repisa A
            (190, 68, false, 56.0), // Torre: repisa B
            (177, 56, true, 44.0), // Torre: cima
            (266, 95, true, 90.0), // Fábrica: repisa del soplador
            (279, 95, true, 89.0), // Fábrica: repisa alta
        ] {
            for e in w.enemies.iter_mut() {
                e.alive = false;
                e.respawn_timer = 99_999;
            }
            let (_, feet) = ride_vent(&mut w, c, r, right);
            assert!((feet - ledge).abs() < 0.05, "bubble vent ({c},{r}): feet at {feet}, ledge {ledge}");
        }
    }

    #[test]
    fn canyon_pompas_reach_the_pearl() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        for e in w.enemies.iter_mut() {
            e.alive = false;
            e.respawn_timer = 99_999;
        }
        let fi = w.fragments.iter().position(|f| f.hint.contains("Canyon")).unwrap();
        put(&mut w, 140.5, 92);
        let mut rode = false;
        for _ in 0..600 {
            idle(&mut w, 1);
            rode |= w.riding.is_some();
            // En lo alto de la pompa, salta
            if rode && w.riding.is_some() && feet_row(&w) < 80.5 {
                break;
            }
        }
        assert!(rode && feet_row(&w) < 80.5, "the canyon bubble reaches the edge: {}", feet_row(&w));
        press(&mut w, RealmInput { jump: true, ..Default::default() });
        hold(&mut w, RealmInput { jump: true, ..Default::default() }, 20);
        idle(&mut w, 20);
        assert!(w.fragments[fi].taken, "jumps from the bubble to the pearl");
    }

    #[test]
    fn crag_is_climbed_in_a_trapped_urchin_pompa() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        for e in w.enemies.iter_mut() {
            if e.kind != EnemyKind::Urchin {
                e.alive = false;
                e.respawn_timer = 99_999;
            }
        }
        put(&mut w, 199.5, 80);
        let ei = w.enemies.iter().position(|e| e.kind == EnemyKind::Urchin && !e.arena).unwrap();
        {
            let e = &mut w.enemies[ei];
            e.x = 202.6 * TS - e.w * 0.5;
            e.y = 80.0 * TS - e.h;
            e.alive = true;
            e.hp = e.max_hp;
            e.dir = 1.0;
        }
        w.player.facing = 1.0;
        w.player.tool_cooldown = 0;
        press(&mut w, RealmInput { fire: true, ..Default::default() });
        idle(&mut w, 15);
        let pm = w.pompas.iter().find(|p| p.kind == pompa::TRAP).expect("traps the urchin").clone();
        // Salta sobre la pompa
        w.player.x = pm.x - w.player.w * 0.5;
        w.player.y = pompa_top(&pm) - w.player.h - 24.0;
        w.player.vy = 0.0;
        w.player.on_ground = false;
        idle(&mut w, 12);
        assert!(w.riding.is_some(), "rides the urchin's bubble");
        idle(&mut w, 300);
        assert!(feet_row(&w) < 69.5, "the bubble rises 10 tiles: {}", feet_row(&w));
        // Desde lo alto de la pompa, salta hacia el Peñón
        let input = RealmInput { right: true, jump: true, ..Default::default() };
        hold(&mut w, input, 50);
        idle(&mut w, 20);
        assert!((feet_row(&w) - 70.0).abs() < 0.05, "on top of the Rock: {}", feet_row(&w));
        let fi = w.fragments.iter().position(|f| f.hint.contains("Rock")).unwrap();
        w.player.x = 208.5 * TS - w.player.w * 0.5;
        idle(&mut w, 4);
        hold(&mut w, RealmInput { jump: true, ..Default::default() }, 20);
        idle(&mut w, 20);
        assert!(w.fragments[fi].taken, "takes the Rock's pearl");
    }

    fn wake_whale(w: &mut RealmWorld) {
        if let Some(g) = w.guardian.as_mut() {
            g.active = true;
            g.state = 0;
            g.state_timer = 0;
            g.x = g.home_x;
            g.y = g.home_y;
        }
    }

    #[test]
    fn whale_flies_out_of_reach_drops_foam_and_dives() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 318.5, 80);
        w.player.invuln = 99_999;
        wake_whale(&mut w);
        let g = w.guardian.clone().unwrap();
        // Lomo a 9 casillas: ni saltando con la burbuja se llega
        assert!(80.0 - g.y / TS >= 8.9);
        // Las pompas del burbujero sí suben más alto que su lomo
        assert!(80.0 - crate::sim::bubble::VENT_HEIGHT / TS < g.y / TS - 2.0);
        let (mut foam, mut low) = (false, f32::MAX);
        for _ in 0..700 {
            idle(&mut w, 1);
            foam |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Foam);
            low = low.min(80.0 - w.guardian.as_ref().unwrap().y / TS);
        }
        assert!(foam, "drops foam droplets");
        assert!(low < 3.6 && low > 3.0, "on the dive its back goes down to {low} tiles");
    }

    #[test]
    fn whale_only_hurts_when_you_stomp_its_back() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 318.5, 80);
        w.player.invuln = 99_999;
        wake_whale(&mut w);
        idle(&mut w, 2);
        // Una pompa (X) o el dash no le hacen nada
        let (gx, gy, gw, gh) = {
            let g = w.guardian.as_ref().unwrap();
            (g.x, g.y, g.w, g.h)
        };
        w.player.x = gx - 30.0;
        w.player.y = gy + gh * 0.5 - w.player.h * 0.5;
        w.player.facing = 1.0;
        w.player.tool_cooldown = 0;
        press(&mut w, RealmInput { fire: true, ..Default::default() });
        idle(&mut w, 10);
        assert_eq!(w.guardian.as_ref().unwrap().hp, 8, "the bubble bounces");
        let _ = gw;
        let mut hits = 0;
        for _ in 0..40 {
            let g = w.guardian.clone().unwrap();
            if g.defeated {
                break;
            }
            if g.hurt_timer > 0 {
                idle(&mut w, 1);
                continue;
            }
            w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
            w.player.y = g.y - w.player.h - 30.0;
            w.player.vx = 0.0;
            w.player.vy = 2.0;
            w.player.on_ground = false;
            let hp = g.hp;
            idle(&mut w, 8);
            if w.guardian.as_ref().unwrap().hp < hp {
                hits += 1;
            }
            idle(&mut w, 30);
        }
        let g = w.guardian.as_ref().unwrap();
        assert!(g.defeated, "falls after {hits} stomps");
        assert_eq!(hits, 4);
        assert!(w.portal_open);
    }

    #[test]
    fn pompa_stats_survive_save_and_load() {
        let mut w = build_realm_world(BUBBLE_LEVEL);
        idle(&mut w, 10);
        w.pompas_blown = 7;
        w.traps = 3;
        w.pops = 2;
        w.rides = 5;
        w.floats = 4;
        let text = w.to_save_string();
        let mut w2 = build_realm_world(BUBBLE_LEVEL);
        assert!(w2.apply_save(&text));
        assert_eq!((w2.pompas_blown, w2.traps, w2.pops, w2.rides, w2.floats), (7, 3, 2, 5, 4));
    }
}
