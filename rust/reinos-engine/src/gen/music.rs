// ============================================================================
// R-6 SINFONÍA CELESTE (360 x 100): un reino que suena. Los bloques rojos y
// azules cambian con cada compás (Y adelanta el cambio), los tambores rebotan
// muy alto, el teclado gigante toca una nota en cada tecla y las campanas
// suenan con tus notas (X). Jefe: el Maestro Sinfónico (las tres campanas del
// escenario sonando a la vez lo dejan aturdido).
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Music, COLS, ROWS, 271_828);
    g.w.hint =
        "Theater Square • Blocks change with the beat • X throws a NOTE • Y switches the beat"
            .to_string();

    // Suelo: mármol arriba, ladrillo debajo, roca madre en los bordes
    g.rect(1, GROUND, COLS as i32 - 2, 1, tile::MARBLE);
    g.rect(
        1,
        GROUND + 1,
        COLS as i32 - 2,
        ROWS as i32 - GROUND - 2,
        tile::BRICK,
    );
    // Marco de roca madre (3.11.1: antes `set` lo ignoraba y se podía caer fuera del mapa)
    g.frame();

    // ------------------------------------------------------------------
    // 1. Plaza del Teatro (inicio): fuente, tambor de práctica y sótano
    // ------------------------------------------------------------------
    g.rect(44, GROUND, 6, 2, tile::WATER);
    g.rect(34, GROUND, 2, 1, tile::DRUM);
    g.rect(31, 74, 6, 1, tile::PLANK);
    g.rect(22, 76, 5, 1, tile::PLANK);
    g.rect(58, 71, 4, 1, tile::PLANK);
    g.rect(16, GROUND, 2, 1, tile::CRACKED);
    g.rect(14, 81, 10, 3, tile::AIR);
    g.secret(14, 81, 10, 3);

    // ------------------------------------------------------------------
    // 2. Teclado Gigante: cada tecla suena; puente del compás sobre púas
    // ------------------------------------------------------------------
    g.rect(62, GROUND, 60, 1, tile::PIANO);
    g.rect(88, GROUND, 10, 2, tile::AIR);
    g.rect(88, GROUND + 2, 10, 1, tile::SPIKES);
    g.rect(70, 75, 5, 1, tile::PLANK);
    g.rect(105, 75, 5, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 3. Torre de los Tambores: rebota de tambor en tambor hasta la cima
    // ------------------------------------------------------------------
    for i in 0..8 {
        let r = GROUND - 5 * i;
        let c = if i % 2 == 0 { 124 } else { 129 };
        g.rect(c, r, 3, 1, tile::DRUM);
    }
    g.rect(116, 40, 12, 1, tile::PLANK);
    g.rect(134, 42, 5, 1, tile::PLANK);
    g.rect(142, 44, 5, 1, tile::PLANK);
    g.rect(151, 47, 9, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 4. Puentes del Ritmo: rojo, azul, rojo... sobre un foso de púas
    // ------------------------------------------------------------------
    g.rect(172, GROUND, 78, 2, tile::AIR);
    g.rect(172, GROUND + 2, 78, 1, tile::SPIKES);
    g.rect(206, GROUND, 8, 1, tile::MARBLE);
    g.rect(206, GROUND + 1, 8, 1, tile::BRICK);

    // ------------------------------------------------------------------
    // 5. Órgano Subterráneo: una esclusa de muros del compás
    // ------------------------------------------------------------------
    g.rect(282, GROUND, 6, 2, tile::WATER);
    g.rect(252, 86, 46, 10, tile::AIR);
    g.rect(252, 96, 50, 1, tile::MARBLE);
    g.rect(252, GROUND, 3, 6, tile::AIR);
    g.rect(293, GROUND, 3, 6, tile::AIR);
    for r in GROUND..96 {
        g.set(254, r, tile::VINE);
        g.set(293, r, tile::VINE);
    }
    g.rect(260, 94, 2, 2, tile::PIPE);
    g.rect(287, 94, 2, 2, tile::PIPE);
    // Sala secreta tras una pared agrietada
    g.rect(298, 93, 1, 3, tile::CRACKED);
    g.rect(299, 92, 3, 4, tile::AIR);
    g.secret(299, 92, 3, 4);

    // ------------------------------------------------------------------
    // 6. Escenario del Maestro (arena) con bóveda secreta
    // ------------------------------------------------------------------
    g.rect(302, 50, 1, GROUND - 3 - 50, tile::BRICK);
    g.rect(356, 50, 1, GROUND - 50, tile::BRICK);
    g.rect(308, 77, 1, 3, tile::MARBLE);
    g.rect(350, 77, 1, 3, tile::MARBLE);
    g.rect(313, 75, 5, 1, tile::PLANK);
    g.rect(341, 75, 5, 1, tile::PLANK);
    g.rect(320, 81, 12, 3, tile::AIR);
    g.rect(322, GROUND, 2, 1, tile::CRACKED);
    g.secret(320, 81, 12, 3);

    // Bloques del compás (después del terreno para que nada los pise)
    g.beat_blocks(50, 77, 3, 1, true);
    g.beat_blocks(54, 74, 3, 1, false);
    g.beat_blocks(89, 78, 3, 1, true);
    g.beat_blocks(93, 78, 3, 1, false);
    for (i, (c, r)) in [
        (173, 78),
        (177, 77),
        (181, 78),
        (185, 76),
        (189, 77),
        (193, 78),
        (197, 77),
        (201, 78),
    ]
    .into_iter()
    .enumerate()
    {
        g.beat_blocks(c, r, 3, 1, i % 2 == 0);
    }
    g.beat_blocks(215, 78, 3, 1, false);
    g.rect(219, 79, 2, 1, tile::DRUM);
    g.beat_blocks(223, 72, 4, 1, true);
    for (i, (c, r)) in [(228, 74), (232, 76), (236, 78), (240, 77), (244, 78)]
        .into_iter()
        .enumerate()
    {
        g.beat_blocks(c, r, 3, 1, i % 2 == 1);
    }
    g.beat_blocks(272, 86, 1, 10, true);
    g.beat_blocks(277, 86, 1, 10, false);

    // Campanas: seis por el reino y tres en el escenario
    for (c, r) in [
        (40, 74),
        (110, 72),
        (160, 70),
        (212, 75),
        (266, 89),
        (297, 74),
    ] {
        g.bell(c, r, false);
    }
    g.bell(308, 76, true);
    g.bell(329, 70, true);
    g.bell(350, 76, true);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "THEATER SQUARE", tile::MARBLE);
    g.shrine(329, GROUND, "STAGE", tile::MARBLE);
    g.shrine(66, GROUND, "GIANT KEYBOARD", tile::MARBLE);
    g.shrine(140, GROUND, "DRUM TOWER", tile::MARBLE);
    g.shrine(209, GROUND, "BEAT BRIDGE", tile::MARBLE);
    g.shrine(258, 96, "UNDERGROUND ORGAN", tile::MARBLE);
    g.portal_at_shrine(1);
    // Desafío de Combate (3.7): tres oleadas de enemigos del reino
    g.brawl("DUEL STAGE", 263, 80, &[EnemyKind::NoteHopper, EnemyKind::Cymbal]);
    g.guardian(GuardianKind::Maestro, "SYMPHONIC MAESTRO", 329, 74, 56.0, 10);

    // Partituras perdidas (objetivos)
    g.fragment(94, 75, "On the Keyboard bridge");
    g.fragment(121, 38, "At the top of the Drum Tower");
    g.fragment(156, 45, "On the Tower balcony");
    g.fragment(195, 73, "On the Rhythm Bridges");
    g.fragment(225, 69, "Up high, behind the bridge drum");
    g.fragment(283, 94, "Behind the Organ lock");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Sage,
        "OLD CONDUCTOR",
        19,
        GROUND,
        &[
            "Welcome to the Celestial Symphony. Here everything follows the beat.",
            "Red and blue blocks take turns with every beat. Jump right on time!",
            "Press Y to switch the beat yourself. Press X to throw a note.",
            "Drums launch you very high and each key of the giant piano sounds different.",
            "The Symphonic Maestro only comes down if you ring the three stage bells at once.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "NIGHTINGALE",
        27,
        GROUND,
        &["Tra-la-la! ▲ to buy."],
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
        "SOLFA",
        37,
        GROUND,
        &[
            "If you're on a red block and it turns off, you fall! Watch how they blink first.",
            "Bells ring when you hit them with a note. Find all six!",
            "Try running across the giant keyboard: play a melody!",
        ],
        &[],
    );
    g.quest(
        2,
        "THE LOST BATON",
        136,
        41,
        "SOLFA: I lost the Conductor's baton! I dropped it in the Drum Tower, near the top.",
        "SOLFA: The baton is high up in the Drum Tower. Bounce from drum to drum!",
        "SOLFA: The baton! Now the orchestra can play again. Thank you!",
    );
    g.decor(DecorKind::Lamp, 14, GROUND);
    g.decor(DecorKind::Organ, 31, GROUND);
    g.decor(DecorKind::HouseB, 56, GROUND);
    g.decor(DecorKind::Sign, 61, GROUND);
    g.decor(DecorKind::Harp, 78, GROUND);
    g.decor(DecorKind::Statue, 100, GROUND);
    g.decor(DecorKind::Harp, 146, GROUND);
    g.decor(DecorKind::Sign, 170, GROUND);
    g.decor(DecorKind::Pillar, 206, GROUND);
    g.decor(DecorKind::Pillar, 213, GROUND);
    g.decor(DecorKind::Flowers, 262, GROUND);
    g.decor(DecorKind::Organ, 268, 96);
    g.decor(DecorKind::Bush, 290, GROUND);
    g.decor(DecorKind::Pillar, 304, GROUND);
    g.decor(DecorKind::Statue, 316, GROUND);
    g.decor(DecorKind::Statue, 342, GROUND);
    g.decor(DecorKind::Pillar, 354, GROUND);

    g.trial(
        "SQUARE ARPEGGIO",
        4,
        GROUND,
        &[(24, 77), (30, 75), (35, 73), (41, 75), (47, 76), (53, 75)],
        20,
    );
    g.trial(
        "DRUM SCALE",
        166,
        GROUND,
        &[
            (127, 76),
            (130, 71),
            (125, 66),
            (130, 61),
            (125, 56),
            (130, 47),
        ],
        30,
    );

    // ------------------------------------------------------------------
    // Cofres, reliquias, orbes, pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 19, 83, 0);
    g.pickup(PickupKind::Relic, 299, 95, 0);
    g.pickup(PickupKind::Relic, 326, 83, 0);

    g.chest(59, 71, ChestLoot::Orbs(15), false);
    g.chest(114, GROUND, ChestLoot::Orbs(15), false);
    g.chest(124, 40, ChestLoot::Orbs(18), false);
    g.chest(211, GROUND, ChestLoot::Orbs(15), false);
    g.chest(264, 96, ChestLoot::HeartContainer, false);
    g.chest(290, 96, ChestLoot::Orbs(25), false);
    g.chest(22, 84, ChestLoot::Orbs(30), true);
    g.chest(301, 96, ChestLoot::Orbs(30), true);
    g.chest(330, 84, ChestLoot::HeartContainer, true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(23, 75, 4, 1, 0);
    g.orbs(32, 72, 4, 1, 0);
    g.orbs(64, 78, 22, 1, 0);
    g.orbs(99, 78, 14, 1, 0);
    g.orbs(117, 38, 8, 1, 0);
    g.orbs(152, 45, 6, 1, 0);
    g.orb_arc(173, 76, 30, 4.0);
    g.orbs(216, 76, 3, 1, 0);
    g.orbs(229, 72, 16, 1, 0);
    g.orbs(256, 94, 14, 1, 0);
    g.orbs(279, 94, 3, 1, 0);
    g.orb_arc(306, 78, 20, 5.0);
    for (c, r) in [
        (33, 72),
        (95, 73),
        (120, 37),
        (209, 74),
        (278, 92),
        (311, 74),
    ] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (142, 79), (210, 79), (262, 95), (334, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(40, 79), (168, 79), (256, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(42, GROUND, 1);
    g.fishing_spot(280, GROUND, 1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos
    // ------------------------------------------------------------------
    for (c, r) in [
        (78, GROUND),
        (84, GROUND),
        (104, GROUND),
        (116, GROUND),
        (160, GROUND),
        (268, GROUND),
        (264, 96),
        (291, 96),
    ] {
        g.enemy(EnemyKind::NoteHopper, c, r, -1.0);
    }
    for (c, r, d) in [
        (100, 73, -1.0),
        (135, 62, 1.0),
        (150, 52, -1.0),
        (190, 72, -1.0),
        (229, 66, 1.0),
        (258, 72, -1.0),
    ] {
        g.enemy(EnemyKind::Cymbal, c, r, d);
    }
    g.bat(270, 88);
    g.bat(288, 88);

    g.finish(0)
}
