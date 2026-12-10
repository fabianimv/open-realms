// ============================================================================
// R-12 JARDÍN DEL GIGANTE: cambias de tamaño.
//  - X: te encoges (DIMINUTO) o vuelves a tu tamaño normal. Diminuto pasas
//    por las ratoneras y te paras sobre las hojas, pero saltas menos.
//  - Y: te haces GIGANTE por unos segundos. Gigante haces migas las galletas,
//    aplastas las zarzas y a los bichos, y frenas al Escarabajo Acorazado.
//  - Al crecer necesitas espacio: si no cabes, no creces (salvo galletas,
//    que el gigante rompe al crecer).
// ============================================================================

use crate::types::*;

use super::RealmEvent;

/// Tamaños del jugador: diminuto, normal y gigante (ancho, alto)
pub const TINY: (f32, f32) = (10.0, 14.0);
pub const NORMAL: (f32, f32) = (20.0, 28.0);
pub const GIANT: (f32, f32) = (40.0, 56.0);
/// Fotogramas que dura el gigante y enfriamiento antes de volver a crecer
pub const GIANT_FRAMES: i32 = 480;
pub const GIANT_COOL: i32 = 180;
/// El diminuto salta un poco menos (sube unas 2,5 casillas)
pub const TINY_JUMP: f32 = 0.9;
/// Escarabajo Acorazado: cuánto se aleja del centro de su claro y cuánto
/// queda panza arriba al voltearlo
pub const BEETLE_SWAY: f32 = 250.0;
pub const BEETLE_FLIP: i32 = 180;

pub fn size_dims(state: i8) -> (f32, f32) {
    match state {
        s if s < 0 => TINY,
        0 => NORMAL,
        _ => GIANT,
    }
}

pub fn jump_mul(state: i8) -> f32 {
    if state < 0 {
        TINY_JUMP
    } else {
        1.0
    }
}

impl RealmWorld {
    /// ¿La casilla `t` frena al jugador con su tamaño actual?
    pub fn player_blocks(&self, t: u8) -> bool {
        // R-23: a ghost drifts through haunted walls
        is_solid(t) && !(t == tile::RATONERA && self.size_state < 0) && !(t == tile::HAUNTED && self.ghost_timer > 0)
    }

    pub fn player_solid(&self, c: i32, r: i32) -> bool {
        self.player_blocks(self.tile_at(c, r))
    }

    /// Vuelve al tamaño normal sin animación (al viajar o despertar)
    pub fn reset_size(&mut self) {
        if self.size_state != 0 {
            let (w, h) = NORMAL;
            let (cx, feet) = (self.pcx(), self.player.y + self.player.h);
            self.player.x = cx - w * 0.5;
            self.player.y = feet - h;
            self.player.w = w;
            self.player.h = h;
            self.size_state = 0;
        }
        self.giant_timer = 0;
    }

    /// ¿Cabe una caja con el tamaño `target`? Devuelve las galletas que el
    /// gigante rompería al crecer, o `None` si no hay espacio.
    fn box_fits(&self, x: f32, y: f32, w: f32, h: f32, target: i8) -> Option<Vec<(i32, i32)>> {
        let c0 = ((x + 1.0) / TS).floor() as i32;
        let c1 = ((x + w - 1.0) / TS).floor() as i32;
        let r0 = ((y + 1.0) / TS).floor() as i32;
        let r1 = ((y + h - 1.0) / TS).floor() as i32;
        let mut cookies = Vec::new();
        for r in r0..=r1 {
            for c in c0..=c1 {
                let t = self.tile_at(c, r);
                if t == tile::GALLETA && target > 0 {
                    cookies.push((c, r));
                } else if is_solid(t) && !(t == tile::RATONERA && target < 0) {
                    return None;
                }
            }
        }
        Some(cookies)
    }

