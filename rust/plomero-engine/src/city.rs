// ============================================================================
// CIUDAD CAOS (Rust Native 60Hz Engine)
// Full Top-Down 360° GTA 2D Open-World Sandbox:
// - 100x76 tiles (3200x2432 px), 6 districts
// - 5 vehicle kinds (Kart Turbo, Moto Plasma, Tanque Plomero, Patrulla, Civil)
// - 8-way arcade driving + Drift + Nitro + Stunt Ramps
// - Wanted Level (0..5) + Police chases + Pay'n'Spray Garages
// - 4 Open-World Missions (Neon Race, Demolition, Gold Delivery, Don Bowser-Mob)
// ============================================================================

use std::f32::consts::PI;
use std::fmt::Write as FmtWrite;

pub const TILE_SIZE: f32 = 32.0;
pub const COLS: usize = 100;
pub const ROWS: usize = 76;

#[derive(Clone, Copy, Debug, Default)]
pub struct CityInput {
    pub left: bool,
    pub right: bool,
    pub up: bool,
    pub down: bool,
    pub jump: bool, // A: Dash / Nitro
    pub run: bool,  // B: Correr / Drift
    pub fire: bool, // X: Arma / Cañón
    pub spin: bool, // Y: Subir / Bajar auto
}

impl CityInput {
    pub fn from_bits(bits: u32) -> Self {
        Self {
            left: (bits & 1) != 0,
            right: (bits & 2) != 0,
            up: (bits & 4) != 0,
            down: (bits & 8) != 0,
            jump: (bits & 16) != 0,
            run: (bits & 32) != 0,
            fire: (bits & 64) != 0,
            spin: (bits & 128) != 0,
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum VehicleKind {
    KartTurbo,
    MotoPlasma,
    TanquePlomero,
    Patrulla,
    Civil,
}

impl VehicleKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            VehicleKind::KartTurbo => "kart_turbo",
            VehicleKind::MotoPlasma => "moto_plasma",
            VehicleKind::TanquePlomero => "tanque_plomero",
            VehicleKind::Patrulla => "patrulla",
            VehicleKind::Civil => "civil",
        }
    }

    pub fn max_speed(&self) -> f32 {
        match self {
            VehicleKind::MotoPlasma => 7.6,
            VehicleKind::KartTurbo => 6.8,
            VehicleKind::Patrulla => 6.2,
            VehicleKind::Civil => 5.2,
            VehicleKind::TanquePlomero => 4.6,
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum VehicleDriver {
    Player,
    Npc,
    Police,
    None,
}

impl VehicleDriver {
    pub fn as_str(&self) -> &'static str {
        match self {
            VehicleDriver::Player => "player",
            VehicleDriver::Npc => "npc",
            VehicleDriver::Police => "police",
            VehicleDriver::None => "none",
        }
    }
}

#[derive(Clone, Debug)]
pub struct CityVehicle {
    pub id: u32,
    pub kind: VehicleKind,
    pub x: f32,
    pub y: f32,
    pub z: f32,
    pub vz: f32,
    pub vx: f32,
    pub vy: f32,
    pub angle: f32,
    pub speed: f32,
    pub hp: f32,
    pub max_hp: f32,
    pub color: &'static str,
    pub accent: &'static str,
    pub driver: VehicleDriver,
    pub nitro: f32,
    pub drifting: bool,
    pub siren_tick: u32,
    pub respawn_x: f32,
    pub respawn_y: f32,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum NpcKind {
    Civil,
    KoopaGang,
    Policia,
    BossMob,
}

impl NpcKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            NpcKind::Civil => "civil",
            NpcKind::KoopaGang => "koopa_gang",
            NpcKind::Policia => "policia",
            NpcKind::BossMob => "boss_mob",
        }
    }
}

#[derive(Clone, Debug)]
pub struct CityNpc {
    pub id: u32,
    pub kind: NpcKind,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub angle: f32,
    pub hp: f32,
    pub max_hp: f32,
    pub alive: bool,
    pub shoot_timer: i32,
    pub anim_tick: u32,
}

#[derive(Clone, Debug)]
pub struct CityTurret {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub hp: f32,
    pub max_hp: f32,
    pub alive: bool,
    pub shoot_timer: i32,
}

#[derive(Clone, Debug)]
pub struct CityProjectile {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub player_owned: bool,
    pub dmg: f32,
    pub radius: f32,
    pub color: &'static str,
    pub life: i32,
}

#[derive(Clone, Debug)]
pub struct CityGarage {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub cooldown: i32,
}

#[derive(Clone, Debug)]
pub struct CityRamp {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub dir_x: f32,
    pub dir_y: f32,
}

#[derive(Clone, Debug)]
pub struct CityCheckpoint {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub radius: f32,
    pub order: u32,
    pub reached: bool,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum DeliveryState {
    Ready,
    Carrying,
    Done,
}

impl DeliveryState {
    pub fn as_str(&self) -> &'static str {
        match self {
            DeliveryState::Ready => "ready",
            DeliveryState::Carrying => "carrying",
            DeliveryState::Done => "done",
        }
    }
}

#[derive(Clone, Debug)]
pub struct CityMissionState {
    pub race_done: bool,
    pub race_index: usize,
    pub demolition_done: bool,
    pub turrets_left: u32,
    pub delivery_state: DeliveryState,
    pub delivery_pickup: (f32, f32),
    pub delivery_dropoff: (f32, f32),
    pub boss_done: bool,
}

#[derive(Clone, Debug)]
pub struct CityParticle {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub color: &'static str,
    pub size: f32,
    pub life: i32,
    pub max_life: i32,
}

#[derive(Clone, Debug)]
pub struct CityFloatText {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub text: String,
    pub color: &'static str,
    pub life: i32,
    pub max_life: i32,
}

#[derive(Clone, Debug)]
pub struct CitySkidMark {
    pub x: f32,
    pub y: f32,
    pub angle: f32,
    pub alpha: f32,
}

#[derive(Clone, Copy, Debug)]
pub struct Rect {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
}

