// ============================================================================
// Actores: enemigos con IA propia, los 3 Guardianes y los proyectiles.
// ============================================================================

use super::paint_fx;
use crate::types::*;

const ENEMY_RESPAWN: i32 = 1800;

impl RealmWorld {
    pub(super) fn enemy_dormant(&self, idx: usize) -> bool {
        self.enemies[idx].night_only && !self.is_night
    }

    pub fn damage_enemy(
        &mut self,
        events: &mut Vec<RealmEvent>,
        idx: usize,
        amount: i32,
        dir: f32,
    ) {
        if idx >= self.enemies.len() || !self.enemies[idx].alive || self.enemies[idx].hurt_timer > 0
        {
            return;
        }
        let e = &mut self.enemies[idx];
        e.hp -= amount;
        e.hurt_timer = 14;
        e.vx = dir * 3.5;
        let ex = e.x + e.w * 0.5;
        let ey = e.y + e.h * 0.5;
        if e.hp <= 0 {
            e.alive = false;
            e.respawn_timer = ENEMY_RESPAWN;
            let kind = e.kind;
            self.combo += 1;
            self.combo_timer = 90;
            let mult = self.combo.clamp(1, 8);
            let pts = 200 * mult;
            self.score += pts;
            self.orbs += 1;
            let label = if mult > 1 {
                format!("+{} x{}", pts, mult)
            } else {
                format!("+{}", pts)
            };
            self.text(
                ex,
                ey - 12.0,
                &label,
                if mult > 1 { fxc::ORANGE } else { fxc::YELLOW },
            );
            self.fx(fxk::BURST, ex, ey, fxc::CREAM, 12);
            if self.realm == RealmId::Roots && kind != EnemyKind::Shade && self.frame % 3 == 0 {
                self.player.seeds = (self.player.seeds + 1).min(self.player.max_seeds);
            }
            events.extend([RealmEvent::Sfx("stomp"), RealmEvent::Haptic("medium")]);
            if mult >= 3 {
                events.push(RealmEvent::Sfx("combo"));
            }
        } else {
            self.fx(fxk::BURST, ex, ey, fxc::WHITE, 6);
            events.push(RealmEvent::Sfx("kick"));
        }
    }

    fn walker_step(&mut self, idx: usize, speed: f32) {
        let e = &mut self.enemies[idx];
        if e.hurt_timer == 0 {
            e.vx = e.dir * speed;
        } else {
            e.vx *= 0.9;
        }
        e.vy = (e.vy + 0.45).min(8.0);
        let (x, y, w, h, vx, dir) = (e.x, e.y, e.w, e.h, e.vx, e.dir);
        let nx = x + vx;
        let c_edge = ((nx + if dir > 0.0 { w } else { 0.0 }) / TS).floor() as i32;
        let r_mid = ((y + h * 0.5) / TS).floor() as i32;
        let r_foot = ((y + h + 2.0) / TS).floor() as i32;
        let wall = self.solid_at(c_edge, r_mid);
        let ledge = !self.solid_at(c_edge, r_foot)
            && !is_one_way(self.tile_at(c_edge, r_foot), self.is_night);
        let grounded = self.enemies[idx].on_ground;
        let e = &mut self.enemies[idx];
        if wall || (ledge && grounded) {
            e.dir = -e.dir;
        } else {
            e.x = nx;
        }
        e.y += e.vy;
        let c_bot = ((e.x + e.w * 0.5) / TS).floor() as i32;
        let r_bot = ((e.y + e.h) / TS).floor() as i32;
        let tb = self.tile_at(c_bot, r_bot);
        let e = &mut self.enemies[idx];
        e.on_ground = false;
        if is_solid(tb) || is_one_way(tb, self.is_night) {
            e.y = r_bot as f32 * TS - e.h;
            e.vy = 0.0;
            e.on_ground = true;
        }
        if e.y > self.rows as f32 * TS {
            e.alive = false;
            e.respawn_timer = ENEMY_RESPAWN;
        }
    }

