// ============================================================================
// R-21 SNOW GLOBE VILLAGE: the whole village lives inside a snow globe.
//  - X tilts the globe to the LEFT and Y to the RIGHT, one step at a time
//    (left, level, right).
//  - Gift boxes slide downhill one cell at a time (twice as fast on ice) and
//    drop into any gap. They never slide into you, they stay put while you
//    stand on them, and they squash any critter in their way.
//  - On a tilted globe you drift downhill too, much faster on the ice.
//  - The Gift Factory scale only weighs gifts: while one sits on it, the
//    gate to the stairs stays open (it always opens from the inside).
//  - Critters: the sled hare (rides its sled downhill when the globe tilts),
//    the gumdrop (hops toward you; the tilt pushes its hops) and the snow
//    sprite (swirls around its home and is swept downhill with the snow).
//  - The Gingerbread Golem walks toward you and stomps. Only a sliding gift
//    knocks it flat; then stomp its head. In its fury its stomps level the
//    globe and shake gumdrops down from the ceiling.
// ============================================================================

use crate::types::*;

use super::actors::ENEMY_RESPAWN;
use super::RealmEvent;

/// Frames between two tilts
pub const TILT_COOL: i32 = 18;
/// Bakery arena (columns and floor row)
pub const ARENA_L: i32 = 266;
pub const ARENA_R: i32 = 304;
pub const ARENA_FLOOR: i32 = 70;
pub const GOLEM_W: f32 = 72.0;
pub const GOLEM_H: f32 = 84.0;
/// Height of the Golem while it lies flat
pub const GOLEM_FLAT_H: f32 = 40.0;
/// Frames it lies flat, walking speed and frames before a stomp (phase 1, phase 2)
pub const GOLEM_STUN: [i32; 2] = [240, 180];
pub const GOLEM_SPEED: [f32; 2] = [0.9, 1.3];
pub const GOLEM_WAIT: [i32; 2] = [150, 105];
/// Gift Factory scale and the gate it opens (three cells tall)
pub const SCALE_C: i32 = 147;
pub const SCALE_R: i32 = 78;
pub const GATE_C: i32 = 156;
pub const GATE_R0: i32 = 75;
/// How fast you drift downhill on a tilted globe (on snow / on ice)
pub const DRIFT: f32 = 0.9;
pub const DRIFT_ICE: f32 = 2.4;

/// What the tilt is called on screen
pub fn tilt_name(t: i32) -> &'static str {
    ["TILT LEFT!", "LEVEL", "TILT RIGHT!"][(t.clamp(-1, 1) + 1) as usize]
}

impl RealmWorld {
    /// Rebuilds the list of gifts from the tiles (after loading a save)
    pub fn rescan_gifts(&mut self) {
        self.gifts = self
            .tiles
            .iter()
            .enumerate()
            .filter(|&(_, &t)| t == tile::GIFT)
            .map(|(i, _)| i as u32)
            .collect();
        self.gift_runs = vec![0; self.gifts.len()];
    }

