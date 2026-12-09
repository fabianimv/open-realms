// ============================================================================
// R-22 BAMBOO PEAKS: misty terraces of bamboo climbing up to a summit temple.
//  - X waters the bamboo: a shoot (or a stalk) in front of you, or the one you
//    stand on, grows a few segments, one at a time. Standing on it, you ride
//    it up like an elevator.
//  - Y swings the sickle: a stalk in front of you is felled and falls away
//    from you as a bridge (one-way planks) along the row of its base. The
//    stump becomes a shoot again, so it can grow back.
//  - A falling stalk squashes the critters it sweeps ("TIMBER!"), and a
//    growing one pushes everything on top of it upward.
//  - Critters: the mist frog (hops toward you), the kite sparrow (glides
//    around its home and swoops on you) and the nut monkey (perches on
//    stalks and throws acorns; water knocks it down, dazed).
//  - The Jade Mantis walks toward you and slashes in front of it, felling any
//    stalk in its way. Its armour is as hard as jade: grow a bamboo under it
//    (or fell one on it) to flip it on its back, then stomp it. In its fury it
//    also throws leaf blades.
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Frames between two waterings and between two sickle swings
pub const WATER_COOL: i32 = 20;
pub const CUT_COOL: i32 = 22;
/// Segments one watering adds, the tallest a stalk gets and frames per segment
pub const GROW_SEGS: i32 = 5;
pub const MAX_H: i32 = 15;
pub const GROW_EVERY: i32 = 5;
/// How far ahead the watering can reaches (columns)
pub const WATER_REACH: i32 = 4;
/// Summit Temple arena (columns and floor row)
pub const ARENA_L: i32 = 275;
pub const ARENA_R: i32 = 305;
pub const ARENA_FLOOR: i32 = 57;
pub const MANTIS_W: f32 = 56.0;
pub const MANTIS_H: f32 = 76.0;
/// Height of the Mantis while it lies on its back
pub const MANTIS_FLAT_H: f32 = 36.0;
/// Frames on its back, walking speed and frames before a slash (phase 1, phase 2)
pub const MANTIS_STUN: [i32; 2] = [240, 180];
pub const MANTIS_SPEED: [f32; 2] = [1.1, 1.6];
pub const MANTIS_WAIT: [i32; 2] = [130, 90];
pub const MANTIS_WINDUP: [i32; 2] = [28, 20];
/// Reach of the slash in front of the Mantis (pixels)
pub const SLASH_REACH: f32 = 84.0;

impl RealmWorld {
    /// Base row of the stalk (or shoot) that has a cell at (c, r)
    fn stalk_base(&self, c: i32, r: i32) -> Option<i32> {
        match self.tile_at(c, r) {
            tile::SHOOT => Some(r),
            tile::BAMBOO => {
                let mut b = r;
                while self.tile_at(c, b + 1) == tile::BAMBOO {
                    b += 1;
                }
                Some(b)
            }
            _ => None,
        }
    }

    /// Top row of the stalk whose base is at (c, base)
    fn stalk_top(&self, c: i32, base: i32) -> i32 {
        let mut t = base;
        while self.tile_at(c, t - 1) == tile::BAMBOO {
            t -= 1;
        }
        t
    }

    /// The stalk the watering can points at: the one you stand on (or the
    /// shoot you stand in), or else the first one ahead of you
    pub fn water_target(&self) -> Option<(i32, i32)> {
        let p = &self.player;
        let pc = (self.pcx() / TS).floor() as i32;
        let below = ((p.y + p.h + 1.0) / TS).floor() as i32;
        let body = ((p.y + p.h - 1.0) / TS).floor() as i32;
        let dir = if p.facing < 0.0 { -1 } else { 1 };
        if p.on_ground && self.tile_at(pc, below) == tile::BAMBOO {
            return self.stalk_base(pc, below).map(|b| (pc, b));
        }
        if self.tile_at(pc, body) == tile::SHOOT {
            return Some((pc, body));
        }
        for d in 1..=WATER_REACH {
            let c = pc + dir * d;
            if let Some(r) = (body - 4..=body + 1).find(|&r| matches!(self.tile_at(c, r), tile::SHOOT | tile::BAMBOO)) {
                return self.stalk_base(c, r).map(|b| (c, b));
            }
            // A wall at your height stops the water
            if is_solid(self.tile_at(c, body)) {
                return None;
            }
        }
        None
    }

    /// Can a stalk grow into (c, r)? Only into open air, never over a
    /// treasure, a villager or a star.
    fn bamboo_room(&self, c: i32, r: i32) -> bool {
        if self.tile_at(c, r) != tile::AIR && self.tile_at(c, r) != tile::SHOOT {
            return false;
        }
        let (x0, y0) = (c as f32 * TS, r as f32 * TS);
        let inside = |x: f32, y: f32| x >= x0 && x < x0 + TS && y >= y0 && y < y0 + TS;
        if self.fragments.iter().any(|f| !f.taken && inside(f.x, f.y)) {
            return false;
        }
        if self.pickups.iter().any(|p| {
            !p.taken
                && (matches!(p.kind, PickupKind::Relic | PickupKind::BigOrb | PickupKind::QuestItem | PickupKind::BlockCrate)
                    || p.kind.is_upgrade())
                && inside(p.x, p.y)
        }) {
            return false;
        }
        if self.chests.iter().any(|ch| !ch.opened && inside(ch.x, ch.y - 8.0)) {
            return false;
        }
        !self.npcs.iter().any(|n| inside(n.x, n.y - 8.0))
    }

