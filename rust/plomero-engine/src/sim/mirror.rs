// ============================================================================
// R-9 Palacio de los Espejos: portales sobre paneles de azogue.
//  - X abre el espejo SOL (0) y Y el espejo LUNA (1) donde apuntas: al frente,
//    con ▲ / ▼ hacia arriba o abajo y con ▲ / ▼ + ◀ ▶ en diagonal. El rayo
//    atraviesa el vidrio y las plataformas de tablón; sólo se abre sobre un
//    espejo (MIRROR). En una pared, el portal baja hasta el último panel
//    libre, a la altura de tus pies.
//  - Con los dos abiertos, entras por uno y sales por el otro conservando tu
//    impulso (desde el suelo hacia arriba, con un empujón extra). No vuelves a
//    entrar por el que acabas de salir hasta tocar suelo o alejarte.
//  - Los rayos de luz enemigos que cruzan tus espejos salen reflejados: pasan
//    a ser tuyos, buscan al Arlequín de Cristal y lo aturden.
// ============================================================================

use crate::types::*;

/// Alcance del rayo de los espejos
const MIRROR_RANGE: f32 = 20.0 * TS;
/// Fotogramas sin cruzar otro espejo tras atravesar uno
const WARP_COOL: i32 = 10;
/// Velocidad mínima al salir por una pared, hacia arriba y hacia abajo
const MIN_EXIT_SIDE: f32 = 4.2;
const MIN_EXIT_UP: f32 = 8.6;
const MIN_EXIT_DOWN: f32 = 2.0;
/// Empujón extra al salir disparado hacia arriba tras una buena caída
const UP_BONUS: f32 = 2.5;
const MAX_EXIT: f32 = 16.0;
/// Vuelo con poco roce del aire tras salir rápido por una pared
const FLING_FRAMES: i32 = 46;
/// Velocidad de los rayos de luz (los enemigos y los reflejados)
pub const LIGHT_SPEED: f32 = 5.4;
/// Fotogramas que el Arlequín queda aturdido con su propia luz
const REFLECT_STUN: i32 = 220;

impl RealmWorld {
    /// Dirección de apuntado de X / Y en R-9 (vector unitario).
    fn mirror_aim(&self, input: RealmInput) -> (f32, f32) {
        // La flecha que mantienes manda; si no, hacia donde miras
        let f = if input.left && !input.right {
            -1.0
        } else if input.right && !input.left {
            1.0
        } else if self.player.facing >= 0.0 {
            1.0
        } else {
            -1.0
        };
        let side = input.left || input.right;
        let d = std::f32::consts::FRAC_1_SQRT_2;
        if input.up {
            if side {
                (f * d, -d)
            } else {
                (0.0, -1.0)
            }
        } else if input.down {
            if side {
                (f * d, d)
            } else {
                (0.0, 1.0)
            }
        } else {
            (f, 0.0)
        }
    }

