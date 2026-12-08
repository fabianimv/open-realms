// ============================================================================
// Desafío de Combate (3.7), uno en cada reino:
//  - Junto al tótem de combate pulsa ▲ para empezar.
//  - Llegan 3 oleadas de enemigos del reino (3, 4 y 5); la última trae uno
//    dorado. Hay que vencerlas antes de que se acabe el tiempo y sin salir de
//    la arena.
//  - La primera victoria da +30 orbes, vida llena y 5000 puntos; repetirlo
//    da +10 orbes.
// ============================================================================

use crate::gen::BRAWL_SLOTS;
use crate::types::*;

pub const BRAWL_WAVES: u8 = 3;
/// Tiempo para las 3 oleadas (75 s)
pub const BRAWL_TIME: i32 = 75 * 60;
const WAVE_PAUSE: i32 = 70;
const BRAWL_COOLDOWN: i32 = 600;
const FAIL_COOLDOWN: i32 = 120;
/// Columnas de aparición (relativas al tótem), lejos del centro donde estás
const SPAWN_OFFSETS: [i32; BRAWL_SLOTS] = [-6, 6, -3, 3, 7];

impl RealmWorld {
    /// Enemigos de la oleada `wave` (1..=3)
    pub fn brawl_wave_size(wave: u8) -> usize {
        (2 + wave as usize).min(BRAWL_SLOTS)
    }

    fn near_brawl(&self) -> Option<usize> {
        let (px, foot) = (self.pcx(), self.player.y + self.player.h);
        self.brawls
            .iter()
            .position(|b| (px - b.x).abs() < 34.0 && (foot - b.y).abs() < 24.0)
    }

    pub(super) fn update_brawls(&mut self, events: &mut Vec<RealmEvent>, up_pressed: bool) {
        for b in &mut self.brawls {
            if b.cooldown > 0 {
                b.cooldown -= 1;
            }
        }
        let Some(bi) = self.active_brawl else {
            if up_pressed
                && self.active_trial.is_none()
                && self.player.death_timer <= 0
                && !self.player.climbing
            {
                if let Some(bi) = self.near_brawl() {
                    if self.brawls[bi].cooldown == 0 {
                        self.start_brawl(events, bi);
                    }
                }
            }
            return;
        };

        // Fuera de la arena, sin vida o sin tiempo: el desafío se pierde
        let b = &self.brawls[bi];
        let (bx, by) = (b.x, b.y);
        let out = (self.pcx() - bx).abs() > 18.0 * TS || (self.pcy() - by).abs() > 12.0 * TS;
        if self.player.death_timer > 0 || out || b.timer <= 0 {
            let msg = if b.timer <= 0 {
                "¡Se acabó el tiempo! Vuelve al tótem y pulsa ▲ para reintentar"
            } else if out {
                "Saliste de la arena: el desafío se canceló"
            } else {
                "¡Caíste en combate! Vuelve al tótem para la revancha"
            };
            self.end_brawl(bi, FAIL_COOLDOWN);
            self.show_hint(msg, 220);
            events.extend([RealmEvent::Sfx("goal_locked"), RealmEvent::Haptic("error")]);
            return;
        }

        let b = &mut self.brawls[bi];
        if b.pause > 0 {
            b.pause -= 1;
            if b.pause == 0 {
                self.spawn_wave(events, bi);
            }
            return;
        }
        b.timer -= 1;
        let tick = b.timer > 0 && b.timer <= 600 && b.timer % 60 == 0;
        let left = self.brawl_left(bi);
        if left > 0 {
            if tick {
                events.push(RealmEvent::Sfx("clock"));
            }
            return;
        }
        let b = &mut self.brawls[bi];
        if b.wave < BRAWL_WAVES {
            b.wave += 1;
            b.pause = WAVE_PAUSE;
            let msg = format!("OLEADA {}/{}", b.wave, BRAWL_WAVES);
            let (x, y) = (b.x, b.y - 72.0);
            self.text(x, y, &msg, fxc::ORANGE);
            events.push(RealmEvent::Sfx("combo"));
        } else {
            self.win_brawl(events, bi);
        }
    }

    /// Enemigos de la oleada actual que siguen en pie.
    pub fn brawl_left(&self, bi: usize) -> i32 {
        self.brawls[bi]
            .enemies
            .iter()
            .filter(|&&i| self.enemies[i].alive)
            .count() as i32
    }

