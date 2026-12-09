// ============================================================================
// R-21 SNOW GLOBE VILLAGE (360 x 100): a whole village inside a snow globe.
// The Glass Plaza, Sled Hill (with the snow burrow), the Ice Gate (with its
// icicle pit), the Gift Factory (with the gift scale), the Frozen Pond (with
// its cellar), the Pine Wood (with the hollow pine), the Golem Bakery and the
// Toy Market.
//  - X tilts the globe to the left and Y to the right (one step at a time:
//    left, level, right).
//  - Gift boxes slide downhill one cell at a time and drop into gaps: they
//    plug pits, free doorways, weigh down scales and squash critters.
//  - On a tilted globe you drift downhill too, much faster on the ice.
// ============================================================================

use super::Gen;
use crate::sim::globe::{
    ARENA_FLOOR, ARENA_L, ARENA_R, GATE_C, GATE_R0, GOLEM_H, GOLEM_W, SCALE_C, SCALE_R,
};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
/// Ground of the west and of the upper town (from `UP_C0` eastward)
const G: i32 = 78;
const UP: i32 = 70;
const UP_C0: i32 = 165;
/// Top of the Sled Hill plateau
const HILL: i32 = 66;

/// A column of snow with earth below, from `top` down to the ground
fn hill(g: &mut Gen, c: i32, w: i32, top: i32) {
    g.rect(c, top, w, 1, tile::SNOW);
    g.rect(c, top + 1, w, G - top, tile::DIRT);
}