    /// Recorre la cuadrícula desde (ox, oy) en la dirección (dx, dy) hasta la
    /// primera casilla sólida que frena el rayo (el vidrio no lo frena).
    /// Devuelve la casilla, la normal de la cara tocada y el punto del choque.
    pub fn mirror_ray(&self, ox: f32, oy: f32, dx: f32, dy: f32) -> Option<(i32, i32, i8, i8, f32, f32)> {
        let blocks = |t: u8| is_solid(t) && t != tile::GLASS;
        let mut c = (ox / TS).floor() as i32;
        let mut r = (oy / TS).floor() as i32;
        let step_c: i32 = if dx > 0.0 { 1 } else if dx < 0.0 { -1 } else { 0 };
        let step_r: i32 = if dy > 0.0 { 1 } else if dy < 0.0 { -1 } else { 0 };
        let inf = f32::INFINITY;
        let mut t_max_x = if dx > 0.0 {
            ((c + 1) as f32 * TS - ox) / dx
        } else if dx < 0.0 {
            (c as f32 * TS - ox) / dx
        } else {
            inf
        };
        let mut t_max_y = if dy > 0.0 {
            ((r + 1) as f32 * TS - oy) / dy
        } else if dy < 0.0 {
            (r as f32 * TS - oy) / dy
        } else {
            inf
        };
        let t_dx = if dx != 0.0 { TS / dx.abs() } else { inf };
        let t_dy = if dy != 0.0 { TS / dy.abs() } else { inf };
        loop {
            let (t, nx, ny);
            if (t_max_x - t_max_y).abs() < 0.001 {
                // Justo por una esquina: si una de las vecinas frena, choca con ella
                t = t_max_x;
                if t > MIRROR_RANGE {
                    return None;
                }
                let side_x = blocks(self.tile_at(c + step_c, r));
                let side_y = blocks(self.tile_at(c, r + step_r));
                if side_x {
                    c += step_c;
                    nx = -step_c as i8;
                    ny = 0;
                } else if side_y {
                    r += step_r;
                    nx = 0;
                    ny = -step_r as i8;
                } else {
                    c += step_c;
                    r += step_r;
                    nx = -step_c as i8;
                    ny = 0;
                }
                t_max_x += t_dx;
                t_max_y += t_dy;
            } else if t_max_x < t_max_y {
                t = t_max_x;
                c += step_c;
                t_max_x += t_dx;
                nx = -step_c as i8;
                ny = 0;
            } else {
                t = t_max_y;
                r += step_r;
                t_max_y += t_dy;
                nx = 0;
                ny = -step_r as i8;
            }
            if t > MIRROR_RANGE || r >= self.rows as i32 || c < 0 || c >= self.cols as i32 {
                return None;
            }
            if r < 0 {
                if dy >= 0.0 {
                    return None;
                }
                continue;
            }
            if blocks(self.tile_at(c, r)) {
                return Some((c, r, nx, ny, ox + dx * t, oy + dy * t));
            }
        }
    }

    /// Guía de puntería: sólo se muestra si X / Y abrirían un espejo ahí.
    pub(super) fn update_mirror_guide(&mut self, input: RealmInput) {
        let (dx, dy) = self.mirror_aim(input);
        let (ox, oy) = (self.pcx(), self.pcy() - 3.0);
        self.mirror_guide = match self.mirror_ray(ox, oy, dx, dy) {
            Some((c, r, nx, ny, hx, hy))
                if self.tile_at(c, r) == tile::MIRROR
                    && !self.solid_at(c + nx as i32, r + ny as i32) =>
            {
                Some((ox, oy, hx, hy))
            }
            _ => None,
        };
    }