    /// Does the player's box at height `y` fit without touching solid tiles?
    fn player_fits_at(&self, y: f32) -> bool {
        let p = &self.player;
        let c0 = ((p.x + 1.0) / TS).floor() as i32;
        let c1 = ((p.x + p.w - 1.0) / TS).floor() as i32;
        let r0 = (y / TS).floor() as i32;
        let r1 = ((y + p.h - 1.0) / TS).floor() as i32;
        (r0..=r1).all(|r| (c0..=c1).all(|c| !is_solid(self.tile_at(c, r))))
    }

    /// X: waters the stalk you point at (and soaks the critters in front)
    pub(super) fn water_tool(&mut self, events: &mut Vec<RealmEvent>) {
        if self.water_cool > 0 {
            return;
        }
        self.water_cool = WATER_COOL;
        self.bamboo_waters += 1;
        let dir = if self.player.facing < 0.0 { -1.0 } else { 1.0 };
        let (sx, sy) = (self.pcx() + dir * 22.0, self.pcy());
        self.fx(fxk::SPLASH, sx, sy, fxc::SKY, 8);
        events.push(RealmEvent::Sfx("bamboo_water"));
        self.soak_critters(events, dir);
        match self.water_target() {
            Some((c, base)) => {
                let (x, y) = (c as f32 * TS + TS * 0.5, base as f32 * TS);
                self.fx(fxk::SPLASH, x, y + TS * 0.5, fxc::SKY, 10);
                self.fx(fxk::SPARKLE, x, y, fxc::GREEN, 6);
                if let Some(j) = self.bamboo_grow.iter_mut().find(|j| j[0] == c) {
                    j[1] = base;
                    j[2] = (j[2] + GROW_SEGS).min(MAX_H);
                } else {
                    self.bamboo_grow.push([c, base, GROW_SEGS, 1]);
                }
                if self.bamboo_waters == 1 || (self.bamboo_rides == 0 && self.bamboo_waters == 4) {
                    self.show_hint("The bamboo grows! Stand on a shoot and water it to ride it up • Y fells a stalk as a bridge", 280);
                }
            }
            None => {
                if self.bamboo_waters <= 3 && self.hint_timer == 0 {
                    self.show_hint("Water a bamboo SHOOT or a stalk right in front of you (or the one under your feet)", 220);
                }
            }
        }
    }

