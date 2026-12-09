// ============================================================================
// R-22 BAMBOO PEAKS (360 x 100): misty terraces climbing up to a temple on
// the summit. The Misty Village, the Lower Terrace (with its spike ravine,
// Crane Rock and the Bamboo Grove), the Kite Chasm (with its island), the
// Tea House (with its cellar and pond), the Mist Chasm (with a floating
// rock), the Summit Temple and the Peak Village.
//  - X waters the bamboo: a shoot grows into a stalk, and you ride it up.
//  - Y swings the sickle: a stalk falls away from you as a bridge.
// ============================================================================

use super::Gen;
use crate::sim::bamboo::{ARENA_FLOOR, MANTIS_H, MANTIS_W};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
/// Ground of the Misty Village, the Lower Terrace, the upper terrace and
/// the summit
const G: i32 = 78;
const T1: i32 = 71;
const T2: i32 = 64;
const TOP: i32 = 57;

/// A terrace of grass with earth below, from `top` down to the ground
fn terrace(g: &mut Gen, c0: i32, c1: i32, top: i32) {
    let w = c1 - c0 + 1;
    g.rect(c0, top, w, 1, tile::GRASS);
    g.rect(c0, top + 1, w, G - top, tile::DIRT);
}

/// A chasm in a terrace: open down to `floor` (exclusive), with spikes there
fn chasm(g: &mut Gen, c0: i32, c1: i32, top: i32, floor: i32) {
    let w = c1 - c0 + 1;
    g.rect(c0, top, w, floor - top, tile::AIR);
    g.rect(c0, floor, w, 1, tile::SPIKES);
}

