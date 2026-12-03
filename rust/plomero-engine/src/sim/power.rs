// ============================================================================
// Mejoras para todos los reinos (3.6):
//  - ESTRELLA PRISMA: flota sobre dos santuarios de cada reino. Al tomarla eres
//    invencible unos segundos y arrollas a cualquier enemigo que toques.
//  - ENEMIGOS DORADOS: uno de cada siete enemigos brilla en oro, aguanta un
//    golpe más y al caer suelta +10 orbes.
// ============================================================================

use crate::types::*;

/// Duración de la Estrella Prisma (10 s a 60 fps)
pub const STAR_TIME: i32 = 600;
/// Orbes extra al derrotar a un enemigo dorado
pub const GOLDEN_ORBS: i32 = 10;

const STAR_COLORS: [u8; 6] = [fxc::RED, fxc::ORANGE, fxc::YELLOW, fxc::GREEN, fxc::SKY, fxc::MAGENTA];

impl RealmWorld {
    pub fn star_active(&self) -> bool {
        self.player.star_timer > 0
    }

    /// Recogió una Estrella Prisma.
    pub(super) fn collect_star(&mut self, events: &mut Vec<RealmEvent>, x: f32, y: f32) {
        let first = self.player.star_timer == 0 && self.star_kills == 0;
        self.player.star_timer = STAR_TIME;
        self.score += 1000;
        self.text(x, y - 14.0, "¡ESTRELLA PRISMA!", fxc::YELLOW);
        for (i, &c) in STAR_COLORS.iter().enumerate() {
            self.fx(fxk::SPARKLE, x + (i as f32 - 2.5) * 6.0, y, c, 4);
        }
        self.fx(fxk::RING, x, y, fxc::YELLOW, 18);
        events.extend([RealmEvent::Sfx("power_star"), RealmEvent::Haptic("success")]);
        if first {
            self.show_hint(
                "¡ESTRELLA PRISMA! Eres invencible unos segundos: arrolla a los enemigos",
                240,
            );
        }
    }

    /// Cuenta atrás de la estrella con su estela de colores.
    pub(super) fn update_star(&mut self) {
        if self.player.star_timer <= 0 {
            return;
        }
        self.player.star_timer -= 1;
        if self.frame % 5 == 0 {
            let c = STAR_COLORS[(self.frame / 5) as usize % STAR_COLORS.len()];
            let (x, y) = (self.pcx(), self.pcy());
            self.fx(fxk::SPARKLE, x, y, c, 1);
        }
        if self.player.star_timer == 0 {
            // Al apagarse deja un respiro para no recibir daño al instante
            self.player.invuln = self.player.invuln.max(45);
        }
    }

    /// El jugador con estrella tocó al enemigo idx: lo arrolla.
    pub(super) fn star_hit(&mut self, events: &mut Vec<RealmEvent>, idx: usize) {
        let e = &self.enemies[idx];
        let dir = if e.x + e.w * 0.5 >= self.pcx() { 1.0 } else { -1.0 };
        self.damage_enemy(events, idx, 99, dir);
        if !self.enemies[idx].alive {
            self.star_kills += 1;
            events.push(RealmEvent::Haptic("light"));
        }
    }

    /// Recompensa extra al derrotar a un enemigo dorado.
    pub(super) fn golden_reward(&mut self, events: &mut Vec<RealmEvent>, x: f32, y: f32) {
        self.golden_kills += 1;
        self.orbs += GOLDEN_ORBS;
        self.score += 1000;
        self.text(x, y - 26.0, "¡DORADO! +10", fxc::GOLD);
        self.fx(fxk::SPARKLE, x, y, fxc::GOLD, 18);
        self.fx(fxk::RING, x, y, fxc::YELLOW, 12);
        events.push(RealmEvent::Sfx("treasure"));
        if self.golden_kills == 1 {
            self.show_hint("¡Un enemigo DORADO! Búscalos en cada reino: sueltan +10 orbes", 220);
        }
    }
}
