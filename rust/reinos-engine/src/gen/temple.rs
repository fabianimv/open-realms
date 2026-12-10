// ============================================================================
// R-24 TEMPLE OF AGES (360 x 90): an oasis village at the foot of a cliff,
// the crumbled stairs up to a plateau and a sandstone temple older than
// time. Inside: the Glyph Hall (fallen pillars and a sealed vault), the
// Rotten Bridge over a spike chasm, the Root Court (open to the sky, where
// saplings grow into ancient trees), the Sunken Archive under the floor, the
// Hall of the Eon Sphinx and the Sun Terrace. Out the far door, the Dawn
// Village.
//  - X rewinds what's in front of you: rubble stands up as a wall, rotten
//    planks are a bridge again, a tree shrinks, a critter turns young.
//  - Y ages it: a wall crumbles, a bridge rots, a sapling grows into a tree
//    (and into an ancient tree), a critter turns old.
// ============================================================================

use super::Gen;
use crate::sim::temple::{ARENA_FLOOR, PIT_FLOOR, PIT_L, PIT_R, SPHINX_H, SPHINX_W};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 90;
/// Ground of the Oasis Village, and the plateau the temple stands on
const G: i32 = 74;
const T1: i32 = 66;

/// A chasm in the plateau: open down to row 71, with spikes on row 72
fn chasm(g: &mut Gen, c0: i32, c1: i32) {
    let w = c1 - c0 + 1;
    g.rect(c0, T1 + 1, w, 5, tile::AIR);
    g.rect(c0, T1 + 6, w, 1, tile::SPIKES);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Temple, COLS, ROWS, 2_424_242);
    g.w.hint = "Oasis Village • X rewinds time • Y ages things".to_string();

    let w = COLS as i32 - 2;
    // Ground: grass, earth and stone
    g.rect(1, G, w, 1, tile::GRASS);
    g.rect(1, G + 1, w, 4, tile::DIRT);
    g.rect(1, G + 5, w, ROWS as i32 - G - 6, tile::STONE);
    // The plateau, from the crumbled stairs to the end of the world
    g.rect(57, T1, COLS as i32 - 58, 1, tile::GRASS);
    g.rect(57, T1 + 1, COLS as i32 - 58, G - T1 - 1, tile::DIRT);
    // The temple: a block of sandstone with a corridor through it
    g.rect(78, 40, 222, T1 - 40, tile::SANDSTONE);
    g.rect(78, T1, 222, 1, tile::SANDSTONE);
    g.rect(80, 61, 218, 5, tile::AIR);
    // The far door, out to the Dawn Village
    g.rect(298, 61, 2, 5, tile::AIR);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Oasis Village: a sapling under a ledge, the pond and the crumbled
    //    stairs up the cliff (rewind the rubble into steps)
    // ------------------------------------------------------------------
    g.set(37, G - 1, tile::SAPLING);
    g.rect(39, 69, 5, 1, tile::SANDSTONE);
    g.rect(43, G, 6, 3, tile::WATER);
    g.rect(51, 72, 2, 2, tile::RUBBLE);
    g.rect(53, 70, 2, 4, tile::RUBBLE);
    g.rect(55, 68, 2, 6, tile::RUBBLE);

    // ------------------------------------------------------------------
    // 2. The plateau: a sapling that grows up to the Sun Pillar
    // ------------------------------------------------------------------
    g.set(68, T1 - 1, tile::SAPLING);
    g.rect(71, 57, 3, 1, tile::SANDSTONE);

    // ------------------------------------------------------------------
    // 3. Glyph Hall: a wall sealing the door (age it), three fallen pillars
    //    (rewind them into steps), an alcove high up and a sealed vault
    // ------------------------------------------------------------------
    g.rect(78, 61, 2, 5, tile::RUIN);
    g.rect(84, 48, 21, 13, tile::AIR);
    g.rect(87, 63, 2, 3, tile::RUBBLE);
    g.rect(91, 60, 2, 6, tile::RUBBLE);
    g.rect(95, 57, 2, 9, tile::RUBBLE);
    g.rect(99, 54, 5, 1, tile::SANDSTONE);
    // The vault: a porch by the west wall and a wall of old stone
    g.rect(84, 59, 3, 1, tile::SANDSTONE);
    g.rect(80, 55, 3, 4, tile::AIR);
    g.rect(83, 55, 1, 4, tile::RUIN);
    g.secret(80, 55, 4, 4);

    // ------------------------------------------------------------------
    // 4. The Rotten Bridge over a spike chasm (rewind it)
    // ------------------------------------------------------------------
    chasm(&mut g, 110, 120);
    g.rect(110, T1, 11, 1, tile::ROTTEN);

    // ------------------------------------------------------------------
    // 5. Root Court: open to the sky, with saplings that grow into trees,
    //    a ledge, a balcony and a high ledge with a relic
    // ------------------------------------------------------------------
    g.rect(131, 40, 40, 21, tile::AIR);
    g.set(136, T1 - 1, tile::SAPLING);
    g.rect(140, 57, 7, 1, tile::SANDSTONE);
    g.set(145, 56, tile::SAPLING);
    g.rect(149, 48, 7, 1, tile::SANDSTONE);
    g.set(164, T1 - 1, tile::SAPLING);
    g.rect(166, 60, 3, 1, tile::SANDSTONE);
    g.secret(166, 58, 3, 2);

    // ------------------------------------------------------------------
    // 6. The Sunken Archive: an old floor in the corridor (age it to drop
    //    in) and a sapling below that grows back up to the hole
    // ------------------------------------------------------------------
    g.rect(180, 67, 28, 9, tile::SANDSTONE);
    g.rect(182, 68, 24, 6, tile::AIR);
    g.rect(190, 66, 4, 2, tile::RUIN);
    g.set(191, 73, tile::SAPLING);
    g.rect(202, 71, 3, 1, tile::SANDSTONE);
    g.secret(182, 68, 24, 6);

    // ------------------------------------------------------------------
    // 7. Hall of the Eon Sphinx: a tall hall with a plank bridge over a pit
    // ------------------------------------------------------------------
    g.rect(220, 50, 43, 11, tile::AIR);
    g.rect(PIT_L, ARENA_FLOOR, PIT_R - PIT_L + 1, PIT_FLOOR - ARENA_FLOOR, tile::AIR);
    g.rect(PIT_L, ARENA_FLOOR, PIT_R - PIT_L + 1, 1, tile::PLANKS);
    g.rect(PIT_L, PIT_FLOOR, PIT_R - PIT_L + 1, 1, tile::SANDSTONE);

    // ------------------------------------------------------------------
    // 8. Sun Terrace: an old wall, then a tall room with a rotten bridge
    //    over spikes and a ledge only an ancient tree reaches
    // ------------------------------------------------------------------
    g.rect(270, 61, 2, 5, tile::RUIN);
    g.rect(276, 50, 21, 11, tile::AIR);
    chasm(&mut g, 279, 287);
    g.rect(279, T1, 9, 1, tile::ROTTEN);
    g.set(290, T1 - 1, tile::SAPLING);
    g.rect(285, 57, 3, 1, tile::SANDSTONE);

    // ------------------------------------------------------------------
    // 9. Dawn Village: the Sun Obelisk (an ancient tree reaches its top)
    //    and a pond
    // ------------------------------------------------------------------
    g.set(322, T1 - 1, tile::SAPLING);
    g.rect(325, 57, 2, 9, tile::SANDSTONE);
    g.secret(325, 55, 2, 2);
    g.rect(349, T1, 6, 3, tile::WATER);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Shrines, portal, Combat Challenge and guardian
    // ------------------------------------------------------------------
    g.shrine(7, G, "OASIS VILLAGE", tile::GRASS);
    g.shrine(306, T1, "DAWN VILLAGE", tile::GRASS);
    g.shrine(61, T1, "TEMPLE STAIRS", tile::GRASS);
    g.shrine(105, T1, "GLYPH HALL", tile::SANDSTONE);
    g.shrine(127, T1, "ROOT COURT", tile::SANDSTONE);
    g.shrine(212, T1, "SPHINX HALL", tile::SANDSTONE);
    g.shrine(266, T1, "SUN TERRACE", tile::SANDSTONE);
    g.portal_at_shrine(1);
    // Combat Challenge: firm ground in 333..=347 with open air above
    g.brawl(
        "SUN COURT BRAWL",
        340,
        T1,
        &[EnemyKind::SunScarab, EnemyKind::DustMummy, EnemyKind::GlyphHawk, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::EonSphinx, "EON SPHINX", 254, ARENA_FLOOR, SPHINX_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = SPHINX_H;
        gd.y = ARENA_FLOOR as f32 * TS - SPHINX_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Sun Disks (goals)
    // ------------------------------------------------------------------
    g.fragment(72, 56, "On the Sun Pillar of the plateau, where only a tree reaches");
    g.fragment(101, 53, "In the high alcove of the Glyph Hall");
    g.fragment(153, 47, "On the balcony of the Root Court");
    g.fragment(203, 70, "On a shelf of the Sunken Archive");
    g.fragment(286, 56, "On the ledge above the rotten bridge of the Sun Terrace");
    g.fragment(325, 56, "On top of the Sun Obelisk of the Dawn Village");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Villagers, quest, shop and ring trials
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "CHRONICLER SABA",
        18,
        G,
        &[
            "Welcome to the Oasis, traveler! Up on the plateau stands the Temple of Ages, older than the sand itself.",
            "Take this hourglass. X rewinds time for whatever is in front of you: rubble stands up, rotten wood is new again.",
            "Y ages it instead: walls crumble, bridges rot, and a sapling grows into a tree. Age it again and it's an ancient tree!",
            "Critters too! Rewound, they're babies and can't hurt you. Aged, they slow down... or turn to dust.",
            "The Eon Sphinx guards the inner hall. Time can't touch it... but the old bridge in its hall can.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "PEDDLER TAMSIN",
        26,
        G,
        &["Dates, water skins and maps of old ruins! ▲ to buy."],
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
        "LITTLE ZURI",
        32,
        G,
        &[
            "Age the sapling by the pond with Y! The tree's crown is a great place to stand.",
            "The stairs up the cliff fell down ages ago. Rewind them with X and they're good as new!",
            "If you rewind a mummy it turns into a tiny mummy. It's so cute!",
            "Don't rewind rubble while you're standing in it. You'd be stuck in a wall!",
        ],
        &[],
    );
    g.quest(
        2,
        "THE SUN COIN",
        184,
        73,
        "LITTLE ZURI: I dropped my grandpa's sun coin through a crack in the temple floor! Can you find it?",
        "LITTLE ZURI: There's an old floor in the temple, past the Root Court. Age it and it gives way!",
        "LITTLE ZURI: Grandpa's sun coin! It's even older than him. Thank you so much!",
    );

    // World decoration (>= 12)
    g.decor(DecorKind::Sign, 3, G);
    g.decor(DecorKind::HouseA, 12, G);
    g.decor(DecorKind::Palm, 15, G);
    g.decor(DecorKind::Obelisk, 22, G);
    g.decor(DecorKind::HouseB, 29, G);
    g.decor(DecorKind::Palm, 34, G);
    g.decor(DecorKind::Sundial, 58, T1);
    g.decor(DecorKind::Statue, 75, T1);
    g.decor(DecorKind::Sundial, 152, T1);
    g.decor(DecorKind::Obelisk, 208, T1);
    g.decor(DecorKind::Palm, 302, T1);
    g.decor(DecorKind::HouseA, 312, T1);
    g.decor(DecorKind::Sundial, 317, T1);
    g.decor(DecorKind::HouseB, 330, T1);
    g.decor(DecorKind::Palm, 357, T1);

    // 2 ring trials
    g.trial(
        "OASIS SPRINT",
        3,
        G,
        &[(8, 70), (13, 69), (18, 70), (23, 68), (28, 69), (33, 70)],
        20,
    );
    g.trial(
        "DAWN DASH",
        300,
        T1,
        &[(303, 62), (307, 61), (311, 62), (315, 61), (319, 62), (329, 61)],
        24,
    );

    // ------------------------------------------------------------------
    // Relics, chests, orbs, blocks and fishing
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 81, 58, 0);
    g.pickup(PickupKind::Relic, 103, 53, 0);
    g.pickup(PickupKind::Relic, 167, 59, 0);
    g.pickup(PickupKind::Relic, 186, 73, 0);
    g.pickup(PickupKind::Relic, 326, 56, 0);

    g.chest(41, 69, ChestLoot::Orbs(15), false);
    g.chest(64, T1, ChestLoot::Orbs(20), false);
    g.chest(100, 54, ChestLoot::Orbs(20), false);
    g.chest(80, 59, ChestLoot::Orbs(25), false);
    g.chest(151, 48, ChestLoot::Orbs(25), false);
    g.chest(198, 74, ChestLoot::HeartContainer, false);
    g.chest(293, T1, ChestLoot::Orbs(25), false);
    g.chest(300, T1, ChestLoot::Orbs(20), false);
    g.chest(11, G, ChestLoot::Orbs(30), true);
    g.chest(216, T1, ChestLoot::Orbs(30), true);

    g.orb_arc(38, 70, 4, 2.0);
    g.orbs(50, 72, 1, 0, 0);
    g.orbs(52, 70, 1, 0, 0);
    g.orbs(54, 68, 1, 0, 0);
    g.orbs(56, 66, 1, 0, 0);
    g.orbs(63, 64, 8, 1, 0);
    g.orbs(82, 64, 4, 1, 0);
    g.orbs(87, 62, 1, 0, 0);
    g.orbs(91, 59, 1, 0, 0);
    g.orbs(95, 56, 1, 0, 0);
    g.orb_arc(110, 64, 11, 2.0);
    g.orbs(122, 64, 6, 1, 0);
    g.orbs(136, 59, 1, 0, 0);
    g.orbs(141, 55, 5, 1, 0);
    g.orbs(145, 50, 1, 0, 0);
    g.orbs(172, 64, 14, 1, 0);
    g.orbs(184, 71, 6, 1, 0);
    g.orbs(195, 71, 6, 1, 0);
    g.orbs(206, 64, 5, 1, 0);
    g.orbs(264, 64, 5, 1, 0);
    g.orb_arc(279, 63, 9, 2.0);
    g.orbs(289, 59, 1, 0, 0);
    g.orbs(332, 63, 12, 1, 0);

    for (c, r) in [(24, 72), (89, 62), (157, 64), (196, 72), (275, 64), (338, 63)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(14, 72), (66, 64), (124, 64), (174, 64), (218, 64), (304, 64)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(30, 72), (82, 64), (320, 64)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(41, G, 1);
    g.fishing_spot(347, T1, 1);
    g.fishing_spot(356, T1, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemies (all of them can be beaten; the first golden one is a scarab)
    // ------------------------------------------------------------------
    for (c, r) in [(64, T1), (100, T1), (172, T1), (176, T1), (186, 74), (203, T1), (296, T1), (336, T1)] {
        g.enemy(EnemyKind::SunScarab, c, r, -1.0);
    }
    for (c, r) in [(93, T1), (180, T1), (196, 74), (200, 74), (274, T1), (294, T1)] {
        g.enemy(EnemyKind::DustMummy, c, r, -1.0);
    }
    for (c, r) in [(46, 66), (70, 52), (142, 50), (160, 54), (286, 53), (332, 56)] {
        g.enemy(EnemyKind::GlyphHawk, c, r, -1.0);
    }

    g.finish(0)
}