/// A stalk of bamboo standing on the ground at (c, base + 1), `h` tall
fn stalk(g: &mut Gen, c: i32, base: i32, h: i32) {
    g.rect(c, base - h + 1, 1, h, tile::BAMBOO);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Bamboo, COLS, ROWS, 2_222_222);
    g.w.hint = "Misty Village • X waters the bamboo • Y fells a stalk as a bridge".to_string();

    let w = COLS as i32 - 2;
    // Ground: grass, earth and stone
    g.rect(1, G, w, 1, tile::GRASS);
    g.rect(1, G + 1, w, 4, tile::DIRT);
    g.rect(1, G + 5, w, ROWS as i32 - G - 6, tile::STONE);
    // The three terraces
    terrace(&mut g, 47, 103, T1);
    terrace(&mut g, 104, 262, T2);
    terrace(&mut g, 263, COLS as i32 - 2, TOP);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Misty Village: a shoot by the cliff takes you up to the terrace
    // ------------------------------------------------------------------
    g.set(46, G - 1, tile::SHOOT);

    // ------------------------------------------------------------------
    // 2. Lower Terrace: a spike ravine (fell the stalk at its edge to cross
    //    it), Crane Rock (only a tall stalk reaches it) and the Bamboo Grove,
    //    whose stalks hide a hollow in the cliff
    // ------------------------------------------------------------------
    chasm(&mut g, 74, 84, T1, 77);
    g.set(72, T1 - 1, tile::SHOOT);
    g.rect(93, 57, 4, 4, tile::ROCK);
    g.set(91, T1 - 1, tile::SHOOT);
    stalk(&mut g, 97, T1 - 1, 5);
    stalk(&mut g, 99, T1 - 1, 7);
    stalk(&mut g, 101, T1 - 1, 5);
    // The elevator up to the upper terrace
    g.set(103, T1 - 1, tile::SHOOT);
    // The hollow at the foot of the cliff, walled by a stalk
    g.rect(104, 67, 1, 4, tile::AIR);
    stalk(&mut g, 104, T1 - 1, 4);
    g.rect(105, 67, 3, 4, tile::AIR);
    g.secret(104, 67, 4, 4);

    // ------------------------------------------------------------------
    // 3. Kite Chasm: two gaps with an island between them. One stalk on
    //    each side becomes a bridge.
    // ------------------------------------------------------------------
    chasm(&mut g, 124, 132, T2, 77);
    chasm(&mut g, 137, 147, T2, 77);
    g.set(122, T2 - 1, tile::SHOOT);
    g.set(136, T2 - 1, tile::SHOOT);

    // ------------------------------------------------------------------
    // 4. Tea House: a cellar down a shaft (a shoot takes you back up) and a
    //    fishing pond
    // ------------------------------------------------------------------
    g.rect(172, T2, 2, 6, tile::AIR);
    g.rect(166, 70, 16, 5, tile::AIR);
    g.set(173, 74, tile::SHOOT);
    g.secret(166, 70, 16, 5);
    g.rect(186, T2, 7, 4, tile::WATER);

    // ------------------------------------------------------------------
    // 5. Mist Chasm: one long gap, a floating rock above it and the cliff
    //    up to the summit
    // ------------------------------------------------------------------
    chasm(&mut g, 244, 255, T2, 77);
    g.set(242, T2 - 1, tile::SHOOT);
    g.rect(239, 50, 3, 2, tile::ROCK);
    g.set(262, T2 - 1, tile::SHOOT);

    // ------------------------------------------------------------------
    // 6. Summit Temple: three shoots in the arena floor
    // ------------------------------------------------------------------
    for c in [282, 290, 298] {
        g.set(c, ARENA_FLOOR - 1, tile::SHOOT);
    }

    // ------------------------------------------------------------------
    // 7. Peak Village: the pond and the pagoda balcony, high above a shoot
    // ------------------------------------------------------------------
    g.rect(342, TOP, 8, 4, tile::WATER);
    g.set(352, TOP - 1, tile::SHOOT);
    g.rect(353, 49, 5, 1, tile::PLANK);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Shrines, portal, Combat Challenge and guardian
    // ------------------------------------------------------------------
    g.shrine(7, G, "MISTY VILLAGE", tile::GRASS);
    g.shrine(318, TOP, "PEAK VILLAGE", tile::GRASS);
    g.shrine(52, T1, "LOWER TERRACE", tile::GRASS);
    g.shrine(114, T2, "KITE LEDGE", tile::GRASS);
    g.shrine(158, T2, "TEA HOUSE", tile::GRASS);
    g.shrine(232, T2, "MIST CHASM", tile::GRASS);
    g.shrine(268, TOP, "SUMMIT TEMPLE", tile::GRASS);
    g.portal_at_shrine(1);
    // Combat Challenge: firm ground in 325..=339 with open air above
    g.brawl(
        "PEAK DOJO BRAWL",
        332,
        TOP,
        &[EnemyKind::MistFrog, EnemyKind::KiteSparrow, EnemyKind::NutMonkey, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::JadeMantis, "JADE MANTIS", 292, ARENA_FLOOR, MANTIS_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = MANTIS_H;
        gd.y = ARENA_FLOOR as f32 * TS - MANTIS_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Jade Leaves (goals)
    // ------------------------------------------------------------------
    g.fragment(94, 56, "On top of Crane Rock, above the Lower Terrace");
    g.fragment(106, 70, "In the hollow behind the bamboo of the grove");
    g.fragment(134, 62, "On the island in the middle of the Kite Chasm");
    g.fragment(179, 74, "In the cellar of the Tea House");
    g.fragment(240, 49, "On the floating rock above the Mist Chasm");
    g.fragment(355, 48, "On the pagoda balcony of the Peak Village");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Villagers, quest, shop and ring trials
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "SAGE REED",
        22,
        G,
        &[
            "Welcome to the Bamboo Peaks, traveler! Our terraces climb all the way up to the summit temple.",
            "Press X to water the bamboo. A shoot grows into a stalk, and if you stand on it, it lifts you up.",
            "Press Y to swing the sickle. A felled stalk falls away from you and lies down as a bridge.",
            "The stump turns back into a shoot, so you can always grow it again. Bamboo is patient.",
            "The Jade Mantis guards the temple. Its armour is jade... but nothing stands firm on a growing bamboo.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "PEDDLER JUN",
        33,
        G,
        &["Tea, rope and good boots for the climb! ▲ to buy."],
        &[
            (ShopKind::TreasureMap, 25),
            (ShopKind::BlockPack, 20),
            (ShopKind::DashTurbo, 70),
            (ShopKind::HeartContainer, 55),
            (ShopKind::OrbMagnet, 40),
        ],
    );
    g.npc(
        NpcKind::Kid,
        "LITTLE KOI",
        39,
        G,
        &[
            "Stand on a shoot and water it: you go up like on an elevator! Water it again to go higher.",
            "A stalk falls the way you face. Turn your back to the gap and it falls the wrong way!",
            "Nut monkeys hate water. Splash them and they tumble down from their bamboo.",
            "Kite sparrows swoop when you walk under them. Keep moving!",
        ],
        &[],
    );
    g.quest(
        2,
        "THE TEA KETTLE",
        96,
        56,
        "LITTLE KOI: A crane took my grandma's tea kettle and left it somewhere high up! Can you get it back?",
        "LITTLE KOI: The cranes nest on Crane Rock, above the Lower Terrace. Only a tall bamboo gets there!",
        "LITTLE KOI: Grandma's kettle! Now we can have tea at the top of the world. Thank you!",
    );

    // World decoration (>= 12)
    g.decor(DecorKind::Sign, 3, G);
    g.decor(DecorKind::HouseA, 13, G);
    g.decor(DecorKind::StoneLantern, 18, G);
    g.decor(DecorKind::Lamp, 27, G);
    g.decor(DecorKind::Pagoda, 30, G);
    g.decor(DecorKind::Bush, 37, G);
    g.decor(DecorKind::StoneLantern, 56, T1);
    g.decor(DecorKind::Rock, 64, T1);
    g.decor(DecorKind::Flowers, 88, T1);
    g.decor(DecorKind::StoneLantern, 110, T2);
    g.decor(DecorKind::Bush, 152, T2);
    g.decor(DecorKind::Pagoda, 164, T2);
    g.decor(DecorKind::StoneLantern, 184, T2);
    g.decor(DecorKind::Rock, 222, T2);
    g.decor(DecorKind::StoneLantern, 272, TOP);
    g.decor(DecorKind::StoneLantern, 308, TOP);
    g.decor(DecorKind::HouseB, 312, TOP);
    g.decor(DecorKind::Pagoda, 355, TOP);

    // 2 ring trials
    g.trial(
        "VILLAGE SPRINT",
        3,
        G,
        &[(8, 74), (13, 73), (18, 74), (23, 72), (28, 73), (33, 74)],
        20,
    );
    g.trial(
        "TERRACE DASH",
        55,
        T1,
        &[(58, 67), (62, 66), (66, 67), (86, 67), (90, 66), (94, 67)],
        24,
    );

    // ------------------------------------------------------------------
    // Relics, chests, orbs, blocks and fishing
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 105, 70, 0);
    g.pickup(PickupKind::Relic, 135, 62, 0);
    g.pickup(PickupKind::Relic, 168, 74, 0);
    g.pickup(PickupKind::Relic, 241, 49, 0);
    g.pickup(PickupKind::Relic, 356, 48, 0);

    g.chest(36, G, ChestLoot::Orbs(15), false);
    g.chest(60, T1, ChestLoot::Orbs(20), false);
    g.chest(107, 71, ChestLoot::Orbs(20), false);
    g.chest(150, T2, ChestLoot::Orbs(25), false);
    g.chest(176, 75, ChestLoot::HeartContainer, false);
    g.chest(312, TOP, ChestLoot::Orbs(25), false);
    g.chest(11, G, ChestLoot::Orbs(30), true);
    g.chest(258, T2, ChestLoot::Orbs(30), true);

    g.orb_arc(42, 74, 4, 2.0);
    g.orbs(46, 74, 1, 0, 0);
    g.orbs(56, 69, 14, 1, 0);
    g.orb_arc(73, 68, 13, 3.0);
    g.orbs(91, 66, 1, 0, -1);
    g.orbs(91, 62, 1, 0, 0);
    g.orbs(97, 64, 1, 0, 0);
    g.orbs(99, 62, 1, 0, 0);
    g.orbs(101, 64, 1, 0, 0);
    g.orbs(106, 62, 14, 1, 0);
    g.orb_arc(123, 61, 25, 3.0);
    g.orbs(152, 62, 18, 1, 0);
    g.orbs(167, 73, 12, 1, 0);
    g.orb_arc(196, 61, 30, 2.0);
    g.orb_arc(243, 61, 14, 3.0);
    g.orbs(264, 55, 10, 1, 0);
    g.orbs(276, 54, 28, 1, 0);
    g.orb_arc(306, 54, 12, 2.0);

    for (c, r) in [(30, 74), (95, 56), (180, 72), (226, 61), (300, 54), (340, 54)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 76), (66, 69), (118, 62), (160, 62), (236, 62), (270, 55)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(24, 76), (112, 62), (320, 55)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(184, T2, 1);
    g.fishing_spot(194, T2, -1);
    g.fishing_spot(340, TOP, 1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemies (all of them can be beaten; the first golden one is a frog)
    // ------------------------------------------------------------------
    for (c, r) in [(28, G), (62, T1), (88, T1), (154, T2), (204, T2), (226, T2), (322, TOP)] {
        g.enemy(EnemyKind::MistFrog, c, r, -1.0);
    }
    for (c, r) in [(80, 66), (128, 58), (142, 57), (215, 58), (250, 57), (310, 51)] {
        g.enemy(EnemyKind::KiteSparrow, c, r, -1.0);
    }
    for (c, r) in [(97, 66), (99, 64), (101, 66), (198, T2), (346, TOP)] {
        g.enemy(EnemyKind::NutMonkey, c, r, -1.0);
    }

    g.finish(0)
}
