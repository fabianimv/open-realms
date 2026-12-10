// ============================================================================
// R-24 TEMPLE OF AGES: a sandstone temple older than time, on a plateau above
// an oasis.
//  - The hourglass works on whatever is in front of you (or the tree you
//    stand on). X rewinds it and Y ages it:
//      * old stone: a wall (RUIN) crumbles into rubble you walk through, and
//        rubble stands up again as a wall. The whole connected piece changes
//        at once.
//      * a plank bridge rots away (and anything on it falls), and rotten
//        planks are a bridge again.
//      * a sapling grows into a tree whose crown you stand on, and again into
//        an ancient tree three rows taller (it lifts you if you stand on it).
//        Rewinding shrinks it back.
//      * critters: rewound they're young for a while (an egg, a little
//        mummy, a chick) and can't hurt you; aged, a scarab turns into a
//        fossil you can stand on, a mummy crumbles to dust and a hawk is too
//        old to fly (age it again and it's dust).
//  - The Eon Sphinx prowls its hall and pounces at you; time can't touch it.
//    Lure it onto the plank bridge over the pit in its hall and age the
//    bridge: it crashes into the pit, stuck, and can be stomped. Rewind the
//    bridge once it climbs out. In its fury it pounces faster and flings sand.
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Frames between two uses of the hourglass
pub const HOURGLASS_COOL: i32 = 18;
/// How far ahead the hourglass reaches (columns)
pub const REACH: i32 = 5;
/// The most cells one use changes
pub const GROUP_MAX: usize = 60;
/// Frames a critter stays young or old
pub const CRITTER_TIME: i32 = 600;
/// Enemy states: rewound (young) and aged (old)
pub const YOUNG: u8 = 8;
pub const OLD: u8 = 9;
/// Trunk height of a tree at each stage (0 sapling, 1 tree, 2 ancient tree)
pub const TRUNK_H: [i32; 3] = [0, 2, 5];
/// Hall of the Eon Sphinx: arena columns, its floor, the pit under the plank
/// bridge and the pit's floor
pub const ARENA_L: i32 = 221;
pub const ARENA_R: i32 = 261;
pub const ARENA_FLOOR: i32 = 66;
pub const PIT_L: i32 = 238;
pub const PIT_R: i32 = 243;
pub const PIT_FLOOR: i32 = 68;
pub const SPHINX_W: f32 = 72.0;
pub const SPHINX_H: f32 = 60.0;
/// Frames stuck in the pit, prowling speed, frames before it pounces and
/// crouching frames (phase 1, phase 2)
pub const SPHINX_STUN: [i32; 2] = [260, 200];
pub const SPHINX_SPEED: [f32; 2] = [1.3, 1.9];
pub const SPHINX_WAIT: [i32; 2] = [120, 80];
pub const SPHINX_CROUCH: [i32; 2] = [30, 20];
/// The Sphinx's pounce: upward speed and fastest sideways speed
pub const POUNCE_V: f32 = 10.5;
pub const POUNCE_MAX_VX: f32 = 7.0;

/// What the hourglass points at
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Aim {
    /// A critter (index in `enemies`)
    Critter(usize),
    /// A cell that can change that way
    Cell(i32, i32),
    /// A cell of something that is already as new (or as old) as it gets
    Done(i32, i32),
    /// The Eon Sphinx: time can't touch it
    Sphinx,
    Nothing,
}

fn is_temple_critter(k: EnemyKind) -> bool {
    matches!(k, EnemyKind::SunScarab | EnemyKind::DustMummy | EnemyKind::GlyphHawk)
}

fn ages(t: u8) -> bool {
    matches!(
        t,
        tile::RUIN | tile::RUBBLE | tile::PLANKS | tile::ROTTEN | tile::SAPLING | tile::TRUNK | tile::CROWN
    )
}

impl RealmWorld {
    // ------------------------------------------------------------------
    // Trees
    // ------------------------------------------------------------------

    /// The tree with a cell at (c, r): its column, base row and stage
    pub fn tree_at(&self, c: i32, r: i32) -> Option<(i32, i32, usize)> {
        match self.tile_at(c, r) {
            tile::SAPLING => Some((c, r, 0)),
            tile::TRUNK => {
                let mut b = r;
                while self.tile_at(c, b + 1) == tile::TRUNK {
                    b += 1;
                }
                let mut t = r;
                while self.tile_at(c, t - 1) == tile::TRUNK {
                    t -= 1;
                }
                Some((c, b, if b - t + 1 >= TRUNK_H[2] { 2 } else { 1 }))
            }
            tile::CROWN => {
                for dc in [0, -1, 1] {
                    if self.tile_at(c + dc, r + 1) == tile::TRUNK {
                        return self.tree_at(c + dc, r + 1);
                    }
                }
                None
            }
            _ => None,
        }
    }

