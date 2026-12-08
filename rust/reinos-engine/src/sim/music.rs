// ============================================================================
// R-6 Sinfonía Celeste: el reino que suena.
//  - Bloques del compás: rojos y azules se turnan cada compás (2 s a 120 bpm).
//    Nunca te atrapan: si estás dentro de uno que se enciende, espera a que salgas.
//  - X lanza una NOTA: daña enemigos y hace sonar las campanas.
//  - Y es el METRÓNOMO: adelanta el cambio de compás cuando tú quieras.
//  - Tambores que rebotan muy alto y un teclado gigante que toca notas.
//  - Las tres campanas del escenario sonando a la vez aturden al Maestro.
// ============================================================================

use crate::types::*;

/// Fotogramas por compás (4 tiempos a 120 bpm)
pub const BAR: i32 = 120;
const BEAT: i32 = 30;
const METRO_COOLDOWN: i32 = 40;
const DRUM_BOUNCE: f32 = -15.5;
const BELL_RING: i32 = 90;
const ARENA_BELL_RING: i32 = 360;
const MAESTRO_STUN: i32 = 260;
const PIANO_SFX: [&str; 8] = [
    "piano_0", "piano_1", "piano_2", "piano_3", "piano_4", "piano_5", "piano_6", "piano_7",
];

impl RealmWorld {
    pub(crate) fn player_overlaps_cell(&self, idx: usize) -> bool {
        let (c, r) = ((idx % self.cols) as f32, (idx / self.cols) as f32);
        let p = &self.player;
        p.x + p.w - 1.0 > c * TS && p.x + 1.0 < (c + 1.0) * TS && p.y + p.h - 1.0 > r * TS && p.y + 1.0 < (r + 1.0) * TS
    }

    fn beat_solid(&self, red: bool) -> bool {
        red == (self.beat_phase == 0)
    }

    fn near_beat_blocks(&self) -> bool {
        let pc = (self.pcx() / TS) as i32;
        let pr = (self.pcy() / TS) as i32;
        self.beat_cells.iter().any(|&(i, _)| {
            let (c, r) = ((i % self.cols) as i32, (i / self.cols) as i32);
            (c - pc).abs() < 24 && (r - pr).abs() < 14
        })
    }

    /// Cambia el compás: los rojos se apagan y los azules se encienden (o al revés).
    pub(crate) fn flip_beat(&mut self, events: &mut Vec<RealmEvent>, manual: bool) {
        self.beat_phase ^= 1;
        self.beat_pending.clear();
        let cells = self.beat_cells.clone();
        for (idx, red) in cells {
            let (c, r) = ((idx % self.cols) as i32, (idx / self.cols) as i32);
            let on = self.beat_solid(red);
            let t = match (red, on) {
                (true, true) => tile::BEAT_RED,
                (true, false) => tile::BEAT_RED_OFF,
                (false, true) => tile::BEAT_BLUE,
                (false, false) => tile::BEAT_BLUE_OFF,
            };
            if on && self.player_overlaps_cell(idx) {
                // No te encierra: se enciende cuando salgas
                self.beat_pending.push(idx);
                continue;
            }
            self.set_tile(c, r, t);
        }
        if manual {
            events.push(RealmEvent::Sfx("metronome"));
        } else if self.near_beat_blocks() {
            events.push(RealmEvent::Sfx("beat_flip"));
        }
    }