    fn break_cookie(&mut self, events: &mut Vec<RealmEvent>, c: i32, r: i32) {
        if self.tile_at(c, r) != tile::GALLETA {
            return;
        }
        self.set_tile(c, r, tile::AIR);
        self.cookies_broken += 1;
        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 16.0);
        self.fx(fxk::DEBRIS, x, y, fxc::BROWN, 8);
        self.fx(fxk::DUST, x, y, fxc::CREAM, 6);
        if !events.iter().any(|e| matches!(e, RealmEvent::Sfx("crunch"))) {
            events.push(RealmEvent::Sfx("crunch"));
        }
        self.shake = self.shake.max(3.0);
    }

    /// Cambia al tamaño `target` si hay espacio (prueba a correrse un poco a
    /// los lados). Los pies se quedan donde estaban.
    pub(crate) fn try_resize(&mut self, events: &mut Vec<RealmEvent>, target: i8) -> bool {
        let from = self.size_state;
        if target == from {
            return true;
        }
        let (w, h) = size_dims(target);
        let (cx, feet) = (self.pcx(), self.player.y + self.player.h);
        for off in [0.0, -6.0, 6.0, -12.0, 12.0, -18.0, 18.0, -24.0, 24.0] {
            let (x, y) = (cx - w * 0.5 + off, feet - h);
            let Some(cookies) = self.box_fits(x, y, w, h, target) else {
                continue;
            };
            for (c, r) in cookies {
                self.break_cookie(events, c, r);
            }
            let p = &mut self.player;
            p.x = x;
            p.y = y;
            p.w = w;
            p.h = h;
            self.size_state = target;
            let (px, py) = (self.pcx(), self.pcy());
            if target > 0 {
                self.giant_timer = GIANT_FRAMES;
                self.grows += 1;
                self.shake = self.shake.max(5.0);
                self.fx(fxk::RING, px, py, fxc::ORANGE, 20);
                self.fx(fxk::SPARKLE, px, py, fxc::YELLOW, 14);
                events.extend([RealmEvent::Sfx("grow"), RealmEvent::Haptic("heavy")]);
            } else if target < from {
                if target < 0 {
                    self.shrinks += 1;
                }
                if from > 0 {
                    self.giant_cool = GIANT_COOL;
                }
                self.giant_timer = 0;
                self.fx(fxk::SPARKLE, px, py, fxc::MINT, 10);
                events.extend([RealmEvent::Sfx("shrink"), RealmEvent::Haptic("light")]);
            } else {
                self.fx(fxk::SPARKLE, px, py, fxc::MINT, 10);
                events.extend([RealmEvent::Sfx("grow"), RealmEvent::Haptic("light")]);
            }
            return true;
        }
        let (px, py) = (self.pcx(), self.player.y);
        self.text(px, py - 10.0, "YOU DON'T FIT!", fxc::RED);
        self.show_hint("There's no room to grow here! Step out to a wider place", 160);
        events.push(RealmEvent::Sfx("bump"));
        false
    }

    /// X: diminuto ↔ normal (gigante → normal). Y: gigante (o volver a normal).
    pub(super) fn size_tool(&mut self, events: &mut Vec<RealmEvent>, big: bool) {
        if self.player.tool_cooldown > 0 {
            return;
        }
        self.player.tool_cooldown = 10;
        let target = if big {
            if self.size_state > 0 {
                0
            } else if self.giant_cool > 0 {
                let secs = (self.giant_cool + 59) / 60;
                self.show_hint(&format!("You're still recovering... GIANT in {} s", secs), 90);
                events.push(RealmEvent::Sfx("goal_locked"));
                return;
            } else {
                1
            }
        } else if self.size_state == 0 {
            -1
        } else {
            0
        };
        self.try_resize(events, target);
    }

    /// Siendo gigante: aplastas zarzas, rompes las galletas que tocas y, al
    /// caer pesado, las que pisas (y a los bichos de alrededor).
    fn giant_contact(&mut self, events: &mut Vec<RealmEvent>) {
        let p = &self.player;
        let (x0, x1, y0, y1) = (p.x - 3.0, p.x + p.w + 3.0, p.y - 3.0, p.y + p.h - 2.0);
        let heavy = p.on_ground && self.garden_fall > 7.0;
        let feet_r = ((p.y + p.h + 2.0) / TS).floor() as i32;
        let (fc0, fc1) = (((p.x + 2.0) / TS).floor() as i32, ((p.x + p.w - 2.0) / TS).floor() as i32);
        let c0 = (x0 / TS).floor() as i32;
        let c1 = (x1 / TS).floor() as i32;
        let r0 = (y0 / TS).floor() as i32;
        let r1 = (y1 / TS).floor() as i32;
        let mut trampled = 0;
        for r in r0..=r1 {
            for c in c0..=c1 {
                match self.tile_at(c, r) {
                    tile::GALLETA => self.break_cookie(events, c, r),
                    tile::ZARZA => {
                        self.set_tile(c, r, tile::AIR);
                        let (x, y) = (c as f32 * TS + 16.0, r as f32 * TS + 16.0);
                        self.fx(fxk::DEBRIS, x, y, fxc::GREEN, 6);
                        trampled += 1;
                    }
                    _ => {}
                }
            }
        }
        if heavy {
            for c in fc0..=fc1 {
                self.break_cookie(events, c, feet_r);
            }
            let (cx, fy) = (self.pcx(), self.player.y + self.player.h);
            self.shake = self.shake.max(7.0);
            self.fx(fxk::DUST, cx, fy, fxc::BROWN, 14);
            self.fx(fxk::RING, cx, fy, fxc::ORANGE, 12);
            events.extend([RealmEvent::Sfx("slam"), RealmEvent::Haptic("heavy")]);
            // El temblor aplasta a los bichos que andan cerca de tus pies
            for idx in 0..self.enemies.len() {
                let e = &self.enemies[idx];
                if !e.alive || e.kind.is_flyer() {
                    continue;
                }
                let (ex, ey) = (e.x + e.w * 0.5, e.y + e.h);
                if (ex - cx).abs() < 80.0 && (ey - fy).abs() < 20.0 {
                    self.giant_crush(events, idx);
                }
            }
        }
        if trampled > 0 {
            self.giant_crushes += trampled;
            if !events.iter().any(|e| matches!(e, RealmEvent::Sfx("trample"))) {
                events.push(RealmEvent::Sfx("trample"));
            }
        }
    }

    /// El gigante arrolla a un enemigo al tocarlo (como con la Estrella)
    pub(super) fn giant_crush(&mut self, events: &mut Vec<RealmEvent>, idx: usize) {
        let e = &self.enemies[idx];
        if !e.alive {
            return;
        }
        let dir = if e.x + e.w * 0.5 >= self.pcx() { 1.0 } else { -1.0 };
        self.damage_enemy(events, idx, 99, dir);
        if !self.enemies[idx].alive {
            self.giant_crushes += 1;
            events.push(RealmEvent::Haptic("light"));
        }
    }

    /// El gigante voltea al Escarabajo Acorazado: queda panza arriba
    pub(super) fn flip_beetle(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        g.stun = BEETLE_FLIP;
        g.state = 4;
        g.state_timer = 0;
        g.vy = -6.0;
        g.vx = 0.0;
        let (x, y) = (g.x + g.w * 0.5, g.y + g.h * 0.5);
        self.shake = self.shake.max(8.0);
        self.fx(fxk::BURST, x, y, fxc::ORANGE, 16);
        self.fx(fxk::RING, x, y, fxc::YELLOW, 14);
        self.text(x, y - 30.0, "FLIPPED!", fxc::YELLOW);
        events.extend([RealmEvent::Sfx("beetle_flip"), RealmEvent::Haptic("heavy")]);
        self.show_hint("Belly up! Stomp it now, at any size", 200);
    }

    /// Las zarzas pinchan al que no es gigante
    fn bramble_sting(&mut self, events: &mut Vec<RealmEvent>) {
        let p = &self.player;
        let c0 = ((p.x + 3.0) / TS).floor() as i32;
        let c1 = ((p.x + p.w - 3.0) / TS).floor() as i32;
        let r0 = ((p.y + 3.0) / TS).floor() as i32;
        let r1 = ((p.y + p.h - 3.0) / TS).floor() as i32;
        let mut hit: Option<f32> = None;
        'outer: for r in r0..=r1 {
            for c in c0..=c1 {
                if self.tile_at(c, r) == tile::ZARZA {
                    hit = Some(c as f32 * TS + 16.0);
                    break 'outer;
                }
            }
        }
        if let Some(sx) = hit {
            if self.player.invuln == 0 && self.player.star_timer == 0 {
                let (x, y) = (self.pcx(), self.pcy());
                self.fx(fxk::DEBRIS, x, y, fxc::GREEN, 4);
                self.hurt_player(events, sx);
                if self.garden_hint_cool == 0 {
                    self.garden_hint_cool = 600;
                    self.show_hint(
                        "Brambles! Cross them over the leaves while TINY (X) or crush them while GIANT (Y)",
                        260,
                    );
                }
            }
        }
    }

    /// Pistas al chocar con una ratonera o una galleta
    fn garden_hints(&mut self) {
        if self.garden_hint_cool > 0 || self.hint_timer > 0 {
            return;
        }
        let p = &self.player;
        let t0 = ((p.y + 3.0) / TS).floor() as i32;
        let b0 = ((p.y + p.h - 3.0) / TS).floor() as i32;
        let lc = ((p.x - 3.0) / TS).floor() as i32;
        let rc = ((p.x + p.w + 3.0) / TS).floor() as i32;
        let near = |t: u8| (t0..=b0).any(|r| self.tile_at(lc, r) == t || self.tile_at(rc, r) == t);
        if self.size_state >= 0 && near(tile::RATONERA) {
            self.garden_hint_cool = 900;
            self.show_hint("A mouse hole: only someone TINY gets through • X to shrink", 240);
        } else if self.size_state <= 0 && near(tile::GALLETA) {
            self.garden_hint_cool = 900;
            self.show_hint("A giant cookie! Grow GIANT (Y) and smash it to crumbs", 240);
        }
    }

    pub(super) fn update_garden(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Garden {
            return;
        }
        if self.garden_hint_cool > 0 {
            self.garden_hint_cool -= 1;
        }
        if self.giant_cool > 0 {
            self.giant_cool -= 1;
        }
        if self.size_state > 0 {
            self.giant_timer -= 1;
            if self.giant_timer == 90 {
                events.push(RealmEvent::Sfx("giant_warn"));
            }
            self.giant_contact(events);
            if self.giant_timer <= 0 {
                self.try_resize(events, 0);
                self.giant_cool = GIANT_COOL;
            }
        } else {
            self.bramble_sting(events);
        }
        self.garden_hints();
        self.garden_fall = self.player.vy;
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::gen::build_realm_world;

    pub const GARDEN_LEVEL: usize = 11;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 640.0, 360.0);
        }
    }

    fn hold(w: &mut RealmWorld, input: RealmInput, n: usize) {
        for _ in 0..n {
            w.step(input, 640.0, 360.0);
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

    /// X (encoger / volver) o Y (gigante), y suelta el botón
    fn tap(w: &mut RealmWorld, giant: bool) {
        let input = RealmInput {
            fire: !giant,
            spin: giant,
            ..Default::default()
        };
        hold(w, input, 1);
        idle(w, 12);
    }

    fn garden() -> RealmWorld {
        let mut w = build_realm_world(GARDEN_LEVEL);
        idle(&mut w, 10);
        w
    }

    fn feet_row(w: &RealmWorld) -> f32 {
        (w.player.y + w.player.h) / TS
    }

    #[test]
    fn x_shrinks_and_y_grows_keeping_your_feet() {
        let mut w = garden();
        put(&mut w, 40.5, 80);
        tap(&mut w, false);
        assert_eq!(w.size_state, -1, "X shrinks you");
        assert_eq!((w.player.w, w.player.h), TINY);
        assert!((feet_row(&w) - 80.0).abs() < 0.01, "the feet don't move");
        tap(&mut w, false);
        assert_eq!(w.size_state, 0, "X again brings you back to your size");
        tap(&mut w, true);
        assert_eq!(w.size_state, 1, "Y makes you giant");
        assert_eq!((w.player.w, w.player.h), GIANT);
        assert!((feet_row(&w) - 80.0).abs() < 0.01);
        assert_eq!(w.grows, 1);
        assert_eq!(w.shrinks, 1);
    }

    #[test]
    fn the_giant_wears_off_and_needs_to_cool_down() {
        let mut w = garden();
        put(&mut w, 40.5, 80);
        tap(&mut w, true);
        assert_eq!(w.size_state, 1);
        idle(&mut w, GIANT_FRAMES as usize);
        assert_eq!(w.size_state, 0, "the giant wears off");
        assert!(w.giant_cool > 0);
        tap(&mut w, true);
        assert_eq!(w.size_state, 0, "you have to wait to grow again");
        idle(&mut w, GIANT_COOL as usize);
        tap(&mut w, true);
        assert_eq!(w.size_state, 1, "after waiting, you grow again");
        // Volver a tu tamaño antes de tiempo también enfría
        tap(&mut w, true);
        assert_eq!(w.size_state, 0);
        assert!(w.giant_cool > 0);
    }

    #[test]
    fn you_cannot_grow_without_room() {
        let mut w = garden();
        put(&mut w, 40.5, 80);
        for c in 36..46 {
            w.set_tile(c, 78, tile::STONE);
        }
        idle(&mut w, 2);
        tap(&mut w, true);
        assert_eq!(w.size_state, 0, "under a low ceiling you don't grow");
        assert_eq!(w.player.h, NORMAL.1);
        tap(&mut w, false);
        assert_eq!(w.size_state, -1, "you can always shrink");
    }

    #[test]
    fn only_the_tiny_one_goes_through_a_ratonera() {
        // La rejilla del sótano de la aldea (columnas 15 y 16)
        let mut w = garden();
        put(&mut w, 16.0, 80);
        idle(&mut w, 20);
        assert!(w.player.on_ground && (feet_row(&w) - 80.0).abs() < 0.01, "normal size, the grate holds");
        tap(&mut w, false);
        idle(&mut w, 40);
        assert!(feet_row(&w) > 82.5, "tiny, you fall into the basement ({})", feet_row(&w));
        // Y sale trepando la enredadera y saltando a un lado
        put(&mut w, 16.5, 83);
        let up = RealmInput { up: true, ..Default::default() };
        hold(&mut w, up, 60);
        let out = RealmInput { jump: true, left: true, ..Default::default() };
        hold(&mut w, out, 30);
        idle(&mut w, 30);
        assert!(feet_row(&w) <= 80.01 && w.player.on_ground, "gets out of the basement ({})", feet_row(&w));
    }

    #[test]
    fn leaves_hold_only_the_tiny_one() {
        // La primera hoja de la Pradera (columnas 47 y 48, fila 78)
        let mut w = garden();
        put(&mut w, 48.0, 78);
        idle(&mut w, 20);
        assert!((feet_row(&w) - 80.0).abs() < 0.01, "normal size, the leaf bends");
        tap(&mut w, false);
        put(&mut w, 48.0, 78);
        idle(&mut w, 20);
        assert!((feet_row(&w) - 78.0).abs() < 0.01, "tiny, you stand on the leaf");
    }

    #[test]
    fn brambles_sting_and_the_giant_tramples_them() {
        let mut w = garden();
        put(&mut w, 60.5, 80);
        w.player.invuln = 0;
        let hp = w.player.hp;
        idle(&mut w, 2);
        assert!(w.player.hp < hp, "brambles prick");
        // Gigante: las aplasta
        let mut w = garden();
        put(&mut w, 46.0, 80);
        tap(&mut w, true);
        let right = RealmInput { right: true, ..Default::default() };
        hold(&mut w, right, 90);
        assert_eq!(w.tile_at(52, 79), tile::AIR, "bramble crushed");
        assert!(w.giant_crushes > 0);
    }

    #[test]
    fn only_the_giant_breaks_the_cookie_wall() {
        let mut w = garden();
        put(&mut w, 90.5, 80);
        let right = RealmInput { right: true, ..Default::default() };
        hold(&mut w, right, 60);
        assert!(w.player.x + w.player.w <= 94.0 * TS + 0.5, "normal size, the wall stops you");
        tap(&mut w, true);
        hold(&mut w, right, 150);
        assert!(w.pcx() > 99.0 * TS, "giant, you go through it");
        assert!(w.cookies_broken >= 5);
        assert_eq!(w.tile_at(96, 79), tile::AIR);
    }

    #[test]
    fn a_heavy_giant_landing_opens_the_pantry() {
        let mut w = garden();
        put(&mut w, 105.5, 80);
        assert_eq!(w.tile_at(105, 80), tile::GALLETA);
        tap(&mut w, true);
        let jump = RealmInput { jump: true, ..Default::default() };
        hold(&mut w, jump, 20);
        idle(&mut w, 40);
        assert_eq!(w.tile_at(105, 80), tile::AIR, "the stomp breaks the cookie");
        assert!(feet_row(&w) > 82.0, "you fall into the pantry");
        let fi = w.fragments.iter().position(|f| f.hint.contains("Pantry")).unwrap();
        idle(&mut w, 10);
        assert!(w.fragments[fi].taken || {
            let f = &w.fragments[fi];
            (f.x - w.pcx()).abs() < 2.0 * TS
        });
    }

    #[test]
    fn snails_only_yield_to_a_giant() {
        let mut w = garden();
        let si = w.enemies.iter().position(|e| e.kind == EnemyKind::Snail && !e.arena).unwrap();
        let stomp = |w: &mut RealmWorld| {
            let e = w.enemies[si].clone();
            w.player.x = e.x + e.w * 0.5 - w.player.w * 0.5;
            w.player.y = e.y - w.player.h - 2.0;
            w.player.vy = 5.0;
            w.player.invuln = 600;
            idle(w, 3);
        };
        stomp(&mut w);
        assert!(w.enemies[si].alive, "the shell withstands the stomp");
        assert_eq!(w.enemies[si].state, 1, "it hides in its shell");
        idle(&mut w, 40);
        w.player.dash_timer = 8;
        let e = w.enemies[si].clone();
        w.player.x = e.x - 4.0;
        w.player.y = e.y + e.h - w.player.h;
        idle(&mut w, 2);
        assert!(w.enemies[si].alive, "not even the dash breaks it");
        // Gigante: lo aplasta con sólo tocarlo
        let e = w.enemies[si].clone();
        put(&mut w, (e.x + e.w * 0.5) / TS - 3.0, 80);
        tap(&mut w, true);
        let e = w.enemies[si].clone();
        w.player.x = e.x + e.w * 0.5 - w.player.w * 0.5;
        w.player.y = e.y + e.h - w.player.h;
        idle(&mut w, 2);
        assert!(!w.enemies[si].alive, "the giant crushes it");
    }

    fn wake_beetle(w: &mut RealmWorld) {
        if let Some(g) = w.guardian.as_mut() {
            g.active = true;
            g.state = 0;
            g.state_timer = 0;
            g.x = g.home_x;
            g.y = g.home_y;
        }
    }

    #[test]
    fn the_beetle_shrugs_off_stomps_until_a_giant_flips_it() {
        let mut w = garden();
        let gc = ((w.guardian.as_ref().unwrap().home_x + 32.0) / TS) as i32;
        put(&mut w, gc as f32 - 5.5, 80);
        w.player.invuln = 99_999;
        wake_beetle(&mut w);
        idle(&mut w, 2);
        let hp0 = w.guardian.as_ref().unwrap().hp;
        {
            let g = w.guardian.clone().unwrap();
            w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
            w.player.y = g.y - w.player.h - 2.0;
            w.player.vy = 5.0;
        }
        idle(&mut w, 3);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0, "the shell holds");
        // Gigante plantado: la embestida lo choca y queda panza arriba
        put(&mut w, gc as f32 - 5.5, 80);
        tap(&mut w, true);
        assert_eq!(w.size_state, 1);
        let mut flipped = false;
        for _ in 0..400 {
            idle(&mut w, 1);
            if w.guardian.as_ref().unwrap().stun > 0 {
                flipped = true;
                break;
            }
            if w.size_state == 0 && w.giant_cool == 0 {
                tap(&mut w, true);
            }
        }
        assert!(flipped, "the giant stops the charge and flips it");
        idle(&mut w, 40);
        let g = w.guardian.clone().unwrap();
        assert!(((g.y + g.h) / TS - 80.0).abs() < 0.1, "stays on the ground");
        w.player.x = g.x + g.w * 0.5 - w.player.w * 0.5;
        w.player.y = g.y - w.player.h - 2.0;
        w.player.vy = 5.0;
        idle(&mut w, 3);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0 - 2, "belly up, it does hurt");
    }

    #[test]
    fn a_normal_player_gets_hurt_by_the_charge() {
        let mut w = garden();
        let gc = ((w.guardian.as_ref().unwrap().home_x + 32.0) / TS) as i32;
        put(&mut w, gc as f32 - 5.5, 80);
        wake_beetle(&mut w);
        let hp = w.player.hp;
        let mut hurt = false;
        for _ in 0..400 {
            w.player.invuln = 0;
            idle(&mut w, 1);
            if w.player.hp < hp {
                hurt = true;
                break;
            }
        }
        assert!(hurt, "the charge hurts");
    }

    #[test]
    fn size_resets_when_travelling_and_stats_are_saved() {
        let mut w = garden();
        put(&mut w, 40.5, 80);
        tap(&mut w, false);
        assert_eq!(w.size_state, -1);
        assert!(w.teleport_to_shrine(0));
        assert_eq!(w.size_state, 0);
        assert_eq!((w.player.w, w.player.h), NORMAL);
        w.cookies_broken = 7;
        w.giant_crushes = 3;
        let save = w.to_save_string();
        let mut w2 = build_realm_world(GARDEN_LEVEL);
        assert!(w2.apply_save(&save));
        assert_eq!((w2.shrinks, w2.cookies_broken, w2.giant_crushes), (1, 7, 3));
    }
}