    /// X tilts the globe to the left (`dir` -1) and Y to the right (`dir` 1)
    pub(super) fn tilt_tool(&mut self, events: &mut Vec<RealmEvent>, dir: i32) {
        if self.tilt_cool > 0 {
            return;
        }
        let nt = (self.tilt + dir).clamp(-1, 1);
        let (x, y) = (self.pcx(), self.player.y - 10.0);
        if nt == self.tilt {
            self.tilt_cool = TILT_COOL / 2;
            self.text(x, y, "IT WON'T TILT ANY MORE", fxc::ICE);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        self.tilt_cool = TILT_COOL;
        self.tilt = nt;
        self.tilt_shifts += 1;
        self.text(x, y, tilt_name(nt), if nt == 0 { fxc::WHITE } else { fxc::ICE });
        let cy = self.pcy();
        self.fx(fxk::RING, x, cy, fxc::ICE, 14);
        self.fx(fxk::SPARKLE, x, cy, fxc::WHITE, 10);
        self.shake = self.shake.max(3.0);
        events.extend([RealmEvent::Sfx(if nt == 0 { "globe_level" } else { "globe_tilt" }), RealmEvent::Haptic("light")]);
        if self.tilt_shifts == 1 {
            self.show_hint("The globe tilts! Gift boxes slide downhill and drop into gaps. Press the other button to level it", 280);
        } else if self.tilt_shifts == 3 {
            self.show_hint("Stand on a gift and it stays put. It never slides into you, so you can use your body as a stopper", 280);
        }
    }

    /// Can a gift move into the cell (c, r)? Only into open air, never into
    /// you, the Golem, a villager or a treasure.
    fn gift_can_enter(&self, c: i32, r: i32) -> bool {
        if self.tile_at(c, r) != tile::AIR {
            return false;
        }
        let (x0, y0) = (c as f32 * TS, r as f32 * TS);
        let (x1, y1) = (x0 + TS, y0 + TS);
        let hits = |x: f32, y: f32, w: f32, h: f32| x + w > x0 + 1.0 && x < x1 - 1.0 && y + h > y0 + 1.0 && y < y1 - 1.0;
        let p = &self.player;
        if hits(p.x, p.y, p.w, p.h) {
            return false;
        }
        if let Some(g) = self.guardian.as_ref() {
            if !g.defeated && hits(g.x, g.y, g.w, g.h) {
                return false;
            }
        }
        let inside = |x: f32, y: f32| x >= x0 && x < x1 && y >= y0 && y < y1;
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

    /// Are you standing on the gift at (c, r)?
    fn player_on_gift(&self, c: i32, r: i32) -> bool {
        let p = &self.player;
        p.on_ground
            && ((p.y + p.h + 1.0) / TS).floor() as i32 == r
            && p.x + p.w - 2.0 > c as f32 * TS
            && p.x + 2.0 < (c + 1) as f32 * TS
    }

    /// Does a gift moving into (c, r) hit the standing Golem?
    fn gift_hits_golem(&self, c: i32, r: i32) -> bool {
        let Some(g) = self.guardian.as_ref() else {
            return false;
        };
        if g.kind != GuardianKind::GingerbreadGolem || g.defeated {
            return false;
        }
        let (x0, y0) = (c as f32 * TS, r as f32 * TS);
        g.x + g.w > x0 + 1.0 && g.x < x0 + TS - 1.0 && g.y + g.h > y0 + 1.0 && g.y < y0 + TS - 1.0
    }

    /// Moves the gift `k` from (c, r) to (nc, nr) and squashes whatever is there
    fn move_gift(&mut self, events: &mut Vec<RealmEvent>, k: usize, c: i32, r: i32, nc: i32, nr: i32) {
        self.set_tile(c, r, tile::AIR);
        self.set_tile(nc, nr, tile::GIFT);
        self.gifts[k] = (nr as usize * self.cols + nc as usize) as u32;
        let (x0, y0) = (nc as f32 * TS, nr as f32 * TS);
        let dir = (nc - c) as f32;
        for idx in 0..self.enemies.len() {
            let e = &self.enemies[idx];
            if !e.alive || self.enemy_dormant(idx) {
                continue;
            }
            if e.x + e.w > x0 + 2.0 && e.x < x0 + TS - 2.0 && e.y + e.h > y0 + 2.0 && e.y < y0 + TS - 2.0 {
                let (ex, ey) = (e.x + e.w * 0.5, e.y);
                self.enemies[idx].hurt_timer = 0;
                self.damage_enemy(events, idx, 99, if dir == 0.0 { 1.0 } else { dir });
                if !self.enemies[idx].alive {
                    self.gift_crushes += 1;
                    self.text(ex, ey - 14.0, "SQUASHED!", fxc::PINK);
                    events.push(RealmEvent::Sfx("gift_squash"));
                }
            }
        }
    }

    /// Gift boxes: they fall into gaps and slide downhill one cell at a time
    fn update_gifts(&mut self, events: &mut Vec<RealmEvent>) {
        if self.gifts.is_empty() || self.frame % 3 != 0 {
            return;
        }
        if self.gift_runs.len() != self.gifts.len() {
            self.gift_runs = vec![0; self.gifts.len()];
        }
        let full = self.frame % 6 == 0;
        let tilt = self.tilt;
        let cols = self.cols;
        // The lowest ones first, and then the ones further downhill, so a
        // whole row of gifts moves together
        let mut order: Vec<usize> = (0..self.gifts.len()).collect();
        order.sort_by_key(|&k| {
            let i = self.gifts[k] as usize;
            let (c, r) = ((i % cols) as i64, (i / cols) as i64);
            (-r, if tilt > 0 { -c } else { c })
        });
        let mut slid = false;
        let mut landed = false;
        for k in order {
            let i = self.gifts[k] as usize;
            if self.tiles[i] != tile::GIFT {
                continue;
            }
            let (c, r) = ((i % cols) as i32, (i / cols) as i32);
            let below = self.tile_at(c, r + 1);
            // Falls into any gap below (if nothing is in the way)
            if below == tile::AIR {
                if self.gift_can_enter(c, r + 1) {
                    self.move_gift(events, k, c, r, c, r + 1);
                    if self.tile_at(c, r + 2) != tile::AIR {
                        landed = true;
                        let (x, y) = (c as f32 * TS + TS * 0.5, (r + 2) as f32 * TS);
                        self.fx(fxk::DUST, x, y, fxc::WHITE, 4);
                    }
                }
                continue;
            }
            // Slides downhill: every 6 frames, or every 3 on ice
            if tilt == 0 || !(full || is_slippery(below)) {
                if tilt == 0 {
                    self.gift_runs[k] = 0;
                }
                continue;
            }
            if self.player_on_gift(c, r) {
                self.gift_runs[k] = 0;
                continue;
            }
            let nc = c + tilt;
            if self.gift_hits_golem(nc, r) {
                if self.gift_runs[k] > 0 {
                    self.knock_golem(events, nc);
                }
                self.gift_runs[k] = 0;
                continue;
            }
            if self.gift_can_enter(nc, r) {
                self.move_gift(events, k, c, r, nc, r);
                self.gift_runs[k] = self.gift_runs[k].saturating_add(1);
                self.gift_slides += 1;
                slid = true;
                if self.frame % 12 == 0 {
                    let x = if tilt > 0 { c as f32 * TS } else { (c + 1) as f32 * TS };
                    self.fx(fxk::DUST, x, (r + 1) as f32 * TS, fxc::WHITE, 2);
                }
            } else {
                self.gift_runs[k] = 0;
            }
        }
        if slid && self.frame % 12 == 0 {
            events.push(RealmEvent::Sfx("gift_slide"));
        }
        if landed {
            events.push(RealmEvent::Sfx("gift_land"));
        }
    }

    /// The Gift Factory gate: open while a gift weighs down the scale, and
    /// always from the inside
    fn update_factory_gate(&mut self, events: &mut Vec<RealmEvent>) {
        if self.tile_at(GATE_C, GATE_R0) != tile::GATE && self.tile_at(GATE_C, GATE_R0) != tile::GATE_OPEN {
            return;
        }
        let pressed = self.tile_at(SCALE_C, SCALE_R - 1) == tile::GIFT;
        let p = &self.player;
        let pc = (self.pcx() / TS).floor() as i32;
        let foot = ((p.y + p.h - 1.0) / TS).floor() as i32;
        let inside = (GATE_C + 1..=GATE_C + 2).contains(&pc) && foot == GATE_R0 + 2;
        let on_scale = p.on_ground && pc == SCALE_C && ((p.y + p.h + 1.0) / TS).floor() as i32 == SCALE_R;
        let open = self.tile_at(GATE_C, GATE_R0) == tile::GATE_OPEN;
        let (px, py, pw, ph) = (p.x, p.y, p.w, p.h);
        if on_scale && !pressed && self.frame % 90 == 0 {
            let (x, y) = (self.pcx(), py - 10.0);
            self.text(x, y, "TOO LIGHT! IT ONLY WEIGHS GIFTS", fxc::ICE);
        }
        let (gx, gy) = (GATE_C as f32 * TS + TS * 0.5, GATE_R0 as f32 * TS);
        if (pressed || inside) && !open {
            for r in GATE_R0..GATE_R0 + 3 {
                self.set_tile(GATE_C, r, tile::GATE_OPEN);
            }
            self.fx(fxk::DUST, gx, gy, fxc::GOLD, 10);
            events.push(RealmEvent::Sfx("gate_open"));
            if pressed {
                let (sx, sy) = (SCALE_C as f32 * TS + TS * 0.5, (SCALE_R - 1) as f32 * TS);
                self.text(sx, sy - 10.0, "THE SCALE OPENS THE GATE!", fxc::GOLD);
            }
        } else if !pressed && !inside && open {
            let (bx, by0, by1) = (GATE_C as f32 * TS, GATE_R0 as f32 * TS, (GATE_R0 + 3) as f32 * TS);
            let blocked = px + pw > bx && px < bx + TS && py + ph > by0 && py < by1;
            if !blocked {
                for r in GATE_R0..GATE_R0 + 3 {
                    self.set_tile(GATE_C, r, tile::GATE);
                }
                events.push(RealmEvent::Sfx("gate_close"));
            }
        }
    }

    /// Like `walker_step`, but it never turns around: it stops at walls and
    /// rides off ledges (sleds and hops)
    pub(super) fn slide_step(&mut self, idx: usize, vx: f32) {
        let e = &mut self.enemies[idx];
        if e.hurt_timer == 0 {
            e.vx = vx;
        } else {
            e.vx *= 0.9;
        }
        e.vy = (e.vy + 0.45).min(8.0);
        let (x, y, w, h, vx) = (e.x, e.y, e.w, e.h, e.vx);
        let nx = x + vx;
        let c_edge = ((nx + if vx > 0.0 { w } else { 0.0 }) / TS).floor() as i32;
        let r_mid = ((y + h * 0.5) / TS).floor() as i32;
        let wall = vx.abs() > 0.01 && self.solid_at(c_edge, r_mid);
        let e = &mut self.enemies[idx];
        if !wall {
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

    /// Is the critter `idx` standing on ice?
    fn enemy_on_ice(&self, idx: usize) -> bool {
        let e = &self.enemies[idx];
        let c = ((e.x + e.w * 0.5) / TS).floor() as i32;
        let r = ((e.y + e.h + 2.0) / TS).floor() as i32;
        is_slippery(self.tile_at(c, r))
    }

    /// Sled hare: hops along slowly; on a tilted globe it rides its sled
    /// downhill at full speed and doesn't stop at ledges
    pub(super) fn sled_hare_step(&mut self, idx: usize, dx: f32, dy: f32) {
        if self.tilt != 0 {
            let fast = if self.enemy_on_ice(idx) { 5.4 } else { 4.2 };
            let t = self.tilt as f32;
            {
                let e = &mut self.enemies[idx];
                e.state = 1;
                e.dir = t;
            }
            self.slide_step(idx, t * fast);
            if self.frame % 5 == 0 && self.enemies[idx].on_ground {
                let e = &self.enemies[idx];
                let (x, y) = (e.x + e.w * 0.5 - t * 12.0, e.y + e.h);
                self.fx(fxk::DUST, x, y, fxc::WHITE, 1);
            }
            return;
        }
        {
            let e = &mut self.enemies[idx];
            e.state = 0;
            if e.on_ground && e.hurt_timer == 0 && dx.abs() < 200.0 && dy.abs() < 90.0 && e.tick % 60 == 0 {
                e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
            }
        }
        self.walker_step(idx, 0.7);
    }

    /// Gumdrop: crouches and hops toward you; on a tilted globe its hops
    /// are pushed downhill
    pub(super) fn gumdrop_step(&mut self, idx: usize, dx: f32, dy: f32) {
        {
            let e = &mut self.enemies[idx];
            if e.on_ground && e.hurt_timer == 0 {
                e.timer += 1;
                let near = dx.abs() < 280.0 && dy.abs() < 150.0;
                if (near && e.timer >= 60) || e.timer >= 130 {
                    if near {
                        e.dir = if dx > 0.0 { 1.0 } else { -1.0 };
                    }
                    e.timer = 0;
                    e.vy = -7.5;
                    e.on_ground = false;
                }
            }
        }
        let t = self.tilt as f32;
        let vx = if self.enemies[idx].on_ground { t * 0.6 } else { self.enemies[idx].dir * 2.0 + t * 1.4 };
        self.slide_step(idx, vx);
        let e = &mut self.enemies[idx];
        e.state = if !e.on_ground {
            2
        } else if e.timer >= 45 {
            1
        } else {
            0
        };
    }

    /// Snow sprite: swirls around its home; on a tilted globe it is swept
    /// downhill with the snow, and floats back when the globe is level
    pub(super) fn snow_sprite_step(&mut self, idx: usize, dx: f32, _dy: f32) {
        let tilt = self.tilt;
        let e = &mut self.enemies[idx];
        let step = if tilt == 0 { -e.timer.signum() } else { tilt * 2 };
        e.timer = (e.timer + step).clamp(-200, 200);
        let t = e.tick as f32;
        let tx = e.home_x + e.timer as f32 + (t * 0.045).sin() * 28.0;
        let ty = e.home_y + (t * 0.09).sin() * 12.0;
        if e.hurt_timer == 0 {
            e.x += ((tx - e.x) * 0.12).clamp(-5.0, 5.0);
            e.y += ((ty - e.y) * 0.12).clamp(-3.0, 3.0);
        } else {
            e.x += e.vx;
            e.vx *= 0.9;
        }
        e.vy = 0.0;
        e.state = if tilt != 0 { 1 } else { 0 };
        if dx.abs() > 2.0 {
            e.dir = dx.signum();
        }
        e.on_ground = false;
    }

    /// A sliding gift knocks the Golem flat
    fn knock_golem(&mut self, events: &mut Vec<RealmEvent>, from_c: i32) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        if g.kind != GuardianKind::GingerbreadGolem || !g.active || g.defeated || g.state == 3 {
            return;
        }
        let ph = if g.phase == 2 { 1 } else { 0 };
        g.state = 3;
        g.state_timer = 0;
        g.stun = GOLEM_STUN[ph];
        g.vx = 0.0;
        g.h = GOLEM_FLAT_H;
        g.y = ARENA_FLOOR as f32 * TS - g.h;
        // It falls away from the gift
        self.golem_dir = if (from_c as f32 * TS) < g.x + g.w * 0.5 { 1.0 } else { -1.0 };
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        self.golem_knocks += 1;
        self.shake = self.shake.max(8.0);
        self.fx(fxk::BURST, gx, gy + 20.0, fxc::ORANGE, 16);
        self.fx(fxk::DEBRIS, gx, gy, fxc::CREAM, 12);
        self.text(gx, gy - 20.0, "KNOCKED DOWN!", fxc::ORANGE);
        events.extend([RealmEvent::Sfx("golem_fall"), RealmEvent::Haptic("heavy")]);
        if self.golem_knocks == 1 {
            self.show_hint("The gift knocked it flat! Stomp its head before it gets up", 240);
        }
    }

    /// Gumdrops shaken down from the ceiling when the Golem stomps in its fury
    fn drop_candy(&mut self, px: f32) {
        let lo = ARENA_L as f32 * TS + 16.0;
        let hi = (ARENA_R + 1) as f32 * TS - 16.0;
        for (k, off) in [-110.0f32, 0.0, 110.0].iter().enumerate() {
            let id = self.next_id;
            self.next_id += 1;
            self.projectiles.push(Projectile {
                id,
                kind: ProjectileKind::Candy,
                x: (px + off).clamp(lo, hi),
                y: (ARENA_FLOOR - 9) as f32 * TS - k as f32 * 36.0,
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

    /// Is the Golem's way blocked at x (by a gift or a wall)?
    fn golem_blocked(&self, nx: f32, y: f32, w: f32, h: f32, dir: f32) -> bool {
        let c = ((if dir > 0.0 { nx + w } else { nx }) / TS).floor() as i32;
        let r0 = (y / TS).floor() as i32;
        let r1 = ((y + h - 1.0) / TS).floor() as i32;
        (r0..=r1).any(|r| is_solid(self.tile_at(c, r)))
    }

    /// The Gingerbread Golem: walks toward you, lifts a foot and stomps (jump
    /// when it lands!). A sliding gift knocks it flat for a while.
    fn update_golem(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::GingerbreadGolem || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let px = self.pcx();
        let floor = ARENA_FLOOR as f32 * TS;
        let lo = ARENA_L as f32 * TS + 2.0;
        let hi = (ARENA_R + 1) as f32 * TS - g.w - 2.0;
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut stomp = false;
        match g.state {
            0 => {
                // Walks toward you (gifts block its way)
                g.h = GOLEM_H;
                g.y = floor - g.h;
                g.vy = 0.0;
                g.stun = 0;
                let dir = if px > g.x + g.w * 0.5 { 1.0 } else { -1.0 };
                g.vx = dir * GOLEM_SPEED[ph];
                let nx = (g.x + g.vx).clamp(lo, hi);
                if !self.golem_blocked(nx, g.y, g.w, g.h, dir) {
                    g.x = nx;
                }
                if self.frame % 24 == 0 {
                    sfx.push("golem_step");
                }
                let close = (px - (g.x + g.w * 0.5)).abs() < 110.0;
                if g.state_timer >= GOLEM_WAIT[ph] || (close && g.state_timer >= 40) {
                    g.state = 1;
                    g.state_timer = 0;
                    g.vx = 0.0;
                    sfx.push("golem_lift");
                }
            }
            1 => {
                // Lifts a foot...
                g.vx = 0.0;
                if g.state_timer >= 30 {
                    g.state = 2;
                    g.state_timer = 0;
                    stomp = true;
                }
            }
            2 => {
                // ...and stomps
                if g.state_timer >= 28 {
                    g.state = 0;
                    g.state_timer = 0;
                }
            }
            3 => {
                // Flat on its back: stomp its head
                g.h = GOLEM_FLAT_H;
                g.y = floor - g.h;
                g.vx = 0.0;
                g.stun -= 1;
                if g.stun <= 0 {
                    g.stun = 0;
                    g.state = 4;
                    g.state_timer = 0;
                    sfx.push("golem_lift");
                }
            }
            _ => {
                // Gets back up
                g.h = GOLEM_H;
                g.y = floor - g.h;
                g.vx = 0.0;
                if g.state_timer >= 40 {
                    g.state = 0;
                    g.state_timer = 0;
                }
            }
        }
        if g.state == 0 && g.vx.abs() > 0.1 {
            self.golem_dir = g.vx.signum();
        }
        let (gx, gfoot) = (g.x + g.w * 0.5, g.y + g.h);
        self.guardian = Some(g);
        if stomp {
            self.shake = self.shake.max(7.0);
            self.fx(fxk::RING, gx, gfoot, fxc::CREAM, 20);
            self.fx(fxk::DUST, gx, gfoot, fxc::WHITE, 14);
            sfx.push("golem_stomp");
            events.push(RealmEvent::Haptic("medium"));
            // The shockwave runs along the floor: jump over it
            let p = &self.player;
            let feet = p.y + p.h;
            if p.on_ground && (self.pcx() - gx).abs() < 210.0 && (feet - floor).abs() < 12.0 {
                self.hurt_player(events, gx);
            }
            if ph == 1 {
                if self.tilt != 0 {
                    self.tilt = 0;
                    self.tilt_cool = TILT_COOL;
                    self.text(gx, gfoot - GOLEM_H - 20.0, "THE GLOBE IS LEVEL!", fxc::ICE);
                    sfx.push("globe_level");
                }
                self.drop_candy(px);
            }
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
    }

    pub(super) fn update_globe(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Globe {
            return;
        }
        if self.tilt_cool > 0 {
            self.tilt_cool -= 1;
        }
        self.update_gifts(events);
        self.update_factory_gate(events);
        self.update_golem(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const GLOBE_LEVEL: usize = 20;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 760.0, 360.0);
        }
    }

    fn press(w: &mut RealmWorld, input: RealmInput) {
        w.step(input, 760.0, 360.0);
        w.step(RealmInput::default(), 760.0, 360.0);
    }

    /// Puts the player with its centre on column `c` and its feet on row `foot`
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

    fn village() -> RealmWorld {
        let mut w = build_realm_world(GLOBE_LEVEL);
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

    /// Tilts the globe with X/Y until it reaches `t`
    fn tilt_to(w: &mut RealmWorld, t: i32) {
        let mut n = 0;
        while w.tilt != t {
            idle(w, TILT_COOL as usize + 1);
            press(w, if t < w.tilt { x_btn() } else { y_btn() });
            n += 1;
            assert!(n < 6, "the globe doesn't tilt");
        }
    }

    /// Holds the player still at (c, foot) for n frames
    fn hold(w: &mut RealmWorld, c: f32, foot: i32, n: usize) {
        for _ in 0..n {
            w.player.x = c * TS - w.player.w * 0.5;
            w.player.y = foot as f32 * TS - w.player.h;
            w.player.vx = 0.0;
            w.player.vy = 0.0;
            w.player.on_ground = true;
            w.player.invuln = 600;
            idle(w, 1);
        }
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = village();
        assert_eq!(w.realm, RealmId::Globe);
        assert_eq!(w.tilt, 0);
        assert!(w.gifts.len() >= 18, "gifts: {}", w.gifts.len());
        assert_eq!(count(&w, tile::GIFT), w.gifts.len());
        assert!(count(&w, tile::GINGER) >= 30);
        assert_eq!(w.tile_at(SCALE_C, SCALE_R), tile::PLATE);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 4);
        for k in [EnemyKind::SledHare, EnemyKind::Gumdrop, EnemyKind::SnowSprite] {
            assert!(w.enemies.iter().filter(|e| e.kind == k).count() >= 4, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::GingerbreadGolem);
        assert!(w.gong_x > 0.0);
    }

    #[test]
    fn the_globe_tilts_one_step_at_a_time() {
        let mut w = village();
        no_enemies(&mut w);
        put(&mut w, 8.5, 78);
        press(&mut w, x_btn());
        assert_eq!(w.tilt, -1);
        // During the cooldown nothing happens
        press(&mut w, y_btn());
        assert_eq!(w.tilt, -1);
        idle(&mut w, TILT_COOL as usize + 1);
        press(&mut w, x_btn());
        assert_eq!(w.tilt, -1, "it doesn't tilt past the end");
        tilt_to(&mut w, 1);
        assert_eq!(w.tilt, 1);
        tilt_to(&mut w, 0);
        assert!(w.tilt_shifts >= 3);
    }

    #[test]
    fn you_drift_downhill_much_faster_on_ice() {
        let mut w = village();
        no_enemies(&mut w);
        put(&mut w, 18.5, 78);
        tilt_to(&mut w, 1);
        let x0 = w.player.x;
        idle(&mut w, 40);
        let snow = w.player.x - x0;
        assert!(snow > 10.0, "drifts on snow: {snow}");
        put(&mut w, 18.5, 78);
        let x0 = w.player.x;
        idle(&mut w, 100);
        let snow = w.player.x - x0;
        put(&mut w, 180.5, 70);
        let x0 = w.player.x;
        idle(&mut w, 100);
        let ice = w.player.x - x0;
        assert!(ice > snow * 1.5, "faster on ice: {ice} vs {snow}");
    }

    #[test]
    fn the_burrow_gift_slides_out_of_its_tunnel() {
        let mut w = village();
        no_enemies(&mut w);
        assert_eq!(w.tile_at(80, 65), tile::GIFT);
        put(&mut w, 93.5, 66);
        tilt_to(&mut w, -1);
        idle(&mut w, 120);
        assert_eq!(w.tile_at(80, 65), tile::AIR, "the tunnel is free");
        assert_eq!(w.tile_at(63, 65), tile::GIFT, "it stops at the kerb");
        assert!(w.gift_slides >= 10);
    }

    #[test]
    fn eight_gifts_fill_the_icicle_pit() {
        let mut w = village();
        no_enemies(&mut w);
        put(&mut w, 99.5, 72);
        tilt_to(&mut w, 1);
        idle(&mut w, 360);
        for c in 114..=121 {
            assert_eq!(w.tile_at(c, 78), tile::GIFT, "pit cell {c}");
        }
        assert!((104..=113).all(|c| w.tile_at(c, 77) == tile::AIR));
        // Levelled or tilted back, they stay in the pit
        tilt_to(&mut w, -1);
        idle(&mut w, 60);
        assert!((114..=121).all(|c| w.tile_at(c, 78) == tile::GIFT));
        // And the tunnel can be walked now
        tilt_to(&mut w, 0);
        put(&mut w, 112.5, 78);
        let mut right = RealmInput::default();
        right.right = true;
        for _ in 0..120 {
            w.step(right, 760.0, 360.0);
        }
        assert!(w.pcx() > 124.0 * TS, "crossed the pit: {}", w.pcx() / TS);
    }

    #[test]
    fn the_scale_only_weighs_gifts_and_opens_the_gate() {
        let mut w = village();
        no_enemies(&mut w);
        // You are too light
        hold(&mut w, SCALE_C as f32 + 0.5, SCALE_R, 30);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE);
        // With the globe tilted right, the gifts slide past the scale to the gate
        hold(&mut w, 135.5, 78, 2);
        tilt_to(&mut w, 1);
        hold(&mut w, 135.5, 78, 200);
        assert_eq!(w.tile_at(GATE_C - 1, 77), tile::GIFT);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE, "nothing on the scale");
        // Stand west of the scale and tilt left: you stop the first gift on it
        tilt_to(&mut w, -1);
        hold(&mut w, SCALE_C as f32 - 0.5, 78, 200);
        assert_eq!(w.tile_at(SCALE_C, SCALE_R - 1), tile::GIFT);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE_OPEN);
        // Level the globe and the gift stays there while you walk away
        tilt_to(&mut w, 0);
        hold(&mut w, 152.5, 78, 30);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE_OPEN);
        // Behind the gate it always opens from the inside
        let mut w = village();
        no_enemies(&mut w);
        hold(&mut w, GATE_C as f32 + 1.5, 78, 5);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE_OPEN);
        hold(&mut w, 170.5, 70, 5);
        assert_eq!(w.tile_at(GATE_C, GATE_R0), tile::GATE);
    }

    #[test]
    fn gifts_never_slide_into_you_and_stay_while_you_stand_on_them() {
        let mut w = village();
        no_enemies(&mut w);
        // Standing in the way, at the kerb of the plaza
        hold(&mut w, 46.5, 78, 2);
        tilt_to(&mut w, 1);
        hold(&mut w, 46.5, 78, 60);
        assert_eq!(w.tile_at(45, 77), tile::GIFT, "it waits for you");
        // On top of it, it doesn't move
        hold(&mut w, 45.5, 77, 60);
        assert_eq!(w.tile_at(45, 77), tile::GIFT, "anchored");
        // Once you leave, it slides to the kerb
        hold(&mut w, 40.5, 78, 60);
        assert_eq!(w.tile_at(47, 77), tile::GIFT);
    }

    #[test]
    fn a_sliding_gift_squashes_critters() {
        let mut w = village();
        no_enemies(&mut w);
        let idx = w.enemies.iter().position(|e| e.kind == EnemyKind::Gumdrop).unwrap();
        {
            let e = &mut w.enemies[idx];
            e.alive = true;
            e.respawn_timer = 0;
            e.hurt_timer = 0;
            e.x = 47.0 * TS + 4.0;
            e.y = 78.0 * TS - e.h;
            e.home_x = e.x;
            e.home_y = e.y;
        }
        hold(&mut w, 30.5, 78, 2);
        tilt_to(&mut w, 1);
        let mut squashed = false;
        for _ in 0..80 {
            {
                let e = &mut w.enemies[idx];
                if e.alive {
                    e.x = 47.0 * TS + 4.0;
                    e.timer = 0;
                }
            }
            hold(&mut w, 30.5, 78, 1);
            if !w.enemies[idx].alive {
                squashed = true;
                break;
            }
        }
        assert!(squashed, "the gumdrop got squashed");
        assert_eq!(w.gift_crushes, 1);
    }

    #[test]
    fn the_critters_follow_the_tilt() {
        let mut w = village();
        let near = |e: &Enemy, k: EnemyKind| e.kind == k && (e.x / TS - 190.0).abs() < 11.0;
        let hare = w.enemies.iter().position(|e| near(e, EnemyKind::SledHare)).unwrap();
        let sprite = w.enemies.iter().position(|e| near(e, EnemyKind::SnowSprite)).unwrap();
        for (i, e) in w.enemies.iter_mut().enumerate() {
            if i != hare && i != sprite {
                e.alive = false;
                e.respawn_timer = 1_000_000;
            }
        }
        let (hx, sx) = (w.enemies[hare].x, w.enemies[sprite].x);
        hold(&mut w, 195.5, 70, 2);
        w.tilt_tool(&mut Vec::new(), -1);
        hold(&mut w, 195.5, 70, 40);
        assert_eq!(w.enemies[hare].state, 1, "the hare rides its sled");
        assert!(w.enemies[hare].x < hx - 60.0, "downhill");
        assert!(w.enemies[sprite].x < sx - 40.0, "the sprite is swept along");
        w.tilt_cool = 0;
        w.tilt_tool(&mut Vec::new(), 1);
        hold(&mut w, 195.5, 70, 260);
        assert_eq!(w.enemies[hare].state, 0);
        assert!((w.enemies[sprite].x - w.enemies[sprite].home_x).abs() < 40.0, "it floats home");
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

    /// Holds the player in the air above the west end of the arena
    fn float_west(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.player.x = (ARENA_L + 3) as f32 * TS;
            w.player.y = (ARENA_FLOOR - 4) as f32 * TS;
            w.player.vx = 0.0;
            w.player.vy = 0.0;
            w.player.on_ground = false;
            w.player.invuln = 600;
            idle(w, 1);
        }
    }

    #[test]
    fn only_a_sliding_gift_knocks_the_golem_down() {
        let mut w = village();
        wake(&mut w);
        // A stomp on its icing does nothing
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
        // Tilt left: the east gift slides across and knocks it flat
        float_west(&mut w, 2);
        w.tilt_cool = 0;
        w.tilt_tool(&mut Vec::new(), -1);
        let mut knocked = false;
        for _ in 0..500 {
            float_west(&mut w, 1);
            if w.guardian.as_ref().unwrap().state == 3 {
                knocked = true;
                break;
            }
        }
        assert!(knocked, "the gift knocked it down");
        assert_eq!(w.golem_knocks, 1);
        assert!(w.guardian.as_ref().unwrap().h < GOLEM_H);
    }

    #[test]
    fn the_golem_can_be_beaten_and_levels_the_globe_in_its_fury() {
        let mut w = village();
        wake(&mut w);
        let mut dir = -1;
        for round in 0..14 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            float_west(&mut w, TILT_COOL as usize + 2);
            w.tilt_cool = 0;
            w.tilt = 0;
            w.tilt_tool(&mut Vec::new(), dir);
            dir = -dir;
            for _ in 0..500 {
                float_west(&mut w, 1);
                if w.guardian.as_ref().unwrap().state == 3 {
                    break;
                }
            }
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
            assert!(round < 13, "the Golem should have fallen");
        }
        assert!(w.guardian.as_ref().unwrap().defeated, "beaten");
        assert!(w.golem_knocks >= 2);
        // In its fury, its stomps level the globe and rain gumdrops
        let mut w = village();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        w.tilt = 1;
        let mut candy = false;
        for _ in 0..400 {
            {
                let g = w.guardian.as_mut().unwrap();
                if g.state == 3 {
                    g.state = 0;
                }
            }
            float_west(&mut w, 1);
            candy |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::Candy);
            if candy {
                break;
            }
        }
        assert!(candy, "gumdrops rain in its fury");
        assert_eq!(w.tilt, 0, "the stomp levelled the globe");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = village();
        no_enemies(&mut w);
        put(&mut w, 93.5, 66);
        tilt_to(&mut w, -1);
        idle(&mut w, 120);
        assert_eq!(w.tile_at(63, 65), tile::GIFT);
        w.gift_crushes = 3;
        w.golem_knocks = 2;
        let (shifts, slides) = (w.tilt_shifts, w.gift_slides);
        let s = w.to_save_string();
        let mut w2 = build_realm_world(GLOBE_LEVEL);
        assert!(w2.apply_save(&s));
        assert_eq!(w2.tilt, -1);
        assert_eq!((w2.tilt_shifts, w2.gift_slides, w2.gift_crushes, w2.golem_knocks), (shifts, slides, 3, 2));
        assert_eq!(w2.tile_at(63, 65), tile::GIFT);
        assert_eq!(w2.tile_at(80, 65), tile::AIR);
        assert_eq!(w2.gifts.len(), w.gifts.len());
        assert!(w2.gifts.contains(&((65 * w2.cols + 63) as u32)));
        // An old save (without the new key) loads level
        let old: String = s.split('\n').filter(|l| !l.starts_with("globo=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(GLOBE_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!(w3.tilt, 0);
        assert_eq!(w3.tilt_shifts, 0);
        assert_eq!(w3.gifts.len(), w.gifts.len());
    }
}
