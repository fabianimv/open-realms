// ============================================================================
// R-7 Glaciar Aurora: el reino helado.
//  - El hielo resbala: cuesta frenar y ganas velocidad en las pendientes.
//  - X lanza una ESQUIRLA DE HIELO en arco: congela el agua donde cae y
//    tiende un puente resbaladizo (el agua del glaciar está helada y duele).
//  - Y lanza una LLAMARADA corta: derrite muros de hielo, enciende braseros y
//    derrite a los muñecos de nieve.
//  - Los tres braseros de la arena encendidos a la vez derriten la armadura
//    de escarcha del Yeti.
// ============================================================================

use crate::types::*;

const FLAME_COOLDOWN: i32 = 22;
const FLAME_REACH: i32 = 3;
const FREEZE_HALF: i32 = 3;
const COLD_HURT: i32 = 90;
const BRAZIER_ARENA_LIT: i32 = 420;
const YETI_STUN: i32 = 300;

impl RealmWorld {
    /// X: lanza una esquirla de hielo en arco.
    pub(super) fn shoot_ice(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput) {
        let f = self.player.facing;
        let (vx, vy) = if input.up {
            (f * 6.2, -7.2)
        } else if input.down {
            (f * 3.4, -1.8)
        } else {
            (f * 5.8, -4.4)
        };
        let id = self.next_id;
        self.next_id += 1;
        self.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Ice,
            x: self.pcx() + f * 10.0,
            y: self.player.y + self.player.h * 0.35,
            vx: vx + self.player.vx * 0.3,
            vy,
            color: 0,
            life: 90,
            max_life: 90,
            player_owned: true,
            radius: 6.0,
        });
        self.player.shooting = 10;
        events.extend([RealmEvent::Sfx("ice_shot"), RealmEvent::Haptic("tick")]);
    }

    /// La esquirla cayó en el agua: congela la superficie alrededor.
    pub(crate) fn freeze_water(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32) {
        let mut top = r;
        while top > 0 && is_water(self.tile_at(c, top - 1)) {
            top -= 1;
        }
        let mut made = 0;
        for cc in (c - FREEZE_HALF)..=(c + FREEZE_HALF) {
            if !is_water(self.tile_at(cc, top)) || is_water(self.tile_at(cc, top - 1)) {
                continue;
            }
            if cc < 0 || cc as usize >= self.cols || top < 0 {
                continue;
            }
            let idx = top as usize * self.cols + cc as usize;
            if self.player_overlaps_cell(idx) {
                continue;
            }
            self.set_tile(cc, top, tile::FROZEN);
            made += 1;
        }
        let (x, y) = (c as f32 * TS + 16.0, top as f32 * TS + 4.0);
        self.fx(fxk::RING, x, y, fxc::ICE, 16);
        self.fx(fxk::SPARKLE, x, y, fxc::WHITE, 10);
        if made == 0 {
            return;
        }
        self.frozen_made += made;
        events.push(RealmEvent::Sfx("freeze"));
        if self.frozen_made == made {
            self.show_hint(
                "¡Congelaste el agua! Camina sobre el hielo con cuidado: resbala. Y (fuego) lo derrite",
                260,
            );
        }
    }

    /// Y: llamarada corta hacia delante.
    pub(super) fn flame(&mut self, events: &mut Vec<RealmEvent>) {
        if self.metro_cool > 0 {
            return;
        }
        self.metro_cool = FLAME_COOLDOWN;
        self.flames_used += 1;
        let f = self.player.facing;
        let fi = if f >= 0.0 { 1 } else { -1 };
        let pc = (self.pcx() / TS).floor() as i32;
        let r0 = (self.player.y / TS).floor() as i32 - 1;
        let r1 = ((self.player.y + self.player.h - 1.0) / TS).floor() as i32;
        let mut melted = 0;
        let mut lit: Vec<(i32, i32)> = Vec::new();
        for d in 1..=FLAME_REACH {
            let c = pc + fi * d;
            for r in r0..=r1 {
                match self.tile_at(c, r) {
                    tile::ICE_WALL => {
                        // Se derrite toda la columna de hielo (la cascada entera)
                        let mut top = r;
                        while self.tile_at(c, top - 1) == tile::ICE_WALL {
                            top -= 1;
                        }
                        let mut rr = top;
                        while self.tile_at(c, rr) == tile::ICE_WALL {
                            self.set_tile(c, rr, tile::AIR);
                            if (rr - top) % 3 == 0 {
                                let (x, y) = (c as f32 * TS + 16.0, rr as f32 * TS + 16.0);
                                self.fx(fxk::DUST, x, y, fxc::WHITE, 3);
                            }
                            rr += 1;
                            melted += 1;
                        }
                    }
                    tile::FROZEN => {
                        self.set_tile(c, r, tile::WATER);
                        melted += 1;
                    }
                    tile::BRAZIER => lit.push((c, r)),
                    _ => {}
                }
            }
            let x = (c as f32 + 0.5) * TS;
            let y = self.pcy() - 4.0;
            self.fx(fxk::BURST, x, y, if d == 1 { fxc::YELLOW } else { fxc::ORANGE }, 5);
        }
        if melted > 0 {
            let x = self.pcx() + f * 64.0;
            let y = self.pcy();
            self.fx(fxk::DUST, x, y, fxc::WHITE, 12);
            events.push(RealmEvent::Sfx("melt"));
        }
        for (c, r) in lit {
            self.light_brazier(events, c, r);
        }

        // Enemigos y guardián dentro de la llamarada
        let (x0, x1) = if fi > 0 {
            (self.pcx(), self.pcx() + FLAME_REACH as f32 * TS + 8.0)
        } else {
            (self.pcx() - FLAME_REACH as f32 * TS - 8.0, self.pcx())
        };
        let (y0, y1) = (self.player.y - 28.0, self.player.y + self.player.h + 6.0);
        for idx in 0..self.enemies.len() {
            if !self.enemies[idx].alive || self.enemy_dormant(idx) {
                continue;
            }
            let e = &self.enemies[idx];
            if e.x + e.w > x0 && e.x < x1 && e.y + e.h > y0 && e.y < y1 {
                let dmg = if matches!(e.kind, EnemyKind::Snowman | EnemyKind::Icicle) {
                    3
                } else {
                    1
                };
                self.damage_enemy(events, idx, dmg, f);
            }
        }
        let hit_guardian = self.guardian.as_ref().is_some_and(|g| {
            g.active && !g.defeated && g.x + g.w > x0 && g.x < x1 && g.y + g.h > y0 && g.y < y1
        });
        if hit_guardian {
            self.damage_guardian(events, 1, None);
        }
        events.extend([RealmEvent::Sfx("flame"), RealmEvent::Haptic("light")]);
        if self.flames_used == 1 {
            self.show_hint(
                "¡LLAMARADA! Derrite los muros de hielo, enciende braseros y espanta a los muñecos de nieve",
                260,
            );
        }
    }

    /// El fuego alcanzó el brasero de la casilla (c, r).
    pub(crate) fn light_brazier(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32) {
        let Some(bi) = self.bells.iter().position(|b| b.c == c && b.r == r) else {
            return;
        };
        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 8.0);
        let arena = self.bells[bi].arena;
        if arena {
            self.bells[bi].lit = BRAZIER_ARENA_LIT;
        }
        self.fx(fxk::BURST, x, y, fxc::ORANGE, 14);
        self.fx(fxk::SPARKLE, x, y - 10.0, fxc::YELLOW, 8);
        events.push(RealmEvent::Sfx("brazier"));
        if !self.bells[bi].rung {
            self.bells[bi].rung = true;
            if !arena {
                self.orbs += 5;
                self.score += 500;
                self.player.hp = self.player.max_hp;
                self.text(x, y - 18.0, "¡CALORCITO! +5", fxc::ORANGE);
                let (lit, total) = self.bells_rung();
                if lit == total {
                    self.show_hint("¡Encendiste todos los braseros del glaciar!", 220);
                    events.push(RealmEvent::Sfx("chord"));
                }
            }
        }
        if !arena {
            return;
        }
        // Los tres braseros de la arena encendidos derriten la armadura del Yeti
        let all_lit = self.bells.iter().filter(|b| b.arena).all(|b| b.lit > 0);
        let ready = self.guardian.as_ref().is_some_and(|g| {
            g.active && !g.defeated && g.kind == GuardianKind::Yeti && g.stun == 0
        });
        if all_lit && ready {
            for b in self.bells.iter_mut().filter(|b| b.arena) {
                b.lit = 0;
            }
            if let Some(g) = self.guardian.as_mut() {
                g.stun = YETI_STUN;
                g.vx = 0.0;
            }
            self.shake = self.shake.max(8.0);
            let (gx, gy) = self
                .guardian
                .as_ref()
                .map(|g| (g.x + g.w * 0.5, g.y))
                .unwrap_or((x, y));
            self.text(gx, gy - 14.0, "¡ARMADURA DERRETIDA!", fxc::ORANGE);
            self.fx(fxk::DUST, gx, gy + 20.0, fxc::WHITE, 24);
            events.extend([RealmEvent::Sfx("melt"), RealmEvent::Haptic("heavy")]);
        } else if ready {
            let n = self.bells.iter().filter(|b| b.arena && b.lit > 0).count();
            self.text(x, y - 18.0, if n == 1 { "1/3" } else { "2/3" }, fxc::ORANGE);
        }
    }

    pub(super) fn update_glacier(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Ice {
            return;
        }
        if self.metro_cool > 0 {
            self.metro_cool -= 1;
        }
        for b in &mut self.bells {
            if b.lit > 0 {
                b.lit -= 1;
            }
        }
        // El agua del glaciar está helada: nadar mucho rato duele
        if self.player.swimming && self.player.hp > 0 {
            self.cold += 1;
            if self.cold == 20 && self.player.invuln <= 0 {
                self.show_hint("¡El agua está helada! Sal pronto o congélala con X", 200);
            }
            if self.cold >= COLD_HURT {
                self.cold = 0;
                let (x, y) = (self.pcx(), self.player.y - 10.0);
                self.text(x, y, "¡BRRR!", fxc::ICE);
                self.hurt_player(events, x);
            }
        } else {
            self.cold = 0;
        }
    }
}
