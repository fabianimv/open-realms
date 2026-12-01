// ============================================================================
// REINOS ABIERTOS 2.0 (Rust Native 60Hz Engine) - Core Types
// ============================================================================

pub const TS: f32 = 32.0;
pub const EXPLORE_CELL: usize = 4;

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum RealmId {
    Roots = 0,
    Ink = 1,
    Magnet = 2,
}

impl RealmId {
    pub fn from_index(idx: usize) -> Self {
        match idx {
            0 => RealmId::Roots,
            1 => RealmId::Ink,
            _ => RealmId::Magnet,
        }
    }

    pub fn as_str(&self) -> &'static str {
        match self {
            RealmId::Roots => "roots",
            RealmId::Ink => "ink",
            RealmId::Magnet => "magnet",
        }
    }
}

pub mod tile {
    pub const AIR: u8 = 0;
    pub const DIRT: u8 = 1;
    pub const STONE: u8 = 2;
    pub const BEDROCK: u8 = 3;
    pub const GRASS: u8 = 4;
    pub const ORE: u8 = 5;
    pub const CRYSTAL: u8 = 6;
    pub const NIGHT_PLAT: u8 = 7;
    pub const VINE: u8 = 8;
    pub const CLOUD: u8 = 9;
    pub const ROCK: u8 = 10;
    pub const WATER: u8 = 11;
    pub const MAGNET_RED: u8 = 12;
    pub const MAGNET_BLUE: u8 = 13;
    pub const SPIKES: u8 = 14;
    pub const METAL: u8 = 15;
    pub const PLANK: u8 = 16;
    pub const CORAL: u8 = 17;
    pub const INK_SEA: u8 = 18;
    pub const ROOT: u8 = 19;
}

pub mod paint {
    pub const NONE: u8 = 0;
    pub const BLUE: u8 = 1;
    pub const ORANGE: u8 = 2;
    pub const GREEN: u8 = 3;
}

#[derive(Clone, Copy, Debug, Default)]
pub struct RealmInput {
    pub left: bool,
    pub right: bool,
    pub up: bool,
    pub down: bool,
    pub jump: bool, // A
    pub run: bool,  // B
    pub fire: bool, // X
    pub spin: bool, // Y
}

impl RealmInput {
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
pub enum EnemyKind {
    Mole,
    Shade,
    Gull,
    Eraser,
    Jelly,
    Crab,
    Drone,
}

impl EnemyKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            EnemyKind::Mole => "mole",
            EnemyKind::Shade => "shade",
            EnemyKind::Gull => "gull",
            EnemyKind::Eraser => "eraser",
            EnemyKind::Jelly => "jelly",
            EnemyKind::Crab => "crab",
            EnemyKind::Drone => "drone",
        }
    }

    pub fn stats(&self) -> (f32, f32, i32) {
        match self {
            EnemyKind::Mole => (24.0, 20.0, 1),
            EnemyKind::Shade => (22.0, 22.0, 1),
            EnemyKind::Gull => (26.0, 16.0, 2),
            EnemyKind::Eraser => (26.0, 22.0, 2),
            EnemyKind::Jelly => (22.0, 24.0, 2),
            EnemyKind::Crab => (28.0, 18.0, 2),
            EnemyKind::Drone => (24.0, 18.0, 1),
        }
    }
}

#[derive(Clone, Debug)]
pub struct Enemy {
    pub id: u32,
    pub kind: EnemyKind,
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub vx: f32,
    pub vy: f32,
    pub hp: i32,
    pub alive: bool,
    pub dir: f32,
    pub home_x: f32,
    pub home_y: f32,
    pub tick: u32,
    pub hurt_timer: i32,
    pub night_only: bool,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum GuardianKind {
    KingMole,
    ChromaKraken,
    MagnetLeviathan,
}

impl GuardianKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            GuardianKind::KingMole => "king_mole",
            GuardianKind::ChromaKraken => "chroma_kraken",
            GuardianKind::MagnetLeviathan => "magnet_leviathan",
        }
    }
}

