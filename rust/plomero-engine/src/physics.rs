// ============================================================================
// REINOS ABIERTOS 2.0 (Rust Native) - Simulación 60 Hz & Serialización
// Incluye Dash Táctico (B), Pisotón Sísmico (▼ aire) y 3 Jefes Guardianes
// ============================================================================

use std::fmt::Write as FmtWrite;

use crate::types::*;

const GRAVITY: f32 = 0.55;
const MAX_FALL: f32 = 12.0;
const WALK: f32 = 3.4;
const RUN: f32 = 5.4;
const ORANGE_RUN: f32 = 9.6;
const JUMP_V: f32 = 10.7;
const RUN_JUMP_V: f32 = 11.5;
const DOUBLE_JUMP_V: f32 = 9.7;
const COYOTE: i32 = 6;
const BUFFER: i32 = 7;
pub const MAGNET_LAUNCH: f32 = 18.0;
pub const RETURN_HOLD_FRAMES: i32 = 100;

fn paint_hex(color: u8) -> &'static str {
    match color {
        paint::BLUE => "#3b82f6",
        paint::ORANGE => "#f97316",
        paint::GREEN => "#22c55e",
        _ => "#e2e8f0",
    }
}

fn tile_color(t: u8) -> &'static str {
    match t {
        tile::DIRT => "#8b5a2b",
        tile::GRASS => "#4ade80",
        tile::STONE => "#9ca3af",
        tile::ORE => "#fbbf24",
        tile::CRYSTAL => "#c084fc",
        tile::ROOT => "#a16207",
        _ => "#94a3b8",
    }
}

pub fn tile_hardness(t: u8, diamond: bool) -> i32 {
    match t {
        tile::DIRT | tile::GRASS | tile::ROOT => if diamond { 1 } else { 2 },
        tile::ORE => if diamond { 2 } else { 3 },
        tile::CRYSTAL => if diamond { 2 } else { 4 },
        tile::STONE => if diamond { 3 } else { i32::MAX },
        _ => i32::MAX,
    }
}

fn is_solid_tile(t: u8) -> bool {
    !matches!(
        t,
        tile::AIR
            | tile::VINE
            | tile::WATER
            | tile::CLOUD
            | tile::PLANK
            | tile::NIGHT_PLAT
            | tile::SPIKES
            | tile::INK_SEA
    )
}

fn is_one_way(t: u8, is_night: bool) -> bool {
    t == tile::CLOUD || t == tile::PLANK || (t == tile::NIGHT_PLAT && is_night)
}

fn is_magnet(t: u8) -> i8 {
    match t {
        tile::MAGNET_RED => 1,
        tile::MAGNET_BLUE => -1,
        _ => 0,
    }
}