    /// X / Y en R-9: abre el espejo Sol (0) o Luna (1) donde apuntas.
    pub(super) fn place_mirror(&mut self, events: &mut Vec<RealmEvent>, input: RealmInput, which: usize) {
        if self.player.death_timer > 0 {
            return;
        }
        let (dx, dy) = self.mirror_aim(input);
        let (ox, oy) = (self.pcx(), self.pcy() - 3.0);
        self.player.shooting = 10;
        let col = if which == 0 { fxc::GOLD } else { fxc::CYAN };
        let hit = self.mirror_ray(ox, oy, dx, dy);
        // Estela de luz hasta el choque (o hasta el alcance)
        let len = hit.map(|h| (h.4 - ox).hypot(h.5 - oy)).unwrap_or(MIRROR_RANGE);
        let mut d = 20.0;
        while d < len {
            self.fx(fxk::SPARKLE, ox + dx * d, oy + dy * d, col, 1);
            d += 34.0;
        }
        let Some((c, mut r, nx, ny, hx, hy)) = hit else {
            events.push(RealmEvent::Sfx("bump"));
            return;
        };
        let free = (c + nx as i32, r + ny as i32);
        if self.tile_at(c, r) != tile::MIRROR || self.solid_at(free.0, free.1) {
            self.fx(fxk::DEBRIS, hx, hy, fxc::STONE, 6);
            self.text(hx, hy - 12.0, "SIN ESPEJO", fxc::WHITE);
            if !self.mirror_hinted {
                self.mirror_hinted = true;
                self.show_hint(
                    "Los espejos sólo se abren sobre AZOGUE: los paneles plateados que brillan",
                    260,
                );
            }
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        // En una pared, el portal baja hasta el último panel libre
        if nx != 0 {
            while self.tile_at(c, r + 1) == tile::MIRROR && !self.solid_at(c + nx as i32, r + 1) {
                r += 1;
            }
        }
        let portal = MirrorPortal { c, r, nx, ny };
        if self.mirrors[1 - which] == Some(portal) {
            // Mismo lugar que el otro: no se encima
            self.text(hx, hy - 12.0, "YA HAY UN ESPEJO", fxc::WHITE);
            events.push(RealmEvent::Sfx("bump"));
            return;
        }
        self.mirrors[which] = Some(portal);
        if self.mirror_exit == which as i8 {
            self.mirror_exit = -1;
        }
        self.mirrors_made += 1;
        let (fx_x, fx_y) = portal_face(portal);
        self.fx(fxk::RING, fx_x, fx_y, col, 14);
        self.fx(fxk::SPARKLE, fx_x, fx_y, fxc::WHITE, 8);
        if self.mirrors[0].is_some() && self.mirrors[1].is_some() && self.warps == 0 {
            self.show_hint("¡Dos espejos abiertos! Entra en uno y saldrás por el otro", 240);
        }
        events.extend([RealmEvent::Sfx("mirror"), RealmEvent::Haptic("light")]);
    }

    /// ¿El jugador entra este fotograma por la cara del portal `m`?
    fn player_enters(&self, m: MirrorPortal) -> bool {
        let p = &self.player;
        let (x0, y0) = (m.c as f32 * TS, m.r as f32 * TS);
        let (x1, y1) = (x0 + TS, y0 + TS);
        let (cx, cy) = (p.x + p.w * 0.5, p.y + p.h * 0.5);
        let rows_ok = cy > y0 - 4.0 && cy < y1 + 2.0;
        let cols_ok = cx > x0 + 3.0 && cx < x1 - 3.0;
        match (m.nx, m.ny) {
            (-1, 0) => p.vx > 0.0 && rows_ok && p.x + p.w <= x0 + 3.0 && p.x + p.w + p.vx >= x0 - 0.5,
            (1, 0) => p.vx < 0.0 && rows_ok && p.x >= x1 - 3.0 && p.x + p.vx <= x1 + 0.5,
            (0, -1) => p.vy > 0.0 && cols_ok && p.y + p.h <= y0 + 3.0 && p.y + p.h + p.vy >= y0 - 0.5,
            (0, 1) => p.vy < 0.0 && cols_ok && p.y >= y1 - 3.0 && p.y + p.vy <= y1 + 0.5,
            _ => false,
        }
    }

    /// Dónde aparece el jugador al salir por `m` (None si está tapado).
    pub fn mirror_exit_pos(&self, m: MirrorPortal) -> Option<(f32, f32)> {
        let (w, h) = (self.player.w, self.player.h);
        let (x, y) = match (m.nx, m.ny) {
            (1, 0) => ((m.c + 1) as f32 * TS + 1.0, (m.r + 1) as f32 * TS - h - 1.0),
            (-1, 0) => (m.c as f32 * TS - w - 1.0, (m.r + 1) as f32 * TS - h - 1.0),
            (0, -1) => (m.c as f32 * TS + (TS - w) * 0.5, m.r as f32 * TS - h - 1.0),
            _ => (m.c as f32 * TS + (TS - w) * 0.5, (m.r + 1) as f32 * TS + 1.0),
        };
        let (c0, c1) = ((x / TS).floor() as i32, ((x + w - 1.0) / TS).floor() as i32);
        let (r0, r1) = ((y / TS).floor() as i32, ((y + h - 1.0) / TS).floor() as i32);
        for c in c0..=c1 {
            for r in r0..=r1 {
                if self.solid_at(c, r) {
                    return None;
                }
            }
        }
        Some((x, y))
    }

    /// Cruce de espejos del jugador (antes de las colisiones). true si cruzó.
    pub(super) fn mirror_warp(&mut self, events: &mut Vec<RealmEvent>) -> bool {
        if self.realm != RealmId::Mirror || self.mirror_cool > 0 || self.player.death_timer > 0 {
            return false;
        }
        let (Some(a), Some(b)) = (self.mirrors[0], self.mirrors[1]) else {
            return false;
        };
        let pair = [a, b];
        let Some(i) = (0..2).find(|&i| self.mirror_exit != i as i8 && self.player_enters(pair[i])) else {
            return false;
        };
        let (m_in, m_out) = (pair[i], pair[1 - i]);
        let Some((x, y)) = self.mirror_exit_pos(m_out) else {
            return false;
        };
        let (vx, vy) = (self.player.vx, self.player.vy);
        let (inx, iny) = (m_in.nx as f32, m_in.ny as f32);
        let (onx, ony) = (m_out.nx as f32, m_out.ny as f32);
        let s_in = -(vx * inx + vy * iny);
        let s = if ony < 0.0 {
            let bonus = if s_in > 6.0 { UP_BONUS } else { 0.0 };
            (s_in + bonus).max(MIN_EXIT_UP)
        } else if ony > 0.0 {
            s_in.max(MIN_EXIT_DOWN)
        } else {
            s_in.max(MIN_EXIT_SIDE)
        }
        .min(MAX_EXIT);
        let (mut nvx, mut nvy) = (onx * s, ony * s);
        // El impulso de costado se conserva si las dos caras miran al mismo eje
        if inx != 0.0 && onx != 0.0 {
            nvy = vy;
        }
        if iny != 0.0 && ony != 0.0 {
            nvx = vx;
        }
        let (ix, iy) = portal_face(m_in);
        let (ex, ey) = portal_face(m_out);
        let p = &mut self.player;
        p.x = x;
        p.y = y;
        p.vx = nvx;
        p.vy = nvy;
        p.on_ground = false;
        p.coyote = 0;
        p.climbing = false;
        p.slamming = false;
        p.dash_timer = 0;
        p.hooked = false;
        p.jump_rising = false;
        p.drill_up = 0;
        if onx != 0.0 {
            p.facing = onx;
        }
        self.mirror_cool = WARP_COOL;
        self.mirror_exit = (1 - i) as i8;
        self.mirror_fling = if onx != 0.0 && s > 6.0 { FLING_FRAMES } else { 0 };
        self.warps += 1;
        let (ci, co) = if i == 0 { (fxc::GOLD, fxc::CYAN) } else { (fxc::CYAN, fxc::GOLD) };
        self.fx(fxk::RING, ix, iy, ci, 12);
        self.fx(fxk::RING, ex, ey, co, 16);
        self.fx(fxk::SPARKLE, ex, ey, fxc::WHITE, 10);
        events.extend([RealmEvent::Sfx("warp"), RealmEvent::Haptic("medium")]);
        true
    }

    /// Rayos de luz que cruzan tus espejos (antes de mover los proyectiles).
    pub(super) fn mirror_projectiles(&mut self, events: &mut Vec<RealmEvent>) {
        if self.realm != RealmId::Mirror {
            return;
        }
        let pair = self.mirrors;
        let target = self.guardian.as_ref().and_then(|g| {
            (g.active && !g.defeated && g.kind == GuardianKind::GlassHarlequin)
                .then_some((g.x + g.w * 0.5, g.y + g.h * 0.5))
        });
        let mut reflected = 0;
        let mut rings: Vec<(f32, f32, f32, f32)> = Vec::new();
        for k in 0..self.projectiles.len() {
            if self.projectiles[k].kind != ProjectileKind::Light {
                continue;
            }
            // Los reflejos buscan al Arlequín
            if self.projectiles[k].player_owned {
                if let Some((tx, ty)) = target {
                    let pr = &mut self.projectiles[k];
                    let (ddx, ddy) = (tx - pr.x, ty - pr.y);
                    let dist = ddx.hypot(ddy).max(1.0);
                    let sp = pr.vx.hypot(pr.vy).max(LIGHT_SPEED);
                    let (wx, wy) = (pr.vx * 0.82 + ddx / dist * sp * 0.18, pr.vy * 0.82 + ddy / dist * sp * 0.18);
                    let wl = wx.hypot(wy).max(0.01);
                    pr.vx = wx / wl * sp;
                    pr.vy = wy / wl * sp;
                }
            }
            let (Some(a), Some(b)) = (pair[0], pair[1]) else {
                continue;
            };
            let (px, py, pvx, pvy) = {
                let pr = &self.projectiles[k];
                (pr.x, pr.y, pr.vx, pr.vy)
            };
            let (c, r) = (((px + pvx) / TS).floor() as i32, ((py + pvy) / TS).floor() as i32);
            if !is_solid(self.tile_at(c, r)) {
                continue;
            }
            let ports = [a, b];
            let entered = (0..2).find(|&i| {
                let m = ports[i];
                // Un poco de tolerancia: la cara entera y un panel a cada lado
                let along = if m.nx != 0 {
                    c == m.c && (r - m.r).abs() <= 1
                } else {
                    r == m.r && (c - m.c).abs() <= 1
                };
                along && pvx * (m.nx as f32) + pvy * (m.ny as f32) < 0.0
            });
            let Some(i) = entered else {
                continue;
            };
            let (m_in, m_out) = (ports[i], ports[1 - i]);
            let sp = pvx.hypot(pvy).max(LIGHT_SPEED);
            let ox = (m_out.c + m_out.nx as i32) as f32 * TS + TS * 0.5;
            let oy = (m_out.r + m_out.ny as i32) as f32 * TS + TS * 0.5;
            let pr = &mut self.projectiles[k];
            if !pr.player_owned {
                reflected += 1;
            }
            pr.x = ox;
            pr.y = oy;
            pr.vx = m_out.nx as f32 * sp;
            pr.vy = m_out.ny as f32 * sp;
            pr.player_owned = true;
            pr.color = paint::NONE;
            pr.life = 200;
            pr.max_life = 200;
            let (ix, iy) = portal_face(m_in);
            rings.push((ix, iy, ox, oy));
        }
        for (ix, iy, ox, oy) in rings {
            self.fx(fxk::RING, ix, iy, fxc::WHITE, 10);
            self.fx(fxk::SPARKLE, ox, oy, fxc::GOLD, 10);
        }
        if reflected > 0 {
            self.reflects += reflected;
            if self.reflects == reflected {
                self.show_hint("¡Luz reflejada! Ahora ese rayo es tuyo y busca al Arlequín", 220);
            }
            events.push(RealmEvent::Sfx("mirror"));
        }
    }

    /// Un rayo reflejado golpea al Arlequín de Cristal: cae aturdido.
    pub(super) fn harlequin_struck(&mut self, events: &mut Vec<RealmEvent>) {
        let Some(g) = self.guardian.as_mut() else {
            return;
        };
        if g.kind != GuardianKind::GlassHarlequin || !g.active || g.defeated {
            return;
        }
        let (gx, gy) = (g.x + g.w * 0.5, g.y + g.h * 0.5);
        if g.stun > 0 {
            // Ya está en el suelo: el rayo sólo lo hace brillar
            self.fx(fxk::SPARKLE, gx, gy, fxc::WHITE, 8);
            return;
        }
        g.stun = REFLECT_STUN;
        g.state = 3;
        g.vx = 0.0;
        g.vy = 0.0;
        self.shake = self.shake.max(8.0);
        self.fx(fxk::BURST, gx, gy, fxc::CYAN, 24);
        self.fx(fxk::RING, gx, gy, fxc::WHITE, 22);
        self.text(gx, gy - 34.0, "¡CRISTAL TRIZADO!", fxc::CYAN);
        self.show_hint("¡Está aturdido en el suelo! Pisotéalo mientras brilla", 240);
        events.extend([RealmEvent::Sfx("glass"), RealmEvent::Haptic("heavy")]);
    }

    /// Actualización por frame de R-9.
    pub(super) fn update_mirror(&mut self) {
        if self.realm != RealmId::Mirror {
            return;
        }
        if self.mirror_cool > 0 {
            self.mirror_cool -= 1;
        }
        if self.mirror_fling > 0 {
            self.mirror_fling -= 1;
        }
        if self.player.on_ground || self.player.swimming || self.player.climbing {
            self.mirror_fling = 0;
        }
        // Vuelve a poder entrar por el espejo de salida al tocar suelo (salvo
        // parado encima de ese mismo espejo) o al alejarte
        if self.mirror_exit >= 0 {
            let m = self.mirrors[self.mirror_exit as usize];
            let rearm = match m {
                None => true,
                Some(m) => {
                    let (fx, fy) = portal_face(m);
                    let far = (self.pcx() - fx).hypot(self.pcy() - fy) > 3.0 * TS;
                    let over = m.ny < 0 && (self.pcx() - fx).abs() < TS;
                    far || (self.player.on_ground && !over)
                }
            };
            if rearm {
                self.mirror_exit = -1;
            }
        }
    }
}

/// Centro de la cara del portal (donde se dibuja el óvalo).
pub fn portal_face(m: MirrorPortal) -> (f32, f32) {
    let cx = m.c as f32 * TS + TS * 0.5 + m.nx as f32 * TS * 0.5;
    let cy = m.r as f32 * TS + TS * 0.5 + m.ny as f32 * TS * 0.5;
    (cx, cy)
}

#[cfg(test)]
mod tests {
    use crate::gen::build_realm_world;
    use crate::types::*;

