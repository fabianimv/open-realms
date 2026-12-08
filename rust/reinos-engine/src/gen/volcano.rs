// ============================================================================
// R-8 FORJA DE MAGMA (360 x 100): reino volcánico con aldea de herreros,
// puente de basalto sobre un río de lava, galería subterránea de vetas de
// oro y cristal, caldera escalonada, picos de obsidiana y la Fragua del Titán.
// Diseño original de Gemini (mapa, Lanza de Magma y Erupción); la lava, las
// salamandras y el Coloso de Magma se agregaron al terminar el reino.
//  - X: Lanza de Magma (onda de fuego que daña enemigos, enciende braseros y
//    quiebra muros agrietados).
//  - Y: Erupción (impulso vertical de fuego en el aire con onda expansiva).
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Volcano, COLS, ROWS, 808_083);
    g.w.hint =
        "Forge Village • X shoots MAGMA, Y casts an ERUPTION upward • Master the heat!"
            .to_string();

    // Suelo base: ladrillo volcánico arriba, piedra debajo y marco de roca madre
    g.rect(1, GROUND, COLS as i32 - 2, 1, tile::BRICK);
    g.rect(
        1,
        GROUND + 1,
        COLS as i32 - 2,
        ROWS as i32 - GROUND - 2,
        tile::STONE,
    );
    // Marco de roca madre (3.11.1: antes `set` lo ignoraba y se podía caer fuera del mapa)
    g.frame();

    // ------------------------------------------------------------------
    // 1. Aldea de la Forja (inicio): pozo de lava de la forja (se pesca en él)
    //    y sótano secreto
    // ------------------------------------------------------------------
    g.rect(44, GROUND, 8, 3, tile::LAVA);
    g.rect(22, 75, 5, 1, tile::PLANK);
    g.rect(31, 72, 6, 1, tile::PLANK);
    // Sótano secreto bajo el suelo agrietado de la aldea
    g.rect(16, GROUND, 2, 1, tile::CRACKED);
    g.rect(14, 81, 10, 4, tile::AIR);
    g.secret(14, 81, 10, 4);

    // ------------------------------------------------------------------
    // 2. Puente de Basalto sobre el río de lava, con géiseres térmicos
    // ------------------------------------------------------------------
    g.rect(62, GROUND, 72, 6, tile::AIR);
    g.rect(62, GROUND + 6, 72, 2, tile::STONE);
    g.rect(62, GROUND + 2, 72, 4, tile::LAVA);
    for (c, w) in [(68, 6), (82, 6), (96, 8), (112, 6), (124, 6)] {
        g.rect(c, GROUND, w, 6, tile::ROCK);
    }
    // Plataformas elevadas y corrientes térmicas ascendentes
    g.rect(75, 74, 5, 1, tile::METAL);
    g.rect(105, 72, 5, 1, tile::METAL);
    g.zone(ZoneKind::Updraft, 75, 64, 5, 22, 0.72);
    g.zone(ZoneKind::Updraft, 105, 62, 5, 24, 0.74);

    // ------------------------------------------------------------------
    // 3. Galería Subterránea de Obsidiana (vetas de mena y cristal)
    // ------------------------------------------------------------------
    g.rect(143, 89, 62, 7, tile::AIR);
    g.rect(143, 96, 62, 1, tile::STONE);
    g.rect(143, GROUND, 3, 9, tile::AIR);
    g.rect(200, GROUND, 3, 9, tile::AIR);
    for r in GROUND..96 {
        g.set(144, r, tile::VINE);
        g.set(201, r, tile::VINE);
    }
    // Vetas decorativas en el techo de la galería
    for c in [152, 160, 168, 178, 188, 194] {
        g.set(c, 88, tile::ORE);
    }
    g.rect(158, 93, 5, 1, tile::METAL);
    g.rect(182, 92, 6, 1, tile::METAL);
    // Sala secreta tras pared agrietada al oeste de la galería
    g.rect(142, 93, 1, 3, tile::CRACKED);
    g.rect(136, 92, 6, 4, tile::AIR);
    g.secret(136, 92, 6, 4);

    // ------------------------------------------------------------------
    // 4. Escalinata del Cráter: subida volcánica hasta el Mirador de Ceniza
    // ------------------------------------------------------------------
    for k in 0..7 {
        let top = 78 - 2 * k;
        g.rect(208 + 3 * k, top, 3, GROUND - top, tile::ROCK);
    }
    g.rect(229, 64, 8, GROUND - 64, tile::ROCK);
    // Bajada con plataformas y caldera de lava secundaria para pesca
    g.rect(240, 68, 5, 1, tile::METAL);
    g.rect(248, 73, 5, 1, tile::METAL);
    g.rect(244, GROUND, 8, 3, tile::LAVA);

    // ------------------------------------------------------------------
    // 5. Picos de la Caldera: ascenso hasta la Cumbre de Magma
    // ------------------------------------------------------------------
    for (i, c) in [258, 264, 270, 276, 282, 288].into_iter().enumerate() {
        g.rect(c, 77 - 3 * i as i32, 4, 1, tile::METAL);
    }
    g.rect(292, 58, 9, GROUND - 58, tile::STONE);
    g.rect(292, 58, 9, 1, tile::BRICK);
    for r in [77, 74, 71, 68, 65, 62, 59] {
        g.rect(301, r, 2, 1, tile::PLANK);
    }

    // ------------------------------------------------------------------
    // 6. Fragua del Titán (arena del guardián) con cámara secreta debajo
    // ------------------------------------------------------------------
    g.rect(304, GROUND, 50, 1, tile::METAL);
    g.rect(316, 74, 5, 1, tile::PLANK);
    g.rect(339, 74, 5, 1, tile::PLANK);
    g.rect(318, 81, 12, 4, tile::AIR);
    g.rect(322, GROUND, 2, 1, tile::CRACKED);
    g.secret(318, 81, 12, 4);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "FORGE VILLAGE", tile::BRICK);
    g.shrine(336, GROUND, "TITAN'S SMITHY", tile::METAL);
    g.shrine(100, GROUND, "BASALT BRIDGE", tile::ROCK);
    g.shrine(150, 96, "OBSIDIAN GALLERY", tile::STONE);
    g.shrine(233, 64, "CRATER LOOKOUT", tile::ROCK);
    g.shrine(296, 58, "MAGMA SUMMIT", tile::BRICK);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 173..=187 con aire libre encima
    g.brawl(
        "COMBAT CRUCIBLE",
        180,
        GROUND,
        &[EnemyKind::Salamander, EnemyKind::Beetle, EnemyKind::Crab, EnemyKind::Bat],
    );
    g.guardian(
        GuardianKind::MagmaColossus,
        "MAGMA COLOSSUS",
        329,
        GROUND,
        62.0,
        14,
    );

    // ------------------------------------------------------------------
    // 6 Núcleos de Magma (objetivos)
    // ------------------------------------------------------------------
    g.fragment(77, 72, "Above the first geyser of the Basalt Bridge");
    g.fragment(126, 77, "At the end of the Basalt Bridge");
    g.fragment(192, 93, "At the far end of the Obsidian Gallery");
    g.fragment(233, 60, "High up on the Crater Lookout");
    g.fragment(278, 63, "Above the Caldera Peaks");
    g.fragment(296, 54, "On the Magma Summit");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "MASTER VULCAN",
        19,
        GROUND,
        &[
            "Welcome to the Magma Forge, traveler!",
            "Press X to throw a MAGMA wave in front of you.",
            "Press Y to unleash an ERUPTION that launches you skyward.",
            "Gather the six magma cores to wake the Colossus.",
            "Its shell won't break... unless you topple it with an ERUPTION while it jumps.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "SMITH SPARK",
        29,
        GROUND,
        &["Red hot! ▲ to buy gear."],
        &[
            (ShopKind::TreasureMap, 25),
            (ShopKind::BlockPack, 20),
            (ShopKind::OrbMagnet, 40),
            (ShopKind::HeartContainer, 55),
            (ShopKind::DashTurbo, 70),
        ],
    );
    g.npc(
        NpcKind::Kid,
        "EMBER",
        37,
        GROUND,
        &[
            "The Eruption (Y) also breaks cracks and hits enemies!",
            "The Basalt Bridge geysers lift you up high.",
            "Watch out for the salamanders: they spit magma balls!",
            "If you fall into lava, you go back to the last safe ground... but it burns.",
        ],
        &[],
    );
    g.quest(
        2,
        "THE OBSIDIAN HAMMER",
        162,
        95,
        "EMBER: I dropped Grandpa's hammer in the Obsidian Gallery! Can you bring it to me?",
        "EMBER: The hammer is in the Obsidian Gallery, down the vine.",
        "EMBER: The obsidian hammer! Now the forge will shine again. Thank you!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 6, GROUND);
    g.decor(DecorKind::Lamp, 14, GROUND);
    g.decor(DecorKind::HouseA, 24, GROUND);
    g.decor(DecorKind::Anvil, 32, GROUND);
    g.decor(DecorKind::Furnace, 35, GROUND);
    g.decor(DecorKind::HouseB, 40, GROUND);
    g.decor(DecorKind::Crate, 54, GROUND);
    g.decor(DecorKind::Barrel, 56, GROUND);
    g.decor(DecorKind::Pillar, 138, GROUND);
    g.decor(DecorKind::Rock, 152, GROUND);
    g.decor(DecorKind::Anvil, 254, GROUND);
    g.decor(DecorKind::Furnace, 312, GROUND);
    g.decor(DecorKind::Statue, 308, GROUND);
    g.decor(DecorKind::Statue, 350, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "FORGE JUMP",
        4,
        GROUND,
        &[(24, 73), (30, 70), (36, 70), (42, 74), (48, 76), (54, 76)],
        22,
    );
    g.trial(
        "CRATER CLIMB",
        204,
        GROUND,
        &[
            (210, 75),
            (216, 71),
            (222, 67),
            (233, 61),
            (242, 66),
            (250, 71),
        ],
        26,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 19, 83, 0);
    g.pickup(PickupKind::Relic, 139, 95, 0);
    g.pickup(PickupKind::Relic, 323, 83, 0);

    g.chest(58, GROUND, ChestLoot::Orbs(15), false);
    g.chest(98, GROUND, ChestLoot::HeartContainer, false);
    g.chest(114, GROUND, ChestLoot::Orbs(15), false);
    g.chest(197, 96, ChestLoot::Orbs(18), false);
    g.chest(231, 64, ChestLoot::Orbs(15), false);
    g.chest(299, 58, ChestLoot::Orbs(25), false);
    g.chest(22, 84, ChestLoot::Orbs(30), true);
    g.chest(140, 95, ChestLoot::Orbs(30), true);
    g.chest(326, 84, ChestLoot::HeartContainer, true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(23, 73, 4, 1, 0);
    g.orbs(32, 70, 4, 1, 0);
    g.orbs(69, 77, 5, 1, 0);
    g.orbs(83, 77, 5, 1, 0);
    g.orbs(97, 77, 6, 1, 0);
    g.orbs(113, 77, 5, 1, 0);
    g.orbs(147, 94, 8, 1, 0);
    g.orbs(172, 94, 10, 1, 0);
    g.orb_arc(150, 78, 22, 4.0);
    g.orbs(259, 75, 4, 1, 0);
    g.orbs(283, 60, 4, 1, 0);
    g.orb_arc(306, 78, 20, 5.0);

    for (c, r) in [
        (33, 70),
        (100, 73),
        (158, 91),
        (229, 61),
        (289, 56),
        (312, 74),
    ] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (102, 79), (160, 95), (253, 79), (334, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    // 3.11.1: la caja de la aldea ya no queda pegada a la fachada de la casa
    for (c, r) in [(59, 79), (148, 79), (256, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(43, GROUND, 1);
    g.fishing_spot(243, GROUND, 1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables y elegibles para versión dorada)
    // ------------------------------------------------------------------
    for (c, r) in [(156, GROUND), (194, GROUND), (168, 96), (262, GROUND)] {
        g.enemy(EnemyKind::Beetle, c, r, -1.0);
    }
    for (c, r) in [(70, GROUND), (114, GROUND), (192, 96), (278, GROUND), (231, 64)] {
        g.enemy(EnemyKind::Salamander, c, r, -1.0);
    }
    for (c, r) in [(84, GROUND), (126, GROUND), (176, 96), (235, 64), (286, GROUND)] {
        g.enemy(EnemyKind::Crab, c, r, -1.0);
    }
    g.bat(162, 91);
    g.bat(186, 91);

    g.finish(0)
}