    /// The water knocks critters in front of you: frogs and sparrows are
    /// soaked, and monkeys tumble off their perch
    fn soak_critters(&mut self, events: &mut Vec<RealmEvent>, dir: f32) {
        let (px, py) = (self.pcx(), self.pcy());
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || self.enemy_dormant(idx) {
                continue;
            }
            let (ex, ey) = (e.x + e.w * 0.5, e.y + e.h * 0.5);
            // The spray arcs up: it reaches critters perched a few rows above you
            let ahead = (ex - px) * dir;
            if !(-8.0..=WATER_REACH as f32 * TS + 8.0).contains(&ahead) || !(-180.0..=56.0).contains(&(ey - py)) {
                continue;
            }
            match e.kind {
                EnemyKind::NutMonkey => {
                    if e.state != 2 {
                        let e = &mut self.enemies[idx];
                        e.state = 2;
                        e.timer = 200;
                        e.vy = -4.0;
                        e.vx = dir * 2.0;
                        e.on_ground = false;
                        self.text(ex, ey - 16.0, "SPLASH!", fxc::SKY);
                        events.push(RealmEvent::Sfx("monkey_fall"));
                    }
                }
                EnemyKind::MistFrog | EnemyKind::KiteSparrow => {
                    self.damage_enemy(events, idx, 1, dir);
                }
                _ => {}
            }
        }
    }

    /// Y: fells the stalk in front of you; with no stalk, the sickle hits
    /// the critter in front
    pub(super) fn cut_tool(&mut self, events: &mut Vec<RealmEvent>) {
        if self.cut_cool > 0 {
            return;
        }
        self.cut_cool = CUT_COOL;
        let p = &self.player;
        let dir = if p.facing < 0.0 { -1 } else { 1 };
        let r0 = (p.y / TS).floor() as i32;
        let r1 = ((p.y + p.h - 1.0) / TS).floor() as i32;
        let front = ((if dir > 0 { p.x + p.w + 6.0 } else { p.x - 6.0 }) / TS).floor() as i32;
        let (sx, sy) = (self.pcx() + dir as f32 * 20.0, self.pcy());
        for c in [front, front + dir] {
            for r in r0..=r1 {
                if self.tile_at(c, r) == tile::BAMBOO {
                    self.fell_stalk(events, c, r, dir, true);
                    return;
                }
            }
        }
        self.fx(fxk::SPARKLE, sx, sy, fxc::GREEN, 4);
        events.push(RealmEvent::Sfx("bamboo_swish"));
        let px = self.pcx();
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || self.enemy_dormant(idx) {
                continue;
            }
            let (ex, ey) = (e.x + e.w * 0.5, e.y + e.h * 0.5);
            let ahead = (ex - px) * dir as f32;
            if (-6.0..=52.0).contains(&ahead) && (ey - sy).abs() < 30.0 {
                self.damage_enemy(events, idx, 1, dir as f32);
            }
        }
    }

    /// Fells the stalk with a cell at (c, r): it falls toward `dir` and lies
    /// down as a bridge on the row of its base. Its stump turns back into a
    /// shoot. Returns how tall it was.
    pub(super) fn fell_stalk(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32, dir: i32, by_player: bool) -> i32 {
        let Some(base) = self.stalk_base(c, r) else {
            return 0;
        };
        let top = self.stalk_top(c, base);
        let h = base - top + 1;
        for rr in top..=base {
            self.set_tile(c, rr, tile::AIR);
        }
        self.set_tile(c, base, tile::SHOOT);
        self.bamboo_grow.retain(|j| j[0] != c);
        let mut laid = 0;
        for k in 1..=h {
            let cc = c + dir * k;
            let t = self.tile_at(cc, base);
            if t != tile::AIR && t != tile::BRIDGE {
                break;
            }
            self.set_tile(cc, base, tile::BRIDGE);
            laid += 1;
        }
        let (bx, by) = (c as f32 * TS + TS * 0.5, (base + 1) as f32 * TS);
        let (tx, ty) = (bx, top as f32 * TS);
        let reach = h as f32 * TS + 30.0;
        // It sweeps a quarter circle: anything there gets squashed
        let inside = |x: f32, y: f32| {
            let (dx, dy) = (x - bx, y - by);
            dx * dir as f32 >= -10.0 && dy <= 6.0 && dx.hypot(dy) <= reach
        };
        let mut squashed = 0;
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || self.enemy_dormant(idx) {
                continue;
            }
            if inside(e.x + e.w * 0.5, e.y + e.h * 0.5) {
                self.enemies[idx].hurt_timer = 0;
                self.damage_enemy(events, idx, 99, dir as f32);
                if !self.enemies[idx].alive {
                    squashed += 1;
                }
            }
        }
        if by_player {
            if let Some(g) = self.guardian.as_ref() {
                if g.kind == GuardianKind::JadeMantis && g.active && !g.defeated && inside(g.x + g.w * 0.5, g.y + g.h * 0.5) {
                    self.flip_mantis(events, bx, None);
                }
            }
            self.bamboo_cuts += 1;
        }
        let lx = bx + dir as f32 * (laid as f32 * TS * 0.5);
        self.fx(fxk::DEBRIS, tx, ty, fxc::GREEN, 10);
        self.fx(fxk::DUST, lx, by - TS * 0.5, fxc::CREAM, 12);
        self.shake = self.shake.max(if h >= 8 { 6.0 } else { 3.0 });
        self.text(tx, ty - 12.0, if squashed > 0 { "TIMBER! SQUASHED!" } else { "TIMBER!" }, fxc::GREEN);
        events.extend([RealmEvent::Sfx("bamboo_cut"), RealmEvent::Sfx("bamboo_fall"), RealmEvent::Haptic("medium")]);
        if by_player && self.bamboo_cuts == 1 {
            self.show_hint("Timber! A felled stalk lies down as a bridge. Water the stump and it grows back", 280);
        }
        h
    }

    /// Grows the stalk at (c, base) one segment. Returns false when it can't.
    fn grow_once(&mut self, events: &mut Vec<RealmEvent>, c: i32, base: i32) -> bool {
        let r = match self.tile_at(c, base) {
            tile::SHOOT => base,
            tile::BAMBOO => {
                let top = self.stalk_top(c, base);
                if base - top + 1 >= MAX_H {
                    return false;
                }
                top - 1
            }
            _ => return false,
        };
        if !self.bamboo_room(c, r) {
            return false;
        }
        let (x0, y0) = (c as f32 * TS, r as f32 * TS);
        let over = |x: f32, y: f32, w: f32, h: f32| x + w > x0 + 1.0 && x < x0 + TS - 1.0 && y + h > y0 + 1.0 && y < y0 + TS - 1.0;
        // You ride it up (if there is headroom)
        let p = &self.player;
        let lift = over(p.x, p.y, p.w, p.h);
        let new_y = y0 - p.h;
        if lift && !self.player_fits_at(new_y) {
            let (x, y) = (self.pcx(), p.y - 10.0);
            if self.frame % 20 == 0 {
                self.text(x, y, "NO ROOM TO GROW", fxc::WHITE);
            }
            return false;
        }
        self.set_tile(c, r, tile::BAMBOO);
        if lift {
            let p = &mut self.player;
            p.y = new_y;
            p.vy = p.vy.min(0.0);
            p.on_ground = true;
            self.bamboo_rides += 1;
            if self.bamboo_rides == 1 {
                self.show_hint("Going up! Water it again to grow it taller (up to 15 segments)", 220);
            }
        }
        // Critters on it are pushed up
        for e in self.enemies.iter_mut() {
            if e.alive && over(e.x, e.y, e.w, e.h) {
                e.y = y0 - e.h;
                e.vy = -3.0;
                e.on_ground = false;
            }
        }
        // The Mantis is thrown on its back
        if let Some(g) = self.guardian.as_ref() {
            if g.kind == GuardianKind::JadeMantis && g.active && !g.defeated && g.state != 3 && over(g.x, g.y, g.w, g.h) {
                self.flip_mantis(events, x0 + TS * 0.5, Some(y0));
            }
        }
        self.fx(fxk::SPARKLE, x0 + TS * 0.5, y0, fxc::GREEN, 3);
        events.push(RealmEvent::Sfx("bamboo_grow"));
        true
    }

    /// Growing stalks: one segment every few frames
    fn update_growth(&mut self, events: &mut Vec<RealmEvent>) {
        if self.bamboo_grow.is_empty() {
            return;
        }
        let mut jobs = std::mem::take(&mut self.bamboo_grow);
        for j in jobs.iter_mut() {
            j[3] -= 1;
            if j[3] > 0 {
                continue;
            }
            j[3] = GROW_EVERY;
            if self.grow_once(events, j[0], j[1]) {
                j[2] -= 1;
            } else {
                j[2] = 0;
            }
        }
        jobs.retain(|j| j[2] > 0);
        // Keep any job added meanwhile (none today, but just in case)
        jobs.extend(std::mem::take(&mut self.bamboo_grow));
        self.bamboo_grow = jobs;
    }

    /// Grows the stalk in column `c` to its full height at once (debug)
    pub fn grow_column_full(&mut self, c: i32) -> bool {
        let base = (0..self.rows as i32).find(|&r| {
            let t = self.tile_at(c, r);
            (t == tile::SHOOT || t == tile::BAMBOO) && is_solid(self.tile_at(c, r + 1)) && self.tile_at(c, r + 1) != tile::BAMBOO
        });
        let Some(base) = base else {
            return false;
        };
        let mut ev = Vec::new();
        let mut grew = false;
        for _ in 0..MAX_H {
            if !self.grow_once(&mut ev, c, base) {
                break;
            }
            grew = true;
        }
        grew
    }

    // ------------------------------------------------------------------
    // Critters
    // ------------------------------------------------------------------

    /// Mist frog: crouches and hops toward you, high and far
    pub(super) fn mist_frog_step(&mut self, idx: usize, dx: f32, dy: f32) {
        {
            let e = &mut self.enemies[idx];
            if e.on_ground && e.hurt_timer == 0 {
                e.timer += 1;
                let near = dx.abs() < 300.0 && dy.abs() < 160.0;
                if (near && e.timer >= 70) || e.timer >= 140 {
                    if near {
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    }
                    e.timer = 0;
                    e.vy = -8.2;
                    e.on_ground = false;
                }
            }
        }
        let vx = if self.enemies[idx].on_ground { 0.0 } else { self.enemies[idx].dir * 2.3 };
        self.slide_step(idx, vx);
        let e = &mut self.enemies[idx];
        e.state = if !e.on_ground {
            2
        } else if e.timer >= 50 {
            1
        } else {
            0
        };
    }

    /// Kite sparrow: glides around its home and swoops on you when you pass
    /// below; then it flies back home
    pub(super) fn kite_sparrow_step(&mut self, idx: usize, dx: f32, dy: f32) {
        let e = &mut self.enemies[idx];
        e.on_ground = false;
        e.vy = 0.0;
        match e.state {
            1 => {
                // Swooping
                e.timer += 1;
                e.x += e.vx;
                e.y += 4.2;
                if e.timer > 42 || e.hurt_timer > 0 {
                    e.state = 2;
                    e.timer = 0;
                }
            }
            2 => {
                // Back home
                let (hx, hy) = (e.home_x, e.home_y);
                let (ddx, ddy) = (hx - e.x, hy - e.y);
                let d = ddx.hypot(ddy).max(1.0);
                e.x += ddx / d * 2.6;
                e.y += ddy / d * 2.6;
                if d < 6.0 {
                    e.state = 0;
                    e.timer = -90;
                }
            }
            _ => {
                e.timer += 1;
                let t = e.tick as f32;
                let tx = e.home_x + (t * 0.03).sin() * 64.0;
                let ty = e.home_y + (t * 0.07).sin() * 14.0;
                e.x += ((tx - e.x) * 0.08).clamp(-2.5, 2.5);
                e.y += ((ty - e.y) * 0.08).clamp(-2.0, 2.0);
                if e.timer >= 0 && e.hurt_timer == 0 && dx.abs() < 180.0 && dy > 40.0 && dy < 280.0 {
                    e.state = 1;
                    e.timer = 0;
                    e.vx = (dx / 42.0).clamp(-3.5, 3.5);
                }
            }
        }
        let vx = if e.state == 0 { dx } else if e.state == 1 { e.vx } else { e.home_x - e.x };
        if vx.abs() > 0.3 {
            e.dir = vx.signum();
        }
    }

    /// Nut monkey: sits on its perch and throws acorns at you. Water knocks it
    /// down, dazed for a while; then it keeps throwing from the ground.
    pub(super) fn nut_monkey_step(&mut self, events: &mut Vec<RealmEvent>, idx: usize, dx: f32, dy: f32) {
        let throw = {
            let e = &mut self.enemies[idx];
            if e.state == 2 {
                e.timer -= 1;
                if e.timer <= 0 && e.on_ground {
                    e.state = 0;
                    e.timer = 0;
                }
                false
            } else {
                e.timer += 1;
                if dx.abs() > 2.0 {
                    e.dir = dx.signum();
                }
                let near = dx.abs() < 320.0 && dy.abs() < 240.0;
                e.state = if near && e.timer % 150 >= 125 { 1 } else { 0 };
                near && e.timer % 150 == 140 && e.hurt_timer == 0
            }
        };
        let vx = if self.enemies[idx].on_ground { 0.0 } else { self.enemies[idx].vx * 0.98 };
        self.slide_step(idx, vx);
        if throw {
            let (ex, ey) = {
                let e = &self.enemies[idx];
                (e.x + e.w * 0.5, e.y + 4.0)
            };
            self.spawn_enemy_shot(ProjectileKind::Acorn, ex, ey, (dx / 48.0).clamp(-5.0, 5.0), -6.5, paint::NONE);
            events.push(RealmEvent::Sfx("acorn_throw"));
        }
    }

    // ------------------------------------------------------------------
    // The Jade Mantis
    // ------------------------------------------------------------------

    /// Throws the Mantis on its back (a stalk grew under it or fell on it)
    fn flip_mantis(&mut self, events: &mut Vec<RealmEvent>, from_x: f32, lift_to: Option<f32>) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        if g.kind != GuardianKind::JadeMantis || !g.active || g.defeated || g.state == 3 {
            return;
        }
        let ph = if g.phase == 2 { 1 } else { 0 };
        let away = if g.x + g.w * 0.5 < from_x { -1.0 } else { 1.0 };
        let bottom = g.y + g.h;
        g.state = 3;
        g.state_timer = 0;
        g.stun = MANTIS_STUN[ph];
        g.h = MANTIS_FLAT_H;
        g.y = lift_to.unwrap_or(bottom) - g.h;
        g.vy = -9.0;
        g.vx = away * 2.6;
        g.on_ground = false;
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        self.mantis_flips += 1;
        self.shake = self.shake.max(7.0);
        self.fx(fxk::BURST, gx, gy + 10.0, fxc::GREEN, 16);
        self.fx(fxk::DEBRIS, gx, gy, fxc::GREEN, 10);
        self.text(gx, gy - 20.0, "FLIPPED!", fxc::GREEN);
        events.extend([RealmEvent::Sfx("mantis_flip"), RealmEvent::Haptic("heavy")]);
        if self.mantis_flips == 1 {
            self.show_hint("It's on its back! Stomp it before it gets up", 240);
        }
    }

    /// Is the Mantis's way blocked at x (by a stalk or a wall)?
    fn mantis_blocked(&self, nx: f32, y: f32, w: f32, h: f32, dir: f32) -> Option<i32> {
        let c = ((if dir > 0.0 { nx + w } else { nx }) / TS).floor() as i32;
        let r0 = (y / TS).floor() as i32;
        let r1 = ((y + h - 1.0) / TS).floor() as i32;
        if (r0..=r1).any(|r| is_solid(self.tile_at(c, r))) {
            Some(c)
        } else {
            None
        }
    }

    /// The Jade Mantis: walks toward you, raises its scythes and slashes in
    /// front of it (felling any stalk there). On its back it can be stomped.
    fn update_mantis(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::JadeMantis || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let px = self.pcx();
        let floor = ARENA_FLOOR as f32 * TS;
        let lo = ARENA_L as f32 * TS + 2.0;
        let hi = (ARENA_R + 1) as f32 * TS - g.w - 2.0;
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut slash = false;
        match g.state {
            0 => {
                // Walks toward you (stalks block its way, so it slashes them)
                g.h = MANTIS_H;
                g.y = floor - g.h;
                g.vy = 0.0;
                g.stun = 0;
                let dir = if px > g.x + g.w * 0.5 { 1.0 } else { -1.0 };
                self.mantis_dir = dir;
                g.vx = dir * MANTIS_SPEED[ph];
                let nx = (g.x + g.vx).clamp(lo, hi);
                let blocked = self.mantis_blocked(nx, g.y, g.w, g.h, dir).is_some();
                if !blocked {
                    g.x = nx;
                }
                if self.frame % 20 == 0 {
                    sfx.push("mantis_step");
                }
                let close = (px - (g.x + g.w * 0.5)).abs() < 120.0;
                if g.state_timer >= MANTIS_WAIT[ph] || (close && g.state_timer >= 40) || (blocked && g.state_timer >= 30) {
                    g.state = 1;
                    g.state_timer = 0;
                    g.vx = 0.0;
                    sfx.push("mantis_raise");
                }
            }
            1 => {
                // Raises its scythes...
                g.vx = 0.0;
                if g.state_timer >= MANTIS_WINDUP[ph] {
                    g.state = 2;
                    g.state_timer = 0;
                    slash = true;
                }
            }
            2 => {
                // ...and slashes
                if g.state_timer >= 22 {
                    g.state = 0;
                    g.state_timer = 0;
                }
            }
            3 => {
                // On its back: it flies, lands and lies there kicking
                g.h = MANTIS_FLAT_H;
                if !g.on_ground {
                    g.vy = (g.vy + 0.5).min(10.0);
                    g.y += g.vy;
                    g.x = (g.x + g.vx).clamp(lo, hi);
                    if g.y + g.h >= floor {
                        g.y = floor - g.h;
                        g.vy = 0.0;
                        g.vx = 0.0;
                        g.on_ground = true;
                        self.shake = self.shake.max(5.0);
                        sfx.push("mantis_land");
                    }
                } else {
                    g.y = floor - g.h;
                }
                g.stun -= 1;
                if g.stun <= 0 && g.on_ground {
                    g.stun = 0;
                    g.state = 4;
                    g.state_timer = 0;
                    sfx.push("mantis_raise");
                }
            }
            _ => {
                // Gets back up
                g.h = MANTIS_H;
                g.y = floor - g.h;
                g.vx = 0.0;
                g.on_ground = true;
                if g.state_timer >= 36 {
                    g.state = 0;
                    g.state_timer = 0;
                }
            }
        }
        let dir = self.mantis_dir;
        let (gx, gy) = (g.x + g.w * 0.5, g.y + g.h * 0.5);
        let front = if dir > 0.0 { g.x + g.w } else { g.x };
        self.guardian = Some(g);
        if slash {
            sfx.push("mantis_slash");
            self.fx(fxk::RING, front + dir * 30.0, gy, fxc::GREEN, 14);
            // It hurts you if you are in front of it
            let ahead = (px - gx) * dir;
            if ahead > -10.0 && ahead < SLASH_REACH + MANTIS_W * 0.5 && (self.pcy() - gy).abs() < 70.0 {
                self.hurt_player(events, gx);
            }
            // It fells the stalks in front of it (they fall toward you)
            let c0 = (front / TS).floor() as i32;
            let r0 = ARENA_FLOOR - 3;
            for k in 0..=2 {
                let c = c0 + dir as i32 * k;
                if let Some(r) = (r0..ARENA_FLOOR).find(|&r| self.tile_at(c, r) == tile::BAMBOO) {
                    self.fell_stalk(events, c, r, dir as i32, false);
                }
            }
            if ph == 1 {
                let id = self.next_id;
                self.next_id += 1;
                self.projectiles.push(Projectile {
                    id,
                    kind: ProjectileKind::LeafBlade,
                    x: front,
                    y: gy - 6.0,
                    vx: dir * 5.5,
                    vy: 0.0,
                    color: paint::NONE,
                    life: 120,
                    max_life: 120,
                    player_owned: false,
                    radius: 10.0,
                });
                sfx.push("leaf_blade");
            }
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
    }

    pub(super) fn update_bamboo(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Bamboo {
            return;
        }
        if self.water_cool > 0 {
            self.water_cool -= 1;
        }
        if self.cut_cool > 0 {
            self.cut_cool -= 1;
        }
        self.update_growth(events);
        self.update_mantis(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const BAMBOO_LEVEL: usize = 21;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 760.0, 360.0);
        }
    }

    fn press(w: &mut RealmWorld, input: RealmInput) {
        w.step(input, 760.0, 360.0);
        w.step(RealmInput::default(), 760.0, 360.0);
    }

    /// Puts the player with its centre on column `c`, its feet on row `foot`,
    /// facing `dir`
    fn put(w: &mut RealmWorld, c: f32, foot: i32, dir: f32) {
        w.player.x = c * TS - w.player.w * 0.5;
        w.player.y = foot as f32 * TS - w.player.h;
        w.player.vx = 0.0;
        w.player.vy = 0.0;
        w.player.on_ground = true;
        w.player.facing = dir;
        w.player.invuln = 600;
        w.camera_x = w.player.x - 380.0;
        w.camera_y = w.player.y - 180.0;
        idle(w, 3);
        w.player.facing = dir;
    }

    fn peaks() -> RealmWorld {
        let mut w = build_realm_world(BAMBOO_LEVEL);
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

    /// Waters `n` times, waiting for each growth to finish
    fn water(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            idle(w, WATER_COOL as usize + 1);
            w.player.invuln = 600;
            press(w, x_btn());
            idle(w, (GROW_SEGS * GROW_EVERY + 4) as usize);
        }
    }

    fn height(w: &RealmWorld, c: i32, base: i32) -> i32 {
        if w.tile_at(c, base) != tile::BAMBOO {
            return 0;
        }
        base - w.stalk_top(c, base) + 1
    }

    fn walk(w: &mut RealmWorld, right: bool, n: usize) {
        let mut i = RealmInput::default();
        if right {
            i.right = true;
        } else {
            i.left = true;
        }
        for _ in 0..n {
            w.player.invuln = 600;
            w.step(i, 760.0, 360.0);
        }
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = peaks();
        assert_eq!(w.realm, RealmId::Bamboo);
        assert!(count(&w, tile::SHOOT) >= 12, "shoots: {}", count(&w, tile::SHOOT));
        assert!(count(&w, tile::BAMBOO) >= 20);
        assert_eq!(count(&w, tile::BRIDGE), 0);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 3);
        for (k, n) in [(EnemyKind::MistFrog, 6), (EnemyKind::KiteSparrow, 5), (EnemyKind::NutMonkey, 4)] {
            assert!(w.enemies.iter().filter(|e| e.kind == k && !e.arena).count() >= n, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::JadeMantis);
        assert!(w.gong_x > 0.0);
    }

    #[test]
    fn watering_a_shoot_lifts_you_up_the_cliff() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 46.5, 78, 1.0);
        assert_eq!(w.water_target(), Some((46, 77)));
        water(&mut w, 1);
        assert_eq!(height(&w, 46, 77), GROW_SEGS);
        let foot = ((w.player.y + w.player.h) / TS).round() as i32;
        assert_eq!(foot, 78 - GROW_SEGS, "it rode up on the stalk");
        assert!(w.bamboo_rides >= GROW_SEGS);
        // Standing on top, water it again: it keeps growing under you
        assert_eq!(w.water_target(), Some((46, 77)));
        water(&mut w, 1);
        assert_eq!(height(&w, 46, 77), GROW_SEGS * 2);
        // ...and you step onto the Lower Terrace
        walk(&mut w, true, 40);
        assert!(w.pcx() > 48.0 * TS, "on the terrace: {}", w.pcx() / TS);
        assert!(w.player.on_ground);
        assert_eq!(((w.player.y + w.player.h) / TS).round() as i32, T1_ROW);
    }

    const T1_ROW: i32 = 71;

    #[test]
    fn a_stalk_never_grows_past_its_top_or_through_rock() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 70.5, 71, 1.0);
        assert_eq!(w.water_target(), Some((72, 70)));
        water(&mut w, 5);
        assert_eq!(height(&w, 72, 70), MAX_H);
        // The hollow stalk is capped by the rock above it
        put(&mut w, 102.5, 71, 1.0);
        let before = height(&w, 104, 70);
        assert!(w.grow_column_full(104) == false || height(&w, 104, 70) == before);
        assert!(is_solid(w.tile_at(104, 66)), "earth above the hollow");
    }

    #[test]
    fn felling_a_stalk_bridges_the_ravine() {
        let mut w = peaks();
        no_enemies(&mut w);
        assert!(w.grow_column_full(72));
        assert_eq!(height(&w, 72, 70), MAX_H);
        put(&mut w, 70.5, 71, 1.0);
        press(&mut w, y_btn());
        assert_eq!(w.tile_at(72, 70), tile::SHOOT, "the stump is a shoot again");
        assert_eq!(w.tile_at(72, 69), tile::AIR);
        for c in 73..=72 + MAX_H {
            assert_eq!(w.tile_at(c, 70), tile::BRIDGE, "bridge at {c}");
        }
        assert_eq!(w.bamboo_cuts, 1);
        // Hop onto it and cross the spikes
        put(&mut w, 73.5, 70, 1.0);
        walk(&mut w, true, 160);
        assert!(w.pcx() > 86.0 * TS, "crossed the ravine: {}", w.pcx() / TS);
        assert!(w.player.hp == w.player.max_hp);
    }

    #[test]
    fn a_short_bridge_can_be_finished_with_the_regrown_stump() {
        let mut w = peaks();
        no_enemies(&mut w);
        put(&mut w, 70.5, 71, 1.0);
        water(&mut w, 1);
        idle(&mut w, CUT_COOL as usize);
        press(&mut w, y_btn());
        assert_eq!(count(&w, tile::BRIDGE), GROW_SEGS as usize);
        assert!(w.tile_at(80, 70) != tile::BRIDGE, "too short to cross");
        // Water the stump three times and fell it again over the old planks
        water(&mut w, 3);
        assert_eq!(height(&w, 72, 70), MAX_H);
        idle(&mut w, CUT_COOL as usize);
        press(&mut w, y_btn());
        assert!((73..=87).all(|c| w.tile_at(c, 70) == tile::BRIDGE));
        assert_eq!(w.bamboo_cuts, 2);
    }

    #[test]
    fn a_stalk_falls_the_way_you_face() {
        let mut w = peaks();
        no_enemies(&mut w);
        assert!(w.grow_column_full(72));
        // From the far side, facing west: it falls back toward the village
        put(&mut w, 73.5, 71, -1.0);
        press(&mut w, y_btn());
        assert_eq!(w.tile_at(71, 70), tile::BRIDGE);
        assert_eq!(w.tile_at(73, 70), tile::AIR);
    }

    #[test]
    fn felling_the_grove_stalk_opens_the_hollow() {
        let mut w = peaks();
        no_enemies(&mut w);
        assert_eq!(w.tile_at(104, 68), tile::BAMBOO);
        put(&mut w, 102.5, 71, 1.0);
        press(&mut w, y_btn());
        assert!((67..=69).all(|r| w.tile_at(104, r) == tile::AIR));
        assert_eq!(w.tile_at(104, 70), tile::SHOOT);
        let got = w.fragments.iter().filter(|f| f.taken).count();
        walk(&mut w, true, 60);
        assert!(w.fragments.iter().filter(|f| f.taken).count() > got, "the Jade Leaf of the hollow");
    }

    #[test]
    fn a_falling_stalk_squashes_the_monkeys() {
        let mut w = peaks();
        let near = |e: &Enemy| e.kind == EnemyKind::NutMonkey && (e.x / TS - 99.0).abs() < 4.0;
        let monkeys: Vec<usize> = w.enemies.iter().enumerate().filter(|(_, e)| near(e)).map(|(i, _)| i).collect();
        assert_eq!(monkeys.len(), 3);
        for (i, e) in w.enemies.iter_mut().enumerate() {
            if !monkeys.contains(&i) {
                e.alive = false;
                e.respawn_timer = 1_000_000;
            }
        }
        put(&mut w, 92.5, 71, 1.0);
        idle(&mut w, 30);
        assert!(monkeys.iter().all(|&i| w.enemies[i].on_ground), "perched on the stalks");
        put(&mut w, 98.5, 71, 1.0);
        press(&mut w, y_btn());
        let dead = monkeys.iter().filter(|&&i| !w.enemies[i].alive).count();
        assert!(dead >= 2, "timber! {dead}");
    }

    #[test]
    fn water_knocks_a_monkey_off_its_perch() {
        let mut w = peaks();
        let m = w
            .enemies
            .iter()
            .position(|e| e.kind == EnemyKind::NutMonkey && (e.x / TS - 97.0).abs() < 1.0)
            .unwrap();
        for (i, e) in w.enemies.iter_mut().enumerate() {
            if i != m {
                e.alive = false;
                e.respawn_timer = 1_000_000;
            }
        }
        put(&mut w, 94.5, 71, 1.0);
        idle(&mut w, 30);
        let y0 = w.enemies[m].y;
        put(&mut w, 94.5, 71, 1.0);
        press(&mut w, x_btn());
        assert_eq!(w.enemies[m].state, 2, "dazed");
        idle(&mut w, 60);
        assert!(w.enemies[m].y > y0 + TS, "it fell: {} -> {}", y0, w.enemies[m].y);
        assert!(w.enemies[m].alive);
    }

    #[test]
    fn monkeys_throw_acorns_and_sparrows_swoop() {
        let mut w = peaks();
        let s = w.enemies.iter().position(|e| e.kind == EnemyKind::KiteSparrow && (e.home_x / TS - 128.0).abs() < 1.0).unwrap();
        let m = w.enemies.iter().position(|e| e.kind == EnemyKind::NutMonkey && (e.x / TS - 198.0).abs() < 1.0).unwrap();
        for (i, e) in w.enemies.iter_mut().enumerate() {
            if i != s && i != m {
                e.alive = false;
                e.respawn_timer = 1_000_000;
            }
        }
        // The sparrow swoops on you while you walk under it
        put(&mut w, 122.5, 64, 1.0);
        let mut swooped = false;
        for _ in 0..240 {
            w.player.invuln = 600;
            idle(&mut w, 1);
            swooped |= w.enemies[s].state == 1;
        }
        assert!(swooped, "it swooped");
        // ...and flies back home
        put(&mut w, 60.5, 71, 1.0);
        idle(&mut w, 200);
        assert_eq!(w.enemies[s].state, 0);
        // The monkey throws acorns
        put(&mut w, 192.5, 64, 1.0);
        let mut acorn = false;
        for _ in 0..200 {
            w.player.invuln = 600;
            idle(&mut w, 1);
            acorn |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Acorn);
        }
        assert!(acorn, "acorns");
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
        idle(w, 2);
        assert!(w.guardian.as_ref().unwrap().active);
    }

    /// Puts the Mantis right over the shoot in column `c` and waters it from
    /// a few columns away
    fn flip_over(w: &mut RealmWorld, c: i32) {
        let from = c as f32 - 3.5;
        for _ in 0..3 {
            {
                let g = w.guardian.as_mut().unwrap();
                g.x = (c as f32 + 0.5) * TS - g.w * 0.5;
                g.state = 0;
                g.state_timer = 0;
            }
            w.water_cool = 0;
            put(w, from, ARENA_FLOOR, 1.0);
            {
                let g = w.guardian.as_mut().unwrap();
                g.x = (c as f32 + 0.5) * TS - g.w * 0.5;
            }
            press(w, x_btn());
            idle(w, 3);
            if w.guardian.as_ref().unwrap().state == 3 {
                return;
            }
        }
    }

    #[test]
    fn only_a_growing_bamboo_flips_the_mantis() {
        let mut w = peaks();
        wake(&mut w);
        // A stomp on its jade armour does nothing
        let hp = w.guardian.as_ref().unwrap().hp;
        {
            let g = w.guardian.as_ref().unwrap().clone();
            w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
            w.player.y = g.y - w.player.h - 6.0;
            w.player.vy = 6.0;
            w.player.on_ground = false;
            w.player.invuln = 600;
        }
        idle(&mut w, 3);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp, "invulnerable while standing");
        // A shoot watered under it throws it on its back
        flip_over(&mut w, 290);
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.state, 3, "flipped");
        assert!(g.h < MANTIS_H && g.stun > 0);
        assert_eq!(w.mantis_flips, 1);
        // It lands, and later gets back up
        idle(&mut w, 60);
        assert!(w.guardian.as_ref().unwrap().on_ground);
        idle(&mut w, MANTIS_STUN[0] as usize + 60);
        assert_ne!(w.guardian.as_ref().unwrap().state, 3);
    }

    #[test]
    fn the_mantis_can_be_beaten() {
        let mut w = peaks();
        wake(&mut w);
        let shoots = [282, 290, 298];
        for round in 0..16 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            let c = shoots[round % 3];
            // Fell any stalk left there so it is a shoot again
            if w.tile_at(c, ARENA_FLOOR - 1) == tile::BAMBOO {
                w.fell_stalk(&mut Vec::new(), c, ARENA_FLOOR - 1, 1, false);
            }
            flip_over(&mut w, c);
            idle(&mut w, 40);
            for _ in 0..4 {
                let g = w.guardian.as_ref().unwrap().clone();
                if g.defeated || g.stun <= 0 {
                    break;
                }
                w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
                w.player.y = g.y - w.player.h - 6.0;
                w.player.vy = 6.0;
                w.player.on_ground = false;
                w.player.invuln = 600;
                idle(&mut w, 2);
                idle(&mut w, 30);
            }
            assert!(round < 15, "the Mantis should have fallen");
        }
        assert!(w.guardian.as_ref().unwrap().defeated, "beaten");
        assert!(w.mantis_flips >= 2);
    }

    #[test]
    fn the_mantis_fells_the_stalks_in_its_way_and_throws_leaves_in_its_fury() {
        let mut w = peaks();
        wake(&mut w);
        // A full stalk between you and it: it slashes it down toward you
        assert!(w.grow_column_full(282));
        {
            let g = w.guardian.as_mut().unwrap();
            g.x = 284.0 * TS;
        }
        let mut felled = false;
        for _ in 0..300 {
            w.player.x = 277.5 * TS - w.player.w * 0.5;
            w.player.y = ARENA_FLOOR as f32 * TS - w.player.h;
            w.player.invuln = 600;
            idle(&mut w, 1);
            if w.tile_at(282, ARENA_FLOOR - 1) == tile::SHOOT {
                felled = true;
                break;
            }
        }
        assert!(felled, "it slashed the stalk");
        assert_eq!(w.tile_at(281, ARENA_FLOOR - 1), tile::BRIDGE, "it fell toward you");
        assert_eq!(w.bamboo_cuts, 0, "not your cut");
        // In its fury every slash throws a leaf blade
        let mut w = peaks();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        let mut leaf = false;
        for _ in 0..400 {
            w.player.x = 280.5 * TS - w.player.w * 0.5;
            w.player.y = ARENA_FLOOR as f32 * TS - w.player.h;
            w.player.invuln = 600;
            idle(&mut w, 1);
            leaf |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::LeafBlade);
            if leaf {
                break;
            }
        }
        assert!(leaf, "leaf blades in its fury");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = peaks();
        no_enemies(&mut w);
        assert!(w.grow_column_full(72));
        put(&mut w, 70.5, 71, 1.0);
        press(&mut w, y_btn());
        put(&mut w, 46.5, 78, 1.0);
        water(&mut w, 1);
        w.mantis_flips = 2;
        let (waters, cuts, rides) = (w.bamboo_waters, w.bamboo_cuts, w.bamboo_rides);
        assert!(waters >= 1 && cuts == 1 && rides >= 1);
        let s = w.to_save_string();
        let mut w2 = build_realm_world(BAMBOO_LEVEL);
        assert!(w2.apply_save(&s));
        assert_eq!((w2.bamboo_waters, w2.bamboo_cuts, w2.bamboo_rides, w2.mantis_flips), (waters, cuts, rides, 2));
        assert!((73..=87).all(|c| w2.tile_at(c, 70) == tile::BRIDGE));
        assert_eq!(w2.tile_at(72, 70), tile::SHOOT);
        assert_eq!(height(&w2, 46, 77), GROW_SEGS);
        // An old save (without the new key) loads with the counters at zero
        let old: String = s.split('\n').filter(|l| !l.starts_with("bambu=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(BAMBOO_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!((w3.bamboo_waters, w3.bamboo_cuts), (0, 0));
        assert!((73..=87).all(|c| w3.tile_at(c, 70) == tile::BRIDGE));
    }
}