    const MIRROR_LEVEL: usize = 8;

    fn idle(w: &mut RealmWorld, n: usize) {
        for _ in 0..n {
            w.step(RealmInput::default(), 640.0, 360.0);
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

    /// Pulsa X (Sol) o Y (Luna) con la dirección dada.
    fn shoot(w: &mut RealmWorld, sun: bool, facing: f32, up: bool, down: bool, side: bool) {
        w.player.facing = facing;
        w.player.tool_cooldown = 0;
        let mut input = RealmInput {
            up,
            down,
            fire: sun,
            spin: !sun,
            ..Default::default()
        };
        if side {
            input.right = facing > 0.0;
            input.left = facing < 0.0;
        }
        // Sin ◀ ▶ el jugador no se mueve; con ellos da un paso mínimo
        w.step(input, 640.0, 360.0);
        idle(w, 2);
    }

    fn walk(w: &mut RealmWorld, right: bool, frames: usize) {
        for _ in 0..frames {
            let input = RealmInput {
                right,
                left: !right,
                ..Default::default()
            };
            w.step(input, 640.0, 360.0);
        }
    }

    #[test]
    fn mirror_world_builds_and_spawns_on_ground() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        assert_eq!(w.realm, RealmId::Mirror);
        idle(&mut w, 60);
        assert!(w.player.on_ground, "R-9 aterriza en suelo firme");
        assert_eq!(w.brawls.len(), 1, "R-9 tiene Desafío de Combate");
        assert_eq!(w.fragments.len(), 6, "R-9 tiene 6 lágrimas de azogue");
        assert!(w.secrets.len() >= 3, "R-9 tiene al menos 3 salas secretas");
        assert!(w.relics_total >= 5, "R-9 tiene al menos 5 reliquias");
        assert_eq!(w.music, "mirror");
    }

    #[test]
    fn only_mirrors_take_portals_and_walls_slide_down() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        // Hacia la izquierda desde la plaza: sólo roca madre, no se abre
        put(&mut w, 30.5, 80);
        shoot(&mut w, true, -1.0, false, false, false);
        assert!(w.mirrors[0].is_none(), "sin azogue no hay espejo");
        // En diagonal a la columna de la torre: baja hasta el último panel libre
        put(&mut w, 43.5, 80);
        shoot(&mut w, true, 1.0, true, false, true);
        let m = w.mirrors[0].expect("el espejo Sol se abre en la columna");
        assert_eq!((m.c, m.r, m.nx, m.ny), (55, 74, -1, 0));
    }