#[derive(Clone, Debug)]
pub struct CityPlayer {
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub angle: f32,
    pub hp: f32,
    pub max_hp: f32,
    pub vehicle_id: Option<u32>,
    pub fire_cooldown: i32,
    pub dash_timer: i32,
    pub dash_cooldown: i32,
    pub invuln_timer: i32,
    pub anim_tick: u32,
}

#[derive(Clone, Debug)]
pub enum CityEvent {
    Sfx(&'static str),
    Haptic(&'static str),
}

pub struct CityWorld {
    pub solid_buildings: Vec<Rect>,
    pub player: CityPlayer,
    pub vehicles: Vec<CityVehicle>,
    pub npcs: Vec<CityNpc>,
    pub turrets: Vec<CityTurret>,
    pub projectiles: Vec<CityProjectile>,
    pub garages: Vec<CityGarage>,
    pub ramps: Vec<CityRamp>,
    pub race_checkpoints: Vec<CityCheckpoint>,
    pub missions: CityMissionState,
    pub cash: i32,
    pub score: i32,
    pub wanted_level: u8,
    pub wanted_decay_timer: i32,
    pub chaos_meter: f32,
    pub camera_x: f32,
    pub camera_y: f32,
    pub screen_shake: f32,
    pub frame_count: u64,
    pub particles: Vec<CityParticle>,
    pub float_texts: Vec<CityFloatText>,
    pub skid_marks: Vec<CitySkidMark>,
    pub prev_fire: bool,
    pub prev_spin: bool,
    pub prev_jump: bool,
    pub active_hint: String,
    pub hint_timer: i32,
    pub next_entity_id: u32,
    rng_state: u32,
}

fn norm_angle(mut a: f32) -> f32 {
    while a > PI {
        a -= 2.0 * PI;
    }
    while a < -PI {
        a += 2.0 * PI;
    }
    a
}

fn dist2(ax: f32, ay: f32, bx: f32, by: f32) -> f32 {
    let dx = ax - bx;
    let dy = ay - by;
    dx * dx + dy * dy
}

fn is_dock(c: i32, r: i32) -> bool {
    if r < 63 {
        return false;
    }
    ((20..=24).contains(&c) && r <= 72)
        || ((48..=54).contains(&c) && r <= 74)
        || ((76..=80).contains(&c) && r <= 72)
}

impl CityWorld {
    pub fn new() -> Self {
        let mut next_id: u32 = 1;
        let mut alloc_id = || {
            let id = next_id;
            next_id += 1;
            id
        };

        let solid_buildings = vec![
            Rect { x: 44.0 * 32.0, y: 32.0 * 32.0, w: 10.0 * 32.0, h: 3.0 * 32.0 },
            Rect { x: 31.0 * 32.0, y: 36.0 * 32.0, w: 5.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 43.0 * 32.0, y: 44.0 * 32.0, w: 6.0 * 32.0, h: 2.0 * 32.0 },
            Rect { x: 51.0 * 32.0, y: 44.0 * 32.0, w: 6.0 * 32.0, h: 2.0 * 32.0 },
            Rect { x: 6.0 * 32.0, y: 29.0 * 32.0, w: 6.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 18.0 * 32.0, y: 30.0 * 32.0, w: 7.0 * 32.0, h: 3.0 * 32.0 },
            Rect { x: 18.0 * 32.0, y: 38.0 * 32.0, w: 7.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 6.0 * 32.0, y: 46.0 * 32.0, w: 6.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 18.0 * 32.0, y: 46.0 * 32.0, w: 7.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 44.0 * 32.0, y: 12.0 * 32.0, w: 12.0 * 32.0, h: 6.0 * 32.0 },
            Rect { x: 26.0 * 32.0, y: 12.0 * 32.0, w: 6.0 * 32.0, h: 5.0 * 32.0 },
            Rect { x: 68.0 * 32.0, y: 12.0 * 32.0, w: 6.0 * 32.0, h: 5.0 * 32.0 },
            Rect { x: 74.0 * 32.0, y: 32.0 * 32.0, w: 14.0 * 32.0, h: 8.0 * 32.0 },
            Rect { x: 74.0 * 32.0, y: 43.0 * 32.0, w: 6.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 82.0 * 32.0, y: 43.0 * 32.0, w: 6.0 * 32.0, h: 4.0 * 32.0 },
            Rect { x: 30.0 * 32.0, y: 54.0 * 32.0, w: 6.0 * 32.0, h: 3.0 * 32.0 },
            Rect { x: 62.0 * 32.0, y: 54.0 * 32.0, w: 6.0 * 32.0, h: 3.0 * 32.0 },
        ];

        let mut vehicles = vec![
            CityVehicle {
                id: alloc_id(),
                kind: VehicleKind::KartTurbo,
                x: 46.0 * 32.0,
                y: 38.0 * 32.0,
                z: 0.0,
                vz: 0.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                speed: 0.0,
                hp: 120.0,
                max_hp: 120.0,
                color: "#ef4444",
                accent: "#facc15",
                driver: VehicleDriver::None,
                nitro: 100.0,
                drifting: false,
                siren_tick: 0,
                respawn_x: 46.0 * 32.0,
                respawn_y: 38.0 * 32.0,
            },
            CityVehicle {
                id: alloc_id(),
                kind: VehicleKind::MotoPlasma,
                x: 50.0 * 32.0,
                y: 38.0 * 32.0,
                z: 0.0,
                vz: 0.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                speed: 0.0,
                hp: 90.0,
                max_hp: 90.0,
                color: "#06b6d4",
                accent: "#f472b6",
                driver: VehicleDriver::None,
                nitro: 100.0,
                drifting: false,
                siren_tick: 0,
                respawn_x: 50.0 * 32.0,
                respawn_y: 38.0 * 32.0,
            },
            CityVehicle {
                id: alloc_id(),
                kind: VehicleKind::TanquePlomero,
                x: 48.0 * 32.0,
                y: 41.0 * 32.0,
                z: 0.0,
                vz: 0.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                speed: 0.0,
                hp: 220.0,
                max_hp: 220.0,
                color: "#16a34a",
                accent: "#84cc16",
                driver: VehicleDriver::None,
                nitro: 100.0,
                drifting: false,
                siren_tick: 0,
                respawn_x: 48.0 * 32.0,
                respawn_y: 41.0 * 32.0,
            },
        ];

        let civil_spawns = [
            (20.0, 27.5, 0.0, "#3b82f6"),
            (60.0, 27.5, PI, "#eab308"),
            (38.5, 20.0, PI * 0.5, "#f97316"),
            (59.5, 48.0, -PI * 0.5, "#a855f7"),
            (30.0, 52.5, 0.0, "#10b981"),
            (72.0, 52.5, PI, "#ec4899"),
        ];
        for (cx, cy, ang, col) in civil_spawns {
            vehicles.push(CityVehicle {
                id: alloc_id(),
                kind: VehicleKind::Civil,
                x: cx * 32.0,
                y: cy * 32.0,
                z: 0.0,
                vz: 0.0,
                vx: 0.0,
                vy: 0.0,
                angle: ang,
                speed: 2.2,
                hp: 80.0,
                max_hp: 80.0,
                color: col,
                accent: "#f8fafc",
                driver: VehicleDriver::Npc,
                nitro: 50.0,
                drifting: false,
                siren_tick: 0,
                respawn_x: cx * 32.0,
                respawn_y: cy * 32.0,
            });
        }

        let police_spawns = [(34.0, 35.0), (59.0, 27.0), (38.0, 52.0)];
        for (px, py) in police_spawns {
            vehicles.push(CityVehicle {
                id: alloc_id(),
                kind: VehicleKind::Patrulla,
                x: px * 32.0,
                y: py * 32.0,
                z: 0.0,
                vz: 0.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                speed: 0.0,
                hp: 110.0,
                max_hp: 110.0,
                color: "#0f172a",
                accent: "#f8fafc",
                driver: VehicleDriver::Police,
                nitro: 80.0,
                drifting: false,
                siren_tick: 0,
                respawn_x: px * 32.0,
                respawn_y: py * 32.0,
            });
        }

        let mut npcs = Vec::new();
        let gang_spots = [(72.0, 28.0), (88.0, 28.0), (72.0, 48.0), (88.0, 48.0), (51.0, 68.0)];
        for (gx, gy) in gang_spots {
            npcs.push(CityNpc {
                id: alloc_id(),
                kind: NpcKind::KoopaGang,
                x: gx * 32.0,
                y: gy * 32.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                hp: 4.0,
                max_hp: 4.0,
                alive: true,
                shoot_timer: 60,
                anim_tick: 0,
            });
        }
        // Jefe del Cartel: Don Bowser-Mob en el Muelle Sur
        npcs.push(CityNpc {
            id: alloc_id(),
            kind: NpcKind::BossMob,
            x: 51.0 * 32.0,
            y: 71.0 * 32.0,
            vx: 0.0,
            vy: 0.0,
            angle: -PI * 0.5,
            hp: 24.0,
            max_hp: 24.0,
            alive: true,
            shoot_timer: 45,
            anim_tick: 0,
        });

        let turrets = vec![
            CityTurret { id: alloc_id(), x: 70.0 * 32.0, y: 27.0 * 32.0, hp: 6.0, max_hp: 6.0, alive: true, shoot_timer: 45 },
            CityTurret { id: alloc_id(), x: 91.0 * 32.0, y: 27.0 * 32.0, hp: 6.0, max_hp: 6.0, alive: true, shoot_timer: 60 },
            CityTurret { id: alloc_id(), x: 70.0 * 32.0, y: 49.0 * 32.0, hp: 6.0, max_hp: 6.0, alive: true, shoot_timer: 75 },
            CityTurret { id: alloc_id(), x: 91.0 * 32.0, y: 49.0 * 32.0, hp: 6.0, max_hp: 6.0, alive: true, shoot_timer: 90 },
        ];

        let garages = vec![
            CityGarage { id: alloc_id(), x: 10.0 * 32.0, y: 38.0 * 32.0, w: 4.0 * 32.0, h: 3.0 * 32.0, cooldown: 0 },
            CityGarage { id: alloc_id(), x: 63.0 * 32.0, y: 38.0 * 32.0, w: 4.0 * 32.0, h: 3.0 * 32.0, cooldown: 0 },
        ];

        let ramps = vec![
            CityRamp { x: 22.0 * 32.0, y: 60.0 * 32.0, w: 64.0, h: 48.0, dir_x: 0.0, dir_y: -1.0 },
            CityRamp { x: 48.0 * 32.0, y: 59.0 * 32.0, w: 64.0, h: 48.0, dir_x: 0.0, dir_y: 1.0 },
            CityRamp { x: 76.0 * 32.0, y: 60.0 * 32.0, w: 64.0, h: 48.0, dir_x: 0.0, dir_y: -1.0 },
            CityRamp { x: 48.0 * 32.0, y: 21.0 * 32.0, w: 64.0, h: 48.0, dir_x: 1.0, dir_y: 0.0 },
        ];

        let race_checkpoints = vec![
            CityCheckpoint { id: alloc_id(), x: 30.0 * 32.0, y: 8.5 * 32.0, radius: 52.0, order: 0, reached: false },
            CityCheckpoint { id: alloc_id(), x: 55.0 * 32.0, y: 8.5 * 32.0, radius: 52.0, order: 1, reached: false },
            CityCheckpoint { id: alloc_id(), x: 83.5 * 32.0, y: 14.0 * 32.0, radius: 52.0, order: 2, reached: false },
            CityCheckpoint { id: alloc_id(), x: 66.0 * 32.0, y: 21.5 * 32.0, radius: 52.0, order: 3, reached: false },
            CityCheckpoint { id: alloc_id(), x: 32.0 * 32.0, y: 21.5 * 32.0, radius: 52.0, order: 4, reached: false },
            CityCheckpoint { id: alloc_id(), x: 16.5 * 32.0, y: 14.0 * 32.0, radius: 52.0, order: 5, reached: false },
        ];

        Self {
            solid_buildings,
            player: CityPlayer {
                x: 48.0 * 32.0,
                y: 38.0 * 32.0,
                vx: 0.0,
                vy: 0.0,
                angle: 0.0,
                hp: 100.0,
                max_hp: 100.0,
                vehicle_id: None,
                fire_cooldown: 0,
                dash_timer: 0,
                dash_cooldown: 0,
                invuln_timer: 0,
                anim_tick: 0,
            },
            vehicles,
            npcs,
            turrets,
            projectiles: Vec::new(),
            garages,
            ramps,
            race_checkpoints,
            missions: CityMissionState {
                race_done: false,
                race_index: 0,
                demolition_done: false,
                turrets_left: 4,
                delivery_state: DeliveryState::Ready,
                delivery_pickup: (22.0 * 32.0, 68.0 * 32.0),
                delivery_dropoff: (48.0 * 32.0, 38.0 * 32.0),
                boss_done: false,
            },
            cash: 0,
            score: 0,
            wanted_level: 0,
            wanted_decay_timer: 0,
            chaos_meter: 0.0,
            camera_x: 48.0 * 32.0 - 240.0,
            camera_y: 38.0 * 32.0 - 144.0,
            screen_shake: 0.0,
            frame_count: 0,
            particles: Vec::new(),
            float_texts: Vec::new(),
            skid_marks: Vec::new(),
            prev_fire: false,
            prev_spin: false,
            prev_jump: false,
            active_hint: "🦀 RUST NATIVO • Y: SUBIR AUTO • A: NITRO • B: DRIFT".to_string(),
            hint_timer: 260,
            next_entity_id: next_id,
            rng_state: 0x1234_5678,
        }
    }

    fn next_id(&mut self) -> u32 {
        let id = self.next_entity_id;
        self.next_entity_id += 1;
        id
    }

    fn rand_f32(&mut self) -> f32 {
        let mut x = self.rng_state;
        x ^= x << 13;
        x ^= x >> 17;
        x ^= x << 5;
        self.rng_state = x;
        (x as f32) / (u32::MAX as f32)
    }

    fn is_blocked(&self, x: f32, y: f32, r: f32) -> bool {
        let max_x = COLS as f32 * TILE_SIZE - r;
        let max_y = ROWS as f32 * TILE_SIZE - r;
        if x < r || y < r || x > max_x || y > max_y {
            return true;
        }
        let col = (x / TILE_SIZE) as i32;
        let row = (y / TILE_SIZE) as i32;
        if row >= 64 && !is_dock(col, row) {
            return true;
        }
        for b in &self.solid_buildings {
            if x + r > b.x && x - r < b.x + b.w && y + r > b.y && y - r < b.y + b.h {
                return true;
            }
        }
        false
    }

    fn spawn_float(&mut self, x: f32, y: f32, text: &str, color: &'static str) {
        let id = self.next_id();
        if self.float_texts.len() >= 24 {
            self.float_texts.remove(0);
        }
        self.float_texts.push(CityFloatText {
            id,
            x,
            y,
            text: text.to_string(),
            color,
            life: 60,
            max_life: 60,
        });
    }

    fn spawn_burst(&mut self, x: f32, y: f32, color: &'static str, count: usize) {
        for _ in 0..count {
            if self.particles.len() >= 140 {
                self.particles.remove(0);
            }
            let ang = self.rand_f32() * 2.0 * PI;
            let spd = 1.2 + self.rand_f32() * 4.0;
            let size = 3.0 + self.rand_f32() * 4.0;
            let id = self.next_id();
            self.particles.push(CityParticle {
                id,
                x,
                y,
                vx: ang.cos() * spd,
                vy: ang.sin() * spd,
                color,
                size,
                life: 24,
                max_life: 24,
            });
        }
    }

    fn add_chaos(&mut self, amount: f32) {
        self.chaos_meter = (self.chaos_meter + amount).min(500.0);
        let new_level = ((self.chaos_meter / 80.0).floor() as u8).min(5);
        if new_level > self.wanted_level {
            self.wanted_level = new_level;
            self.wanted_decay_timer = 600;
            self.active_hint = format!("★ BÚSQUEDA NIVEL {} — ¡USA PAY 'N' SPRAY!", self.wanted_level);
            self.hint_timer = 150;
        }
    }

    pub fn step(&mut self, input: CityInput, view_w: f32, view_h: f32) -> Vec<CityEvent> {
        let mut events = Vec::new();
        self.frame_count += 1;
        if self.screen_shake > 0.0 {
            self.screen_shake = (self.screen_shake - 0.5).max(0.0);
        }
        if self.hint_timer > 0 {
            self.hint_timer -= 1;
        }
        if self.player.fire_cooldown > 0 {
            self.player.fire_cooldown -= 1;
        }
        if self.player.dash_timer > 0 {
            self.player.dash_timer -= 1;
        }
        if self.player.dash_cooldown > 0 {
            self.player.dash_cooldown -= 1;
        }
        if self.player.invuln_timer > 0 {
            self.player.invuln_timer -= 1;
        }

        let spin_pressed = input.spin && !self.prev_spin;
        let jump_pressed = input.jump && !self.prev_jump;

        let ix = (input.right as i32 - input.left as i32) as f32;
        let iy = (input.down as i32 - input.up as i32) as f32;
        let has_dir = ix != 0.0 || iy != 0.0;
        let target_angle = if has_dir { iy.atan2(ix) } else { self.player.angle };

        // 1. Subir / Bajar de vehículo (Y)
        if spin_pressed {
            if let Some(vid) = self.player.vehicle_id {
                if let Some(v) = self.vehicles.iter_mut().find(|v| v.id == vid) {
                    v.driver = VehicleDriver::None;
                    v.drifting = false;
                    self.player.x = v.x + (v.angle + PI * 0.5).cos() * 28.0;
                    self.player.y = v.y + (v.angle + PI * 0.5).sin() * 28.0;
                }
                self.player.vehicle_id = None;
                events.push(CityEvent::Sfx("jump"));
                events.push(CityEvent::Haptic("light"));
            } else {
                let px = self.player.x;
                let py = self.player.y;
                let mut best: Option<(usize, f32)> = None;
                for (i, v) in self.vehicles.iter().enumerate() {
                    let d = dist2(px, py, v.x, v.y);
                    if d <= 68.0 * 68.0 && best.map_or(true, |(_, bd)| d < bd) {
                        best = Some((i, d));
                    }
                }
                if let Some((idx, _)) = best {
                    let vid = self.vehicles[idx].id;
                    self.vehicles[idx].driver = VehicleDriver::Player;
                    self.player.vehicle_id = Some(vid);
                    events.push(CityEvent::Sfx("yoshi_mount"));
                    events.push(CityEvent::Haptic("medium"));
                }
            }
        }

        // 2. Movimiento del jugador (a pie o conduciendo)
        if let Some(vid) = self.player.vehicle_id {
            if let Some(v_idx) = self.vehicles.iter().position(|v| v.id == vid) {
                let max_spd = self.vehicles[v_idx].kind.max_speed();
                let nitro_on = input.jump && self.vehicles[v_idx].nitro > 2.0;
                let drifting = input.run && self.vehicles[v_idx].speed > 2.5;
                self.vehicles[v_idx].drifting = drifting;

                if has_dir {
                    let diff = norm_angle(target_angle - self.vehicles[v_idx].angle);
                    let turn_rate = if drifting { 0.16 } else { 0.11 };
                    self.vehicles[v_idx].angle = norm_angle(
                        self.vehicles[v_idx].angle + diff.clamp(-turn_rate, turn_rate),
                    );
                    let target_spd = if nitro_on { max_spd * 1.45 } else { max_spd };
                    self.vehicles[v_idx].speed += (target_spd - self.vehicles[v_idx].speed) * 0.12;
                } else {
                    self.vehicles[v_idx].speed *= 0.92;
                    if self.vehicles[v_idx].speed.abs() < 0.05 {
                        self.vehicles[v_idx].speed = 0.0;
                    }
                }

                if nitro_on {
                    self.vehicles[v_idx].nitro = (self.vehicles[v_idx].nitro - 1.4).max(0.0);
                } else if drifting {
                    self.vehicles[v_idx].nitro = (self.vehicles[v_idx].nitro + 0.9).min(100.0);
                    let sx = self.vehicles[v_idx].x;
                    let sy = self.vehicles[v_idx].y;
                    let sa = self.vehicles[v_idx].angle;
                    if self.skid_marks.len() >= 120 {
                        self.skid_marks.remove(0);
                    }
                    self.skid_marks.push(CitySkidMark { x: sx, y: sy, angle: sa, alpha: 0.7 });
                } else {
                    self.vehicles[v_idx].nitro = (self.vehicles[v_idx].nitro + 0.25).min(100.0);
                }

                let ang = self.vehicles[v_idx].angle;
                let spd = self.vehicles[v_idx].speed;
                let nx = self.vehicles[v_idx].x + ang.cos() * spd;
                let ny = self.vehicles[v_idx].y + ang.sin() * spd;
                let airborne = self.vehicles[v_idx].z > 2.0;

                if airborne || !self.is_blocked(nx, self.vehicles[v_idx].y, 16.0) {
                    self.vehicles[v_idx].x = nx.clamp(20.0, COLS as f32 * TILE_SIZE - 20.0);
                } else {
                    self.vehicles[v_idx].speed *= -0.3;
                    self.screen_shake = self.screen_shake.max(4.0);
                }
                if airborne || !self.is_blocked(self.vehicles[v_idx].x, ny, 16.0) {
                    self.vehicles[v_idx].y = ny.clamp(20.0, ROWS as f32 * TILE_SIZE - 20.0);
                } else {
                    self.vehicles[v_idx].speed *= -0.3;
                    self.screen_shake = self.screen_shake.max(4.0);
                }

                // Rampas acrobáticas
                let vx_pos = self.vehicles[v_idx].x;
                let vy_pos = self.vehicles[v_idx].y;
                if self.vehicles[v_idx].z <= 0.1 && spd > 3.5 {
                    let hit_ramp = self.ramps.iter().any(|r| {
                        vx_pos >= r.x && vx_pos <= r.x + r.w && vy_pos >= r.y && vy_pos <= r.y + r.h
                    });
                    if hit_ramp {
                        self.vehicles[v_idx].vz = 6.5;
                        events.push(CityEvent::Sfx("spring"));
                        events.push(CityEvent::Haptic("medium"));
                    }
                }
                if self.vehicles[v_idx].z > 0.0 || self.vehicles[v_idx].vz > 0.0 {
                    self.vehicles[v_idx].z += self.vehicles[v_idx].vz;
                    self.vehicles[v_idx].vz -= 0.32;
                    if self.vehicles[v_idx].z <= 0.0 {
                        self.vehicles[v_idx].z = 0.0;
                        self.vehicles[v_idx].vz = 0.0;
                        self.cash += 500;
                        self.score += 500;
                        self.spawn_float(vx_pos, vy_pos - 16.0, "¡SALTO +$500!", "#facc15");
                        events.push(CityEvent::Sfx("coin"));
                    }
                }

                self.vehicles[v_idx].vx = ang.cos() * self.vehicles[v_idx].speed;
                self.vehicles[v_idx].vy = ang.sin() * self.vehicles[v_idx].speed;
                self.player.x = self.vehicles[v_idx].x;
                self.player.y = self.vehicles[v_idx].y;
                self.player.angle = self.vehicles[v_idx].angle;

                // Disparo desde vehículo (X)
                if input.fire && self.player.fire_cooldown <= 0 {
                    let is_tank = self.vehicles[v_idx].kind == VehicleKind::TanquePlomero;
                    self.player.fire_cooldown = if is_tank { 22 } else { 10 };
                    let pid = self.next_id();
                    self.projectiles.push(CityProjectile {
                        id: pid,
                        x: self.player.x + ang.cos() * 22.0,
                        y: self.player.y + ang.sin() * 22.0,
                        vx: ang.cos() * 11.5,
                        vy: ang.sin() * 11.5,
                        player_owned: true,
                        dmg: if is_tank { 5.0 } else { 2.0 },
                        radius: if is_tank { 8.0 } else { 4.5 },
                        color: if is_tank { "#f97316" } else { "#22d3ee" },
                        life: 55,
                    });
                    events.push(CityEvent::Sfx("fireball"));
                }
            }
        } else {
            // A pie (8 direcciones + Dash + Plasma)
            if jump_pressed && self.player.dash_cooldown <= 0 {
                self.player.dash_timer = 10;
                self.player.dash_cooldown = 28;
                self.player.invuln_timer = self.player.invuln_timer.max(12);
                events.push(CityEvent::Sfx("cape_spin"));
            }
            let spd = if self.player.dash_timer > 0 {
                8.5
            } else if input.run {
                4.8
            } else {
                3.4
            };
            if has_dir || self.player.dash_timer > 0 {
                if has_dir {
                    self.player.angle = target_angle;
                }
                let vx = self.player.angle.cos() * spd;
                let vy = self.player.angle.sin() * spd;
                let nx = self.player.x + vx;
                let ny = self.player.y + vy;
                if !self.is_blocked(nx, self.player.y, 11.0) {
                    self.player.x = nx;
                }
                if !self.is_blocked(self.player.x, ny, 11.0) {
                    self.player.y = ny;
                }
                self.player.vx = vx;
                self.player.vy = vy;
                self.player.anim_tick += 1;
            } else {
                self.player.vx = 0.0;
                self.player.vy = 0.0;
            }

            if input.fire && self.player.fire_cooldown <= 0 {
                self.player.fire_cooldown = 11;
                let ang = self.player.angle;
                let pid = self.next_id();
                self.projectiles.push(CityProjectile {
                    id: pid,
                    x: self.player.x + ang.cos() * 14.0,
                    y: self.player.y + ang.sin() * 14.0,
                    vx: ang.cos() * 10.5,
                    vy: ang.sin() * 10.5,
                    player_owned: true,
                    dmg: 2.0,
                    radius: 4.5,
                    color: "#38bdf8",
                    life: 50,
                });
                events.push(CityEvent::Sfx("fireball"));
            }
        }

        // 3. Talleres Pay'n'Spray (curar + limpiar búsqueda)
        let px = self.player.x;
        let py = self.player.y;
        let mut garage_triggered = false;
        for g in &mut self.garages {
            if g.cooldown > 0 {
                g.cooldown -= 1;
            } else if px >= g.x && px <= g.x + g.w && py >= g.y && py <= g.y + g.h {
                g.cooldown = 180;
                garage_triggered = true;
            }
        }
        if garage_triggered {
            self.player.hp = self.player.max_hp;
            if let Some(vid) = self.player.vehicle_id {
                if let Some(v) = self.vehicles.iter_mut().find(|v| v.id == vid) {
                    v.hp = v.max_hp;
                    v.nitro = 100.0;
                }
            }
            self.wanted_level = 0;
            self.chaos_meter = 0.0;
            self.active_hint = "¡PAY 'N' SPRAY! SALUD 100% Y BÚSQUEDA ★0".to_string();
            self.hint_timer = 150;
            self.spawn_float(px, py - 18.0, "★0 LIMPIO", "#4ade80");
            events.push(CityEvent::Sfx("powerup_collect"));
            events.push(CityEvent::Haptic("success"));
        }

        // 4. Tráfico NPC y Patrullas Policiales
        let wanted = self.wanted_level;
        for i in 0..self.vehicles.len() {
            match self.vehicles[i].driver {
                VehicleDriver::Npc => {
                    let ang = self.vehicles[i].angle;
                    let nx = self.vehicles[i].x + ang.cos() * 2.0;
                    let ny = self.vehicles[i].y + ang.sin() * 2.0;
                    if !self.is_blocked(nx, ny, 16.0) {
                        self.vehicles[i].x = nx;
                        self.vehicles[i].y = ny;
                    } else {
                        self.vehicles[i].angle = norm_angle(ang + PI * 0.5);
                    }
                }
                VehicleDriver::Police => {
                    if wanted > 0 {
                        self.vehicles[i].siren_tick += 1;
                        let dx = px - self.vehicles[i].x;
                        let dy = py - self.vehicles[i].y;
                        let d2 = dx * dx + dy * dy;
                        if d2 > 40.0 * 40.0 && d2 < 900.0 * 900.0 {
                            let chase_ang = dy.atan2(dx);
                            self.vehicles[i].angle = chase_ang;
                            let nx = self.vehicles[i].x + chase_ang.cos() * 3.6;
                            let ny = self.vehicles[i].y + chase_ang.sin() * 3.6;
                            if !self.is_blocked(nx, ny, 16.0) {
                                self.vehicles[i].x = nx;
                                self.vehicles[i].y = ny;
                            }
                        }
                    }
                }
                _ => {}
            }
        }

        // 5. Proyectiles & Colisiones contra Torretas, NPCs y Jefe Don Bowser-Mob
        let mut hits_burst: Vec<(f32, f32, &'static str)> = Vec::new();
        let mut destroyed_turret = false;
        let mut boss_killed = false;
        let mut chaos_gain = 0.0_f32;
        let mut cash_gain = 0_i32;

        let prev_proj = std::mem::take(&mut self.projectiles);
        let mut alive_proj = Vec::with_capacity(prev_proj.len());
        for mut pr in prev_proj {
            pr.x += pr.vx;
            pr.y += pr.vy;
            pr.life -= 1;
            if pr.life <= 0 || self.is_blocked(pr.x, pr.y, pr.radius) {
                continue;
            }
            let mut hit = false;
            if pr.player_owned {
                for t in &mut self.turrets {
                    if t.alive && dist2(pr.x, pr.y, t.x, t.y) < 24.0 * 24.0 {
                        t.hp -= pr.dmg;
                        hit = true;
                        hits_burst.push((t.x, t.y, "#f97316"));
                        if t.hp <= 0.0 {
                            t.alive = false;
                            destroyed_turret = true;
                            chaos_gain += 85.0;
                            cash_gain += 600;
                        }
                        break;
                    }
                }
                if !hit {
                    for npc in &mut self.npcs {
                        let rad = if npc.kind == NpcKind::BossMob { 28.0 } else { 18.0 };
                        if npc.alive && dist2(pr.x, pr.y, npc.x, npc.y) < rad * rad {
                            npc.hp -= pr.dmg;
                            hit = true;
                            hits_burst.push((npc.x, npc.y, "#ef4444"));
                            if npc.hp <= 0.0 {
                                npc.alive = false;
                                if npc.kind == NpcKind::BossMob {
                                    boss_killed = true;
                                    cash_gain += 5000;
                                } else {
                                    chaos_gain += 45.0;
                                    cash_gain += 250;
                                }
                            }
                            break;
                        }
                    }
                }
            } else if dist2(pr.x, pr.y, self.player.x, self.player.y) < 18.0 * 18.0 {
                hit = true;
                if self.player.invuln_timer <= 0 {
                    self.player.hp -= pr.dmg;
                    self.player.invuln_timer = 20;
                    self.screen_shake = self.screen_shake.max(5.0);
                }
            }
            if !hit {
                alive_proj.push(pr);
            }
        }
        self.projectiles = alive_proj;

        for (bx, by, col) in hits_burst {
            self.spawn_burst(bx, by, col, 6);
        }
        if chaos_gain > 0.0 {
            self.add_chaos(chaos_gain);
        }
        if cash_gain > 0 {
            self.cash += cash_gain;
            self.score += cash_gain;
            events.push(CityEvent::Sfx("break_block"));
        }

        // 6. Misiones Abiertas
        // 6a. Carrera Neon (6 Checkpoints)
        if !self.missions.race_done && self.missions.race_index < self.race_checkpoints.len() {
            let idx = self.missions.race_index;
            let cp = &self.race_checkpoints[idx];
            if dist2(px, py, cp.x, cp.y) <= cp.radius * cp.radius {
                self.race_checkpoints[idx].reached = true;
                self.missions.race_index += 1;
                events.push(CityEvent::Sfx("coin"));
                if self.missions.race_index >= self.race_checkpoints.len() {
                    self.missions.race_done = true;
                    self.cash += 2500;
                    self.score += 2500;
                    self.spawn_float(px, py - 20.0, "🏁 CARRERA +$2500!", "#22d3ee");
                    events.push(CityEvent::Sfx("stage_clear"));
                }
            }
        }

        // 6b. Demolición (4 Torretas)
        let left_t = self.turrets.iter().filter(|t| t.alive).count() as u32;
        self.missions.turrets_left = left_t;
        if destroyed_turret && left_t == 0 && !self.missions.demolition_done {
            self.missions.demolition_done = true;
            self.cash += 3000;
            self.score += 3000;
            self.spawn_float(px, py - 20.0, "💥 BASE DESTRUIDA +$3000!", "#f97316");
            events.push(CityEvent::Sfx("stage_clear"));
        }

        // 6c. Entrega Express
        match self.missions.delivery_state {
            DeliveryState::Ready => {
                let (dx, dy) = self.missions.delivery_pickup;
                if dist2(px, py, dx, dy) <= 44.0 * 44.0 {
                    self.missions.delivery_state = DeliveryState::Carrying;
                    self.active_hint = "🚚 ¡LLEVA LOS TUBOS DE ORO A LA PLAZA CENTRAL!".to_string();
                    self.hint_timer = 180;
                    events.push(CityEvent::Sfx("key_get"));
                }
            }
            DeliveryState::Carrying => {
                let (dx, dy) = self.missions.delivery_dropoff;
                if dist2(px, py, dx, dy) <= 52.0 * 52.0 {
                    self.missions.delivery_state = DeliveryState::Done;
                    self.cash += 2000;
                    self.score += 2000;
                    self.spawn_float(px, py - 20.0, "🚚 ENTREGA +$2000!", "#4ade80");
                    events.push(CityEvent::Sfx("stage_clear"));
                }
            }
            DeliveryState::Done => {}
        }

        // 6d. Jefe del Cartel Don Bowser-Mob
        if boss_killed && !self.missions.boss_done {
            self.missions.boss_done = true;
            self.spawn_float(px, py - 24.0, "👑 ¡DON BOWSER CAÍDO +$5000!", "#facc15");
            events.push(CityEvent::Sfx("stage_clear"));
        }

        // 7. Respawn instantáneo sin Game Over
        if self.player.hp <= 0.0 {
            self.player.hp = self.player.max_hp;
            self.player.vehicle_id = None;
            self.player.x = 48.0 * 32.0;
            self.player.y = 38.0 * 32.0;
            self.wanted_level = 0;
            self.chaos_meter = 0.0;
            self.spawn_float(self.player.x, self.player.y - 20.0, "¡HOSPITAL PLAZA!", "#f87171");
        }

        // 8. Partículas y textos flotantes
        for p in &mut self.particles {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 1;
        }
        self.particles.retain(|p| p.life > 0);
        for ft in &mut self.float_texts {
            ft.y -= 0.6;
            ft.life -= 1;
        }
        self.float_texts.retain(|ft| ft.life > 0);
        for sm in &mut self.skid_marks {
            sm.alpha -= 0.004;
        }
        self.skid_marks.retain(|sm| sm.alpha > 0.02);

        // 9. Cámara suave 360°
        let max_cam_x = (COLS as f32 * TILE_SIZE - view_w).max(0.0);
        let max_cam_y = (ROWS as f32 * TILE_SIZE - view_h).max(0.0);
        let target_cx = (self.player.x - view_w * 0.5).clamp(0.0, max_cam_x);
        let target_cy = (self.player.y - view_h * 0.5).clamp(0.0, max_cam_y);
        self.camera_x += (target_cx - self.camera_x) * 0.16;
        self.camera_y += (target_cy - self.camera_y) * 0.16;

        self.prev_fire = input.fire;
        self.prev_spin = input.spin;
        self.prev_jump = input.jump;
        events
    }

    pub fn to_frame_json(&self, events: &[CityEvent]) -> String {
        let mut s = String::with_capacity(4096);
        let _ = write!(
            s,
            "{{\"frameCount\":{},\"cash\":{},\"score\":{},\"wantedLevel\":{},\"cameraX\":{:.1},\"cameraY\":{:.1},\"screenShake\":{:.1},\"hintTimer\":{},\"activeHint\":\"{}\",",
            self.frame_count,
            self.cash,
            self.score,
            self.wanted_level,
            self.camera_x,
            self.camera_y,
            self.screen_shake,
            self.hint_timer,
            self.active_hint.replace('"', "'")
        );

        let vid_str = match self.player.vehicle_id {
            Some(id) => id.to_string(),
            None => "null".to_string(),
        };
        let _ = write!(
            s,
            "\"player\":{{\"x\":{:.1},\"y\":{:.1},\"vx\":{:.2},\"vy\":{:.2},\"angle\":{:.3},\"hp\":{:.1},\"maxHp\":{:.1},\"vehicleId\":{},\"dashTimer\":{},\"invulnTimer\":{},\"animTick\":{}}},",
            self.player.x,
            self.player.y,
            self.player.vx,
            self.player.vy,
            self.player.angle,
            self.player.hp,
            self.player.max_hp,
            vid_str,
            self.player.dash_timer,
            self.player.invuln_timer,
            self.player.anim_tick
        );

        s.push_str("\"vehicles\":[");
        for (i, v) in self.vehicles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"kind\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"z\":{:.1},\"vx\":{:.2},\"vy\":{:.2},\"angle\":{:.3},\"speed\":{:.2},\"hp\":{:.1},\"maxHp\":{:.1},\"color\":\"{}\",\"accent\":\"{}\",\"driver\":\"{}\",\"nitro\":{:.1},\"drifting\":{},\"sirenTick\":{}}}",
                v.id, v.kind.as_str(), v.x, v.y, v.z, v.vx, v.vy, v.angle, v.speed, v.hp, v.max_hp, v.color, v.accent, v.driver.as_str(), v.nitro, v.drifting, v.siren_tick
            );
        }
        s.push_str("],\"npcs\":[");
        for (i, n) in self.npcs.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"kind\":\"{}\",\"x\":{:.1},\"y\":{:.1},\"angle\":{:.3},\"hp\":{:.1},\"maxHp\":{:.1},\"alive\":{}}}",
                n.id, n.kind.as_str(), n.x, n.y, n.angle, n.hp, n.max_hp, n.alive
            );
        }
        s.push_str("],\"turrets\":[");
        for (i, t) in self.turrets.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"hp\":{:.1},\"maxHp\":{:.1},\"alive\":{}}}",
                t.id, t.x, t.y, t.hp, t.max_hp, t.alive
            );
        }
        s.push_str("],\"projectiles\":[");
        for (i, p) in self.projectiles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"vx\":{:.2},\"vy\":{:.2},\"owner\":\"{}\",\"dmg\":{:.1},\"radius\":{:.1},\"color\":\"{}\",\"life\":{}}}",
                p.id, p.x, p.y, p.vx, p.vy, if p.player_owned { "player" } else { "enemy" }, p.dmg, p.radius, p.color, p.life
            );
        }
        s.push_str("],\"particles\":[");
        for (i, p) in self.particles.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"color\":\"{}\",\"size\":{:.1},\"life\":{},\"maxLife\":{}}}",
                p.id, p.x, p.y, p.color, p.size, p.life, p.max_life
            );
        }
        s.push_str("],\"floatTexts\":[");
        for (i, f) in self.float_texts.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"id\":{},\"x\":{:.1},\"y\":{:.1},\"text\":\"{}\",\"color\":\"{}\",\"life\":{},\"maxLife\":{}}}",
                f.id, f.x, f.y, f.text.replace('"', "'"), f.color, f.life, f.max_life
            );
        }
        s.push_str("],\"skidMarks\":[");
        for (i, sm) in self.skid_marks.iter().enumerate() {
            if i > 0 { s.push(','); }
            let _ = write!(
                s,
                "{{\"x\":{:.1},\"y\":{:.1},\"angle\":{:.3},\"alpha\":{:.2}}}",
                sm.x, sm.y, sm.angle, sm.alpha
            );
        }
        let _ = write!(
            s,
            "],\"missions\":{{\"raceDone\":{},\"raceIndex\":{},\"demolitionDone\":{},\"turretsLeft\":{},\"deliveryState\":\"{}\",\"bossDone\":{}}},\"events\":[",
            self.missions.race_done,
            self.missions.race_index,
            self.missions.demolition_done,
            self.missions.turrets_left,
            self.missions.delivery_state.as_str(),
            self.missions.boss_done
        );
        for (i, ev) in events.iter().enumerate() {
            if i > 0 { s.push(','); }
            match ev {
                CityEvent::Sfx(id) => { let _ = write!(s, "{{\"type\":\"sfx\",\"id\":\"{}\"}}", id); }
                CityEvent::Haptic(kind) => { let _ = write!(s, "{{\"type\":\"haptic\",\"kind\":\"{}\"}}", kind); }
            }
        }
        s.push_str("]}");
        s
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rust_city_walking_driving_drift_and_missions() {
        let mut w = CityWorld::new();
        let start_x = w.player.x;
        // Walk left toward Kart Turbo at col 46
        let left_in = CityInput { left: true, ..Default::default() };
        for _ in 0..10 {
            w.step(left_in, 520.0, 288.0);
        }
        assert!(w.player.x < start_x);

        // Press Y to mount Kart Turbo
        let mount_in = CityInput { spin: true, ..Default::default() };
        w.step(mount_in, 520.0, 288.0);
        assert!(w.player.vehicle_id.is_some());

        // Drive right with Nitro + Drift
        let drive_in = CityInput { right: true, jump: true, run: true, ..Default::default() };
        for _ in 0..20 {
            w.step(drive_in, 520.0, 288.0);
        }
        let vid = w.player.vehicle_id.unwrap();
        let v = w.vehicles.iter().find(|v| v.id == vid).unwrap();
        assert!(v.speed > 4.0);
        assert!(v.nitro < 100.0);

        // Fire projectile
        let fire_in = CityInput { fire: true, ..Default::default() };
        w.step(fire_in, 520.0, 288.0);
        assert!(!w.projectiles.is_empty());

        // Pay'n'Spray clears wanted level
        w.wanted_level = 3;
        w.player.x = w.garages[0].x + 20.0;
        w.player.y = w.garages[0].y + 20.0;
        if let Some(veh) = w.vehicles.iter_mut().find(|v| v.id == vid) {
            veh.x = w.player.x;
            veh.y = w.player.y;
        }
        w.step(CityInput::default(), 520.0, 288.0);
        assert_eq!(w.wanted_level, 0);
    }
}