#[derive(Clone, Debug)]
pub struct Guardian {
    pub kind: GuardianKind,
    pub name: &'static str,
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub vx: f32,
    pub vy: f32,
    pub hp: i32,
    pub max_hp: i32,
    pub active: bool,
    pub defeated: bool,
    pub phase: u8,
    pub state_timer: i32,
    pub hurt_timer: i32,
    pub polarity: i8,
    pub needed_color: u8,
    pub home_x: f32,
    pub home_y: f32,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum PickupKind {
    Orb,
    Heart,
    Seed,
    Relic,
    UpDoubleJump,
    UpDiamondDrill,
    UpPaintOrange,
    UpPaintGreen,
    UpOxygen,
    UpMagnetBoots,
}

impl PickupKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            PickupKind::Orb => "orb",
            PickupKind::Heart => "heart",
            PickupKind::Seed => "seed",
            PickupKind::Relic => "relic",
            PickupKind::UpDoubleJump => "up_double_jump",
            PickupKind::UpDiamondDrill => "up_diamond_drill",
            PickupKind::UpPaintOrange => "up_paint_orange",
            PickupKind::UpPaintGreen => "up_paint_green",
            PickupKind::UpOxygen => "up_oxygen",
            PickupKind::UpMagnetBoots => "up_magnet_boots",
        }
    }
}

#[derive(Clone, Debug)]
pub struct Pickup {
    pub id: u32,
    pub kind: PickupKind,
    pub x: f32,
    pub y: f32,
    pub taken: bool,
    pub respawn: i32,
    pub respawn_timer: i32,
    pub bob: i32,
}

#[derive(Clone, Debug)]
pub struct Fragment {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub taken: bool,
    pub hint: &'static str,
}

#[derive(Clone, Debug)]
pub struct Shrine {
    pub id: usize,
    pub x: f32,
    pub y: f32,
    pub active: bool,
    pub name: &'static str,
}

#[derive(Clone, Debug)]
pub struct Beacon {
    pub id: u32,
    pub x: f32,
    pub y: f32,
    pub color: u8,
    pub lit: bool,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum ZoneKind {
    Updraft,
    Bubbles,
}

#[derive(Clone, Debug)]
pub struct Zone {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub kind: ZoneKind,
    pub force: f32,
}

#[derive(Clone, Debug)]
pub struct Sunflower {
    pub id: u32,
    pub x: f32,
    pub y: f32,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum ProjectileKind {
    Paint,
    Pulse,
    Shockwave,
    BossOrb,
}

impl ProjectileKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            ProjectileKind::Paint => "paint",
            ProjectileKind::Pulse => "pulse",
            ProjectileKind::Shockwave => "shockwave",
            ProjectileKind::BossOrb => "boss_orb",
        }
    }
}

#[derive(Clone, Debug)]
pub struct Projectile {
    pub id: u32,
    pub kind: ProjectileKind,
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub color: u8,
    pub life: i32,
    pub player_owned: bool,
}

#[derive(Clone, Debug)]
pub struct Particle {
    pub x: f32,
    pub y: f32,
    pub vx: f32,
    pub vy: f32,
    pub life: i32,
    pub max_life: i32,
    pub color: &'static str,
    pub size: f32,
    pub gravity: f32,
}

#[derive(Clone, Debug)]
pub struct FloatText {
    pub x: f32,
    pub y: f32,
    pub text: String,
    pub color: &'static str,
    pub life: i32,
}

#[derive(Clone, Debug, Default)]
pub struct Upgrades {
    pub double_jump: bool,
    pub diamond_drill: bool,
    pub paint_orange: bool,
    pub paint_green: bool,
    pub oxygen_tank: bool,
    pub magnet_boots: bool,
}

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
pub enum StuckState {
    None,
    WallLeft,
    WallRight,
    Ceiling,
}