    /// Can a tree grow into (c, r)? Only into open air (or its own cells),
    /// never over a treasure, a villager or a star.
    fn tree_room(&self, c: i32, r: i32) -> bool {
        if !matches!(self.tile_at(c, r), tile::AIR | tile::SAPLING | tile::TRUNK | tile::CROWN) {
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

    /// Turns the tree at (c, base) into stage `to`. Returns false when it
    /// has no room to grow.
    fn set_tree_stage(&mut self, events: &mut Vec<RealmEvent>, c: i32, base: i32, to: usize) -> bool {
        let Some((_, _, from)) = self.tree_at(c, base) else {
            return false;
        };
        let new_h = TRUNK_H[to];
        let old_h = TRUNK_H[from];
        if to > from {
            let crown = base - new_h;
            let room = (base - new_h + 1..=base).all(|r| self.tree_room(c, r)) && self.tree_room(c, crown);
            if !room {
                let (x, y) = (c as f32 * TS + TS * 0.5, base as f32 * TS - 10.0);
                self.text(x, y, "NO ROOM TO GROW", fxc::WHITE);
                events.push(RealmEvent::Sfx("goal_locked"));
                return false;
            }
        }
        // Who stands on the old crown?
        let p = &self.player;
        let old_crown = base - old_h;
        let (cx0, cx1) = ((c - 1) as f32 * TS, (c + 2) as f32 * TS);
        let on_crown = from > 0
            && p.on_ground
            && p.x + p.w > cx0 + 1.0
            && p.x < cx1 - 1.0
            && (p.y + p.h - old_crown as f32 * TS).abs() < 3.0;
        // Clear the old tree
        if from > 0 {
            for r in base - old_h + 1..=base {
                if self.tile_at(c, r) == tile::TRUNK {
                    self.set_tile(c, r, tile::AIR);
                }
            }
            for cc in c - 1..=c + 1 {
                if self.tile_at(cc, old_crown) == tile::CROWN {
                    self.set_tile(cc, old_crown, tile::AIR);
                }
            }
        }
        // Build the new one
        if to == 0 {
            self.set_tile(c, base, tile::SAPLING);
        } else {
            for r in base - new_h + 1..=base {
                self.set_tile(c, r, tile::TRUNK);
            }
            let crown = base - new_h;
            for cc in c - 1..=c + 1 {
                if cc == c || (self.tile_at(cc, crown) == tile::AIR && self.tree_room(cc, crown)) {
                    self.set_tile(cc, crown, tile::CROWN);
                }
            }
            // It lifts you up if you stood on its crown
            if on_crown && to > from {
                let new_y = crown as f32 * TS - self.player.h;
                let p = &mut self.player;
                p.y = new_y;
                p.vy = p.vy.min(0.0);
                p.on_ground = true;
            }
        }
        let (x, y) = (c as f32 * TS + TS * 0.5, (base - new_h.max(1)) as f32 * TS);
        if to > from {
            self.fx(fxk::SPARKLE, x, y, fxc::GREEN, 12);
            self.fx(fxk::DEBRIS, x, y, fxc::GREEN, 6);
            self.text(x, y - 14.0, if to == 2 { "ANCIENT TREE!" } else { "IT GREW!" }, fxc::GREEN);
            events.push(RealmEvent::Sfx("tree_grow"));
            if to == 2 {
                self.ancient_trees += 1;
            }
        } else {
            self.fx(fxk::SPARKLE, x, y, fxc::SKY, 10);
            self.text(x, y - 14.0, if to == 0 { "A SAPLING AGAIN" } else { "YOUNGER!" }, fxc::SKY);
            events.push(RealmEvent::Sfx("tree_shrink"));
        }
        true
    }

    // ------------------------------------------------------------------
    // Stone and wood
    // ------------------------------------------------------------------

    /// The connected piece of `t` with a cell at (c, r). Planks only join
    /// along their row.
    fn age_group(&self, c: i32, r: i32, t: u8) -> Vec<(i32, i32)> {
        let row_only = matches!(t, tile::PLANKS | tile::ROTTEN);
        let mut out = Vec::new();
        let mut stack = vec![(c, r)];
        while let Some((cc, rr)) = stack.pop() {
            if out.len() >= GROUP_MAX || out.contains(&(cc, rr)) || self.tile_at(cc, rr) != t {
                continue;
            }
            out.push((cc, rr));
            stack.push((cc - 1, rr));
            stack.push((cc + 1, rr));
            if !row_only {
                stack.push((cc, rr - 1));
                stack.push((cc, rr + 1));
            }
        }
        out
    }

    fn cell_overlaps(&self, c: i32, r: i32, x: f32, y: f32, w: f32, h: f32) -> bool {
        let (x0, y0) = (c as f32 * TS, r as f32 * TS);
        x + w > x0 + 1.0 && x < x0 + TS - 1.0 && y + h > y0 + 1.0 && y < y0 + TS - 1.0
    }

    /// Is the Sphinx down in its pit (where the bridge would go)?
    fn sphinx_in_pit(&self) -> bool {
        self.guardian.as_ref().is_some_and(|g| {
            g.kind == GuardianKind::EonSphinx && g.active && !g.defeated && g.y + g.h > ARENA_FLOOR as f32 * TS + 6.0 && {
                let c = ((g.x + g.w * 0.5) / TS).floor() as i32;
                (PIT_L - 1..=PIT_R + 1).contains(&c)
            }
        })
    }

    /// Changes the piece of stone or wood at (c, r) one step newer (rewind)
    /// or older (age). Returns false if it can't.
    fn change_piece(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32, older: bool) -> bool {
        let from = self.tile_at(c, r);
        let to = match (from, older) {
            (tile::RUIN, true) => tile::RUBBLE,
            (tile::RUBBLE, false) => tile::RUIN,
            (tile::PLANKS, true) => tile::ROTTEN,
            (tile::ROTTEN, false) => tile::PLANKS,
            _ => return false,
        };
        let cells = self.age_group(c, r, from);
        let (tx, ty) = (c as f32 * TS + TS * 0.5, r as f32 * TS + TS * 0.5);
        if to == tile::RUIN {
            let p = &self.player;
            let (px, py, pw, ph) = (p.x, p.y, p.w, p.h);
            if cells.iter().any(|&(cc, rr)| self.cell_overlaps(cc, rr, px, py, pw, ph)) {
                self.text(self.pcx(), py - 12.0, "STEP OUT OF THE RUBBLE!", fxc::WHITE);
                events.push(RealmEvent::Sfx("goal_locked"));
                return false;
            }
        }
        if to == tile::PLANKS && self.sphinx_in_pit() && cells.iter().any(|&(cc, _)| (PIT_L..=PIT_R).contains(&cc)) {
            self.text(tx, ty - 20.0, "THE SPHINX IS IN THE WAY!", fxc::GOLD);
            events.push(RealmEvent::Sfx("goal_locked"));
            return false;
        }
        for &(cc, rr) in &cells {
            self.set_tile(cc, rr, to);
        }
        // Walls that stand up again squash what's inside them
        if to == tile::RUIN {
            for idx in 0..self.enemies.len() {
                let e = &self.enemies[idx];
                if !e.alive || self.enemy_dormant(idx) {
                    continue;
                }
                let (ex, ey, ew, eh) = (e.x, e.y, e.w, e.h);
                if cells.iter().any(|&(cc, rr)| self.cell_overlaps(cc, rr, ex, ey, ew, eh)) {
                    self.enemies[idx].hurt_timer = 0;
                    self.damage_enemy(events, idx, 99, 1.0);
                    self.text(ex + ew * 0.5, ey - 10.0, "SQUASHED!", fxc::GOLD);
                }
            }
        }
        // A bridge that rots under the Sphinx drops it into the pit
        if to == tile::ROTTEN && cells.iter().any(|&(cc, rr)| rr == ARENA_FLOOR && (PIT_L..=PIT_R).contains(&cc)) {
            self.sphinx_bridge_rotted(events);
        }
        let n = cells.len().min(10);
        for &(cc, rr) in cells.iter().step_by((cells.len() / n.max(1)).max(1)).take(n) {
            let (x, y) = (cc as f32 * TS + TS * 0.5, rr as f32 * TS + TS * 0.5);
            match to {
                tile::RUBBLE => self.fx(fxk::DEBRIS, x, y, fxc::CREAM, 4),
                tile::RUIN => self.fx(fxk::SPARKLE, x, y, fxc::GOLD, 3),
                tile::ROTTEN => self.fx(fxk::DUST, x, y, fxc::BROWN, 4),
                _ => self.fx(fxk::SPARKLE, x, y, fxc::ORANGE, 3),
            }
        }
        let (label, sfx, color) = match to {
            tile::RUBBLE => ("CRUMBLED!", "ruin_crumble", fxc::CREAM),
            tile::RUIN => ("GOOD AS NEW!", "ruin_rise", fxc::GOLD),
            tile::ROTTEN => ("ROTTED AWAY!", "bridge_rot", fxc::BROWN),
            _ => ("MENDED!", "bridge_mend", fxc::ORANGE),
        };
        self.text(tx, ty - 18.0, label, color);
        events.push(RealmEvent::Sfx(sfx));
        if to == tile::RUBBLE || to == tile::RUIN {
            self.shake = self.shake.max(if cells.len() >= 8 { 4.0 } else { 2.0 });
        }
        true
    }

    // ------------------------------------------------------------------
    // Critters
    // ------------------------------------------------------------------

    /// Turns a scarab into a fossil: stone on its cell for a while
    fn fossilize(&mut self, idx: usize) {
        let (cx, foot, w, h) = {
            let e = &self.enemies[idx];
            (e.x + e.w * 0.5, e.y + e.h, e.w, e.h)
        };
        let c = (cx / TS).floor() as i32;
        let r = ((foot - 1.0) / TS).floor() as i32;
        let p = &self.player;
        let free = self.tile_at(c, r) == tile::AIR && !self.cell_overlaps(c, r, p.x, p.y, p.w, p.h);
        let (sc, sr) = if free { (c, r) } else { (-1, -1) };
        if free {
            self.set_tile(c, r, tile::FOSSIL);
        }
        let e = &mut self.enemies[idx];
        if free {
            e.x = c as f32 * TS + (TS - w) * 0.5;
            e.y = r as f32 * TS + TS - h;
        }
        e.state = OLD;
        e.timer = CRITTER_TIME;
        e.vx = 0.0;
        e.vy = 0.0;
        self.fossils.retain(|f| f[0] != idx as i32);
        self.fossils.push([idx as i32, sc, sr, CRITTER_TIME]);
    }

    /// A fossil turns back into a scarab (its stone goes away)
    fn unfossil(&mut self, idx: usize) {
        if let Some(k) = self.fossils.iter().position(|f| f[0] == idx as i32) {
            let f = self.fossils.remove(k);
            if f[1] >= 0 && self.tile_at(f[1], f[2]) == tile::FOSSIL {
                self.set_tile(f[1], f[2], tile::AIR);
            }
        }
        let e = &mut self.enemies[idx];
        if e.state == OLD {
            e.state = 0;
            e.timer = -60;
        }
    }

    /// Turns a critter to dust (it's defeated)
    fn to_dust(&mut self, events: &mut Vec<RealmEvent>, idx: usize) {
        let (ex, ey) = {
            let e = &self.enemies[idx];
            (e.x + e.w * 0.5, e.y + e.h * 0.5)
        };
        let dir = if ex >= self.pcx() { 1.0 } else { -1.0 };
        self.enemies[idx].hurt_timer = 0;
        self.damage_enemy(events, idx, 99, dir);
        self.fx(fxk::DUST, ex, ey, fxc::CREAM, 14);
        self.text(ex, ey - 18.0, "DUST TO DUST!", fxc::CREAM);
        events.push(RealmEvent::Sfx("mummy_dust"));
    }

    /// Rewinds (or ages) a critter. Returns false when nothing changes.
    fn age_critter(&mut self, events: &mut Vec<RealmEvent>, idx: usize, older: bool) -> bool {
        let (kind, state, ex, ey) = {
            let e = &self.enemies[idx];
            (e.kind, e.state, e.x + e.w * 0.5, e.y + e.h * 0.5)
        };
        if older {
            match state {
                YOUNG => {
                    let e = &mut self.enemies[idx];
                    e.state = 0;
                    e.timer = 0;
                    self.text(ex, ey - 18.0, "ALL GROWN UP", fxc::ORANGE);
                    events.push(RealmEvent::Sfx("critter_old"));
                }
                OLD => {
                    if kind != EnemyKind::GlyphHawk {
                        self.text(ex, ey - 18.0, "STONE COLD", fxc::WHITE);
                        events.push(RealmEvent::Sfx("goal_locked"));
                        return false;
                    }
                    self.to_dust(events, idx);
                }
                _ => match kind {
                    EnemyKind::SunScarab => {
                        self.fossilize(idx);
                        self.fx(fxk::DUST, ex, ey, fxc::STONE, 10);
                        self.text(ex, ey - 18.0, "FOSSIL!", fxc::STONE);
                        events.push(RealmEvent::Sfx("fossil"));
                        if self.hint_timer == 0 {
                            self.show_hint("A fossil! It's solid stone for a while: hop on top", 220);
                        }
                    }
                    EnemyKind::DustMummy => self.to_dust(events, idx),
                    _ => {
                        let e = &mut self.enemies[idx];
                        e.state = OLD;
                        e.timer = CRITTER_TIME;
                        e.vx = 0.0;
                        e.vy = 0.0;
                        self.text(ex, ey - 18.0, "TOO OLD TO FLY!", fxc::ORANGE);
                        events.push(RealmEvent::Sfx("critter_old"));
                    }
                },
            }
        } else {
            match state {
                YOUNG => {
                    self.text(ex, ey - 18.0, "AS YOUNG AS IT GETS", fxc::WHITE);
                    events.push(RealmEvent::Sfx("goal_locked"));
                    return false;
                }
                OLD => {
                    if kind == EnemyKind::SunScarab {
                        self.unfossil(idx);
                    } else {
                        let e = &mut self.enemies[idx];
                        e.state = 0;
                        e.timer = 0;
                    }
                    self.text(ex, ey - 18.0, "YOUNGER!", fxc::SKY);
                    events.push(RealmEvent::Sfx("critter_young"));
                }
                _ => {
                    let e = &mut self.enemies[idx];
                    e.state = YOUNG;
                    e.timer = CRITTER_TIME;
                    e.vx = 0.0;
                    let label = match kind {
                        EnemyKind::SunScarab => "AN EGG!",
                        EnemyKind::DustMummy => "A LITTLE MUMMY!",
                        _ => "A CHICK!",
                    };
                    self.text(ex, ey - 18.0, label, fxc::SKY);
                    events.push(RealmEvent::Sfx("critter_young"));
                    if self.hint_timer == 0 && self.critters_aged < 3 {
                        self.show_hint("Young critters can't hurt you • it won't last: time catches up with them", 220);
                    }
                }
            }
        }
        self.critters_aged += 1;
        self.fx(fxk::RING, ex, ey, if older { fxc::ORANGE } else { fxc::SKY }, 10);
        true
    }

    /// R-24: touching a critter. Young ones are harmless, fossils are stone
    /// and an old hawk only hurts if you don't stomp it. Returns true if the
    /// touch is handled (nothing else happens).
    pub(super) fn temple_contact(&mut self, idx: usize) -> bool {
        let e = &self.enemies[idx];
        if !is_temple_critter(e.kind) {
            return false;
        }
        match e.state {
            YOUNG => true,
            OLD => e.kind == EnemyKind::SunScarab,
            _ => false,
        }
    }

    // ------------------------------------------------------------------
    // The hourglass
    // ------------------------------------------------------------------

    /// What the hourglass points at, rewinding (`older` false) or ageing
    pub fn hourglass_aim(&self, older: bool) -> Aim {
        let p = &self.player;
        let dir = if p.facing < 0.0 { -1 } else { 1 };
        let pc = (self.pcx() / TS).floor() as i32;
        let body = ((p.y + p.h - 1.0) / TS).floor() as i32;
        let below = ((p.y + p.h + 1.0) / TS).floor() as i32;
        let can = |c: i32, r: i32| -> Option<bool> {
            let t = self.tile_at(c, r);
            if !ages(t) {
                return None;
            }
            Some(match t {
                tile::RUIN | tile::PLANKS => older,
                tile::RUBBLE | tile::ROTTEN => !older,
                _ => match self.tree_at(c, r) {
                    Some((_, _, s)) => if older { s < 2 } else { s > 0 },
                    None => return None,
                },
            })
        };
        // The tree you stand on (or the sapling you stand in) comes first
        if p.on_ground && self.tile_at(pc, below) == tile::CROWN {
            if let Some(ok) = can(pc, below) {
                return if ok { Aim::Cell(pc, below) } else { Aim::Done(pc, below) };
            }
        }
        for r in [body, body - 1] {
            if matches!(self.tile_at(pc, r), tile::SAPLING | tile::TRUNK) {
                if let Some(ok) = can(pc, r) {
                    return if ok { Aim::Cell(pc, r) } else { Aim::Done(pc, r) };
                }
            }
        }
        // Then the first thing ahead (a wall stops the search)
        let mut cell: Option<(i32, Aim)> = None;
        let mut done: Option<Aim> = None;
        let mut wall_at = REACH + 1;
        'cols: for d in 0..=REACH {
            let c = pc + dir * d;
            let rows: &[i32] = if d == 0 { &[0, -1, -2, -3] } else { &[0, -1, 1, -2, -3] };
            for &dr in rows {
                let r = body + dr;
                match can(c, r) {
                    Some(true) => {
                        cell = Some((d, Aim::Cell(c, r)));
                        break 'cols;
                    }
                    Some(false) => {
                        if done.is_none() {
                            done = Some(Aim::Done(c, r));
                        }
                    }
                    None => {}
                }
            }
            if d > 0 && self.solid_at(c, body) {
                wall_at = d;
                break;
            }
        }
        // A critter closer than that wins
        let px = self.pcx();
        let py = self.pcy();
        let limit = cell.map(|(d, _)| d).unwrap_or(wall_at);
        let mut best: Option<(f32, usize)> = None;
        for (idx, e) in self.enemies.iter().enumerate() {
            if !e.alive || self.enemy_dormant(idx) || !is_temple_critter(e.kind) {
                continue;
            }
            let (ex, ey) = (e.x + e.w * 0.5, e.y + e.h * 0.5);
            let ahead = (ex - px) * dir as f32;
            if ahead < -10.0 || ahead > limit as f32 * TS + TS * 0.5 || (ey - py).abs() > 70.0 {
                continue;
            }
            if best.is_none_or(|(d, _)| ahead < d) {
                best = Some((ahead, idx));
            }
        }
        if let Some((_, idx)) = best {
            return Aim::Critter(idx);
        }
        if let Some((_, aim)) = cell {
            return aim;
        }
        if let Some(g) = self.guardian.as_ref() {
            if g.kind == GuardianKind::EonSphinx && g.active && !g.defeated {
                let ahead = (g.x + g.w * 0.5 - px) * dir as f32;
                if (-20.0..=REACH as f32 * TS + g.w * 0.5).contains(&ahead) && (g.y + g.h * 0.5 - py).abs() < 90.0 {
                    return Aim::Sphinx;
                }
            }
        }
        done.unwrap_or(Aim::Nothing)
    }

    /// X (`older` false) rewinds and Y (`older` true) ages what's in front
    pub(super) fn hourglass_tool(&mut self, events: &mut Vec<RealmEvent>, older: bool) {
        if self.rewind_cool > 0 || self.age_cool > 0 {
            return;
        }
        if older {
            self.age_cool = HOURGLASS_COOL;
        } else {
            self.rewind_cool = HOURGLASS_COOL;
        }
        let dir = if self.player.facing < 0.0 { -1.0 } else { 1.0 };
        let (sx, sy) = (self.pcx() + dir * 20.0, self.pcy() - 4.0);
        self.fx(fxk::SPARKLE, sx, sy, if older { fxc::ORANGE } else { fxc::SKY }, 6);
        events.push(RealmEvent::Sfx(if older { "time_age" } else { "time_rewind" }));
        let done = match self.hourglass_aim(older) {
            Aim::Critter(idx) => self.age_critter(events, idx, older),
            Aim::Cell(c, r) => self.change_cell(events, c, r, older),
            Aim::Done(c, r) => {
                let (x, y) = (c as f32 * TS + TS * 0.5, r as f32 * TS - 8.0);
                self.text(x, y, if older { "AS OLD AS IT GETS" } else { "AS NEW AS IT GETS" }, fxc::WHITE);
                false
            }
            Aim::Sphinx => {
                if let Some(g) = self.guardian.as_ref() {
                    let (x, y) = (g.x + g.w * 0.5, g.y - 10.0);
                    self.text(x, y, "TIME CAN'T TOUCH IT!", fxc::GOLD);
                }
                events.push(RealmEvent::Sfx("goal_locked"));
                false
            }
            Aim::Nothing => {
                if self.time_rewinds + self.time_ages <= 3 && self.hint_timer == 0 {
                    self.show_hint("Point the hourglass at old stone, a bridge, a sapling or a critter right in front of you", 220);
                }
                false
            }
        };
        if done {
            if older {
                self.time_ages += 1;
            } else {
                self.time_rewinds += 1;
            }
            if self.time_rewinds + self.time_ages == 1 {
                self.show_hint("Time flows! X rewinds what's in front of you, Y ages it", 240);
            }
        }
    }

    /// Changes whatever has a cell at (c, r) one step newer or older
    pub fn change_cell(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32, older: bool) -> bool {
        match self.tile_at(c, r) {
            tile::SAPLING | tile::TRUNK | tile::CROWN => {
                let Some((tc, base, s)) = self.tree_at(c, r) else {
                    return false;
                };
                let to = if older { s + 1 } else { s.wrapping_sub(1) };
                if to > 2 {
                    return false;
                }
                self.set_tree_stage(events, tc, base, to)
            }
            _ => self.change_piece(events, c, r, older),
        }
    }

    // ------------------------------------------------------------------
    // Critters' moves
    // ------------------------------------------------------------------

    /// Counts down a young critter. Returns true while it is still young.
    fn young_tick(&mut self, idx: usize) -> bool {
        let e = &mut self.enemies[idx];
        if e.state != YOUNG {
            return false;
        }
        e.timer -= 1;
        if e.timer <= 0 {
            e.state = 0;
            e.timer = -60;
            return false;
        }
        true
    }

    /// Sun scarab: scuttles back and forth and rolls at you when you're close
    pub(super) fn sun_scarab_step(&mut self, idx: usize, dx: f32, dy: f32) {
        if self.young_tick(idx) {
            // An egg: it sits still
            self.walker_step(idx, 0.0);
            return;
        }
        if self.enemies[idx].state == OLD {
            // A fossil: stone, until time catches up with it
            let e = &mut self.enemies[idx];
            e.timer -= 1;
            if e.timer <= 0 {
                self.unfossil(idx);
            }
            return;
        }
        let speed = {
            let e = &mut self.enemies[idx];
            match e.state {
                1 => {
                    e.timer -= 1;
                    if e.timer <= 0 {
                        e.state = 2;
                        e.timer = 40;
                    }
                    3.6
                }
                2 => {
                    e.timer -= 1;
                    if e.timer <= 0 {
                        e.state = 0;
                        e.timer = -90;
                    }
                    0.0
                }
                _ => {
                    if e.timer < 0 {
                        e.timer += 1;
                    }
                    if e.timer >= 0 && e.hurt_timer == 0 && dx.abs() < 190.0 && dy.abs() < 40.0 && e.on_ground {
                        e.dir = dx.signum();
                        e.state = 1;
                        e.timer = 70;
                    }
                    0.9
                }
            }
        };
        self.walker_step(idx, speed);
    }

    /// Dust mummy: shambles toward you and lunges when it's close. Young, it
    /// waddles away from you.
    pub(super) fn dust_mummy_step(&mut self, idx: usize, dx: f32, dy: f32) {
        if self.young_tick(idx) {
            let e = &mut self.enemies[idx];
            if dx.abs() > 4.0 {
                e.dir = -dx.signum();
            }
            self.walker_step(idx, 0.7);
            return;
        }
        let speed = {
            let e = &mut self.enemies[idx];
            let near = dx.abs() < 260.0 && dy.abs() < 60.0;
            match e.state {
                1 => {
                    e.timer -= 1;
                    if e.timer <= 0 {
                        e.state = 0;
                        e.timer = -80;
                    }
                    2.6
                }
                _ => {
                    if e.timer < 0 {
                        e.timer += 1;
                    }
                    if near && e.hurt_timer == 0 && dx.abs() > 4.0 {
                        e.dir = dx.signum();
                    }
                    if near && e.timer >= 0 && dx.abs() < 80.0 && e.hurt_timer == 0 {
                        e.state = 1;
                        e.timer = 30;
                    }
                    if near {
                        0.7
                    } else {
                        0.4
                    }
                }
            }
        };
        self.walker_step(idx, speed);
    }

    /// Glyph hawk: circles around its home and dives at you when you pass
    /// below; young or old it's stuck on the ground for a while
    pub(super) fn glyph_hawk_step(&mut self, idx: usize, dx: f32, dy: f32) {
        let st = self.enemies[idx].state;
        if st == YOUNG || st == OLD {
            let (done, hop) = {
                let e = &mut self.enemies[idx];
                e.timer -= 1;
                if dx.abs() > 4.0 {
                    e.dir = if st == YOUNG { -dx.signum() } else { dx.signum() };
                }
                (e.timer <= 0, st == YOUNG && e.on_ground && e.tick % 50 == 0)
            };
            if done {
                // Time catches up: it flies back home
                let e = &mut self.enemies[idx];
                e.state = 2;
                e.timer = 0;
                e.vy = 0.0;
                return;
            }
            if hop {
                self.enemies[idx].vy = -3.5;
                self.enemies[idx].on_ground = false;
            }
            self.walker_step(idx, if st == YOUNG { 0.5 } else { 0.35 });
            return;
        }
        let e = &mut self.enemies[idx];
        e.on_ground = false;
        e.vy = 0.0;
        match e.state {
            1 => {
                // Diving
                e.timer += 1;
                e.x += e.vx;
                e.y += 4.6;
                if e.timer > 40 || e.hurt_timer > 0 {
                    e.state = 2;
                    e.timer = 0;
                }
            }
            2 => {
                // Back home
                let (ddx, ddy) = (e.home_x - e.x, e.home_y - e.y);
                let d = ddx.hypot(ddy).max(1.0);
                e.x += ddx / d * 2.8;
                e.y += ddy / d * 2.8;
                if d < 6.0 {
                    e.state = 0;
                    e.timer = -80;
                }
            }
            _ => {
                e.timer += 1;
                let t = e.tick as f32;
                let tx = e.home_x + (t * 0.025).cos() * 72.0;
                let ty = e.home_y + (t * 0.05).sin() * 18.0;
                e.x += ((tx - e.x) * 0.08).clamp(-2.6, 2.6);
                e.y += ((ty - e.y) * 0.08).clamp(-2.0, 2.0);
                if e.timer >= 0 && e.hurt_timer == 0 && dx.abs() < 170.0 && dy > 40.0 && dy < 300.0 {
                    e.state = 1;
                    e.timer = 0;
                    e.vx = (dx / 40.0).clamp(-3.6, 3.6);
                }
            }
        }
        let vx = match e.state {
            0 => dx,
            1 => e.vx,
            _ => e.home_x - e.x,
        };
        if vx.abs() > 0.3 {
            e.dir = vx.signum();
        }
    }

    /// Fossils whose scarab is gone lose their stone
    fn update_fossils(&mut self) {
        let mut k = 0;
        while k < self.fossils.len() {
            let f = self.fossils[k];
            let idx = f[0] as usize;
            let gone = idx >= self.enemies.len() || !self.enemies[idx].alive || self.enemies[idx].state != OLD;
            if gone {
                if f[1] >= 0 && self.tile_at(f[1], f[2]) == tile::FOSSIL {
                    self.set_tile(f[1], f[2], tile::AIR);
                }
                self.fossils.remove(k);
                if idx < self.enemies.len() && self.enemies[idx].state == OLD {
                    self.enemies[idx].state = 0;
                }
            } else {
                k += 1;
            }
        }
    }

    // ------------------------------------------------------------------
    // The Eon Sphinx
    // ------------------------------------------------------------------

    /// Floor under the Sphinx's centre (the pit floor if the bridge is gone)
    fn sphinx_floor(&self, cx: f32) -> f32 {
        let c = (cx / TS).floor() as i32;
        if (PIT_L..=PIT_R).contains(&c) && self.tile_at(c, ARENA_FLOOR) != tile::PLANKS {
            PIT_FLOOR as f32 * TS
        } else {
            ARENA_FLOOR as f32 * TS
        }
    }

    fn sphinx_bounds(&self, w: f32) -> (f32, f32) {
        (ARENA_L as f32 * TS + 2.0, (ARENA_R + 1) as f32 * TS - w - 2.0)
    }

    /// The bridge rotted: if the Sphinx stands on it, it crashes into the pit
    fn sphinx_bridge_rotted(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        if g.kind != GuardianKind::EonSphinx || !g.active || g.defeated || !matches!(g.state, 0 | 1) {
            return;
        }
        let c = ((g.x + g.w * 0.5) / TS).floor() as i32;
        if !(PIT_L..=PIT_R).contains(&c) {
            return;
        }
        g.on_ground = false;
        g.vy = 1.0;
        g.vx = 0.0;
        self.sphinx_crash(events);
    }

    /// The Sphinx crashes into the pit: stuck for a while
    fn sphinx_crash(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        let ph = if g.phase == 2 { 1 } else { 0 };
        g.state = 3;
        g.state_timer = 0;
        g.stun = SPHINX_STUN[ph];
        let (gx, gy) = (g.x + g.w * 0.5, g.y);
        self.sphinx_falls += 1;
        self.text(gx, gy - 20.0, "CRASH!", fxc::GOLD);
        self.fx(fxk::DEBRIS, gx, gy + 20.0, fxc::BROWN, 14);
        events.extend([RealmEvent::Sfx("sphinx_crash"), RealmEvent::Haptic("heavy")]);
        if self.sphinx_falls == 1 {
            self.show_hint("It's stuck in the pit! Stomp it before it climbs out • then rewind the bridge (X)", 260);
        }
    }

    /// The Eon Sphinx: prowls toward you and pounces. Stuck in the pit it can
    /// be stomped; then it leaps back out.
    fn update_sphinx(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g0) = self.guardian.as_ref() else {
            return;
        };
        if g0.kind != GuardianKind::EonSphinx || !g0.active || g0.defeated {
            return;
        }
        let mut g = g0.clone();
        let ph = if g.phase == 2 { 1 } else { 0 };
        let px = self.pcx();
        let (lo, hi) = self.sphinx_bounds(g.w);
        let bridge = (PIT_L..=PIT_R).all(|c| self.tile_at(c, ARENA_FLOOR) == tile::PLANKS);
        let (pit_x0, pit_x1) = (PIT_L as f32 * TS, (PIT_R + 1) as f32 * TS);
        let mut sfx: Vec<&'static str> = Vec::new();
        let mut landed = false;
        let mut crash = false;
        match g.state {
            0 => {
                // Prowls toward you (it won't step into the pit)
                g.vy = 0.0;
                g.stun = 0;
                g.on_ground = true;
                let cx = g.x + g.w * 0.5;
                g.y = self.sphinx_floor(cx) - g.h;
                let dir = if px > cx { 1.0 } else { -1.0 };
                self.sphinx_dir = dir;
                let nx = (g.x + dir * SPHINX_SPEED[ph]).clamp(lo, hi);
                let ncx = nx + g.w * 0.5;
                let edge = !bridge && ncx >= pit_x0 && ncx < pit_x1;
                if !edge {
                    g.x = nx;
                }
                if self.frame % 24 == 0 {
                    sfx.push("sphinx_step");
                }
                let close = (px - cx).abs() < 150.0;
                if g.state_timer >= SPHINX_WAIT[ph] || (close && g.state_timer >= 40) || (edge && g.state_timer >= 20) {
                    g.state = 1;
                    g.state_timer = 0;
                    sfx.push("sphinx_roar");
                }
            }
            1 => {
                // Crouches...
                if g.state_timer >= SPHINX_CROUCH[ph] {
                    // Frames in the air and the farthest it leaps
                    let air = 2.0 * POUNCE_V / 0.5;
                    let reach = POUNCE_MAX_VX * air;
                    let mut tx = (px - g.w * 0.5).clamp(lo, hi);
                    tx = g.x + (tx - g.x).clamp(-reach, reach);
                    if !bridge {
                        // It never lands in the pit on purpose: it leaps
                        // across if it can, or else lands on its own side
                        let tcx = tx + g.w * 0.5;
                        if tcx >= pit_x0 - 8.0 && tcx < pit_x1 + 8.0 {
                            let here_left = g.x + g.w * 0.5 < pit_x0;
                            let (across, near) = if here_left {
                                (pit_x1 + 12.0, pit_x0 - g.w - 12.0)
                            } else {
                                (pit_x0 - g.w - 12.0, pit_x1 + 12.0)
                            };
                            tx = if (across - g.x).abs() <= reach { across } else { near };
                            tx = tx.clamp(lo, hi);
                        }
                    }
                    self.sphinx_tx = tx;
                    g.state = 2;
                    g.state_timer = 0;
                    g.vy = -POUNCE_V;
                    g.vx = (tx - g.x) / air;
                    g.on_ground = false;
                    sfx.push("sphinx_pounce");
                }
            }
            2 | 4 => {
                // Pouncing (or leaping out of the pit)
                g.vy = (g.vy + 0.5).min(12.0);
                g.x = (g.x + g.vx).clamp(lo, hi);
                g.y += g.vy;
                let floor = self.sphinx_floor(g.x + g.w * 0.5);
                if g.vy > 0.0 && g.y + g.h >= floor {
                    g.y = floor - g.h;
                    g.vy = 0.0;
                    g.vx = 0.0;
                    g.on_ground = true;
                    self.shake = self.shake.max(5.0);
                    sfx.push("sphinx_land");
                    if floor > ARENA_FLOOR as f32 * TS + 1.0 {
                        if g.state == 2 {
                            crash = true;
                        } else {
                            // Fell back in: leap again
                            g.state = 4;
                            g.vy = -11.5;
                            g.vx = if px < pit_x0 { -4.0 } else { 4.0 };
                            g.on_ground = false;
                        }
                    } else {
                        landed = g.state == 2;
                        g.state = 0;
                        g.state_timer = 0;
                    }
                }
            }
            3 => {
                // Stuck in the pit
                if !g.on_ground {
                    g.vy = (g.vy + 0.5).min(12.0);
                    g.y += g.vy;
                    let floor = PIT_FLOOR as f32 * TS;
                    if g.y + g.h >= floor {
                        g.y = floor - g.h;
                        g.vy = 0.0;
                        g.on_ground = true;
                        self.shake = self.shake.max(6.0);
                        sfx.push("sphinx_land");
                    }
                }
                g.stun -= 1;
                if g.stun <= 0 && g.on_ground {
                    g.stun = 0;
                    g.state = 4;
                    g.state_timer = 0;
                    // It leaps out toward you
                    let out = if px < (pit_x0 + pit_x1) * 0.5 { pit_x0 - g.w - 20.0 } else { pit_x1 + 20.0 };
                    let out = out.clamp(lo, hi);
                    g.vy = -11.5;
                    // About 40 frames until it is back up at floor level
                    g.vx = ((out - g.x) / 39.0).clamp(-6.0, 6.0);
                    g.on_ground = false;
                    sfx.push("sphinx_roar");
                }
            }
            _ => {
                g.state = 0;
                g.state_timer = 0;
            }
        }
        let (fx, fy) = (g.x + g.w * 0.5, g.y + g.h);
        self.guardian = Some(g);
        if crash {
            self.sphinx_crash(events);
        }
        if landed && ph == 1 {
            // In its fury every landing flings sand both ways
            for d in [-1.0f32, 1.0] {
                self.spawn_enemy_shot(ProjectileKind::SandClump, fx + d * 30.0, fy - 16.0, d * 4.2, -6.0, paint::NONE);
            }
            sfx.push("sphinx_sand");
        }
        for s in sfx {
            events.push(RealmEvent::Sfx(s));
        }
    }