    /// Y: el metrónomo adelanta el cambio de compás.
    pub(super) fn metronome(&mut self, events: &mut Vec<RealmEvent>) {
        if self.metro_cool > 0 {
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        self.flip_beat(events, true);
        self.beat_timer = 0;
        self.metro_cool = METRO_COOLDOWN;
        self.metro_used += 1;
        let (x, y) = (self.pcx(), self.pcy());
        self.fx(fxk::RING, x, y, if self.beat_phase == 0 { fxc::RED } else { fxc::BLUE }, 16);
        events.push(RealmEvent::Haptic("light"));
        if self.metro_used == 1 {
            self.show_hint(
                "¡METRÓNOMO! Cambiaste el compás: rojos y azules se intercambian cuando tú quieras",
                260,
            );
        }
    }

    /// X: lanza una nota musical.
    pub(super) fn shoot_note(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput) {
        let f = self.player.facing;
        let (vx, vy) = if input.up {
            (f * 5.3, -5.3)
        } else if input.down && !self.player.on_ground {
            (f * 5.3, 5.3)
        } else {
            (f * 7.5, 0.0)
        };
        let id = self.next_id;
        self.next_id += 1;
        self.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Note,
            x: self.pcx() + f * 10.0,
            y: self.player.y + self.player.h * 0.4,
            vx,
            vy,
            color: (self.frame % 4) as u8,
            life: 56,
            max_life: 56,
            player_owned: true,
            radius: 6.0,
        });
        self.player.shooting = 10;
        events.extend([RealmEvent::Sfx("note"), RealmEvent::Haptic("tick")]);
    }

    /// Una nota golpeó la campana de la casilla (c, r).
    pub(crate) fn ring_bell(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32) {
        let Some(bi) = self.bells.iter().position(|b| b.c == c && b.r == r) else {
            return;
        };
        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 16.0);
        let arena = self.bells[bi].arena;
        self.bells[bi].lit = if arena { ARENA_BELL_RING } else { BELL_RING };
        self.fx(fxk::RING, x, y, fxc::GOLD, 18);
        events.push(RealmEvent::Sfx("bell"));
        if !self.bells[bi].rung {
            self.bells[bi].rung = true;
            if !arena {
                self.orbs += 5;
                self.score += 500;
                self.text(x, y - 18.0, "¡DING! +5", fxc::GOLD);
                let rung = self.bells.iter().filter(|b| !b.arena && b.rung).count();
                let total = self.bells.iter().filter(|b| !b.arena).count();
                if rung == total {
                    self.show_hint("¡Hiciste sonar todas las campanas del reino!", 220);
                    events.push(RealmEvent::Sfx("chord"));
                }
            }
        }
        if !arena {
            return;
        }
        // Acorde del escenario: las tres campanas sonando a la vez aturden al Maestro
        let all_lit = self.bells.iter().filter(|b| b.arena).all(|b| b.lit > 0);
        let ready = self
            .guardian
            .as_ref()
            .is_some_and(|g| g.active && !g.defeated && g.kind == GuardianKind::Maestro && g.stun == 0);
        if all_lit && ready {
            for b in self.bells.iter_mut().filter(|b| b.arena) {
                b.lit = 0;
            }
            if let Some(g) = self.guardian.as_mut() {
                g.stun = MAESTRO_STUN;
            }
            self.shake = self.shake.max(8.0);
            let (gx, gy) = self
                .guardian
                .as_ref()
                .map(|g| (g.x + g.w * 0.5, g.y))
                .unwrap_or((x, y));
            self.text(gx, gy - 14.0, "¡ACORDE PERFECTO!", fxc::GOLD);
            self.fx(fxk::SPARKLE, gx, gy + 20.0, fxc::GOLD, 24);
            events.extend([RealmEvent::Sfx("chord"), RealmEvent::Haptic("heavy")]);
        } else if ready {
            let n = self.bells.iter().filter(|b| b.arena && b.lit > 0).count();
            self.text(x, y - 18.0, if n == 1 { "1/3" } else { "2/3" }, fxc::GOLD);
        }
    }

    pub(super) fn update_symphony(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Music {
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

        // Compás: aviso en el último tiempo y cambio al final del compás
        self.beat_timer += 1;
        if self.beat_timer == BAR - BEAT && self.near_beat_blocks() {
            events.push(RealmEvent::Sfx("tick"));
        }
        if self.beat_timer >= BAR {
            self.beat_timer = 0;
            self.flip_beat(events, false);
        }
        // Bloques que esperan a que salgas para encenderse
        if !self.beat_pending.is_empty() {
            let pending = std::mem::take(&mut self.beat_pending);
            for idx in pending {
                if self.player_overlaps_cell(idx) {
                    self.beat_pending.push(idx);
                    continue;
                }
                let red = self.beat_cells.iter().find(|&&(i, _)| i == idx).is_some_and(|&(_, r)| r);
                let (c, r) = ((idx % self.cols) as i32, (idx / self.cols) as i32);
                self.set_tile(c, r, if red { tile::BEAT_RED } else { tile::BEAT_BLUE });
            }
        }

        // Tambores y teclado gigante
        let p = &self.player;
        let under = if p.on_ground && !p.climbing && !p.swimming {
            let c = ((p.x + p.w * 0.5) / TS).floor() as i32;
            let r = ((p.y + p.h + 2.0) / TS).floor() as i32;
            Some((c, r, self.tile_at(c, r)))
        } else {
            None
        };
        match under {
            Some((c, r, tile::DRUM)) if self.player.vy >= 0.0 => {
                let p = &mut self.player;
                p.vy = DRUM_BOUNCE;
                p.on_ground = false;
                p.slamming = false;
                self.piano_col = -1;
                let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS);
                self.fx(fxk::RING, x, y, fxc::RED, 14);
                self.fx(fxk::DUST, x, y, fxc::CREAM, 6);
                events.extend([RealmEvent::Sfx("drum"), RealmEvent::Haptic("medium")]);
            }
            Some((c, r, tile::PIANO)) => {
                if c != self.piano_col {
                    self.piano_col = c;
                    self.piano_notes += 1;
                    let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS - 6.0);
                    self.fx(fxk::SPARKLE, x, y, fxc::CREAM, 3);
                    events.push(RealmEvent::Sfx(PIANO_SFX[(c.rem_euclid(8)) as usize]));
                }
            }
            _ => self.piano_col = -1,
        }
    }

    /// Campanas del reino que ya sonaron / total (sin contar las del escenario).
    pub fn bells_rung(&self) -> (usize, usize) {
        let world = self.bells.iter().filter(|b| !b.arena);
        let total = world.clone().count();
        (world.filter(|b| b.rung).count(), total)
    }
}