    pub(super) fn step_enemies(&mut self, events: &mut Vec<RealmEvent>) {
        let px = self.pcx();
        let py = self.pcy();
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive {
                // Reaparición lejos de la cámara para que el mundo siga vivo
                let e = &mut self.enemies[idx];
                if e.respawn_timer > 0 {
                    e.respawn_timer -= 1;
                } else if (e.home_x - px).abs() > 760.0 || (e.home_y - py).abs() > 520.0 {
                    e.alive = true;
                    e.hp = e.max_hp;
                    e.x = e.home_x;
                    e.y = e.home_y;
                    e.vx = 0.0;
                    e.vy = 0.0;
                    e.state = 0;
                    e.timer = 0;
                }
                continue;
            }
            if self.enemy_dormant(idx) {
                continue;
            }
            {
                let e = &mut self.enemies[idx];
                if e.hurt_timer > 0 {
                    e.hurt_timer -= 1;
                }
                e.tick = e.tick.wrapping_add(1);
            }
            let kind = self.enemies[idx].kind;
            let dx = px - (self.enemies[idx].x + self.enemies[idx].w * 0.5);
            let dy = py - (self.enemies[idx].y + self.enemies[idx].h * 0.5);
            if dx.abs() > 900.0 || dy.abs() > 600.0 {
                continue;
            }
            match kind {
                EnemyKind::Mole => self.walker_step(idx, 1.3),
                EnemyKind::Beetle => self.walker_step(idx, 0.8),
                EnemyKind::Eraser => {
                    self.walker_step(idx, 1.6);
                    let e = &self.enemies[idx];
                    let c = ((e.x + e.w * 0.5) / TS).floor() as i32;
                    let r = ((e.y + e.h + 2.0) / TS).floor() as i32;
                    if self.paint_at(c, r) != paint::NONE {
                        self.set_paint(c, r, paint::NONE);
                    }
                }
                EnemyKind::Crab => {
                    let charging = dx.abs() < 180.0 && dy.abs() < 60.0;
                    if charging && self.enemies[idx].hurt_timer == 0 {
                        self.enemies[idx].dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    }
                    self.walker_step(idx, if charging { 2.4 } else { 1.2 });
                    self.enemies[idx].state = charging as u8;
                }
                EnemyKind::Inkling => {
                    let e = &mut self.enemies[idx];
                    e.timer += 1;
                    if e.on_ground && e.timer > 75 && dx.abs() < 320.0 {
                        e.timer = 0;
                        e.vy = -8.5;
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                        e.on_ground = false;
                    }
                    let airborne = !e.on_ground;
                    let speed = if airborne { 2.4 } else { 0.0 };
                    e.state = airborne as u8;
                    // Saltarín: sólo avanza mientras está en el aire
                    let (x, y, w, h) = (e.x, e.y, e.w, e.h);
                    let nx = x + e.dir * speed;
                    let c_edge = ((nx + if e.dir > 0.0 { w } else { 0.0 }) / TS).floor() as i32;
                    let r_mid = ((y + h * 0.5) / TS).floor() as i32;
                    let blocked = self.solid_at(c_edge, r_mid);
                    let e = &mut self.enemies[idx];
                    if blocked {
                        e.dir = -e.dir;
                    } else {
                        e.x = nx;
                    }
                    e.vy = (e.vy + 0.45).min(8.0);
                    e.y += e.vy;
                    let c_bot = ((e.x + e.w * 0.5) / TS).floor() as i32;
                    let r_bot = ((e.y + e.h) / TS).floor() as i32;
                    let tb = self.tile_at(c_bot, r_bot);
                    let e = &mut self.enemies[idx];
                    e.on_ground = false;
                    if (is_solid(tb) || is_one_way(tb, false)) && e.vy >= 0.0 {
                        e.y = r_bot as f32 * TS - e.h;
                        e.vy = 0.0;
                        e.on_ground = true;
                    }
                    if tb == tile::INK_SEA || e.y > self.rows as f32 * TS {
                        e.x = e.home_x;
                        e.y = e.home_y;
                        e.vy = 0.0;
                    }
                }
                EnemyKind::Shade => {
                    let e = &mut self.enemies[idx];
                    let d = dx.hypot(dy);
                    if d < 280.0 {
                        let dd = d.max(1.0);
                        e.x += (dx / dd) * 1.5;
                        e.y += (dy / dd) * 1.5;
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    } else {
                        let t = e.tick as f32;
                        e.x += e.dir * 1.0;
                        e.y = e.home_y + (t * 0.05).sin() * 20.0;
                        if (e.x - e.home_x).abs() > 120.0 {
                            e.dir = -e.dir;
                        }
                    }
                }
                EnemyKind::Gull | EnemyKind::Drone => {
                    let e = &mut self.enemies[idx];
                    let t = e.tick as f32;
                    let speed = if kind == EnemyKind::Drone { 1.0 } else { 1.4 };
                    e.x += e.dir * speed;
                    let target_y = e.home_y + (t * 0.06).sin() * 24.0;
                    if kind == EnemyKind::Drone && dx.abs() < 140.0 && dy > 0.0 && dy < 200.0 {
                        e.y += 1.2; // baja a curiosear
                        e.state = 1;
                    } else {
                        e.y += (target_y - e.y) * 0.08;
                        e.state = 0;
                    }
                    if (e.x - e.home_x).abs() > 150.0 {
                        e.dir = -e.dir;
                        e.x = e.home_x + 150.0 * (e.x - e.home_x).signum();
                    }
                }
                EnemyKind::Jelly => {
                    let e = &mut self.enemies[idx];
                    let t = e.tick as f32;
                    e.x += e.dir * 0.6;
                    e.y = e.home_y + (t * 0.045).sin() * 34.0;
                    if (e.x - e.home_x).abs() > 110.0 {
                        e.dir = -e.dir;
                    }
                }
                EnemyKind::Puffer => {
                    let e = &mut self.enemies[idx];
                    let d = dx.hypot(dy);
                    if d < 220.0 {
                        let dd = d.max(1.0);
                        e.x += (dx / dd) * 0.9;
                        e.y += (dy / dd) * 0.9;
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    } else {
                        e.x += e.dir * 0.5;
                        if (e.x - e.home_x).abs() > 90.0 {
                            e.dir = -e.dir;
                        }
                        e.y += (e.home_y - e.y) * 0.02;
                    }
                    e.state = (d < 90.0) as u8;
                    // No sale del agua
                    let c = ((e.x + e.w * 0.5) / TS).floor() as i32;
                    let r = ((e.y + 2.0) / TS).floor() as i32;
                    if !is_water(self.tile_at(c, r)) {
                        self.enemies[idx].y += 2.0;
                    }
                }
                EnemyKind::Bat => {
                    let e = &mut self.enemies[idx];
                    match e.state {
                        0 => {
                            if dx.abs() < 170.0 && dy > -20.0 && dy < 260.0 {
                                e.state = 1;
                                e.timer = 70;
                                let d = dx.hypot(dy).max(1.0);
                                e.vx = (dx / d) * 3.4;
                                e.vy = (dy / d) * 3.4;
                                e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                            }
                        }
                        1 => {
                            e.x += e.vx;
                            e.y += e.vy;
                            e.vy -= 0.04;
                            e.timer -= 1;
                            if e.timer <= 0 {
                                e.state = 2;
                            }
                        }
                        _ => {
                            let hx = e.home_x - e.x;
                            let hy = e.home_y - e.y;
                            let d = hx.hypot(hy);
                            if d < 3.0 {
                                e.x = e.home_x;
                                e.y = e.home_y;
                                e.state = 0;
                            } else {
                                e.x += hx / d * 2.2;
                                e.y += hy / d * 2.2;
                                e.dir = if hx > 0.0 { 1.0 } else { -1.0 };
                            }
                        }
                    }
                }
            }

            // Colisión con el jugador
            let e = &self.enemies[idx];
            if !e.alive {
                continue;
            }
            let p = &self.player;
            if p.x + p.w > e.x + 2.0
                && p.x < e.x + e.w - 2.0
                && p.y + p.h > e.y + 2.0
                && p.y < e.y + e.h
            {
                let spiky = e.kind == EnemyKind::Puffer && e.state == 1;
                let stomp = p.vy > 0.0 && p.y + p.h - p.vy <= e.y + e.h * 0.55 && !spiky;
                let ex = e.x + e.w * 0.5;
                if stomp || p.dash_timer > 0 || p.slamming {
                    let dir = self.player.facing;
                    let dmg = if stomp && e.kind == EnemyKind::Beetle {
                        1
                    } else {
                        2
                    };
                    self.damage_enemy(events, idx, dmg, dir);
                    if stomp {
                        self.player.vy = if self.prev_jump { -11.0 } else { -8.6 };
                        self.player.jump_rising = self.prev_jump;
                        self.player.air_jumps = if self.upgrades.double_jump { 1 } else { 0 };
                        self.combo_timer = 90;
                    }
                } else {
                    self.hurt_player(events, ex);
                }
            }
        }
    }

    pub fn damage_guardian(
        &mut self,
        events: &mut Vec<RealmEvent>,
        amount: i32,
        color_hit: Option<u8>,
    ) {
        let pol = self.player.polarity;
        let Some(ref mut g) = self.guardian else {
            return;
        };
        if !g.active || g.defeated || g.hurt_timer > 0 {
            return;
        }
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        if g.kind == GuardianKind::ChromaKraken {
            if let Some(ch) = color_hit {
                if ch != g.needed_color {
                    let need = g.needed_color;
                    self.text(gx, gy - 14.0, "¡USA EL COLOR DEL AURA!", paint_fx(need));
                    events.push(RealmEvent::Sfx("goal_locked"));
                    return;
                }
                g.needed_color = (g.needed_color % 3) + 1;
            }
        } else if g.kind == GuardianKind::MagnetLeviathan && g.polarity == pol {
            self.text(gx, gy - 14.0, "¡INVIERTE TU POLO (Y)!", fxc::SKY);
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }

        let Some(ref mut g) = self.guardian else {
            return;
        };
        g.hp -= amount;
        g.hurt_timer = 26;
        let entered_phase2 = g.phase == 1 && g.hp <= g.max_hp / 2;
        if entered_phase2 {
            g.phase = 2;
        }
        let gx = g.x + g.w * 0.5;
        let gy = g.y + g.h * 0.5;
        let hp_left = g.hp;
        self.shake = self.shake.max(7.0);
        self.fx(fxk::BURST, gx, gy, fxc::YELLOW, 18);
        events.extend([RealmEvent::Sfx("boss_hit"), RealmEvent::Haptic("heavy")]);
        if entered_phase2 && hp_left > 0 {
            self.show_hint("¡El guardián se enfurece! (FASE 2)", 200);
            events.push(RealmEvent::Sfx("boss_roar"));
        }

        if hp_left <= 0 {
            if let Some(ref mut g2) = self.guardian {
                g2.defeated = true;
                g2.active = false;
            }
            self.portal_open = true;
            self.score += 5000;
            self.projectiles.retain(|p| p.player_owned);
            self.fx(fxk::BURST, gx, gy, fxc::GOLD, 40);
            self.fx(fxk::RING, gx, gy, fxc::YELLOW, 24);
            self.shake = 12.0;
            self.show_hint("¡GUARDIÁN DERROTADO! Entra al portal del santuario", 400);
            events.extend([
                RealmEvent::Sfx("boss_defeat"),
                RealmEvent::Haptic("success"),
            ]);
        }
    }

    fn spawn_enemy_shot(
        &mut self,
        kind: ProjectileKind,
        x: f32,
        y: f32,
        vx: f32,
        vy: f32,
        color: u8,
    ) {
        let id = self.next_id;
        self.next_id += 1;
        self.projectiles.push(Projectile {
            id,
            kind,
            x,
            y,
            vx,
            vy,
            color,
            life: 160,
            max_life: 160,
            player_owned: false,
            radius: if kind == ProjectileKind::Rock {
                9.0
            } else {
                8.0
            },
        });
    }

    pub(super) fn step_guardian(&mut self, events: &mut Vec<RealmEvent>) {
        let active = self
            .guardian
            .as_ref()
            .is_some_and(|g| g.active && !g.defeated);
        if !active {
            return;
        }
        let px = self.pcx();
        let py = self.pcy();
        let player_grounded = self.player.on_ground;
        let mut shots: Vec<(ProjectileKind, f32, f32, f32, f32, u8)> = Vec::new();
        let mut quake = false;

        // Física de suelo para el Topo Rey
        let (gx_floor, gfoot) = {
            let g = self.guardian.as_ref().unwrap();
            (g.x + g.w * 0.5, g.y + g.h)
        };
        let floor_hit = {
            let c = (gx_floor / TS).floor() as i32;
            let r = ((gfoot + 1.0) / TS).floor() as i32;
            self.solid_at(c, r) || self.solid_at(c - 1, r) || self.solid_at(c + 1, r)
        };

        if let Some(ref mut g) = self.guardian {
            if g.hurt_timer > 0 {
                g.hurt_timer -= 1;
            }
            g.state_timer += 1;
            let rage = if g.phase == 2 { 1.45 } else { 1.0 };
            let gx = g.x + g.w * 0.5;
            let gy = g.y + g.h * 0.5;
            let d = (px - gx).hypot(py - gy).max(1.0);
            match g.kind {
                GuardianKind::KingMole => {
                    match g.state {
                        0 => {
                            // Camina hacia el jugador dentro de su arena
                            let dir = if px > gx { 1.0 } else { -1.0 };
                            g.vx = dir * 1.5 * rage;
                            g.x += g.vx;
                            g.x = g.x.clamp(g.home_x - 220.0, g.home_x + 220.0);
                            if g.state_timer % (if g.phase == 2 { 80 } else { 110 }) == 0 {
                                g.state = 1;
                                g.vy = -11.5;
                                g.vx = ((px - gx) / 40.0).clamp(-4.0, 4.0);
                                g.on_ground = false;
                            } else if g.phase == 2 && g.state_timer % 70 == 35 {
                                shots.push((
                                    ProjectileKind::Rock,
                                    gx,
                                    g.y + 10.0,
                                    ((px - gx) / d) * 4.5,
                                    -5.0,
                                    paint::ORANGE,
                                ));
                            }
                        }
                        _ => {
                            g.vy = (g.vy + 0.5).min(12.0);
                            g.x = (g.x + g.vx).clamp(g.home_x - 240.0, g.home_x + 240.0);
                            g.y += g.vy;
                            if g.vy > 0.0 && (floor_hit || g.y >= g.home_y) {
                                g.y = g.home_y.min(g.y);
                                g.vy = 0.0;
                                g.state = 0;
                                g.on_ground = true;
                                quake = true;
                            }
                        }
                    }
                }
                GuardianKind::ChromaKraken => {
                    let t = g.state_timer as f32 * 0.035 * rage;
                    g.x = g.home_x + t.sin() * 190.0;
                    g.y = g.home_y + (t * 2.0).cos() * 40.0;
                    let period = if g.phase == 2 { 70 } else { 90 };
                    if g.state_timer % period == 0 {
                        let (ux, uy) = ((px - gx) / d, (py - gy) / d);
                        shots.push((
                            ProjectileKind::BossOrb,
                            gx,
                            gy,
                            ux * 4.4,
                            uy * 4.4,
                            g.needed_color,
                        ));
                        if g.phase == 2 {
                            for a in [-0.35f32, 0.35] {
                                let (s, c) = a.sin_cos();
                                shots.push((
                                    ProjectileKind::BossOrb,
                                    gx,
                                    gy,
                                    (ux * c - uy * s) * 4.0,
                                    (ux * s + uy * c) * 4.0,
                                    g.needed_color,
                                ));
                            }
                        }
                    }
                }
                GuardianKind::MagnetLeviathan => {
                    let t = g.state_timer as f32 * 0.04 * rage;
                    g.x = g.home_x + t.cos() * 200.0;
                    g.y = g.home_y - 50.0 + (t * 1.5).sin() * 60.0;
                    if g.state_timer % 180 == 0 {
                        g.polarity = -g.polarity;
                    }
                    let col = if g.polarity == 1 {
                        paint::ORANGE
                    } else {
                        paint::BLUE
                    };
                    if g.state_timer % 80 == 0 {
                        shots.push((
                            ProjectileKind::BossOrb,
                            gx,
                            gy,
                            ((px - gx) / d) * 4.6,
                            ((py - gy) / d) * 4.6,
                            col,
                        ));
                    }
                    if g.phase == 2 && g.state_timer % 150 == 75 {
                        for k in 0..8 {
                            let a = k as f32 * std::f32::consts::TAU / 8.0;
                            shots.push((
                                ProjectileKind::BossOrb,
                                gx,
                                gy,
                                a.cos() * 3.2,
                                a.sin() * 3.2,
                                col,
                            ));
                        }
                    }
                }
            }
        }

        if quake {
            let (gx, gy) = {
                let g = self.guardian.as_ref().unwrap();
                (g.x + g.w * 0.5, g.y + g.h)
            };
            self.shake = self.shake.max(9.0);
            self.fx(fxk::DUST, gx, gy, fxc::BROWN, 20);
            self.fx(fxk::RING, gx, gy, fxc::ORANGE, 16);
            events.extend([RealmEvent::Sfx("slam"), RealmEvent::Haptic("heavy")]);
            if player_grounded && (px - gx).abs() < 170.0 && (py - gy).abs() < 80.0 {
                self.player.invuln = 0;
                self.hurt_player(events, gx);
            }
        }
        if !shots.is_empty() {
            events.push(RealmEvent::Sfx("boss_shot"));
        }
        for (k, x, y, vx, vy, c) in shots {
            self.spawn_enemy_shot(k, x, y, vx, vy, c);
        }

        // Contacto con el jugador
        let Some(g) = self.guardian.as_ref() else {
            return;
        };
        let p = &self.player;
        if p.x + p.w > g.x + 4.0
            && p.x < g.x + g.w - 4.0
            && p.y + p.h > g.y + 4.0
            && p.y < g.y + g.h
        {
            let stomp = p.vy > 0.0 && p.y + p.h - p.vy <= g.y + g.h * 0.5;
            let gx = g.x + g.w * 0.5;
            if stomp || p.slamming {
                self.player.vy = -10.5;
                self.player.slamming = false;
                self.damage_guardian(events, 2, None);
            } else if p.dash_timer > 0 {
                self.player.vx = -self.player.facing * 6.0;
                self.player.dash_timer = 0;
                self.damage_guardian(events, 1, None);
            } else {
                self.hurt_player(events, gx);
            }
        }
    }

    pub(super) fn step_projectiles(&mut self, events: &mut Vec<RealmEvent>) {
        let prev = std::mem::take(&mut self.projectiles);
        let mut keep = Vec::with_capacity(prev.len());

        for mut pr in prev {
            pr.life -= 1;
            if pr.kind == ProjectileKind::Pulse || pr.kind == ProjectileKind::Shockwave {
                if pr.life > 0 {
                    keep.push(pr);
                }
                continue;
            }
            if pr.kind == ProjectileKind::Paint {
                pr.vy += 0.30;
            } else if pr.kind == ProjectileKind::Rock {
                pr.vy += 0.25;
            }
            pr.x += pr.vx;
            pr.y += pr.vy;

            if !pr.player_owned {
                if (pr.x - self.pcx()).abs() < 16.0 && (pr.y - self.pcy()).abs() < 18.0 {
                    let px = pr.x;
                    self.hurt_player(events, px);
                    pr.life = 0;
                }
                if pr.kind == ProjectileKind::Rock {
                    let c = (pr.x / TS).floor() as i32;
                    let r = (pr.y / TS).floor() as i32;
                    if self.solid_at(c, r) {
                        self.fx(fxk::DEBRIS, pr.x, pr.y, fxc::BROWN, 8);
                        pr.life = 0;
                    }
                }
                if pr.life > 0 {
                    keep.push(pr);
                }
                continue;
            }

            // Tinta contra faros, enemigos, guardián y tiles
            let mut hit_beacon = false;
            for b_idx in 0..self.beacons.len() {
                let b = &self.beacons[b_idx];
                if !b.lit && (pr.x - b.x).abs() < 24.0 && pr.y > b.y - 64.0 && pr.y < b.y + 4.0 {
                    pr.life = 0;
                    let (bx, by, bcol) = (b.x, b.y, b.color);
                    if bcol == pr.color {
                        self.beacons[b_idx].lit = true;
                        self.score += 2500;
                        self.fx(fxk::SPARKLE, bx, by - 44.0, paint_fx(pr.color), 28);
                        self.fx(fxk::RING, bx, by - 44.0, paint_fx(pr.color), 16);
                        events.extend([RealmEvent::Sfx("fragment"), RealmEvent::Haptic("success")]);
                        hit_beacon = true;
                    } else {
                        self.text(bx, by - 70.0, "OTRO COLOR", paint_fx(bcol));
                        events.push(RealmEvent::Sfx("goal_locked"));
                    }
                    break;
                }
            }
            if hit_beacon {
                self.on_fragment_collected(events);
            }
            if pr.life <= 0 {
                continue;
            }

            for e_idx in 0..self.enemies.len() {
                if !self.enemies[e_idx].alive || self.enemy_dormant(e_idx) {
                    continue;
                }
                let en = &self.enemies[e_idx];
                if pr.x > en.x - 4.0
                    && pr.x < en.x + en.w + 4.0
                    && pr.y > en.y - 4.0
                    && pr.y < en.y + en.h + 4.0
                {
                    self.damage_enemy(events, e_idx, 1, if pr.vx >= 0.0 { 1.0 } else { -1.0 });
                    pr.life = 0;
                    self.fx(fxk::BURST, pr.x, pr.y, paint_fx(pr.color), 8);
                    break;
                }
            }
            if pr.life <= 0 {
                continue;
            }

            if let Some(ref g) = self.guardian {
                if g.active
                    && !g.defeated
                    && pr.x > g.x
                    && pr.x < g.x + g.w
                    && pr.y > g.y
                    && pr.y < g.y + g.h
                {
                    self.damage_guardian(events, 1, Some(pr.color));
                    self.fx(fxk::BURST, pr.x, pr.y, paint_fx(pr.color), 10);
                    continue;
                }
            }

            let c = (pr.x / TS).floor() as i32;
            let r = (pr.y / TS).floor() as i32;
            let t = self.tile_at(c, r);
            if is_solid(t) {
                self.splash_paint(c, r, pr.color);
                self.fx(fxk::BURST, pr.x, pr.y, paint_fx(pr.color), 10);
                pr.life = 0;
                events.push(RealmEvent::Sfx("splat"));
            } else if t == tile::INK_SEA || is_water(t) {
                pr.life = 0;
            }

            if pr.life > 0 {
                keep.push(pr);
            }
        }
        self.projectiles = keep;
    }
}
