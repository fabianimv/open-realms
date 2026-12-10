// ============================================================================
// R-23 HAUNTED MANOR (360 x 90): a graveyard village, a creaky old manor and
// a moonlit garden behind it, ending at Willow Hill. Inside the manor: the Entrance Hall (with its
// ectoplasm stairs), the Portrait Gallery (haunted walls and a hidden study
// above), the Armory (a spike corridor, heavy plates and iron gates), the
// Belfry (a tall tower only a bat can fly up), the Library (a haunted
// bookshelf) and the Ballroom of the Phantom Duke. Out in the garden, the
// crypt under the mausoleum.
//  - X turns you into a ghost: through haunted walls, onto ectoplasm.
//  - Y (as a ghost) possesses a rattle armor or a belfry bat.
// ============================================================================

use super::Gen;
use crate::sim::manor::{ARENA_FLOOR, DUKE_H, DUKE_HOVER, DUKE_W, PILLARS};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 90;
/// Ground of the village, the manor's ground floor and the garden
const G: i32 = 72;
/// The manor: outer walls and roof
const M0: i32 = 45;
const M1: i32 = 270;
const ROOF: i32 = 34;

/// A ledge of ectoplasm, `w` cells wide (only a ghost stands on it)
fn spirit(g: &mut Gen, c: i32, row: i32, w: i32) {
    g.rect(c, row, w, 1, tile::SPIRIT);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Manor, COLS, ROWS, 2_323_232);
    g.w.hint = "Graveyard Village • X turns you into a ghost • Y (as a ghost) possesses a critter".to_string();

    let w = COLS as i32 - 2;
    // Ground: grass, earth and stone
    g.rect(1, G, w, 1, tile::GRASS);
    g.rect(1, G + 1, w, 4, tile::DIRT);
    g.rect(1, G + 5, w, ROWS as i32 - G - 6, tile::STONE);

    // The manor: a solid block of brick, carved into rooms below
    g.rect(M0, ROOF, M1 - M0 + 1, G - ROOF, tile::BRICK);
    g.rect(M0, G, M1 - M0 + 1, 1, tile::BRICK);
    // The ground-floor corridor through the whole manor
    g.rect(M0 + 2, 62, M1 - M0 - 3, 10, tile::AIR);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Front door: a haunted wall (a ghost drifts through it)
    // ------------------------------------------------------------------
    g.rect(M0, 68, 2, 4, tile::HAUNTED);

    // ------------------------------------------------------------------
    // 2. Entrance Hall: tall, with ectoplasm stairs up to a balcony
    // ------------------------------------------------------------------
    g.rect(47, 48, 46, 14, tile::AIR);
    spirit(&mut g, 52, 69, 3);
    spirit(&mut g, 56, 66, 3);
    spirit(&mut g, 60, 63, 3);
    spirit(&mut g, 64, 60, 3);
    spirit(&mut g, 68, 57, 3);
    g.rect(72, 54, 7, 1, tile::BRICK);
    // Into the Gallery: a doorway in the hall's east wall
    g.rect(93, 48, 2, 19, tile::BRICK);

    // ------------------------------------------------------------------
    // 3. Portrait Gallery: three haunted walls, and a hidden study above
    //    (in through a haunted patch of the ceiling)
    // ------------------------------------------------------------------
    for c in [104, 116, 130] {
        g.rect(c, 62, 2, 10, tile::HAUNTED);
    }
    g.rect(118, 55, 10, 5, tile::AIR);
    g.rect(121, 60, 2, 2, tile::HAUNTED);
    spirit(&mut g, 119, 69, 2);
    spirit(&mut g, 124, 66, 3);
    spirit(&mut g, 120, 63, 3);
    g.secret(118, 55, 10, 5);

    // ------------------------------------------------------------------
    // 4. Armory: a spike corridor under a low ceiling (only an armor walks
    //    it), then two heavy plates, each raising its iron gate
    // ------------------------------------------------------------------
    g.rect(150, 62, 18, 7, tile::BRICK);
    g.rect(150, 71, 18, 1, tile::SPIKES);
    g.set(171, G, tile::HEAVY_PLATE);
    g.rect(174, 62, 1, 10, tile::IRON_GATE);
    g.w.manor_links.push([171, G, 174, 62]);
    g.set(181, G, tile::HEAVY_PLATE);
    g.rect(186, 62, 1, 10, tile::IRON_GATE);
    g.w.manor_links.push([181, G, 186, 62]);

    // ------------------------------------------------------------------
    // 5. Belfry: a tower up through the roof; only a bat flies up it
    // ------------------------------------------------------------------
    g.rect(196, 14, 10, ROOF - 14, tile::BRICK);
    g.rect(198, 18, 6, 44, tile::AIR);
    g.rect(201, 26, 3, 1, tile::BRICK);
    g.secret(198, 18, 6, 8);

    // ------------------------------------------------------------------
    // 6. Library: tall shelves and a haunted bookcase with a nook inside
    // ------------------------------------------------------------------
    g.rect(215, 50, 26, 12, tile::AIR);
    g.rect(224, 50, 8, 9, tile::BRICK);
    g.rect(226, 55, 4, 3, tile::AIR);
    g.rect(224, 55, 2, 3, tile::HAUNTED);
    spirit(&mut g, 217, 69, 3);
    spirit(&mut g, 220, 66, 3);
    spirit(&mut g, 217, 63, 3);
    spirit(&mut g, 220, 60, 3);
    g.secret(226, 55, 4, 3);

    // ------------------------------------------------------------------
    // 7. Ballroom: the Duke's arena, with two haunted pillars and
    //    ectoplasm chandeliers
    // ------------------------------------------------------------------
    g.rect(241, 50, 28, 12, tile::AIR);
    g.rect(ARENA_FLOOR_C0, ARENA_FLOOR, ARENA_FLOOR_W, 1, tile::MARBLE);
    for c in PILLARS {
        g.rect(c, 64, 2, 8, tile::HAUNTED);
    }
    spirit(&mut g, 243, 67, 3);
    spirit(&mut g, 253, 66, 4);
    spirit(&mut g, 264, 67, 3);
    // Out to the garden: a doorway in the east wall
    g.rect(M1 - 1, 67, 2, 5, tile::AIR);

    // ------------------------------------------------------------------
    // 8. Moonlit Garden: the mausoleum, its crypt (in through a haunted
    //    floor) and the pond
    // ------------------------------------------------------------------
    g.rect(280, 63, 10, 1, tile::BRICK);
    g.rect(280, 64, 1, 4, tile::BRICK);
    g.rect(289, 64, 1, 4, tile::BRICK);
    g.rect(281, G, 8, 1, tile::BRICK);
    g.rect(284, G, 2, 2, tile::HAUNTED);
    g.rect(278, 74, 14, 7, tile::AIR);
    spirit(&mut g, 283, 78, 3);
    spirit(&mut g, 284, 75, 2);
    g.secret(278, 74, 14, 7);
    g.rect(324, G, 8, 4, tile::WATER);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Shrines, portal, Combat Challenge and guardian
    // ------------------------------------------------------------------
    g.shrine(7, G, "GRAVEYARD GATE", tile::GRASS);
    g.shrine(316, G, "MOONLIT GARDEN", tile::GRASS);
    g.shrine(87, G, "ENTRANCE HALL", tile::BRICK);
    g.shrine(97, G, "PORTRAIT GALLERY", tile::BRICK);
    g.shrine(192, G, "ARMORY", tile::BRICK);
    g.shrine(236, G, "LIBRARY", tile::BRICK);
    g.portal_at_shrine(1);
    // Combat Challenge: firm ground in 296..=310 with open air above
    g.brawl(
        "CRYPT BRAWL",
        303,
        G,
        &[EnemyKind::RattleArmor, EnemyKind::BelfryBat, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::PhantomDuke, "PHANTOM DUKE", 255, ARENA_FLOOR, DUKE_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = DUKE_H;
        gd.y = (ARENA_FLOOR as f32 - DUKE_HOVER) * TS - DUKE_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Moon Keys (goals)
    // ------------------------------------------------------------------
    g.fragment(75, 53, "On the balcony above the ectoplasm stairs of the Entrance Hall");
    g.fragment(125, 59, "In the hidden study above the Portrait Gallery");
    g.fragment(178, 71, "In the Armory, between the two iron gates");
    g.fragment(200, 20, "At the top of the Belfry, where only a bat can fly");
    g.fragment(228, 57, "In the nook inside the haunted bookcase of the Library");
    g.fragment(287, 80, "In the crypt under the mausoleum of the garden");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Villagers, quest, shop and ring trials
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "CARETAKER BARNABY",
        20,
        G,
        &[
            "Evening, traveler! I look after the old manor. Nobody has lived there for a hundred years... nobody alive, anyway.",
            "Press X and your spirit slips out: as a ghost you float, drift through HAUNTED walls and stand on ectoplasm.",
            "As a ghost, press Y next to a rattle armor or a belfry bat to possess it. X or Y leaves it again.",
            "An armor is heavy enough for the heavy plates, and spikes can't hurt it. A bat flies while you hold A.",
            "The Phantom Duke dances alone in his ballroom. Your body goes right through him... but a ghost gives him the fright of his life.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "PEDDLER WISP",
        29,
        G,
        &["Candles, garlic and a good lantern! ▲ to buy."],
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
        "LITTLE PIP",
        36,
        G,
        &[
            "A ghost falls really slowly! You can float over gaps that way.",
            "Sheet specters run away from ghosts. Turn into one and chase them!",
            "If something hits you while you possess an armor, the armor takes the hit. Cool, huh?",
            "Your ghost fades after a while. But never inside a wall: you stay a ghost until you get out.",
        ],
        &[],
    );
    g.quest(
        2,
        "THE LOCKET",
        281,
        80,
        "LITTLE PIP: I dropped my grandma's silver locket through a crack in the mausoleum floor! Can you get it back?",
        "LITTLE PIP: The mausoleum is in the garden behind the manor. Its floor is haunted: only a ghost goes through!",
        "LITTLE PIP: Grandma's locket! It still has her picture inside. Thank you, thank you!",
    );

    // Willow Hill, past the garden pond: a grassy mound with ectoplasm
    // steps up to a floating slab and its chest (a ghost's treasure)
    g.rect(343, G - 2, 12, 2, tile::DIRT);
    g.rect(343, G - 3, 12, 1, tile::GRASS);
    g.rect(342, G - 1, 1, 1, tile::GRASS);
    g.rect(355, G - 1, 1, 1, tile::GRASS);
    spirit(&mut g, 346, 66, 3);
    spirit(&mut g, 350, 63, 3);
    spirit(&mut g, 346, 60, 3);
    g.rect(349, 58, 4, 1, tile::BRICK);
    g.chest(350, 58, ChestLoot::Orbs(30), false);

    // World decoration (>= 12)
    g.decor(DecorKind::Sign, 3, G);
    g.decor(DecorKind::Gravestone, 11, G);
    g.decor(DecorKind::HouseA, 15, G);
    g.decor(DecorKind::Lamp, 25, G);
    g.decor(DecorKind::Gravestone, 32, G);
    g.decor(DecorKind::Gravestone, 40, G);
    g.decor(DecorKind::Fence, 43, G);
    g.decor(DecorKind::Candelabra, 49, G);
    g.decor(DecorKind::Candelabra, 82, G);
    g.decor(DecorKind::Statue, 110, G);
    g.decor(DecorKind::Candelabra, 140, G);
    g.decor(DecorKind::Candelabra, 190, G);
    g.decor(DecorKind::Candelabra, 212, G);
    g.decor(DecorKind::Candelabra, 239, G);
    g.decor(DecorKind::Gravestone, 274, G);
    g.decor(DecorKind::Bush, 294, G);
    g.decor(DecorKind::Gravestone, 312, G);
    g.decor(DecorKind::Statue, 321, G);
    g.decor(DecorKind::HouseB, 335, G);
    g.decor(DecorKind::Gravestone, 344, G - 3);
    g.decor(DecorKind::Gravestone, 353, G - 3);
    g.decor(DecorKind::Bush, 357, G);

    // 2 ring trials
    g.trial(
        "GRAVEYARD SPRINT",
        3,
        G,
        &[(8, 68), (13, 67), (18, 68), (23, 66), (28, 67), (33, 68)],
        20,
    );
    g.trial(
        "GARDEN DASH",
        292,
        G,
        &[(296, 68), (300, 67), (304, 66), (308, 67), (312, 68), (320, 66)],
        22,
    );

    // ------------------------------------------------------------------
    // Relics, chests, orbs, blocks and fishing
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 77, 53, 0);
    g.pickup(PickupKind::Relic, 126, 59, 0);
    g.pickup(PickupKind::Relic, 202, 20, 0);
    g.pickup(PickupKind::Relic, 227, 57, 0);
    g.pickup(PickupKind::Relic, 279, 80, 0);

    g.chest(38, G, ChestLoot::Orbs(15), false);
    g.chest(73, 54, ChestLoot::Orbs(25), false);
    g.chest(119, 60, ChestLoot::Orbs(20), false);
    g.chest(183, G, ChestLoot::Orbs(25), false);
    g.chest(202, 26, ChestLoot::HeartContainer, false);
    g.chest(290, 81, ChestLoot::Orbs(25), false);
    g.chest(11, G, ChestLoot::Orbs(30), true);
    g.chest(229, 58, ChestLoot::Orbs(30), true);

    g.orb_arc(40, 68, 4, 2.0);
    g.orbs(50, 70, 1, 0, 0);
    g.orbs(53, 68, 3, 1, 0);
    g.orbs(57, 65, 3, 1, 0);
    g.orbs(61, 62, 3, 1, 0);
    g.orbs(65, 59, 3, 1, 0);
    g.orbs(69, 56, 3, 1, 0);
    g.orbs(98, 69, 5, 1, 0);
    g.orbs(108, 69, 7, 1, 0);
    g.orbs(133, 69, 8, 1, 0);
    g.orbs(143, 69, 6, 1, 0);
    g.orbs(151, 70, 16, 1, 0);
    g.orbs(176, 69, 4, 1, 0);
    g.orbs(189, 69, 6, 1, 0);
    g.orbs(200, 58, 1, 0, -4);
    g.orbs(200, 54, 1, 0, 0);
    g.orbs(200, 46, 1, 0, 0);
    g.orbs(200, 38, 1, 0, 0);
    g.orbs(200, 30, 1, 0, 0);
    g.orbs(208, 69, 6, 1, 0);
    g.orbs(218, 68, 3, 1, 0);
    g.orbs(221, 65, 3, 1, 0);
    g.orbs(218, 62, 3, 1, 0);
    g.orbs(221, 59, 3, 1, 0);
    g.orb_arc(244, 68, 22, 2.0);
    g.orbs(272, 69, 6, 1, 0);
    g.orbs(279, 77, 4, 1, 0);
    g.orb_arc(296, 68, 14, 2.0);
    g.orbs(322, 68, 10, 1, 0);

    for (c, r) in [(30, 68), (78, 53), (127, 59), (200, 24), (230, 69), (288, 77)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(13, 70), (90, 70), (138, 70), (194, 70), (234, 70), (300, 70)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(24, 70), (100, 70), (318, 70)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(322, G, 1);
    g.fishing_spot(333, G, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemies (all of them can be beaten; the first golden one is an armor)
    // ------------------------------------------------------------------
    for (c, r) in [(64, G), (110, G), (145, G), (210, G), (300, G)] {
        g.enemy(EnemyKind::RattleArmor, c, r, -1.0);
    }
    for (c, r) in [(80, 56), (200, 66), (201, 52), (190, 64), (232, 54), (276, 66)] {
        g.enemy(EnemyKind::BelfryBat, c, r, -1.0);
    }
    for (c, r) in [(76, 64), (124, 69), (222, 64), (286, 80), (308, 66)] {
        g.enemy(EnemyKind::SheetSpecter, c, r, -1.0);
    }

    g.finish(0)
}

/// The Ballroom's marble floor
const ARENA_FLOOR_C0: i32 = 241;
const ARENA_FLOOR_W: i32 = 28;