impl RealmWorld {
    pub fn tile_at(&self, c: i32, r: i32) -> u8 {
        if c < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return tile::BEDROCK;
        }
        if r < 0 {
            return tile::AIR;
        }
        self.tiles[r as usize * self.cols + c as usize]
    }

    pub fn solid_at(&self, c: i32, r: i32) -> bool {
        is_solid_tile(self.tile_at(c, r))
    }

    fn paint_at(&self, c: i32, r: i32) -> u8 {
        if c < 0 || r < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return paint::NONE;
        }
        self.paint[r as usize * self.cols + c as usize]
    }

    fn set_tile(&mut self, c: i32, r: i32, t: u8) {
        if c < 0 || r < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return;
        }
        let cu = c as usize;
        let ru = r as usize;
        let idx = ru * self.cols + cu;
        if self.tiles[idx] != t {
            self.tiles[idx] = t;
            self.tile_version += 1;
            self.dirty_tiles.push((cu, ru, t));
        }
    }

    fn set_paint(&mut self, c: i32, r: i32, col: u8) {
        if c < 0 || r < 0 || c >= self.cols as i32 || r >= self.rows as i32 {
            return;
        }
        let cu = c as usize;
        let ru = r as usize;
        let idx = ru * self.cols + cu;
        if self.paint[idx] != col {
            self.paint[idx] = col;
            self.dirty_paint.push((cu, ru, col));
        }
    }

    pub fn fragments_collected(&self) -> i32 {
        let f_cnt = self.fragments.iter().filter(|f| f.taken).count() as i32;
        let b_cnt = self.beacons.iter().filter(|b| b.lit).count() as i32;
        f_cnt + b_cnt
    }

    pub fn explored_pct(&self) -> u32 {
        if self.explored.is_empty() {
            return 0;
        }
        let seen = self.explored.iter().filter(|&&v| v > 0).count();
        ((seen * 100) / self.explored.len()) as u32
    }

    fn burst(&mut self, x: f32, y: f32, color: &'static str, n: usize, speed: f32, gravity: f32) {
        if self.particles.len() > 260 {
            return;
        }
        for i in 0..n {
            let a = (i as f32 / n.max(1) as f32) * std::f32::consts::TAU + ((self.frame % 7) as f32) * 0.3;
            let s = speed * (0.4 + (((i as u64 * 37 + self.frame) % 10) as f32) / 10.0);
            self.particles.push(Particle {
                x,
                y,
                vx: a.cos() * s,
                vy: a.sin() * s - 1.0,
                life: 24 + (i % 10) as i32,
                max_life: 34,
                color,
                size: 2.0 + (i % 3) as f32,
                gravity,
            });
        }
    }

    fn float_text(&mut self, x: f32, y: f32, text: &str, color: &'static str) {
        self.float_texts.push(FloatText {
            x,
            y,
            text: text.to_string(),
            color,
            life: 60,
        });
        if self.float_texts.len() > 14 {
            self.float_texts.remove(0);
        }
    }

    fn show_hint(&mut self, text: &str, frames: i32) {
        self.hint = text.to_string();
        self.hint_timer = frames;
    }

    pub fn teleport_to_shrine(&mut self, shrine_idx: usize) -> bool {
        if shrine_idx >= self.shrines.len() || !self.shrines[shrine_idx].active {
            return false;
        }
        let sx = self.shrines[shrine_idx].x;
        let sy = self.shrines[shrine_idx].y;
        self.player.x = sx - self.player.w * 0.5;
        self.player.y = sy - self.player.h;
        self.player.vx = 0.0;
        self.player.vy = 0.0;
        self.player.slamming = false;
        self.player.dash_timer = 0;
        self.player.last_safe_x = self.player.x;
        self.player.last_safe_y = self.player.y;
        self.respawn_shrine = shrine_idx;
        let name = self.shrines[shrine_idx].name;
        self.show_hint(&format!("Teletransportado a {}", name), 180);
        self.burst(sx, sy - 20.0, "#fde047", 18, 3.5, 0.04);
        true
    }

    fn respawn(&mut self) {
        let s = &self.shrines[self.respawn_shrine];
        self.player.x = s.x - self.player.w * 0.5;
        self.player.y = s.y - self.player.h;
        self.player.vx = 0.0;
        self.player.vy = 0.0;
        self.player.hp = self.player.max_hp;
        self.player.oxygen = self.player.max_oxygen;
        self.player.invuln = 90;
        self.player.death_timer = 0;
        self.player.slamming = false;
        self.player.dash_timer = 0;
        self.player.stuck = StuckState::None;
        self.player.climbing = false;
    }

    fn hurt_player(&mut self, events: &mut Vec<RealmEvent>, src_x: f32) {
        if self.player.invuln > 0 || self.player.death_timer > 0 || self.player.dash_timer > 0 {
            return;
        }
        self.player.hp -= 1;
        self.player.invuln = 75;
        let px = self.player.x + self.player.w * 0.5;
        self.player.vx = if px < src_x { -5.0 } else { 5.0 };
        self.player.vy = -6.0;
        self.player.stuck = StuckState::None;
        self.player.slamming = false;
        self.shake = self.shake.max(6.0);
        self.burst(px, self.player.y + self.player.h * 0.5, "#f87171", 12, 3.0, 0.18);
        events.push(RealmEvent::Haptic("heavy"));
        if self.player.hp <= 0 {
            self.player.death_timer = 70;
            self.player.vy = -8.0;
            self.deaths += 1;
            events.push(RealmEvent::Sfx("die"));
        } else {
            events.push(RealmEvent::Sfx("power_down"));
        }
    }

    fn damage_enemy_at(&mut self, events: &mut Vec<RealmEvent>, idx: usize, amount: i32, dir: f32) {
        if idx >= self.enemies.len() || !self.enemies[idx].alive || self.enemies[idx].hurt_timer > 0 {
            return;
        }
        self.enemies[idx].hp -= amount;
        self.enemies[idx].hurt_timer = 14;
        self.enemies[idx].vx = dir * 3.5;
        let ex = self.enemies[idx].x + self.enemies[idx].w * 0.5;
        let ey = self.enemies[idx].y + self.enemies[idx].h * 0.5;
        if self.enemies[idx].hp <= 0 {
            self.enemies[idx].alive = false;
            self.score += 200;
            self.orbs += 2;
            self.float_text(ex, ey - 10.0, "+200", "#fef08a");
            self.burst(ex, ey, "#fef9c3", 12, 3.0, 0.18);
            events.push(RealmEvent::Sfx("stomp"));
        } else {
            events.push(RealmEvent::Sfx("kick"));
        }
    }

    fn damage_guardian(&mut self, events: &mut Vec<RealmEvent>, amount: i32, color_hit: Option<u8>) {
        let Some(ref mut g) = self.guardian else { return; };
        if !g.active || g.defeated || g.hurt_timer > 0 {
            return;
        }
        // Mecánica única por Guardián!
        if g.kind == GuardianKind::ChromaKraken {
            if let Some(ch) = color_hit {
                if ch != g.needed_color {
                    let gx = g.x + g.w * 0.5;
                    let gy = g.y;
                    let need = g.needed_color;
                    self.float_text(gx, gy - 12.0, "¡CAMBIA DE COLOR!", paint_hex(need));
                    events.push(RealmEvent::Sfx("goal_locked"));
                    return;
                }
                g.needed_color = ((g.needed_color % 3) + 1) as u8;
            }
        } else if g.kind == GuardianKind::MagnetLeviathan && g.polarity == self.player.polarity && color_hit.is_none() {
            let gx = g.x + g.w * 0.5;
            let gy = g.y;
            self.float_text(gx, gy - 12.0, "¡INVIERTE POLO (Y)!", "#60a5fa");
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }

        let Some(ref mut g) = self.guardian else { return; };
        g.hp -= amount;
        g.hurt_timer = 22;
        if g.hp <= g.max_hp / 2 {
            g.phase = 2;
        }
        let gx = g.x + g.w * 0.5;
        let gy = g.y + g.h * 0.5;
        let hp_left = g.hp;
        self.shake = self.shake.max(7.0);
        self.burst(gx, gy, "#fde047", 18, 4.0, 0.1);
        events.extend([RealmEvent::Sfx("boss_hit"), RealmEvent::Haptic("heavy")]);

        if hp_left <= 0 {
            if let Some(ref mut g2) = self.guardian {
                g2.defeated = true;
                g2.active = false;
            }
            self.portal_open = true;
            self.score += 5000;
            self.burst(gx, gy, "#facc15", 32, 5.0, 0.08);
            self.show_hint("¡GUARDIÁN DERROTADO! El Portal del Santuario Inicial está abierto", 360);
            events.extend([RealmEvent::Sfx("vault_open"), RealmEvent::Haptic("success")]);
        }
    }

    fn splash_paint(&mut self, c: i32, r: i32, color: u8) {
        for dr in -1..=1 {
            for dc in -1..=1 {
                let nc = c + dc;
                let nr = r + dr;
                let t = self.tile_at(nc, nr);
                if is_solid_tile(t) && t != tile::SPIKES && t != tile::BEDROCK {
                    self.set_paint(nc, nr, color);
                }
            }
        }
    }

    fn drill(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput) {
        let px = self.player.x + self.player.w * 0.5;
        let py = self.player.y + self.player.h * 0.5;
        let (dx, dy) = if input.down {
            (0.0, 1.0)
        } else if input.up {
            (0.0, -1.0)
        } else {
            (self.player.facing, 0.0)
        };
        let tc = ((px + dx * (self.player.w * 0.5 + 14.0)) / TS).floor() as i32;
        let tr = ((py + dy * (self.player.h * 0.5 + 14.0)) / TS).floor() as i32;
        if tc < 0 || tr < 0 || tc >= self.cols as i32 || tr >= self.rows as i32 {
            return;
        }

        // También puede dañar enemigos o al Topo Rey en frente
        let hx = tc as f32 * TS + TS * 0.5;
        let hy = tr as f32 * TS + TS * 0.5;
        for idx in 0..self.enemies.len() {
            let en = &self.enemies[idx];
            if en.alive && (hx - (en.x + en.w * 0.5)).abs() < 26.0 && (hy - (en.y + en.h * 0.5)).abs() < 26.0 {
                self.damage_enemy_at(events, idx, 2, self.player.facing);
            }
        }
        if let Some(ref g) = self.guardian {
            if g.active && !g.defeated && (hx - (g.x + g.w * 0.5)).abs() < 42.0 && (hy - (g.y + g.h * 0.5)).abs() < 42.0 {
                self.damage_guardian(events, 2, None);
            }
        }

        let t = self.tile_at(tc, tr);
        let hard = tile_hardness(t, self.upgrades.diamond_drill);
        if hard == i32::MAX {
            if t == tile::STONE && !self.upgrades.diamond_drill {
                self.float_text(hx, tr as f32 * TS, "NECESITA DIAMANTE", "#cbd5e1");
                events.push(RealmEvent::Sfx("bump"));
            }
            return;
        }
        self.player.drilling = 10;
        let key = tr as usize * self.cols + tc as usize;
        let acc = self.tile_damage[key].saturating_add(1);
        self.tile_damage[key] = acc;
        self.burst(hx, hy, tile_color(t), 6, 2.4, 0.18);
        if acc as i32 >= hard {
            self.tile_damage[key] = 0;
            self.set_tile(tc, tr, tile::AIR);
            self.set_paint(tc, tr, paint::NONE);
            if t == tile::ORE || t == tile::CRYSTAL {
                let pts = if t == tile::CRYSTAL { 150 } else { 80 };
                self.orbs += if t == tile::CRYSTAL { 3 } else { 1 };
                self.score += pts;
                self.float_text(hx, tr as f32 * TS, if t == tile::CRYSTAL { "+150" } else { "+80" }, "#fde047");
            }
            events.extend([RealmEvent::Sfx("break_block"), RealmEvent::Haptic("light")]);
            self.shake = self.shake.max(2.0);
        } else {
            events.push(RealmEvent::Sfx("kick"));
        }
    }

    fn plant_seed(&mut self, events: &mut Vec<RealmEvent>) {
        if self.player.seeds <= 0 {
            self.show_hint("Sin semillas • busca brotes verdes o derrota enemigos", 150);
            events.push(RealmEvent::Sfx("goal_locked"));
            return;
        }
        let c = ((self.player.x + self.player.w * 0.5) / TS).floor() as i32;
        let r0 = ((self.player.y + self.player.h - 2.0) / TS).floor() as i32;
        let mut placed = 0;
        for dr in 0..15 {
            let r = r0 - dr;
            if r < 2 {
                break;
            }
            if self.tile_at(c, r) != tile::AIR {
                break;
            }
            self.set_tile(c, r, tile::VINE);
            placed += 1;
        }
        if placed > 0 {
            self.player.seeds -= 1;
            self.player.climbing = true;
            self.burst(c as f32 * TS + 16.0, r0 as f32 * TS, "#4ade80", 14, 2.5, 0.08);
            events.extend([RealmEvent::Sfx("powerup_collect"), RealmEvent::Haptic("medium")]);
        }
    }

    fn shoot_paint(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput) {
        let mut vx = self.player.facing * 8.2;
        let mut vy = -2.2;
        if input.up {
            vx = self.player.facing * 4.5;
            vy = -7.6;
        } else if input.down {
            vx = self.player.facing * 5.2;
            vy = 4.6;
        }
        let id = self.next_id;
        self.next_id += 1;
        let col = self.player.paint_color;
        self.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Paint,
            x: self.player.x + self.player.w * 0.5 + self.player.facing * 10.0,
            y: self.player.y + self.player.h * 0.45,
            vx,
            vy,
            color: col,
            life: 65,
            player_owned: true,
        });
        events.extend([RealmEvent::Sfx("fireball"), RealmEvent::Haptic("light")]);
    }

    fn cycle_paint(&mut self, events: &mut Vec<RealmEvent>) {
        let mut avail = vec![paint::BLUE];
        if self.upgrades.paint_orange {
            avail.push(paint::ORANGE);
        }
        if self.upgrades.paint_green {
            avail.push(paint::GREEN);
        }
        if avail.len() <= 1 {
            self.show_hint("Solo tienes tinta AZUL • busca mejoras naranja y verde en las islas", 160);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        let pos = avail.iter().position(|&c| c == self.player.paint_color).unwrap_or(0);
        let next = avail[(pos + 1) % avail.len()];
        self.player.paint_color = next;
        let name = match next {
            paint::BLUE => "AZUL",
            paint::ORANGE => "NARANJA",
            _ => "VERDE",
        };
        self.float_text(self.player.x + self.player.w * 0.5, self.player.y - 10.0, name, paint_hex(next));
        events.extend([RealmEvent::Sfx("switch_toggle"), RealmEvent::Haptic("tick")]);
    }

    fn magnet_pulse(&mut self, events: &mut Vec<RealmEvent>) {
        let cx = self.player.x + self.player.w * 0.5;
        let cy = self.player.y + self.player.h * 0.5;
        let id = self.next_id;
        self.next_id += 1;
        self.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Pulse,
            x: cx,
            y: cy,
            vx: 0.0,
            vy: 0.0,
            color: paint::BLUE,
            life: 20,
            player_owned: true,
        });
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive {
                continue;
            }
            let dx = self.enemies[idx].x + self.enemies[idx].w * 0.5 - cx;
            let dy = self.enemies[idx].y + self.enemies[idx].h * 0.5 - cy;
            let d = dx.hypot(dy);
            if d < 112.0 {
                self.damage_enemy_at(events, idx, 1, if dx >= 0.0 { 1.0 } else { -1.0 });
                self.enemies[idx].vx = (dx / d.max(1.0)) * 6.0;
                self.enemies[idx].vy = (dy / d.max(1.0)) * 6.0;
            }
        }
        if let Some(ref g) = self.guardian {
            if g.active && !g.defeated {
                let d = (g.x + g.w * 0.5 - cx).hypot(g.y + g.h * 0.5 - cy);
                if d < 120.0 {
                    self.damage_guardian(events, 2, None);
                }
            }
        }
        self.shake = self.shake.max(3.5);
        events.extend([RealmEvent::Sfx("gravity_flip"), RealmEvent::Haptic("medium")]);
    }

    fn execute_slam_impact(&mut self, events: &mut Vec<RealmEvent>) {
        self.player.slamming = false;
        let cx = self.player.x + self.player.w * 0.5;
        let fy = self.player.y + self.player.h;
        let id = self.next_id;
        self.next_id += 1;
        self.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Shockwave,
            x: cx,
            y: fy - 6.0,
            vx: 0.0,
            vy: 0.0,
            color: if self.realm == RealmId::Ink { self.player.paint_color } else { paint::ORANGE },
            life: 16,
            player_owned: true,
        });
        self.shake = self.shake.max(6.0);
        events.extend([RealmEvent::Sfx("break_block"), RealmEvent::Haptic("heavy")]);

        // Efecto especial según el reino!
        let foot_c = (cx / TS).floor() as i32;
        let foot_r = ((fy + 3.0) / TS).floor() as i32;
        match self.realm {
            RealmId::Roots => {
                for dc in -1..=1 {
                    let t = self.tile_at(foot_c + dc, foot_r);
                    if tile_hardness(t, self.upgrades.diamond_drill) < i32::MAX {
                        self.set_tile(foot_c + dc, foot_r, tile::AIR);
                    }
                }
                self.burst(cx, fy, "#a16207", 16, 4.0, 0.2);
            }
            RealmId::Ink => {
                let col = self.player.paint_color;
                self.splash_paint(foot_c, foot_r, col);
                self.burst(cx, fy, paint_hex(col), 18, 4.2, 0.14);
            }
            RealmId::Magnet => {
                self.burst(cx, fy, "#60a5fa", 18, 4.5, 0.05);
            }
        }

        // Daño sísmico en radio de 96 px
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive {
                continue;
            }
            let ex = self.enemies[idx].x + self.enemies[idx].w * 0.5;
            let ey = self.enemies[idx].y + self.enemies[idx].h * 0.5;
            if (ex - cx).hypot(ey - fy) < 96.0 {
                self.damage_enemy_at(events, idx, 2, if ex >= cx { 1.0 } else { -1.0 });
                self.enemies[idx].vy = -6.0;
            }
        }
        if let Some(ref g) = self.guardian {
            if g.active && !g.defeated && (g.x + g.w * 0.5 - cx).hypot(g.y + g.h * 0.5 - fy) < 104.0 {
                let color_opt = if self.realm == RealmId::Ink { Some(self.player.paint_color) } else { None };
                self.damage_guardian(events, 2, color_opt);
            }
        }
    }

    fn on_fragment_collected(&mut self, events: &mut Vec<RealmEvent>) {
        let got = self.fragments_collected();
        if got >= self.fragments_needed {
            let has_active_boss = self.guardian.as_ref().map_or(false, |g| !g.defeated);
            if has_active_boss {
                if let Some(ref mut g) = self.guardian {
                    g.active = true;
                }
                let boss_name = self.guardian.as_ref().map(|g| g.name).unwrap_or("GUARDIÁN");
                self.show_hint(&format!("¡TODOS LOS FRAGMENTOS! Derrota a {} junto al Altar Central", boss_name), 360);
                events.extend([RealmEvent::Sfx("boss_roar"), RealmEvent::Haptic("warning")]);
            } else {
                self.portal_open = true;
                self.show_hint("¡PORTAL ABIERTO!", 300);
                events.push(RealmEvent::Sfx("vault_open"));
            }
        } else {
            let left = self.fragments_needed - got;
            self.show_hint(&format!("Objetivo {}/{} • Faltan {}", got, self.fragments_needed, left), 200);
        }
    }

    fn magnet_field(&self) -> (f32, f32) {
        let range = if self.upgrades.magnet_boots { 8 } else { 6 };
        let gain = if self.upgrades.magnet_boots { 1.45 } else { 1.0 };
        let cap = if self.upgrades.magnet_boots { 1.9 } else { 1.35 };
        let cx = (self.player.x + self.player.w * 0.5) / TS;
        let cy = (self.player.y + self.player.h * 0.5) / TS;
        let c0 = (cx.floor() as i32 - range).max(0);
        let c1 = (cx.floor() as i32 + range).min(self.cols as i32 - 1);
        let r0 = (cy.floor() as i32 - range).max(0);
        let r1 = (cy.floor() as i32 + range).min(self.rows as i32 - 1);
        let mut ax = 0.0;
        let mut ay = 0.0;
        for r in r0..=r1 {
            for c in c0..=c1 {
                let pol = is_magnet(self.tiles[r as usize * self.cols + c as usize]);
                if pol == 0 {
                    continue;
                }
                let dx = c as f32 + 0.5 - cx;
                let dy = r as f32 + 0.5 - cy;
                let d = dx.hypot(dy);
                if d > range as f32 || d < 0.01 {
                    continue;
                }
                let sign = if pol == self.player.polarity { -0.3 } else { 1.0 };
                let mag = (gain * 0.55) / d.max(1.0).powf(1.25);
                ax += (dx / d) * mag * sign;
                ay += (dy / d) * mag * sign;
            }
        }
        let len = ax.hypot(ay);
        if len > cap {
            ax = (ax / len) * cap;
            ay = (ay / len) * cap;
        }
        (ax, ay)
    }

    fn touching_magnet(&self) -> Option<(i8, &'static str)> {
        let p = &self.player;
        let l = ((p.x + 2.0) / TS).floor() as i32;
        let rr = ((p.x + p.w - 2.0) / TS).floor() as i32;
        let below = ((p.y + p.h + 2.0) / TS).floor() as i32;
        let above = ((p.y - 2.0) / TS).floor() as i32;
        for c in l..=rr {
            let pb = is_magnet(self.tile_at(c, below));
            if pb != 0 { return Some((pb, "down")); }
            let pa = is_magnet(self.tile_at(c, above));
            if pa != 0 { return Some((pa, "up")); }
        }
        let t0 = ((p.y + 2.0) / TS).floor() as i32;
        let t1 = ((p.y + p.h - 2.0) / TS).floor() as i32;
        let lc = ((p.x - 2.0) / TS).floor() as i32;
        let rc = ((p.x + p.w + 2.0) / TS).floor() as i32;
        for r in t0..=t1 {
            let pl = is_magnet(self.tile_at(lc, r));
            if pl != 0 { return Some((pl, "left")); }
            let pr = is_magnet(self.tile_at(rc, r));
            if pr != 0 { return Some((pr, "right")); }
        }
        None
    }

    pub fn step(&mut self, input: RealmInput, view_w: f32, view_h: f32) -> Vec<RealmEvent> {
        let mut events = Vec::new();
        self.frame += 1;
        let jump_pressed = input.jump && !self.prev_jump;
        let fire_pressed = input.fire && !self.prev_fire;
        let spin_pressed = input.spin && !self.prev_spin;
        let run_pressed = input.run && !self.prev_run;
        self.prev_jump = input.jump;
        self.prev_fire = input.fire;
        self.prev_spin = input.spin;
        self.prev_up = input.up;
        self.prev_run = input.run;

        if self.hint_timer > 0 { self.hint_timer -= 1; }
        if self.shake > 0.0 { self.shake = (self.shake - 0.5).max(0.0); }

        for pa in &mut self.particles {
            pa.vy += pa.gravity;
            pa.x += pa.vx;
            pa.y += pa.vy;
            pa.life -= 1;
        }
        self.particles.retain(|pa| pa.life > 0);
        for ft in &mut self.float_texts {
            ft.y -= 0.7;
            ft.life -= 1;
        }
        self.float_texts.retain(|ft| ft.life > 0);

        if self.cleared {
            self.clear_timer += 1;
            if self.clear_timer % 12 == 0 {
                let c = ["#f472b6", "#60a5fa", "#fde047"][(self.clear_timer as usize) % 3];
                let sx = self.portal_x + (self.clear_timer as f32).sin() * 56.0;
                let sy = self.portal_y - 56.0;
                self.burst(sx, sy, c, 10, 4.0, 0.06);
            }
            if self.clear_timer > 180 {
                self.request_next = true;
            }
            self.update_camera(view_w, view_h);
            return events;
        }

        // Ciclo Día/Noche
        if self.has_day_night {
            self.clock += 1;
            let phase = (self.clock % self.day_length) as f32 / self.day_length as f32;
            let night = phase > 0.6;
            if night != self.is_night {
                self.is_night = night;
                self.show_hint(
                    if night {
                        "CAE LA NOCHE: brillan las plataformas de luciérnagas"
                    } else {
                        "AMANECE: los girasoles vuelven a impulsarte"
                    },
                    220,
                );
                events.push(RealmEvent::Sfx(if night { "chase_growl" } else { "checkpoint" }));
                events.push(RealmEvent::Bgm(if night { "exp_cave" } else { "exp_overworld" }));
            }
        }

        if self.player.death_timer > 0 {
            self.player.death_timer -= 1;
            self.player.vy = (self.player.vy + 0.3).min(6.0);
            self.player.y += self.player.vy;
            if self.player.death_timer <= 0 {
                self.respawn();
            }
            self.update_camera(view_w, view_h);
            return events;
        }

        if self.player.invuln > 0 { self.player.invuln -= 1; }
        if self.player.tool_cooldown > 0 { self.player.tool_cooldown -= 1; }
        if self.player.polarity_cooldown > 0 { self.player.polarity_cooldown -= 1; }
        if self.player.drilling > 0 { self.player.drilling -= 1; }
        if self.player.dash_timer > 0 { self.player.dash_timer -= 1; }
        if self.player.dash_cooldown > 0 { self.player.dash_cooldown -= 1; }
        self.player.anim += 1;

        // Volver al santuario manteniendo Y
        self.return_hold = if input.spin { self.return_hold + 1 } else { 0 };
        if self.return_hold == RETURN_HOLD_FRAMES {
            let target = self.respawn_shrine;
            self.teleport_to_shrine(target);
            events.extend([RealmEvent::Sfx("portal"), RealmEvent::Haptic("medium")]);
        }

        // Dash Táctico con B (tap rápido!)
        if run_pressed && self.player.dash_cooldown <= 0 && !self.player.swimming {
            let dir = if input.right { 1.0 } else if input.left { -1.0 } else { self.player.facing };
            self.player.facing = dir;
            self.player.dash_timer = 11;
            self.player.dash_cooldown = 34;
            self.player.vx = dir * 9.8;
            self.player.vy = self.player.vy.min(0.5);
            self.player.stuck = StuckState::None;
            self.burst(self.player.x + self.player.w * 0.5, self.player.y + self.player.h * 0.5, "#38bdf8", 10, 3.0, 0.02);
            events.extend([RealmEvent::Sfx("cape_spin"), RealmEvent::Haptic("light")]);
        }

        // Pisotón Sísmico (▼ en el aire)
        if !self.player.on_ground && !self.player.swimming && !self.player.climbing && input.down && !self.player.slamming && self.player.vy > -4.0 {
            self.player.slamming = true;
            self.player.vy = 13.5;
            self.player.vx *= 0.2;
            events.push(RealmEvent::Sfx("wrench_throw"));
        }

        // Herramientas (X) y Secundaria (Y)
        match self.realm {
            RealmId::Roots => {
                if input.fire && self.player.tool_cooldown <= 0 {
                    self.drill(&mut events, input);
                    self.player.tool_cooldown = 8;
                }
                if spin_pressed {
                    self.plant_seed(&mut events);
                }
            }
            RealmId::Ink => {
                if (fire_pressed || input.fire) && self.player.tool_cooldown <= 0 {
                    self.shoot_paint(&mut events, input);
                    self.player.tool_cooldown = if fire_pressed { 11 } else { 15 };
                }
                if spin_pressed {
                    self.cycle_paint(&mut events);
                }
            }
            RealmId::Magnet => {
                if fire_pressed && self.player.tool_cooldown <= 0 {
                    self.magnet_pulse(&mut events);
                    self.player.tool_cooldown = 28;
                }
                if spin_pressed && self.player.polarity_cooldown <= 0 {
                    self.player.polarity = -self.player.polarity;
                    self.player.polarity_cooldown = 10;
                    events.extend([RealmEvent::Sfx("switch_toggle"), RealmEvent::Haptic("tick")]);
                    let px = self.player.x + self.player.w * 0.5;
                    let py = self.player.y + self.player.h * 0.5;
                    let pol_col = if self.player.polarity == 1 { "#ef4444" } else { "#3b82f6" };
                    self.burst(px, py, pol_col, 10, 2.5, 0.0);
                    if let Some((tpol, side)) = self.touching_magnet() {
                        if tpol == self.player.polarity {
                            let boost = if self.upgrades.magnet_boots { MAGNET_LAUNCH + 3.0 } else { MAGNET_LAUNCH };
                            match side {
                                "down" => self.player.vy = -boost,
                                "up" => self.player.vy = boost * 0.6,
                                "left" => self.player.vx = boost * 0.7,
                                "right" => self.player.vx = -boost * 0.7,
                                _ => {}
                            }
                            self.player.magnet_cling = false;
                            events.push(RealmEvent::Sfx("spring"));
                        }
                    }
                }
            }
        }

        // Entorno: Agua, Oxígeno, Enredaderas, Zonas
        let cc = ((self.player.x + self.player.w * 0.5) / TS).floor() as i32;
        let cr = ((self.player.y + self.player.h * 0.5) / TS).floor() as i32;
        let hr = ((self.player.y + 4.0) / TS).floor() as i32;
        let in_water = self.tile_at(cc, cr) == tile::WATER;
        let head_water = self.tile_at(cc, hr) == tile::WATER;
        self.player.swimming = in_water;

        let on_vine = {
            let l = ((self.player.x + 5.0) / TS).floor() as i32;
            let rr = ((self.player.x + self.player.w - 5.0) / TS).floor() as i32;
            let t0 = ((self.player.y + 4.0) / TS).floor() as i32;
            let b0 = ((self.player.y + self.player.h - 4.0) / TS).floor() as i32;
            let mut found = false;
            for r in t0..=b0 {
                for c in l..=rr {
                    if self.tile_at(c, r) == tile::VINE {
                        found = true;
                        break;
                    }
                }
            }
            found
        };
        if !on_vine {
            self.player.climbing = false;
        } else if (input.up || (input.down && !self.player.on_ground)) && !self.player.climbing {
            self.player.climbing = true;
        }

        if head_water {
            self.player.oxygen = (self.player.oxygen - 1).max(0);
            if self.player.oxygen == 0 && self.frame % 80 == 0 {
                self.player.invuln = 0;
                let px = self.player.x + self.player.w * 0.5;
                self.hurt_player(&mut events, px);
                self.show_hint("¡SIN AIRE! Busca burbujas", 120);
            }
        } else {
            self.player.oxygen = (self.player.oxygen + 12).min(self.player.max_oxygen);
        }

        let mut updraft = 0.0_f32;
        for z in &self.zones {
            if self.player.x + self.player.w > z.x
                && self.player.x < z.x + z.w
                && self.player.y + self.player.h > z.y
                && self.player.y < z.y + z.h
            {
                if z.kind == ZoneKind::Bubbles {
                    self.player.oxygen = (self.player.oxygen + 14).min(self.player.max_oxygen);
                    updraft = updraft.max(z.force * 0.5);
                } else {
                    updraft = updraft.max(z.force);
                }
            }
        }

        // Velocidad horizontal objetivo
        let dir_x = (input.right as i32 - input.left as i32) as f32;
        if dir_x != 0.0 && self.player.stuck == StuckState::None {
            self.player.facing = dir_x;
        }
        let fc0 = ((self.player.x + 2.0) / TS).floor() as i32;
        let fc1 = ((self.player.x + self.player.w - 2.0) / TS).floor() as i32;
        let fr = ((self.player.y + self.player.h + 1.0) / TS).floor() as i32;
        let floor_paint = if self.player.on_ground {
            let p0 = self.paint_at(fc0, fr);
            if p0 != paint::NONE { p0 } else { self.paint_at(fc1, fr) }
        } else {
            paint::NONE
        };
        let mut max_speed = if floor_paint == paint::ORANGE {
            ORANGE_RUN
        } else if input.run {
            RUN
        } else {
            WALK
        };
        if in_water {
            max_speed = if input.run { 3.7 } else { 2.7 };
        }
        if self.player.dash_timer > 0 {
            max_speed = 9.8;
        }

        if self.player.climbing {
            self.player.vx = dir_x * 2.5;
            self.player.vy = (input.down as i32 - input.up as i32) as f32 * 3.1;
            self.player.air_jumps = if self.upgrades.double_jump { 1 } else { 0 };
            if jump_pressed {
                self.player.climbing = false;
                self.player.vy = -JUMP_V * 0.9;
                self.player.jump_rising = true;
                events.push(RealmEvent::Sfx("jump"));
            }
        } else if self.player.stuck != StuckState::None {
            self.player.vx = 0.0;
            self.player.vy = 0.0;
            if self.player.stuck == StuckState::Ceiling {
                self.player.vx = dir_x * 2.7;
            } else {
                self.player.vy = (input.down as i32 - input.up as i32) as f32 * 2.7;
            }
            let release = match self.player.stuck {
                StuckState::Ceiling => input.down,
                StuckState::WallLeft => input.right,
                StuckState::WallRight => input.left,
                StuckState::None => false,
            };
            if jump_pressed || release {
                let prev = self.player.stuck;
                self.player.stuck = StuckState::None;
                self.player.vy = if prev == StuckState::Ceiling { 2.0 } else { -JUMP_V * 0.92 };
                if prev == StuckState::WallLeft {
                    self.player.vx = 5.5;
                } else if prev == StuckState::WallRight {
                    self.player.vx = -5.5;
                }
                events.push(RealmEvent::Sfx("wall_jump"));
            }
        } else if self.player.dash_timer > 0 {
            // Mantén la velocidad horizontal del Dash
            self.player.vy = (self.player.vy + 0.1).min(2.0);
        } else {
            let accel = if self.player.on_ground { 0.42 } else { 0.28 };
            let target_vx = dir_x * max_speed;
            if (self.player.vx - target_vx).abs() <= accel {
                self.player.vx = target_vx;
            } else if self.player.vx < target_vx {
                self.player.vx += accel;
            } else {
                self.player.vx -= accel;
            }

            if self.realm == RealmId::Magnet {
                let (ax, ay) = self.magnet_field();
                self.player.vx += ax * 0.5;
                self.player.vy += ay * 0.5;
            }

            if in_water {
                self.player.vy += 0.12;
                if input.up { self.player.vy -= 0.45; }
                if input.down { self.player.vy += 0.35; }
                if jump_pressed {
                    self.player.vy = -5.8;
                    events.push(RealmEvent::Sfx("jump"));
                }
                self.player.vy = self.player.vy.clamp(-6.5, 4.8);
            } else {
                self.player.gliding = !self.player.on_ground && self.player.vy > 0.0 && input.jump && self.realm == RealmId::Ink;
                if self.player.gliding {
                    self.player.vy = (self.player.vy + 0.15).min(2.0) - updraft * 0.55;
                } else {
                    self.player.vy = (self.player.vy + GRAVITY - updraft).min(MAX_FALL);
                }
            }
        }

        // Coyote, Buffer, Salto y Doble Salto
        if self.player.on_ground {
            self.player.coyote = COYOTE;
            self.player.air_jumps = if self.upgrades.double_jump { 1 } else { 0 };
        } else if self.player.coyote > 0 {
            self.player.coyote -= 1;
        }
        if jump_pressed {
            self.player.jump_buffer = BUFFER;
        } else if self.player.jump_buffer > 0 {
            self.player.jump_buffer -= 1;
        }

        if self.player.jump_buffer > 0 && !self.player.swimming && !self.player.climbing && self.player.stuck == StuckState::None {
            if self.player.coyote > 0 {
                self.player.vy = -(if input.run { RUN_JUMP_V } else { JUMP_V });
                self.player.on_ground = false;
                self.player.coyote = 0;
                self.player.jump_buffer = 0;
                self.player.jump_rising = true;
                self.player.slamming = false;
                events.extend([RealmEvent::Sfx("jump"), RealmEvent::Haptic("light")]);
            } else if self.player.air_jumps > 0 {
                self.player.air_jumps -= 1;
                self.player.vy = -DOUBLE_JUMP_V;
                self.player.jump_buffer = 0;
                self.player.jump_rising = true;
                self.player.slamming = false;
                let px = self.player.x + self.player.w * 0.5;
                let py = self.player.y + self.player.h;
                self.burst(px, py, "#e0f2fe", 10, 2.5, 0.06);
                events.extend([RealmEvent::Sfx("spin_jump"), RealmEvent::Haptic("light")]);
            }
        }
        if !input.jump && self.player.jump_rising && self.player.vy < -3.5 {
            self.player.vy *= 0.55;
            self.player.jump_rising = false;
        }
        if self.player.vy >= 0.0 {
            self.player.jump_rising = false;
        }

        // Colisión horizontal AABB
        self.player.x += self.player.vx;
        let t0 = ((self.player.y + 2.0) / TS).floor() as i32;
        let b0 = ((self.player.y + self.player.h - 2.0) / TS).floor() as i32;
        if self.player.vx > 0.0 {
            let rc = ((self.player.x + self.player.w) / TS).floor() as i32;
            for r in t0..=b0 {
                if self.solid_at(rc, r) {
                    self.player.x = rc as f32 * TS - self.player.w;
                    self.player.vx = 0.0;
                    if self.paint_at(rc, r) == paint::GREEN && !self.player.on_ground {
                        self.player.stuck = StuckState::WallRight;
                    }
                    break;
                }
            }
        } else if self.player.vx < 0.0 {
            let lc = (self.player.x / TS).floor() as i32;
            for r in t0..=b0 {
                if self.solid_at(lc, r) {
                    self.player.x = (lc + 1) as f32 * TS;
                    self.player.vx = 0.0;
                    if self.paint_at(lc, r) == paint::GREEN && !self.player.on_ground {
                        self.player.stuck = StuckState::WallLeft;
                    }
                    break;
                }
            }
        }

        // Colisión vertical AABB + pintura azul/verde + slam
        let prev_bottom = self.player.y + self.player.h;
        self.player.y += self.player.vy;
        self.player.on_ground = false;
        let l0 = ((self.player.x + 2.0) / TS).floor() as i32;
        let r0 = ((self.player.x + self.player.w - 2.0) / TS).floor() as i32;
        if self.player.vy >= 0.0 {
            let bc = ((self.player.y + self.player.h) / TS).floor() as i32;
            for c in l0..=r0 {
                let t = self.tile_at(c, bc);
                let hit_one_way = is_one_way(t, self.is_night) && !input.down && prev_bottom <= bc as f32 * TS + 6.0;
                if is_solid_tile(t) || hit_one_way {
                    self.player.y = bc as f32 * TS - self.player.h;
                    if self.player.slamming {
                        self.player.vy = 0.0;
                        self.execute_slam_impact(&mut events);
                    } else if self.paint_at(c, bc) == paint::BLUE && !input.down {
                        self.player.vy = -14.2;
                        self.player.on_ground = false;
                        self.burst(c as f32 * TS + 16.0, bc as f32 * TS, "#60a5fa", 12, 3.0, 0.1);
                        events.extend([RealmEvent::Sfx("spring"), RealmEvent::Haptic("medium")]);
                    } else {
                        self.player.vy = 0.0;
                        self.player.on_ground = true;
                        if !hit_one_way && self.tile_at(c, bc - 1) == tile::AIR {
                            self.player.last_safe_x = self.player.x;
                            self.player.last_safe_y = self.player.y;
                        }
                    }
                    break;
                }
            }
        } else {
            let tc = (self.player.y / TS).floor() as i32;
            for c in l0..=r0 {
                if self.solid_at(c, tc) {
                    self.player.y = (tc + 1) as f32 * TS;
                    self.player.vy = 0.0;
                    if self.paint_at(c, tc) == paint::GREEN {
                        self.player.stuck = StuckState::Ceiling;
                    }
                    break;
                }
            }
        }

        // Pinchos, Mar de Tinta, Girasoles, Santuarios y Portal
        let feet_c = ((self.player.x + self.player.w * 0.5) / TS).floor() as i32;
        let feet_r = ((self.player.y + self.player.h - 2.0) / TS).floor() as i32;
        let center_t = self.tile_at(feet_c, feet_r);
        if center_t == tile::SPIKES || center_t == tile::INK_SEA {
            let sx = self.player.x + self.player.w * 0.5;
            self.hurt_player(&mut events, sx);
            if center_t == tile::INK_SEA && self.player.hp > 0 {
                self.player.x = self.player.last_safe_x;
                self.player.y = self.player.last_safe_y;
                self.player.vx = 0.0;
                self.player.vy = 0.0;
            }
        }

        if !self.is_night {
            for sf in &self.sunflowers {
                if (self.player.x + self.player.w * 0.5 - sf.x).abs() < 22.0
                    && (self.player.y + self.player.h - sf.y).abs() < 22.0
                    && self.player.vy >= -2.0
                {
                    self.player.vy = -14.8;
                    self.player.on_ground = false;
                    self.player.slamming = false;
                    self.burst(sf.x, sf.y - 10.0, "#fde047", 14, 3.2, 0.08);
                    events.extend([RealmEvent::Sfx("spring"), RealmEvent::Haptic("medium")]);
                    break;
                }
            }
        }

        for idx in 0..self.shrines.len() {
            let sx = self.shrines[idx].x;
            let sy = self.shrines[idx].y;
            if (self.player.x + self.player.w * 0.5 - sx).abs() < 28.0 && (self.player.y + self.player.h - sy).abs() < 36.0 {
                self.respawn_shrine = idx;
                if !self.shrines[idx].active {
                    self.shrines[idx].active = true;
                    let name = self.shrines[idx].name;
                    self.show_hint(&format!("Santuario {} activado • Toca el minimapa para viajar", name), 240);
                    self.burst(sx, sy - 20.0, "#fde047", 20, 3.2, 0.04);
                    events.extend([RealmEvent::Sfx("checkpoint"), RealmEvent::Haptic("success")]);
                }
            }
        }

        if self.portal_open {
            if (self.player.x + self.player.w * 0.5 - self.portal_x).abs() < 34.0
                && (self.player.y + self.player.h - self.portal_y).abs() < 44.0
            {
                self.cleared = true;
                self.clear_timer = 0;
                self.score += 5000;
                events.extend([RealmEvent::Sfx("stage_clear"), RealmEvent::Haptic("success")]);
                events.push(RealmEvent::Cleared {
                    realm_index: self.level_index,
                    score: self.score,
                    orbs: self.orbs,
                    relics: self.relics_collected,
                    explored_pct: self.explored_pct(),
                    time_frames: self.frame,
                });
                return events;
            }
        }

        // Recolección (orbes, corazones, semillas, mejoras, reliquias, fragmentos)
        self.collect(&mut events);

        // Actualizar enemigos, Guardián del Reino y proyectiles
        self.step_enemies(&mut events);
        self.step_guardian(&mut events);
        self.step_projectiles(&mut events);

        // Descubrir niebla de guerra en minimapa (radio 3 celdas)
        let ec = ((self.player.x + self.player.w * 0.5) / TS) as isize / EXPLORE_CELL as isize;
        let er = ((self.player.y + self.player.h * 0.5) / TS) as isize / EXPLORE_CELL as isize;
        for dr in -2..=2 {
            for dc in -2..=2 {
                let x = ec + dc;
                let y = er + dr;
                if x >= 0 && y >= 0 && (x as usize) < self.explored_cols && (y as usize) < self.explored_rows {
                    let idx = y as usize * self.explored_cols + x as usize;
                    if self.explored[idx] == 0 {
                        self.explored[idx] = 1;
                        self.explored_version += 1;
                        self.dirty_explore.push(idx);
                    }
                }
            }
        }

        self.update_camera(view_w, view_h);
        events
    }

    fn collect(&mut self, events: &mut Vec<RealmEvent>) {
        let px0 = self.player.x - 6.0;
        let px1 = self.player.x + self.player.w + 6.0;
        let py0 = self.player.y - 6.0;
        let py1 = self.player.y + self.player.h + 6.0;
        let mut gained_hint: Option<String> = None;

        for idx in 0..self.pickups.len() {
            if self.pickups[idx].taken {
                if self.pickups[idx].respawn > 0 {
                    self.pickups[idx].respawn_timer -= 1;
                    if self.pickups[idx].respawn_timer <= 0 {
                        self.pickups[idx].taken = false;
                    }
                }
                continue;
            }
            let x = self.pickups[idx].x;
            let y = self.pickups[idx].y;
            if x < px0 || x > px1 || y < py0 || y > py1 {
                continue;
            }
            let kind = self.pickups[idx].kind;
            if kind == PickupKind::Heart && self.player.hp >= self.player.max_hp {
                continue;
            }
            self.pickups[idx].taken = true;
            self.pickups[idx].respawn_timer = self.pickups[idx].respawn;
            match kind {
                PickupKind::Orb => {
                    self.orbs += 1;
                    self.score += 10;
                    events.push(RealmEvent::Sfx("coin"));
                }
                PickupKind::Heart => {
                    self.player.hp = (self.player.hp + 2).min(self.player.max_hp);
                    self.float_text(x, y - 10.0, "+♥", "#fca5a5");
                    events.push(RealmEvent::Sfx("powerup_collect"));
                }
                PickupKind::Seed => {
                    self.player.seeds = (self.player.seeds + 2).min(9);
                    self.float_text(x, y - 10.0, "+2 SEMILLAS", "#bbf7d0");
                    events.push(RealmEvent::Sfx("powerup_collect"));
                }
                PickupKind::Relic => {
                    self.relics_collected += 1;
                    self.score += 1500;
                    self.float_text(x, y - 14.0, &format!("RELIQUIA {}/{}", self.relics_collected, self.relics_total), "#facc15");
                    self.burst(x, y, "#fde047", 24, 4.5, 0.05);
                    events.extend([RealmEvent::Sfx("treasure"), RealmEvent::Haptic("success")]);
                }
                _ => {
                    match kind {
                        PickupKind::UpDoubleJump => self.upgrades.double_jump = true,
                        PickupKind::UpDiamondDrill => self.upgrades.diamond_drill = true,
                        PickupKind::UpPaintOrange => {
                            self.upgrades.paint_orange = true;
                            self.player.paint_color = paint::ORANGE;
                        }
                        PickupKind::UpPaintGreen => {
                            self.upgrades.paint_green = true;
                            self.player.paint_color = paint::GREEN;
                        }
                        PickupKind::UpOxygen => {
                            self.upgrades.oxygen_tank = true;
                            self.player.max_oxygen = 2400;
                            self.player.oxygen = 2400;
                        }
                        PickupKind::UpMagnetBoots => self.upgrades.magnet_boots = true,
                        _ => {}
                    }
                    self.player.max_hp += 1;
                    self.player.hp = self.player.max_hp;
                    self.score += 1000;
                    self.burst(x, y, "#fde047", 22, 4.0, 0.05);
                    events.extend([RealmEvent::Sfx("treasure"), RealmEvent::Haptic("success")]);
                    gained_hint = Some(match kind {
                        PickupKind::UpDoubleJump => "¡BOTAS DE DOBLE SALTO! Pulsa A en el aire".to_string(),
                        PickupKind::UpDiamondDrill => "¡TALADRO DE DIAMANTE! Ya perforas la piedra gris".to_string(),
                        PickupKind::UpPaintOrange => "¡TINTA NARANJA! Pulsa Y para cambiar y corre al doble".to_string(),
                        PickupKind::UpPaintGreen => "¡TINTA VERDE! Pega en paredes y techos".to_string(),
                        PickupKind::UpOxygen => "¡TANQUE DE OXÍGENO! Bucea el doble de tiempo".to_string(),
                        PickupKind::UpMagnetBoots => "¡BOTAS IMÁN! Impulso magnético aumentado".to_string(),
                        _ => "¡MEJORA CONSEGUIDA!".to_string(),
                    });
                }
            }
        }
        if let Some(h) = gained_hint {
            self.show_hint(&h, 300);
        }

        let mut got_frag = false;
        for idx in 0..self.fragments.len() {
            if self.fragments[idx].taken {
                continue;
            }
            let x = self.fragments[idx].x;
            let y = self.fragments[idx].y;
            if x >= px0 && x <= px1 && y >= py0 && y <= py1 {
                self.fragments[idx].taken = true;
                self.score += 2000;
                self.burst(x, y, "#fef08a", 26, 4.5, 0.04);
                events.extend([RealmEvent::Sfx("dragon_coin"), RealmEvent::Haptic("success")]);
                got_frag = true;
            }
        }
        if got_frag {
            self.on_fragment_collected(events);
        }
    }

    fn step_enemies(&mut self, events: &mut Vec<RealmEvent>) {
        let px = self.player.x + self.player.w * 0.5;
        let py = self.player.y + self.player.h * 0.5;
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive {
                continue;
            }
            if self.enemies[idx].night_only && !self.is_night {
                self.enemies[idx].alive = false;
                continue;
            }
            if self.enemies[idx].hurt_timer > 0 {
                self.enemies[idx].hurt_timer -= 1;
            }
            self.enemies[idx].tick += 1;
            let kind = self.enemies[idx].kind;
            let dx = px - (self.enemies[idx].x + self.enemies[idx].w * 0.5);
            let dy = py - (self.enemies[idx].y + self.enemies[idx].h * 0.5);
            if dx.abs() > 750.0 {
                continue;
            }
            match kind {
                EnemyKind::Mole | EnemyKind::Eraser | EnemyKind::Crab => {
                    let spd = if kind == EnemyKind::Eraser { 1.6 } else { 1.3 };
                    if self.enemies[idx].hurt_timer == 0 {
                        self.enemies[idx].vx = self.enemies[idx].dir * spd;
                    }
                    self.enemies[idx].vy = (self.enemies[idx].vy + 0.45).min(8.0);
                    let nx = self.enemies[idx].x + self.enemies[idx].vx;
                    let c_edge = ((nx + if self.enemies[idx].dir > 0.0 { self.enemies[idx].w } else { 0.0 }) / TS).floor() as i32;
                    let r_mid = ((self.enemies[idx].y + self.enemies[idx].h * 0.5) / TS).floor() as i32;
                    let r_foot = ((self.enemies[idx].y + self.enemies[idx].h + 2.0) / TS).floor() as i32;
                    if self.solid_at(c_edge, r_mid) || !self.solid_at(c_edge, r_foot) {
                        self.enemies[idx].dir *= -1.0;
                    } else {
                        self.enemies[idx].x = nx;
                    }
                    self.enemies[idx].y += self.enemies[idx].vy;
                    let c_bot = ((self.enemies[idx].x + self.enemies[idx].w * 0.5) / TS).floor() as i32;
                    let r_bot = ((self.enemies[idx].y + self.enemies[idx].h) / TS).floor() as i32;
                    if self.solid_at(c_bot, r_bot) {
                        self.enemies[idx].y = r_bot as f32 * TS - self.enemies[idx].h;
                        self.enemies[idx].vy = 0.0;
                    }
                    if kind == EnemyKind::Eraser {
                        self.set_paint(c_bot, r_bot, paint::NONE);
                    }
                }
                EnemyKind::Shade | EnemyKind::Gull | EnemyKind::Drone | EnemyKind::Jelly => {
                    let t = self.enemies[idx].tick as f32;
                    if kind == EnemyKind::Shade && dx.hypot(dy) < 260.0 {
                        let d = dx.hypot(dy).max(1.0);
                        self.enemies[idx].x += (dx / d) * 1.5;
                        self.enemies[idx].y += (dy / d) * 1.5;
                    } else {
                        self.enemies[idx].x += self.enemies[idx].dir * 1.2;
                        self.enemies[idx].y = self.enemies[idx].home_y + (t * 0.06).sin() * 24.0;
                        if (self.enemies[idx].x - self.enemies[idx].home_x).abs() > 140.0 {
                            self.enemies[idx].dir *= -1.0;
                        }
                    }
                }
            }

            // Colisión jugador vs enemigo (pisotón o dash!)
            let en = &self.enemies[idx];
            if en.alive
                && self.player.x + self.player.w > en.x
                && self.player.x < en.x + en.w
                && self.player.y + self.player.h > en.y
                && self.player.y < en.y + en.h
            {
                let stomp = self.player.vy > 0.0 && self.player.y + self.player.h - self.player.vy <= en.y + en.h * 0.55;
                if stomp || self.player.dash_timer > 0 || self.player.slamming {
                    let dir = self.player.facing;
                    self.damage_enemy_at(events, idx, 2, dir);
                    if stomp {
                        self.player.vy = -8.6;
                        self.player.air_jumps = if self.upgrades.double_jump { 1 } else { 0 };
                    }
                } else {
                    let sx = en.x + en.w * 0.5;
                    self.hurt_player(events, sx);
                }
            }
        }
    }

    fn step_guardian(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(ref g) = self.guardian else { return; };
        if !g.active || g.defeated {
            return;
        }
        let px = self.player.x + self.player.w * 0.5;
        let py = self.player.y + self.player.h * 0.5;

        let mut shoot_info: Option<(f32, f32, f32, f32, u8)> = None;
        if let Some(ref mut g) = self.guardian {
            if g.hurt_timer > 0 { g.hurt_timer -= 1; }
            g.state_timer += 1;
            let speed_mul = if g.phase == 2 { 1.45 } else { 1.0 };

            match g.kind {
                GuardianKind::KingMole => {
                    g.x += g.vx * speed_mul;
                    if (g.x - g.home_x).abs() > 150.0 {
                        g.vx = -g.vx;
                    }
                    if g.state_timer % 95 == 0 {
                        let gx = g.x + g.w * 0.5;
                        let gy = g.y + g.h * 0.5;
                        let d = (px - gx).hypot(py - gy).max(1.0);
                        shoot_info = Some((gx, gy, ((px - gx) / d) * 4.2, -3.5, paint::ORANGE));
                    }
                }
                GuardianKind::ChromaKraken => {
                    let t = g.state_timer as f32 * 0.04 * speed_mul;
                    g.x = g.home_x + t.sin() * 140.0;
                    g.y = g.home_y + (t * 2.0).cos() * 44.0;
                    if g.state_timer % 85 == 0 {
                        let gx = g.x + g.w * 0.5;
                        let gy = g.y + g.h * 0.5;
                        let d = (px - gx).hypot(py - gy).max(1.0);
                        shoot_info = Some((gx, gy, ((px - gx) / d) * 4.5, ((py - gy) / d) * 4.5, g.needed_color));
                    }
                }
                GuardianKind::MagnetLeviathan => {
                    let t = g.state_timer as f32 * 0.045 * speed_mul;
                    g.x = g.home_x + t.cos() * 140.0;
                    g.y = g.home_y + (t * 1.5).sin() * 48.0;
                    if g.state_timer % 160 == 0 {
                        g.polarity = -g.polarity;
                    }
                    if g.state_timer % 80 == 0 {
                        let gx = g.x + g.w * 0.5;
                        let gy = g.y + g.h * 0.5;
                        let d = (px - gx).hypot(py - gy).max(1.0);
                        let col = if g.polarity == 1 { paint::ORANGE } else { paint::BLUE };
                        shoot_info = Some((gx, gy, ((px - gx) / d) * 4.8, ((py - gy) / d) * 4.8, col));
                    }
                }
            }
        }

        if let Some((sx, sy, vx, vy, col)) = shoot_info {
            let id = self.next_id;
            self.next_id += 1;
            self.projectiles.push(Projectile {
                id,
                kind: ProjectileKind::BossOrb,
                x: sx,
                y: sy,
                vx,
                vy,
                color: col,
                life: 140,
                player_owned: false,
            });
        }

        if let Some(ref g) = self.guardian {
            if self.player.x + self.player.w > g.x
                && self.player.x < g.x + g.w
                && self.player.y + self.player.h > g.y
                && self.player.y < g.y + g.h
            {
                let stomp = self.player.vy > 0.0 && self.player.y + self.player.h - self.player.vy <= g.y + g.h * 0.5;
                let gx = g.x + g.w * 0.5;
                if stomp || self.player.slamming {
                    self.player.vy = -10.0;
                    self.player.slamming = false;
                    self.damage_guardian(events, 2, None);
                } else {
                    self.hurt_player(events, gx);
                }
            }
        }
    }

    fn step_projectiles(&mut self, events: &mut Vec<RealmEvent>) {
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
            }
            pr.x += pr.vx;
            pr.y += pr.vy;

            if !pr.player_owned {
                if (pr.x - (self.player.x + self.player.w * 0.5)).abs() < 16.0
                    && (pr.y - (self.player.y + self.player.h * 0.5)).abs() < 18.0
                {
                    let px = pr.x;
                    self.hurt_player(events, px);
                    pr.life = 0;
                }
                if pr.life > 0 {
                    keep.push(pr);
                }
                continue;
            }

            // Pintura contra Faros, Enemigos, Guardián y Tiles
            let mut hit_beacon = false;
            for b_idx in 0..self.beacons.len() {
                if !self.beacons[b_idx].lit
                    && (pr.x - self.beacons[b_idx].x).abs() < 24.0
                    && (pr.y - self.beacons[b_idx].y).abs() < 28.0
                {
                    pr.life = 0;
                    if self.beacons[b_idx].color == pr.color {
                        self.beacons[b_idx].lit = true;
                        self.score += 2500;
                        let bx = self.beacons[b_idx].x;
                        let by = self.beacons[b_idx].y;
                        self.burst(bx, by, paint_hex(pr.color), 28, 4.5, 0.02);
                        events.extend([RealmEvent::Sfx("dragon_coin"), RealmEvent::Haptic("success")]);
                        hit_beacon = true;
                    } else {
                        let bx = self.beacons[b_idx].x;
                        let by = self.beacons[b_idx].y;
                        let bcol = self.beacons[b_idx].color;
                        self.float_text(bx, by - 26.0, "OTRO COLOR", paint_hex(bcol));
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
                if !self.enemies[e_idx].alive {
                    continue;
                }
                let en = &self.enemies[e_idx];
                if pr.x > en.x && pr.x < en.x + en.w && pr.y > en.y && pr.y < en.y + en.h {
                    self.damage_enemy_at(events, e_idx, 1, if pr.vx >= 0.0 { 1.0 } else { -1.0 });
                    pr.life = 0;
                    self.burst(pr.x, pr.y, paint_hex(pr.color), 8, 2.0, 0.15);
                    break;
                }
            }
            if pr.life <= 0 {
                continue;
            }

            if let Some(ref g) = self.guardian {
                if g.active && !g.defeated && pr.x > g.x && pr.x < g.x + g.w && pr.y > g.y && pr.y < g.y + g.h {
                    self.damage_guardian(events, 1, Some(pr.color));
                    pr.life = 0;
                    self.burst(pr.x, pr.y, paint_hex(pr.color), 10, 2.4, 0.12);
                    continue;
                }
            }

            let c = (pr.x / TS).floor() as i32;
            let r = (pr.y / TS).floor() as i32;
            let t = self.tile_at(c, r);
            if is_solid_tile(t) {
                self.splash_paint(c, r, pr.color);
                self.burst(pr.x, pr.y, paint_hex(pr.color), 10, 2.4, 0.15);
                pr.life = 0;
                events.push(RealmEvent::Sfx("stomp"));
            } else if t == tile::INK_SEA {
                pr.life = 0;
            }

            if pr.life > 0 {
                keep.push(pr);
            }
        }
        self.projectiles = keep;
    }

    fn update_camera(&mut self, view_w: f32, view_h: f32) {
        let tx = self.player.x + self.player.w * 0.5 + self.player.facing * 45.0 - view_w * 0.5;
        let ty = self.player.y + self.player.h * 0.5 - view_h * 0.52;
        let max_x = (self.cols as f32 * TS - view_w).max(0.0);
        let max_y = (self.rows as f32 * TS - view_h).max(0.0);
        self.camera_x += (tx.clamp(0.0, max_x) - self.camera_x) * 0.14;
        self.camera_y += (ty.clamp(0.0, max_y) - self.camera_y) * 0.14;
    }

    pub fn to_snapshot_json(&self) -> String {
        let mut s = String::with_capacity(self.tiles.len() * 2 + 2048);
        let _ = write!(
            s,
            "{{\"realm\":\"{}\",\"levelIndex\":{},\"cols\":{},\"rows\":{},\"dayLength\":{},\"hasDayNight\":{},\"portalX\":{:.1},\"portalY\":{:.1},",
            self.realm.as_str(),
            self.level_index,
            self.cols,
            self.rows,
            self.day_length,
            self.has_day_night,
            self.portal_x,
            self.portal_y
        );
        s.push_str("\"tiles\":[");
        for (i, t) in self.tiles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", t);
        }
        s.push_str("],\"paint\":[");
        for (i, p) in self.paint.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", p);
        }
        s.push_str("],\"backdropRow\":[");
        for (i, b) in self.backdrop_row.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", b);
        }
        s.push_str("],\"shrines\":[");
        for (i, sh) in self.shrines.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"active\":{},\"name\":\"{}\"}}", sh.id, sh.x, sh.y, sh.active, sh.name);
        }
        s.push_str("],\"fragments\":[");
        for (i, f) in self.fragments.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"taken\":{},\"hint\":\"{}\"}}", f.id, f.x, f.y, f.taken, f.hint);
        }
        s.push_str("],\"beacons\":[");
        for (i, b) in self.beacons.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"color\":{},\"lit\":{}}}", b.id, b.x, b.y, b.color, b.lit);
        }
        s.push_str("],\"zones\":[");
        for (i, z) in self.zones.iter().enumerate() {
            if i > 0 { s.push(','); }
            let k = match z.kind { ZoneKind::Updraft => "updraft", ZoneKind::Bubbles => "bubbles" };
            let _ = write!(s, "{{\"x\":{:.1},\"y\":{:.1},\"w\":{:.1},\"h\":{:.1},\"kind\":\"{}\",\"force\":{:.2}}}", z.x, z.y, z.w, z.h, k, z.force);
        }
        s.push_str("],\"sunflowers\":[");
        for (i, sf) in self.sunflowers.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"x\":{:.1},\"y\":{:.1}}}", sf.id, sf.x, sf.y);
        }
        s.push(']');
        s.push('}');
        s
    }

    pub fn to_step_json(&mut self, events: &[RealmEvent]) -> String {
        let mut s = String::with_capacity(4096);
        let _ = write!(
            s,
            "{{\"frame\":{},\"clock\":{},\"isNight\":{},\"cameraX\":{:.1},\"cameraY\":{:.1},\"shake\":{:.1},\"orbs\":{},\"score\":{},\"relics\":{},\"portalOpen\":{},\"respawnShrine\":{},\"cleared\":{},\"clearTimer\":{},\"requestNext\":{},\"returnHold\":{},\"hintTimer\":{},\"hint\":\"{}\",",
            self.frame,
            self.clock,
            self.is_night,
            self.camera_x,
            self.camera_y,
            self.shake,
            self.orbs,
            self.score,
            self.relics_collected,
            self.portal_open,
            self.respawn_shrine,
            self.cleared,
            self.clear_timer,
            self.request_next,
            self.return_hold,
            self.hint_timer,
            self.hint.replace('"', "'")
        );

        let p = &self.player;
        let _ = write!(
            s,
            "\"player\":{{\"x\":{:.1},\"y\":{:.1},\"vx\":{:.2},\"vy\":{:.2},\"facing\":{:.0},\"onGround\":{},\"hp\":{},\"maxHp\":{},\"invuln\":{},\"climbing\":{},\"swimming\":{},\"gliding\":{},\"stuck\":\"{}\",\"oxygen\":{},\"maxOxygen\":{},\"polarity\":{},\"paintColor\":{},\"seeds\":{},\"drilling\":{},\"dashTimer\":{},\"slamming\":{},\"anim\":{},\"deathTimer\":{}}},",
            p.x, p.y, p.vx, p.vy, p.facing, p.on_ground, p.hp, p.max_hp, p.invuln, p.climbing, p.swimming, p.gliding, p.stuck.as_str(), p.oxygen, p.max_oxygen, p.polarity, p.paint_color, p.seeds, p.drilling, p.dash_timer, p.slamming, p.anim, p.death_timer
        );

        let u = &self.upgrades;
        let _ = write!(
            s,
            "\"upgrades\":{{\"doubleJump\":{},\"diamondDrill\":{},\"paintOrange\":{},\"paintGreen\":{},\"oxygenTank\":{},\"magnetBoots\":{}}},",
            u.double_jump, u.diamond_drill, u.paint_orange, u.paint_green, u.oxygen_tank, u.magnet_boots
        );

        if let Some(ref g) = self.guardian {
            let _ = write!(
                s,
                "\"guardian\":{{\"kind\":\"{}\",\"name\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"w\":{:.1},\"h\":{:.1},\"hp\":{},\"maxHp\":{},\"active\":{},\"defeated\":{},\"phase\":{},\"hurtTimer\":{},\"polarity\":{},\"neededColor\":{}}},",
                g.kind.as_str(), g.name, g.x, g.y, g.w, g.h, g.hp, g.max_hp, g.active, g.defeated, g.phase, g.hurt_timer, g.polarity, g.needed_color
            );
        } else {
            s.push_str("\"guardian\":null,");
        }

        s.push_str("\"enemies\":[");
        for (i, e) in self.enemies.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"kind\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"w\":{:.1},\"h\":{:.1},\"hp\":{},\"alive\":{},\"dir\":{:.0},\"hurtTimer\":{}}}", e.id, e.kind.as_str(), e.x, e.y, e.w, e.h, e.hp, e.alive, e.dir, e.hurt_timer);
        }
        s.push_str("],\"pickups\":[");
        for (i, pk) in self.pickups.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"kind\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"taken\":{},\"bob\":{}}}", pk.id, pk.kind.as_str(), pk.x, pk.y, pk.taken, pk.bob);
        }
        s.push_str("],\"fragmentsTaken\":[");
        for (i, f) in self.fragments.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", if f.taken { 1 } else { 0 });
        }
        s.push_str("],\"beaconsLit\":[");
        for (i, b) in self.beacons.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", if b.lit { 1 } else { 0 });
        }
        s.push_str("],\"shrinesActive\":[");
        for (i, sh) in self.shrines.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", if sh.active { 1 } else { 0 });
        }
        s.push_str("],\"projectiles\":[");
        for (i, pr) in self.projectiles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"id\":{},\"kind\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"color\":{},\"life\":{}}}", pr.id, pr.kind.as_str(), pr.x, pr.y, pr.color, pr.life);
        }
        s.push_str("],\"particles\":[");
        for (i, pa) in self.particles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"x\":{:.1},\"y\":{:.1},\"color\":\"{}\",\"size\":{:.1},\"life\":{},\"maxLife\":{}}}", pa.x, pa.y, pa.color, pa.size, pa.life, pa.max_life);
        }
        s.push_str("],\"floatTexts\":[");
        for (i, ft) in self.float_texts.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{{\"x\":{:.1},\"y\":{:.1},\"text\":\"{}\",\"color\":\"{}\",\"life\":{}}}", ft.x, ft.y, ft.text.replace('"', "'"), ft.color, ft.life);
        }
        s.push_str("],\"dirtyTiles\":[");
        for (i, (c, r, t)) in self.dirty_tiles.drain(..).enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "[{},{},{}]", c, r, t);
        }
        s.push_str("],\"dirtyPaint\":[");
        for (i, (c, r, p)) in self.dirty_paint.drain(..).enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "[{},{},{}]", c, r, p);
        }
        s.push_str("],\"dirtyExplore\":[");
        for (i, idx) in self.dirty_explore.drain(..).enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(s, "{}", idx);
        }
        s.push_str("],\"events\":[");
        for (i, ev) in events.iter().enumerate() {
            if i > 0 { s.push(','); }
            match ev {
                RealmEvent::Sfx(id) => { let _ = write!(s, "{{\"type\":\"sfx\",\"id\":\"{}\"}}", id); }
                RealmEvent::Bgm(tr) => { let _ = write!(s, "{{\"type\":\"bgm\",\"track\":\"{}\"}}", tr); }
                RealmEvent::Haptic(k) => { let _ = write!(s, "{{\"type\":\"haptic\",\"kind\":\"{}\"}}", k); }
                RealmEvent::Cleared { realm_index, score, orbs, relics, explored_pct, time_frames } => {
                    let _ = write!(
                        s,
                        "{{\"type\":\"realm_cleared\",\"realmIndex\":{},\"score\":{},\"orbs\":{},\"relics\":{},\"exploredPct\":{},\"timeFrames\":{}}}",
                        realm_index, score, orbs, relics, explored_pct, time_frames
                    );
                }
            }
        }
        s.push_str("]}");
        s
    }
}