    #[test]
    fn tutorial_tower_is_climbed_through_the_mirrors() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 42.5, 80);
        shoot(&mut w, true, 1.0, true, false, true);
        put(&mut w, 42.5, 80);
        shoot(&mut w, false, -1.0, false, false, false);
        let luna = w.mirrors[1].expect("espejo Luna en la plaza");
        assert_eq!((luna.c, luna.r, luna.nx), (39, 79, 1));
        walk(&mut w, false, 40);
        assert!(w.warps >= 1, "cruzó el espejo");
        idle(&mut w, 40);
        assert!(w.player.on_ground, "aterriza");
        assert!(w.player.y + w.player.h <= 75.0 * TS + 1.0, "quedó sobre la torre");
        assert!(w.pcx() > 50.0 * TS, "sin caerse por el borde");
    }

    #[test]
    fn the_arrow_you_hold_sets_the_aim() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 42.5, 80);
        // Mirando a la derecha, ◀ + Y abre el espejo de la plaza (a la izquierda)
        w.player.facing = 1.0;
        let input = RealmInput {
            left: true,
            spin: true,
            ..Default::default()
        };
        w.step(input, 640.0, 360.0);
        let m = w.mirrors[1].expect("Luna en el espejo de la plaza");
        assert_eq!((m.c, m.r, m.nx), (39, 79, 1));
    }

    #[test]
    fn kaleidoscope_tower_climbs_ledge_by_ledge() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        // Piso: Luna al panel de la repisa 1 y Sol bajo los pies
        put(&mut w, 177.6, 80);
        shoot(&mut w, false, 1.0, true, false, true);
        assert_eq!(w.mirrors[1].map(|m| (m.c, m.r)), Some((184, 73)));
        shoot(&mut w, true, 1.0, false, true, false);
        idle(&mut w, 40);
        assert!(w.warps >= 1);
        assert!(w.player.on_ground && (w.player.y + w.player.h - 74.0 * TS).abs() < 2.0, "en la repisa 1");
        // Repisa 1: Sol al panel oeste de la repisa 2 y se entra por Luna
        let foot = 74;
        put(&mut w, 183.3, foot);
        shoot(&mut w, true, -1.0, true, false, true);
        assert_eq!(w.mirrors[0].map(|m| (m.c, m.r)), Some((176, 67)));
        walk(&mut w, true, 30);
        idle(&mut w, 30);
        assert!(w.warps >= 2);
        assert!(w.player.on_ground && (w.player.y + w.player.h - 68.0 * TS).abs() < 2.0, "en la repisa 2");
    }

    #[test]
    fn crystal_chasm_is_crossed_in_one_step() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 129.5, 80);
        shoot(&mut w, false, -1.0, false, false, false);
        shoot(&mut w, true, 1.0, false, false, false);
        assert_eq!(w.mirrors[1].map(|m| (m.c, m.nx)), Some((127, 1)));
        assert_eq!(w.mirrors[0].map(|m| (m.c, m.nx)), Some((149, -1)));
        walk(&mut w, false, 30);
        idle(&mut w, 30);
        assert!(w.pcx() > 146.0 * TS && w.pcx() < 149.0 * TS, "al otro lado del abismo");
        assert!(w.player.on_ground);
    }

    #[test]
    fn bounce_well_launches_onto_the_cliff() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 206.5, 80);
        shoot(&mut w, true, -1.0, false, true, true);
        shoot(&mut w, false, 1.0, false, true, true);
        let sol = w.mirrors[0].expect("espejo en el fondo del pozo");
        assert_eq!((sol.r, sol.ny), (83, -1));
        assert!((200..=205).contains(&sol.c));
        assert_eq!(w.mirrors[1].map(|m| (m.c, m.r, m.ny)), Some((207, 80, -1)));
        // Salta al pozo hacia el espejo Sol
        put(&mut w, sol.c as f32 + 0.5, 80);
        let mut launched = false;
        for _ in 0..120 {
            let input = RealmInput {
                right: launched,
                ..Default::default()
            };
            w.step(input, 640.0, 360.0);
            launched |= w.warps > 0;
        }
        assert!(launched, "cayó en el espejo del pozo");
        assert!(w.player.on_ground && w.player.y + w.player.h <= 76.0 * TS + 1.0, "sobre el acantilado");
    }

    #[test]
    fn mirror_ray_goes_through_glass_into_the_vault() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 270.5, 95);
        shoot(&mut w, true, 1.0, false, false, false);
        shoot(&mut w, false, -1.0, false, false, false);
        assert_eq!(w.mirrors[0].map(|m| (m.c, m.r, m.nx)), Some((284, 94, -1)));
        assert_eq!(w.mirrors[1].map(|m| (m.c, m.r, m.nx)), Some((263, 94, 1)));
        walk(&mut w, false, 90);
        idle(&mut w, 20);
        assert!(w.pcx() > 280.0 * TS && w.pcx() < 284.0 * TS, "dentro de la bóveda");
    }

    #[test]
    fn harlequin_falls_only_to_its_own_reflected_light() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 10);
        put(&mut w, 312.5, 80);
        if let Some(g) = w.guardian.as_mut() {
            g.active = true;
        }
        let hp0 = w.guardian.as_ref().unwrap().hp;
        // Un pisotón sin aturdirlo no le hace nada
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0, "el cristal lo protege");
        // Espejos: Sol en la pared oeste y Luna en la pared este
        shoot(&mut w, true, -1.0, false, false, false);
        put(&mut w, 340.5, 80);
        shoot(&mut w, false, 1.0, false, false, false);
        assert!(w.mirrors[0].is_some() && w.mirrors[1].is_some());
        // Un rayo enemigo hacia el espejo Sol sale reflejado y busca al Arlequín
        put(&mut w, 326.5, 80);
        w.player.invuln = 600;
        let id = w.next_id;
        w.next_id += 1;
        w.projectiles.push(Projectile {
            id,
            kind: ProjectileKind::Light,
            x: 312.0 * TS,
            y: 79.5 * TS,
            vx: -5.4,
            vy: 0.0,
            color: 0,
            life: 160,
            max_life: 160,
            player_owned: false,
            radius: 8.0,
        });
        let mut stunned = false;
        for _ in 0..200 {
            w.step(RealmInput::default(), 640.0, 360.0);
            if w.guardian.as_ref().unwrap().stun > 0 {
                stunned = true;
                break;
            }
        }
        assert!(w.reflects >= 1, "el rayo cruzó el espejo");
        assert!(stunned, "su propia luz lo aturde");
        w.guardian.as_mut().unwrap().hurt_timer = 0;
        w.damage_guardian(&mut Vec::new(), 2, None);
        assert_eq!(w.guardian.as_ref().unwrap().hp, hp0 - 2, "aturdido sí recibe daño");
    }

    #[test]
    fn harlequin_fight_is_won_by_jumping_its_beam_into_a_mirror() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 10);
        // Luna en la pared este (desde el centro) y Sol en la oeste, a tus espaldas
        put(&mut w, 328.5, 80);
        shoot(&mut w, false, 1.0, false, false, false);
        put(&mut w, 311.5, 80);
        shoot(&mut w, true, -1.0, false, false, false);
        assert!(w.mirrors[0].is_some() && w.mirrors[1].is_some());
        w.player.max_hp = 12;
        w.player.hp = 12;
        for f in &mut w.fragments {
            f.taken = true;
        }
        w.on_fragment_collected(&mut Vec::new());
        assert!(w.guardian.as_ref().unwrap().active);
        let mut stunned = false;
        for _ in 0..1500 {
            // Salta cuando un rayo enemigo viene hacia ti
            let (px, py) = (w.pcx(), w.pcy());
            let incoming = w.projectiles.iter().any(|p| {
                p.kind == ProjectileKind::Light
                    && !p.player_owned
                    && (p.y - py).abs() < 30.0
                    && (p.x - px) * p.vx < 0.0
                    && (p.x - px).abs() < 80.0
            });
            let input = RealmInput {
                jump: incoming && w.player.on_ground,
                ..Default::default()
            };
            w.step(input, 640.0, 360.0);
            w.player.hp = w.player.hp.max(6);
            if w.guardian.as_ref().unwrap().stun > 0 {
                stunned = true;
                break;
            }
        }
        assert!(w.reflects >= 1, "un rayo cruzó tus espejos");
        assert!(stunned, "el Arlequín cae con su propia luz");
    }

    #[test]
    fn mimic_copies_your_steps_in_reverse() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 10);
        let idx = w.enemies.iter().position(|e| e.kind == EnemyKind::Mimic).unwrap();
        let (ex, ey) = (w.enemies[idx].x, w.enemies[idx].y + w.enemies[idx].h);
        put(&mut w, (ex / TS) - 6.0, (ey / TS).round() as i32);
        let x0 = w.enemies[idx].x;
        walk(&mut w, true, 20);
        assert!(w.enemies[idx].x < x0 - 10.0, "corres a la derecha y el reflejo va a la izquierda");
    }

    #[test]
    fn mirror_portals_survive_save_and_load() {
        let mut w = build_realm_world(MIRROR_LEVEL);
        idle(&mut w, 20);
        put(&mut w, 129.5, 80);
        shoot(&mut w, false, -1.0, false, false, false);
        shoot(&mut w, true, 1.0, false, false, false);
        let save = w.to_save_string();
        let mut w2 = build_realm_world(MIRROR_LEVEL);
        assert!(w2.apply_save(&save));
        assert_eq!(w2.mirrors, w.mirrors);
    }
}