    pub(super) fn update_temple(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Temple {
            return;
        }
        if self.rewind_cool > 0 {
            self.rewind_cool -= 1;
        }
        if self.age_cool > 0 {
            self.age_cool -= 1;
        }
        self.update_fossils();
        self.update_sphinx(events);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const TEMPLE_LEVEL: usize = 23;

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

    fn temple() -> RealmWorld {
        let mut w = build_realm_world(TEMPLE_LEVEL);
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

    /// Uses the hourglass once (X rewinds, Y ages)
    fn hourglass(w: &mut RealmWorld, older: bool) {
        w.rewind_cool = 0;
        w.age_cool = 0;
        w.player.invuln = 600;
        press(w, if older { y_btn() } else { x_btn() });
        idle(w, 2);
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

    fn foot(w: &RealmWorld) -> i32 {
        ((w.player.y + w.player.h) / TS).round() as i32
    }

    /// Revives critter `idx` with its feet on (c, foot)
    fn revive(w: &mut RealmWorld, idx: usize, c: f32, foot: i32) {
        let e = &mut w.enemies[idx];
        e.alive = true;
        e.hp = e.max_hp;
        e.respawn_timer = 0;
        e.state = 0;
        e.timer = -10_000;
        e.hurt_timer = 0;
        e.x = c * TS - e.w * 0.5;
        e.y = foot as f32 * TS - e.h;
        e.home_x = e.x;
        e.home_y = e.y;
        e.vx = 0.0;
        e.vy = 0.0;
    }

    fn first(w: &RealmWorld, k: EnemyKind) -> usize {
        w.enemies.iter().position(|e| e.kind == k && !e.arena).unwrap()
    }

    #[test]
    fn the_map_has_its_pieces() {
        let w = temple();
        assert_eq!(w.realm, RealmId::Temple);
        assert!(count(&w, tile::RUIN) >= 20, "ruins: {}", count(&w, tile::RUIN));
        assert!(count(&w, tile::RUBBLE) >= 40);
        assert!(count(&w, tile::ROTTEN) >= 18);
        assert_eq!(count(&w, tile::PLANKS) as i32, PIT_R - PIT_L + 1);
        assert!(count(&w, tile::SAPLING) >= 7);
        assert!(w.shrines.len() >= 6 && w.fragments.len() == 6 && w.chests.len() >= 8);
        assert!(w.secrets.len() >= 3);
        for (k, n) in [(EnemyKind::SunScarab, 6), (EnemyKind::DustMummy, 5), (EnemyKind::GlyphHawk, 5)] {
            assert!(w.enemies.iter().filter(|e| e.kind == k && !e.arena).count() >= n, "{:?}", k);
        }
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.kind, GuardianKind::EonSphinx);
        assert!(w.gong_x > 0.0);
    }

    #[test]
    fn rewinding_the_rubble_rebuilds_the_stairs_up_the_cliff() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 50.5, 74, 1.0);
        assert_eq!(w.hourglass_aim(false), Aim::Cell(51, 73));
        hourglass(&mut w, false);
        assert_eq!(w.tile_at(51, 72), tile::RUIN);
        assert_eq!(w.tile_at(55, 68), tile::RUIN, "the whole staircase stood up");
        assert_eq!(count(&w, tile::RUBBLE) > 0, true, "other rubble is untouched");
        assert_eq!(w.time_rewinds, 1);
        // Up the steps and onto the plateau
        for _ in 0..4 {
            let mut i = RealmInput { right: true, jump: true, ..Default::default() };
            for k in 0..40 {
                i.jump = k < 14;
                w.player.invuln = 600;
                w.step(i, 760.0, 360.0);
            }
        }
        walk(&mut w, true, 30);
        assert!(w.pcx() > 57.0 * TS, "on the plateau: {}", w.pcx() / TS);
        assert_eq!(foot(&w), 66);
        // Ageing it crumbles it all again
        put(&mut w, 50.5, 74, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.tile_at(53, 71), tile::RUBBLE);
        assert_eq!(w.time_ages, 1);
    }