    fn start_brawl(&mut self, events: &mut Vec<RealmEvent>, bi: usize) {
        let b = &mut self.brawls[bi];
        b.running = true;
        b.wave = 1;
        b.timer = BRAWL_TIME;
        b.pause = 0;
        let name = b.name;
        self.active_brawl = Some(bi);
        self.show_hint(
            &format!(
                "¡{}! Vence {} oleadas en {} s sin salir de la arena",
                name,
                BRAWL_WAVES,
                BRAWL_TIME / 60
            ),
            260,
        );
        self.spawn_wave(events, bi);
    }

    fn spawn_wave(&mut self, events: &mut Vec<RealmEvent>, bi: usize) {
        let b = &self.brawls[bi];
        let wave = b.wave;
        let n = Self::brawl_wave_size(wave);
        let (c, foot_row) = (b.c, b.foot_row);
        let kinds = b.kinds.clone();
        let slots = b.enemies.clone();
        for (k, &idx) in slots.iter().enumerate().take(n) {
            let kind = kinds[(k + wave as usize - 1) % kinds.len()];
            let (ew, eh, base_hp) = kind.stats();
            let golden = wave == BRAWL_WAVES && k == n - 1;
            let hp = if golden { base_hp + 1 } else { base_hp };
            let col = c + SPAWN_OFFSETS[k];
            let foot = if kind.is_flyer() { foot_row - 4 } else { foot_row };
            let x = col as f32 * TS + TS * 0.5 - ew * 0.5;
            let y = foot as f32 * TS - eh;
            let e = &mut self.enemies[idx];
            e.kind = kind;
            e.w = ew;
            e.h = eh;
            e.x = x;
            e.y = y;
            e.home_x = x;
            e.home_y = y;
            e.vx = 0.0;
            e.vy = 0.0;
            e.hp = hp;
            e.max_hp = hp;
            e.alive = true;
            e.dir = if col < c { 1.0 } else { -1.0 };
            e.tick = (k * 13) as u32;
            e.hurt_timer = 0;
            e.state = 0;
            e.timer = 40;
            e.on_ground = false;
            e.respawn_timer = 0;
            e.golden = golden;
            let (fx_x, fx_y) = (x + ew * 0.5, y + eh * 0.5);
            self.fx(fxk::RING, fx_x, fx_y, fxc::ORANGE, 12);
            self.fx(fxk::DUST, fx_x, y + eh, fxc::WHITE, 6);
        }
        events.extend([RealmEvent::Sfx("arena_wave"), RealmEvent::Haptic("medium")]);
    }

    /// Termina el desafío y retira a los enemigos que queden.
    fn end_brawl(&mut self, bi: usize, cooldown: i32) {
        let slots = self.brawls[bi].enemies.clone();
        for idx in slots {
            if self.enemies[idx].alive {
                let e = &self.enemies[idx];
                let (x, y) = (e.x + e.w * 0.5, e.y + e.h * 0.5);
                self.fx(fxk::DUST, x, y, fxc::WHITE, 6);
            }
            self.enemies[idx].alive = false;
            self.enemies[idx].golden = false;
        }
        let b = &mut self.brawls[bi];
        b.running = false;
        b.wave = 0;
        b.pause = 0;
        b.cooldown = cooldown;
        self.active_brawl = None;
    }

    fn win_brawl(&mut self, events: &mut Vec<RealmEvent>, bi: usize) {
        self.end_brawl(bi, BRAWL_COOLDOWN);
        let b = &mut self.brawls[bi];
        b.wins += 1;
        let first = b.wins == 1;
        let (name, x, y) = (b.name, b.x, b.y - 60.0);
        let secs = b.timer / 60;
        self.brawl_wins += 1;
        if first {
            self.orbs += 30;
            self.score += 5000;
            self.player.hp = self.player.max_hp;
            self.text(x, y, "¡CAMPEÓN! +30", fxc::GOLD);
            self.show_hint(
                &format!("¡Superaste {} con {} s de sobra! +30 orbes y vida llena", name, secs),
                300,
            );
            events.extend([RealmEvent::Sfx("boss_defeat"), RealmEvent::Haptic("success")]);
        } else {
            self.orbs += 10;
            self.score += 1500;
            self.text(x, y, "¡OTRA VEZ! +10", fxc::YELLOW);
            self.show_hint(&format!("¡Desafío superado otra vez ({} s de sobra)! +10 orbes", secs), 220);
            events.extend([RealmEvent::Sfx("quest"), RealmEvent::Haptic("success")]);
        }
        self.fx(fxk::SPARKLE, x, y, fxc::GOLD, 30);
        self.fx(fxk::RING, x, y + 40.0, fxc::YELLOW, 20);
    }
}