impl StuckState {
    pub fn as_str(&self) -> &'static str {
        match self {
            StuckState::None => "none",
            StuckState::WallLeft => "wall_left",
            StuckState::WallRight => "wall_right",
            StuckState::Ceiling => "ceiling",
        }
    }
}

#[derive(Clone, Debug)]
pub struct Player {
    pub x: f32,
    pub y: f32,
    pub w: f32,
    pub h: f32,
    pub vx: f32,
    pub vy: f32,
    pub facing: f32,
    pub on_ground: bool,
    pub coyote: i32,
    pub jump_buffer: i32,
    pub air_jumps: i32,
    pub jump_rising: bool,
    pub hp: i32,
    pub max_hp: i32,
    pub invuln: i32,
    pub climbing: bool,
    pub swimming: bool,
    pub gliding: bool,
    pub stuck: StuckState,
    pub magnet_cling: bool,
    pub oxygen: i32,
    pub max_oxygen: i32,
    pub polarity: i8,
    pub polarity_cooldown: i32,
    pub paint_color: u8,
    pub seeds: i32,
    pub tool_cooldown: i32,
    pub drilling: i32,
    pub dash_timer: i32,
    pub dash_cooldown: i32,
    pub slamming: bool,
    pub anim: u32,
    pub last_safe_x: f32,
    pub last_safe_y: f32,
    pub death_timer: i32,
}

#[derive(Clone, Debug)]
pub enum RealmEvent {
    Sfx(&'static str),
    Bgm(&'static str),
    Haptic(&'static str),
    Cleared {
        realm_index: usize,
        score: i32,
        orbs: i32,
        relics: i32,
        explored_pct: u32,
        time_frames: u64,
    },
}

pub struct RealmWorld {
    pub realm: RealmId,
    pub level_index: usize,
    pub cols: usize,
    pub rows: usize,
    pub tiles: Vec<u8>,
    pub paint: Vec<u8>,
    pub tile_damage: Vec<u8>,
    pub explored: Vec<u8>,
    pub explored_cols: usize,
    pub explored_rows: usize,
    pub tile_version: u32,
    pub explored_version: u32,
    pub player: Player,
    pub upgrades: Upgrades,
    pub enemies: Vec<Enemy>,
    pub guardian: Option<Guardian>,
    pub pickups: Vec<Pickup>,
    pub fragments: Vec<Fragment>,
    pub fragments_needed: i32,
    pub relics_total: i32,
    pub relics_collected: i32,
    pub shrines: Vec<Shrine>,
    pub beacons: Vec<Beacon>,
    pub zones: Vec<Zone>,
    pub sunflowers: Vec<Sunflower>,
    pub projectiles: Vec<Projectile>,
    pub particles: Vec<Particle>,
    pub float_texts: Vec<FloatText>,
    pub portal_x: f32,
    pub portal_y: f32,
    pub portal_open: bool,
    pub respawn_shrine: usize,
    pub orbs: i32,
    pub score: i32,
    pub clock: u32,
    pub day_length: u32,
    pub has_day_night: bool,
    pub is_night: bool,
    pub camera_x: f32,
    pub camera_y: f32,
    pub shake: f32,
    pub frame: u64,
    pub hint: String,
    pub hint_timer: i32,
    pub cleared: bool,
    pub clear_timer: i32,
    pub request_next: bool,
    pub prev_jump: bool,
    pub prev_fire: bool,
    pub prev_spin: bool,
    pub prev_up: bool,
    pub prev_run: bool,
    pub next_id: u32,
    pub deaths: u32,
    pub return_hold: i32,
    pub backdrop_row: Vec<i16>,
    // Track incremental changes so FFI JSON stays fast at 60Hz
    pub dirty_tiles: Vec<(usize, usize, u8)>,
    pub dirty_paint: Vec<(usize, usize, u8)>,
    pub dirty_explore: Vec<usize>,
}