    #[test]
    fn you_cant_rebuild_a_wall_around_yourself() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 53.5, 74, -1.0);
        hourglass(&mut w, false);
        assert_eq!(w.tile_at(53, 73), tile::RUBBLE, "refused while you stand in it");
        assert_eq!(w.time_rewinds, 0);
    }

    #[test]
    fn ageing_the_sealed_door_opens_the_temple() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 76.5, 66, 1.0);
        assert_eq!(w.hourglass_aim(true), Aim::Cell(78, 65));
        assert_eq!(w.hourglass_aim(false), Aim::Done(78, 65));
        hourglass(&mut w, true);
        assert!((61..=65).all(|r| w.tile_at(78, r) == tile::RUBBLE && w.tile_at(79, r) == tile::RUBBLE));
        walk(&mut w, true, 60);
        assert!(w.pcx() > 81.0 * TS, "inside: {}", w.pcx() / TS);
    }

    #[test]
    fn the_rotten_bridge_is_mended_and_rots_again() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 108.5, 66, 1.0);
        hourglass(&mut w, false);
        assert!((110..=120).all(|c| w.tile_at(c, 66) == tile::PLANKS));
        walk(&mut w, true, 150);
        assert!(w.pcx() > 121.0 * TS, "across: {}", w.pcx() / TS);
        assert_eq!(foot(&w), 66);
        // Standing on it and ageing it, it rots and you fall
        put(&mut w, 113.5, 66, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.tile_at(115, 66), tile::ROTTEN);
        idle(&mut w, 20);
        assert!(foot(&w) > 66, "fell through");
    }

    #[test]
    fn a_sapling_grows_into_a_tree_and_an_ancient_tree() {
        let mut w = temple();
        no_enemies(&mut w);
        // The plateau sapling up to the Sun Pillar
        put(&mut w, 68.5, 66, 1.0);
        assert_eq!(w.hourglass_aim(true), Aim::Cell(68, 65));
        hourglass(&mut w, true);
        assert_eq!(w.tree_at(68, 65), Some((68, 65, 1)));
        assert_eq!(w.tile_at(68, 63), tile::CROWN);
        assert_eq!(w.tile_at(67, 63), tile::CROWN);
        // Hop on the crown and age it again: it lifts you up
        put(&mut w, 68.5, 63, 1.0);
        assert!(w.player.on_ground);
        assert_eq!(w.hourglass_aim(true), Aim::Cell(68, 63));
        hourglass(&mut w, true);
        assert_eq!(w.tree_at(68, 65), Some((68, 65, 2)));
        assert_eq!(w.tile_at(68, 60), tile::CROWN);
        assert_eq!(w.tile_at(68, 63), tile::TRUNK);
        assert_eq!(foot(&w), 60, "it lifted you");
        assert_eq!(w.ancient_trees, 1);
        assert_eq!(w.hourglass_aim(true), Aim::Done(68, 60), "as old as it gets");
        // From the crown you jump onto the Sun Pillar
        let mut i = RealmInput { right: true, jump: true, ..Default::default() };
        for k in 0..50 {
            i.jump = k < 16;
            w.player.invuln = 600;
            w.step(i, 760.0, 360.0);
        }
        idle(&mut w, 20);
        assert_eq!(foot(&w), 57, "on the pillar at {}", w.pcx() / TS);
        // Rewinding shrinks it back, a step at a time
        put(&mut w, 66.5, 66, 1.0);
        hourglass(&mut w, false);
        assert_eq!(w.tree_at(68, 65), Some((68, 65, 1)));
        hourglass(&mut w, false);
        assert_eq!(w.tile_at(68, 65), tile::SAPLING);
        assert_eq!(w.tile_at(68, 63), tile::AIR);
    }

    #[test]
    fn the_old_floor_drops_you_into_the_archive_and_a_tree_takes_you_back() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 188.5, 66, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.tile_at(190, 66), tile::RUBBLE);
        assert_eq!(w.tile_at(193, 67), tile::RUBBLE);
        walk(&mut w, true, 30);
        idle(&mut w, 40);
        assert_eq!(foot(&w), 74, "down in the archive");
        // The sapling below the hole grows back up to it
        put(&mut w, 191.5, 74, 1.0);
        hourglass(&mut w, true);
        put(&mut w, 191.5, 71, 1.0);
        hourglass(&mut w, true);
        assert_eq!(foot(&w), 68);
        let mut i = RealmInput { right: true, jump: true, ..Default::default() };
        for k in 0..50 {
            i.jump = k < 16;
            i.right = k > 6;
            w.player.invuln = 600;
            w.step(i, 760.0, 360.0);
        }
        idle(&mut w, 20);
        assert_eq!(foot(&w), 66, "back in the corridor at {}", w.pcx() / TS);
    }

    #[test]
    fn critters_turn_young_and_old() {
        let mut w = temple();
        no_enemies(&mut w);
        // A scarab: young it's a harmless egg
        let s = first(&w, EnemyKind::SunScarab);
        revive(&mut w, s, 64.5, 66);
        put(&mut w, 62.0, 66, 1.0);
        assert_eq!(w.hourglass_aim(false), Aim::Critter(s));
        hourglass(&mut w, false);
        assert_eq!(w.enemies[s].state, YOUNG);
        let hp = w.player.hp;
        w.player.invuln = 0;
        put(&mut w, 64.5, 66, 1.0);
        w.player.invuln = 0;
        idle(&mut w, 10);
        assert_eq!(w.player.hp, hp, "an egg doesn't hurt");
        assert!(w.enemies[s].alive);
        // Aged twice: grown up, then a fossil you stand on
        put(&mut w, 62.0, 66, 1.0);
        hourglass(&mut w, true);
        assert!(w.enemies[s].state != YOUNG && w.enemies[s].state != OLD, "grown up");
        revive(&mut w, s, 64.5, 66);
        hourglass(&mut w, true);
        assert_eq!(w.enemies[s].state, OLD);
        assert_eq!(w.tile_at(64, 65), tile::FOSSIL);
        put(&mut w, 64.5, 65, 1.0);
        idle(&mut w, 10);
        assert!(w.player.on_ground && foot(&w) == 65, "standing on the fossil");
        // Time catches up with it
        idle(&mut w, CRITTER_TIME as usize);
        assert_eq!(w.tile_at(64, 65), tile::AIR);
        assert_ne!(w.enemies[s].state, OLD);
        // A mummy crumbles to dust
        let m = first(&w, EnemyKind::DustMummy);
        revive(&mut w, m, 64.5, 66);
        put(&mut w, 62.0, 66, 1.0);
        hourglass(&mut w, true);
        assert!(!w.enemies[m].alive, "dust to dust");
        // A hawk: too old to fly, then dust
        let h = first(&w, EnemyKind::GlyphHawk);
        revive(&mut w, h, 64.5, 66);
        put(&mut w, 62.0, 66, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.enemies[h].state, OLD);
        idle(&mut w, 20);
        assert!(w.enemies[h].on_ground, "it dropped to the ground");
        put(&mut w, 62.0, 66, 1.0);
        hourglass(&mut w, true);
        assert!(!w.enemies[h].alive);
        assert!(w.critters_aged >= 5);
    }

    #[test]
    fn a_wall_hides_a_critter_behind_it() {
        let mut w = temple();
        no_enemies(&mut w);
        let s = first(&w, EnemyKind::SunScarab);
        revive(&mut w, s, 81.5, 66);
        put(&mut w, 76.5, 66, 1.0);
        assert_eq!(w.hourglass_aim(true), Aim::Cell(78, 65), "the wall comes first");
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

    /// Puts the Sphinx on the bridge and rots it from the west edge
    fn drop_in_pit(w: &mut RealmWorld) {
        for _ in 0..3 {
            if w.tile_at(PIT_L, ARENA_FLOOR) != tile::PLANKS {
                put(w, (PIT_L - 2) as f32 + 0.5, ARENA_FLOOR, 1.0);
                hourglass(w, false);
            }
            {
                let g = w.guardian.as_mut().unwrap();
                g.x = (PIT_L + PIT_R + 1) as f32 * 0.5 * TS - g.w * 0.5;
                g.y = ARENA_FLOOR as f32 * TS - g.h;
                g.state = 0;
                g.state_timer = 0;
                g.vy = 0.0;
                g.on_ground = true;
            }
            put(w, (PIT_L - 2) as f32 + 0.5, ARENA_FLOOR, 1.0);
            {
                let g = w.guardian.as_mut().unwrap();
                g.x = (PIT_L + PIT_R + 1) as f32 * 0.5 * TS - g.w * 0.5;
                g.state = 0;
                g.state_timer = 0;
            }
            hourglass(w, true);
            if w.guardian.as_ref().unwrap().state == 3 {
                return;
            }
        }
    }

    #[test]
    fn time_cant_touch_the_sphinx_but_its_bridge_can() {
        let mut w = temple();
        wake(&mut w);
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
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp, "a stomp does nothing");
        drop_in_pit(&mut w);
        let g = w.guardian.as_ref().unwrap();
        assert_eq!(g.state, 3, "crashed");
        assert!(g.stun > 0);
        assert_eq!(w.sphinx_falls, 1);
        idle(&mut w, 30);
        let g = w.guardian.as_ref().unwrap();
        assert!((g.y + g.h - PIT_FLOOR as f32 * TS).abs() < 1.0, "down in the pit");
        // The bridge can't be mended over it
        put(&mut w, (PIT_L - 2) as f32 + 0.5, ARENA_FLOOR, 1.0);
        hourglass(&mut w, false);
        assert_eq!(w.tile_at(PIT_L, ARENA_FLOOR), tile::ROTTEN);
        // It climbs out later
        idle(&mut w, SPHINX_STUN[0] as usize + 90);
        let g = w.guardian.as_ref().unwrap();
        assert_ne!(g.state, 3);
        assert!(g.y + g.h <= ARENA_FLOOR as f32 * TS + 1.0, "out of the pit");
    }

    #[test]
    fn the_sphinx_can_be_beaten() {
        let mut w = temple();
        wake(&mut w);
        for round in 0..16 {
            if w.guardian.as_ref().unwrap().defeated {
                break;
            }
            drop_in_pit(&mut w);
            idle(&mut w, 30);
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
            // Let it climb out
            for _ in 0..400 {
                let g = w.guardian.as_ref().unwrap();
                if g.defeated || g.state != 3 {
                    break;
                }
                idle(&mut w, 1);
            }
            idle(&mut w, 60);
            assert!(round < 15, "the Sphinx should have fallen");
        }
        assert!(w.guardian.as_ref().unwrap().defeated, "beaten");
        assert!(w.sphinx_falls >= 2);
    }

    #[test]
    fn the_sphinx_pounces_over_the_pit_and_flings_sand_in_its_fury() {
        let mut w = temple();
        wake(&mut w);
        // With the bridge rotten it never lands in the pit by itself
        put(&mut w, (PIT_L - 2) as f32 + 0.5, ARENA_FLOOR, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.tile_at(PIT_L, ARENA_FLOOR), tile::ROTTEN);
        let mut crossed = false;
        for _ in 0..600 {
            w.player.x = 228.5 * TS - w.player.w * 0.5;
            w.player.y = ARENA_FLOOR as f32 * TS - w.player.h;
            w.player.invuln = 600;
            idle(&mut w, 1);
            let g = w.guardian.as_ref().unwrap();
            assert_ne!(g.state, 3, "it didn't jump into the pit");
            if g.x + g.w * 0.5 < PIT_L as f32 * TS {
                crossed = true;
                break;
            }
        }
        assert!(crossed, "it pounced over the pit");
        // In its fury every landing flings sand
        let mut w = temple();
        wake(&mut w);
        w.guardian.as_mut().unwrap().phase = 2;
        let mut sand = false;
        for _ in 0..500 {
            w.player.x = 250.5 * TS - w.player.w * 0.5;
            w.player.y = ARENA_FLOOR as f32 * TS - w.player.h;
            w.player.invuln = 600;
            idle(&mut w, 1);
            sand |= w.projectiles.iter().any(|p| p.kind == ProjectileKind::SandClump);
            if sand {
                break;
            }
        }
        assert!(sand, "sand in its fury");
    }

    #[test]
    fn travel_save_and_old_saves() {
        let mut w = temple();
        no_enemies(&mut w);
        put(&mut w, 76.5, 66, 1.0);
        hourglass(&mut w, true);
        put(&mut w, 108.5, 66, 1.0);
        hourglass(&mut w, false);
        put(&mut w, 68.5, 66, 1.0);
        hourglass(&mut w, true);
        // A fossil is never saved
        let s = first(&w, EnemyKind::SunScarab);
        revive(&mut w, s, 64.5, 66);
        put(&mut w, 62.0, 66, 1.0);
        hourglass(&mut w, true);
        assert_eq!(w.tile_at(64, 65), tile::FOSSIL);
        w.sphinx_falls = 2;
        w.ancient_trees = 3;
        let (rw, ag, cr) = (w.time_rewinds, w.time_ages, w.critters_aged);
        assert!(rw == 1 && ag >= 3 && cr >= 1);
        let save = w.to_save_string();
        let mut w2 = build_realm_world(TEMPLE_LEVEL);
        assert!(w2.apply_save(&save));
        assert_eq!(
            (w2.time_rewinds, w2.time_ages, w2.ancient_trees, w2.critters_aged, w2.sphinx_falls),
            (rw, ag, 3, cr, 2)
        );
        assert_eq!(w2.tile_at(78, 63), tile::RUBBLE);
        assert_eq!(w2.tile_at(115, 66), tile::PLANKS);
        assert_eq!(w2.tree_at(68, 65), Some((68, 65, 1)));
        assert_eq!(w2.tile_at(64, 65), tile::AIR, "no fossil in the save");
        // An old save (without the new key) loads with the counters at zero
        let old: String = save.split('\n').filter(|l| !l.starts_with("templo=")).collect::<Vec<_>>().join("\n");
        let mut w3 = build_realm_world(TEMPLE_LEVEL);
        assert!(w3.apply_save(&old));
        assert_eq!((w3.time_rewinds, w3.time_ages), (0, 0));
        assert_eq!(w3.tile_at(115, 66), tile::PLANKS);
    }
}