/// A gift box (it slides when the globe is tilted)
fn gift(g: &mut Gen, c: i32, r: i32) {
    g.set(c, r, tile::GIFT);
    let i = (r as usize * g.w.cols + c as usize) as u32;
    g.w.gifts.push(i);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Globe, COLS, ROWS, 2_121_212);
    g.w.hint = "Glass Plaza • X tilts the globe LEFT • Y tilts it RIGHT • Gift boxes slide downhill".to_string();

    let w = COLS as i32 - 2;
    // Ground: snow, earth and stone
    g.rect(1, G, w, 1, tile::SNOW);
    g.rect(1, G + 1, w, 4, tile::DIRT);
    g.rect(1, G + 5, w, ROWS as i32 - G - 6, tile::STONE);
    // Upper town (Frozen Pond, Pine Wood, Golem Bakery and Toy Market)
    let uw = COLS as i32 - 1 - UP_C0;
    g.rect(UP_C0, UP, uw, 1, tile::SNOW);
    g.rect(UP_C0, UP + 1, uw, 4, tile::DIRT);
    g.rect(UP_C0, UP + 5, uw, G - UP, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Glass Plaza: a first gift between two gingerbread kerbs, to try
    //    the tilt without any risk
    // ------------------------------------------------------------------
    g.set(42, G - 1, tile::GINGER);
    g.set(48, G - 1, tile::GINGER);
    gift(&mut g, 45, G - 1);

    // ------------------------------------------------------------------
    // 2. Sled Hill: stairs, a long plateau and the snow burrow, whose
    //    tunnel is plugged by a gift
    // ------------------------------------------------------------------
    hill(&mut g, 52, 3, 75);
    hill(&mut g, 55, 3, 72);
    hill(&mut g, 58, 3, 69);
    hill(&mut g, 61, 34, HILL);
    hill(&mut g, 95, 3, 69);
    hill(&mut g, 98, 3, 72);
    hill(&mut g, 101, 3, 75);
    // Kerb on the west edge of the plateau: gifts stop there
    g.set(62, HILL - 1, tile::GINGER);
    // The snow mound, its tunnel and the burrow
    g.rect(80, 61, 11, 5, tile::SNOW);
    g.rect(80, HILL - 1, 6, 1, tile::AIR);
    g.rect(86, 62, 4, 4, tile::AIR);
    g.secret(86, 62, 4, 4);
    gift(&mut g, 80, HILL - 1);

    // ------------------------------------------------------------------
    // 3. Ice Gate: a low tunnel through the rock, under hanging icicles.
    //    Its floor has a pit with spikes: slide the eight gifts in to
    //    fill it.
    // ------------------------------------------------------------------
    g.rect(112, 62, 18, 15, tile::ROCK);
    g.rect(113, 76, 17, 1, tile::SPIKES);
    g.rect(112, G - 1, 18, 1, tile::AIR);
    g.rect(114, G, 8, 1, tile::AIR);
    g.rect(114, G + 1, 8, 1, tile::SPIKES);
    for c in 104..=111 {
        gift(&mut g, c, G - 1);
    }

    // ------------------------------------------------------------------
    // 4. Gift Factory: a hall with a scale that only gifts can press. While
    //    a gift sits on it, the gate to the stairs stays open.
    // ------------------------------------------------------------------
    g.rect(134, 65, 23, 1, tile::GINGER);
    g.rect(134, 66, 1, 10, tile::GINGER);
    g.rect(GATE_C, 66, 1, GATE_R0 - 66, tile::GINGER);
    g.rect(GATE_C, GATE_R0, 1, 3, tile::GATE);
    g.set(136, G - 1, tile::GINGER);
    g.set(SCALE_C, SCALE_R, tile::PLATE);
    gift(&mut g, 138, G - 1);
    gift(&mut g, 139, G - 1);
    // Stairs up to the town
    hill(&mut g, 159, 3, 75);
    hill(&mut g, 162, 3, 72);

    // ------------------------------------------------------------------
    // 5. Frozen Pond: a rink of slippery ice. A hole in the ice leads to a
    //    cellar, but a gift is stuck at the bottom of it.
    // ------------------------------------------------------------------
    g.rect(175, UP, 38, 1, tile::ICE);
    g.rect(205, UP, 1, 3, tile::AIR);
    g.rect(197, UP + 2, 8, 1, tile::AIR);
    g.rect(190, UP + 1, 7, 3, tile::AIR);
    g.secret(190, UP + 1, 7, 3);
    gift(&mut g, 205, UP + 2);

    // ------------------------------------------------------------------
    // 6. Pine Wood: the hollow pine, its doorway plugged by two gifts
    // ------------------------------------------------------------------
    g.rect(236, 56, 4, 14, tile::BARK);
    g.rect(237, 64, 2, 6, tile::AIR);
    g.rect(236, UP - 2, 1, 2, tile::AIR);
    g.secret(237, 64, 2, 6);
    g.set(226, UP - 1, tile::GINGER);
    gift(&mut g, 236, UP - 2);
    gift(&mut g, 236, UP - 1);

    // ------------------------------------------------------------------
    // 7. Golem Bakery: the arena, with a gift at each end and a kerb that
    //    keeps them inside
    // ------------------------------------------------------------------
    g.set(ARENA_L - 1, ARENA_FLOOR - 1, tile::GINGER);
    g.set(ARENA_R + 1, ARENA_FLOOR - 1, tile::GINGER);
    gift(&mut g, ARENA_L + 1, ARENA_FLOOR - 1);
    gift(&mut g, ARENA_R - 1, ARENA_FLOOR - 1);

    // ------------------------------------------------------------------
    // 8. Toy Market: the fishing pool and the toy shop, whose door is
    //    blocked by two stacked gifts
    // ------------------------------------------------------------------
    g.rect(340, UP, 8, 4, tile::WATER);
    g.set(350, UP - 1, tile::GINGER);
    g.rect(353, 62, 5, 8, tile::GINGER);
    g.rect(354, 66, 4, 4, tile::AIR);
    g.rect(353, UP - 2, 1, 2, tile::AIR);
    g.secret(354, 66, 4, 4);
    gift(&mut g, 353, UP - 2);
    gift(&mut g, 353, UP - 1);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Shrines, portal, Combat Challenge and guardian
    // ------------------------------------------------------------------
    g.shrine(7, G, "GLASS PLAZA", tile::SNOW);
    g.shrine(318, UP, "TOY MARKET", tile::SNOW);
    g.shrine(70, HILL, "SLED HILL", tile::SNOW);
    g.shrine(169, UP, "GIFT FACTORY", tile::SNOW);
    g.shrine(216, UP, "FROZEN POND", tile::SNOW);
    g.shrine(250, UP, "PINE WOOD", tile::SNOW);
    g.shrine(260, UP, "GOLEM BAKERY", tile::SNOW);
    g.portal_at_shrine(1);
    // Combat Challenge: firm ground in 325..=339 with open air above
    g.brawl(
        "TOY BOX BRAWL",
        332,
        UP,
        &[EnemyKind::SledHare, EnemyKind::Gumdrop, EnemyKind::SnowSprite, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::GingerbreadGolem, "GINGERBREAD GOLEM", 290, ARENA_FLOOR, GOLEM_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = GOLEM_H;
        gd.y = ARENA_FLOOR as f32 * TS - GOLEM_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Snow Stars (goals)
    // ------------------------------------------------------------------
    g.fragment(88, 63, "In the snow burrow on Sled Hill");
    g.fragment(126, G - 1, "Inside the Ice Gate, past the icicle pit");
    g.fragment(158, G - 3, "Behind the scale gate of the Gift Factory");
    g.fragment(191, UP + 1, "In the cellar under the Frozen Pond");
    g.fragment(237, 65, "Inside the hollow pine of the Pine Wood");
    g.fragment(356, 67, "In the back room of the Toy Market");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Villagers, quest, shop and ring trials
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "MAYOR TINSEL",
        22,
        G,
        &[
            "Welcome to Snow Globe Village, traveler! Our whole village lives inside a glass globe.",
            "Press X to tilt the globe to the left and Y to tilt it to the right. Press again to level it.",
            "When the globe tilts, the gift boxes slide downhill and drop into any gap. So do you, a little!",
            "Gifts plug pits, free doorways and squash critters. And our scales only weigh presents.",
            "The Gingerbread Golem guards the bakery. Its icing is hard as rock... except against a flying gift.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "TOYMAKER POPPY",
        33,
        G,
        &["Toys and tools, all wrapped with a bow! ▲ to buy."],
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
        "LITTLE SKIP",
        39,
        G,
        &[
            "Tilt the globe while you stand on ice and you'll slide like a sled!",
            "Sled hares only ride downhill. When the globe is level they just hop around.",
            "Gumdrops hop toward you. A gift sliding into them squashes them flat!",
            "The snow sprites drift with the snow when the globe tilts. They come back when it's level.",
        ],
        &[],
    );
    g.quest(
        2,
        "THE RUNAWAY SLED",
        211,
        UP - 1,
        "LITTLE SKIP: My little sled slid away when the globe tilted! Can you find it for me?",
        "LITTLE SKIP: It slid all the way across the Frozen Pond, up in the town!",
        "LITTLE SKIP: My sled! I'll only ride it when the globe is level. Thank you!",
    );

    // World decoration (>= 12)
    g.decor(DecorKind::Sign, 3, G);
    g.decor(DecorKind::HouseA, 13, G);
    g.decor(DecorKind::SnowPine, 18, G);
    g.decor(DecorKind::Lamp, 27, G);
    g.decor(DecorKind::GiftStack, 30, G);
    g.decor(DecorKind::ToyBlocks, 36, G);
    g.decor(DecorKind::Sled, 50, G);
    g.decor(DecorKind::SnowPine, 74, HILL);
    g.decor(DecorKind::Sled, 93, HILL);
    g.decor(DecorKind::GiftStack, 132, G);
    g.decor(DecorKind::ToyBlocks, 144, G);
    g.decor(DecorKind::Lamp, 172, UP);
    g.decor(DecorKind::SnowPine, 222, UP);
    g.decor(DecorKind::Igloo, 231, UP);
    g.decor(DecorKind::SnowPine, 244, UP);
    g.decor(DecorKind::Furnace, 263, UP);
    g.decor(DecorKind::HouseB, 309, UP);
    g.decor(DecorKind::Carousel, 314, UP);
    g.decor(DecorKind::FairStall, 323, UP);
    g.decor(DecorKind::GiftStack, 349, UP);

    // 2 ring trials
    g.trial(
        "PLAZA SPRINT",
        3,
        G,
        &[(8, 74), (13, 73), (18, 74), (23, 72), (28, 73), (33, 74)],
        20,
    );
    g.trial(
        "SLED RUN",
        64,
        HILL,
        &[(68, 62), (73, 61), (78, 59), (84, 58), (89, 58), (93, 62)],
        20,
    );

    // ------------------------------------------------------------------
    // Relics, chests, orbs, blocks and fishing
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 87, 62, 0);
    g.pickup(PickupKind::Relic, 128, G - 1, 0);
    g.pickup(PickupKind::Relic, 194, UP + 1, 0);
    g.pickup(PickupKind::Relic, 238, 64, 0);
    g.pickup(PickupKind::Relic, 355, 66, 0);

    g.chest(37, G, ChestLoot::Orbs(15), false);
    g.chest(91, HILL, ChestLoot::Orbs(20), false);
    g.chest(131, G, ChestLoot::Orbs(20), false);
    g.chest(178, UP, ChestLoot::Orbs(25), false);
    g.chest(193, UP + 4, ChestLoot::HeartContainer, false);
    g.chest(312, UP, ChestLoot::Orbs(25), false);
    g.chest(11, G, ChestLoot::Orbs(30), true);
    g.chest(264, UP, ChestLoot::Orbs(30), true);

    g.orb_arc(44, 74, 6, 2.0);
    g.orbs(52, 73, 3, 1, 0);
    g.orbs(55, 70, 3, 1, 0);
    g.orbs(58, 67, 3, 1, 0);
    g.orbs(64, 64, 14, 1, 0);
    g.orbs(81, 64, 4, 1, 0);
    g.orbs(95, 67, 3, 1, 0);
    g.orbs(98, 70, 3, 1, 0);
    g.orbs(122, G - 1, 4, 1, 0);
    g.orbs(140, 74, 12, 1, 0);
    g.orbs(159, 73, 3, 1, 0);
    g.orbs(162, 70, 3, 1, 0);
    g.orb_arc(176, 68, 28, 2.0);
    g.orbs(198, UP + 2, 6, 1, 0);
    g.orb_arc(218, 68, 16, 3.0);
    g.orbs(266, 66, 39, 1, 0);
    g.orb_arc(306, 68, 12, 2.0);

    for (c, r) in [(30, 74), (88, 64), (150, 70), (208, 66), (241, 66), (300, 66)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 76), (68, 64), (130, 76), (168, 68), (214, 68), (258, 68)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(24, 76), (133, 76), (320, 68)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(338, UP, 1);
    g.fishing_spot(349, UP, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemies (all of them can be beaten; the first golden one is a hare)
    // ------------------------------------------------------------------
    for (c, r) in [(78, HILL), (93, HILL), (183, UP), (229, UP), (243, UP)] {
        g.enemy(EnemyKind::SledHare, c, r, 1.0);
    }
    for (c, r) in [(28, G), (146, G), (176, UP), (306, UP), (322, UP)] {
        g.enemy(EnemyKind::Gumdrop, c, r, -1.0);
    }
    for (c, r) in [(46, 72), (75, 60), (150, 72), (200, 66), (232, 64), (330, 64)] {
        g.enemy(EnemyKind::SnowSprite, c, r, -1.0);
    }

    g.finish(0)
}
