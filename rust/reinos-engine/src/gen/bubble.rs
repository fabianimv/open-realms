// ============================================================================
// R-10 LAGUNA DE POMPAS (360 x 100): laguna de jabón con la Aldea Jabonera,
// el Mirador, la Laguna Espumosa, el Cañón de las Pompas, la Torre de Espuma,
// el Peñón del Erizo, la Fábrica de Jabón y la Isla del Trono de la Ballena de
// Espuma.
//  - X sopla una POMPA: si atrapa a un enemigo, sube con él y te lleva
//    montado. Y te envuelve en una BURBUJA que sube despacio.
//  - Los burbujeros (VENT) sueltan pompas que suben 12 casillas: cada repisa
//    que se alcanza con ellas empieza en la casilla de al lado del burbujero,
//    para bajarse caminando (ver los tests de `sim/bubble.rs`).
//  - El jabón (SOAP) resbala como el hielo.
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Bubble, COLS, ROWS, 1_010_101);
    g.w.hint =
        "Soap Village • X blows a BUBBLE, Y wraps you in a FLOAT bubble • Ride the bubbles!"
            .to_string();

    // Playa de arena, piedra debajo y marco de roca madre
    g.rect(1, GROUND, COLS as i32 - 2, 1, tile::SAND);
    g.rect(
        1,
        GROUND + 1,
        COLS as i32 - 2,
        ROWS as i32 - GROUND - 2,
        tile::STONE,
    );
    g.frame();

    // ------------------------------------------------------------------
    // 1. Aldea Jabonera (inicio) y Mirador: el burbujero de su lado oeste
    //    te sube hasta el techo del Mirador (8 de alto: no se salta)
    // ------------------------------------------------------------------
    // Sótano secreto bajo el suelo agrietado de la aldea
    g.rect(15, GROUND, 2, 1, tile::CRACKED);
    g.rect(13, 81, 10, 4, tile::AIR);
    g.secret(13, 81, 10, 4);
    g.set(46, GROUND, tile::VENT);
    g.rect(47, 72, 7, 8, tile::BRICK);
    for r in 72..GROUND {
        g.set(54, r, tile::VINE);
    }

    // ------------------------------------------------------------------
    // 2. Laguna Espumosa: islas, nenúfares y un nido sobre la isla del
    //    centro, al que se llega con su burbujero
    // ------------------------------------------------------------------
    g.rect(66, GROUND, 36, 7, tile::WATER);
    g.rect(74, 77, 4, 10, tile::SAND);
    g.rect(84, 76, 5, 11, tile::SAND);
    g.set(86, 76, tile::VENT);
    g.rect(94, 78, 3, 9, tile::SAND);
    g.rect(80, 78, 2, 1, tile::PLANK);
    g.rect(91, 78, 2, 1, tile::PLANK);
    // Nido de tablones: empieza junto a la columna del burbujero
    g.rect(87, 65, 5, 1, tile::PLANK);
    // Gruta secreta bajo la orilla este (suelo agrietado)
    g.rect(108, GROUND, 2, 1, tile::CRACKED);
    g.rect(106, 81, 8, 4, tile::AIR);
    g.secret(106, 81, 8, 4);

    // ------------------------------------------------------------------
    // 3. Cañón de las Pompas: 18 de ancho, piso de jabón y tres burbujeros
    //    cuyas pompas llegan justo al borde. Enredaderas a los lados.
    // ------------------------------------------------------------------
    g.rect(132, GROUND, 18, 12, tile::AIR);
    g.rect(132, 92, 18, 1, tile::SOAP);
    for c in [135, 140, 145] {
        g.set(c, 92, tile::VENT);
    }
    for r in GROUND..92 {
        g.set(132, r, tile::VINE);
        g.set(149, r, tile::VINE);
    }
    // Gruta secreta en la pared oeste del cañón
    g.rect(131, 85, 1, 3, tile::CRACKED);
    g.rect(125, 85, 6, 3, tile::AIR);
    g.secret(125, 85, 6, 3);

    // ------------------------------------------------------------------
    // 4. Torre de Espuma: tres burbujeros, uno por repisa. Cada repisa nace
    //    junto a la columna del burbujero de abajo.
    // ------------------------------------------------------------------
    g.rect(174, 40, 1, 40, tile::BRICK);
    g.rect(194, 40, 1, 40, tile::BRICK);
    g.rect(174, 40, 21, 1, tile::BRICK);
    g.rect(174, 77, 1, 3, tile::AIR);
    g.rect(194, 77, 1, 3, tile::AIR);
    g.set(178, GROUND, tile::VENT);
    g.rect(179, 68, 14, 1, tile::BRICK);
    g.set(190, 68, tile::VENT);
    g.rect(175, 56, 15, 1, tile::BRICK);
    g.set(177, 56, tile::VENT);
    g.rect(178, 44, 16, 1, tile::BRICK);

    // ------------------------------------------------------------------
    // 5. Peñón del Erizo: 10 de alto y sin burbujero. Se sube en la pompa
    //    de un enemigo atrapado (los erizos rondan al pie).
    // ------------------------------------------------------------------
    g.rect(204, 70, 9, 10, tile::BRICK);
    for r in 70..GROUND {
        g.set(213, r, tile::VINE);
    }

    // ------------------------------------------------------------------
    // 6. Salón de las Burbujas (Desafío de Combate) y Fábrica de Jabón
    // ------------------------------------------------------------------
    g.rect(254, GROUND, 2, 8, tile::AIR);
    g.rect(290, GROUND, 2, 8, tile::AIR);
    g.rect(252, 88, 40, 7, tile::AIR);
    g.rect(252, 95, 40, 1, tile::SOAP);
    for r in GROUND..95 {
        g.set(254, r, tile::VINE);
        g.set(291, r, tile::VINE);
    }
    // Repisa de tablones (con el soplador de Pompi) y su burbujero
    g.set(266, 95, tile::VENT);
    g.rect(267, 90, 6, 1, tile::PLANK);
    // Repisa alta junto al techo: su burbujero te deja a la altura justa
    g.set(279, 95, tile::VENT);
    g.rect(280, 89, 9, 1, tile::BRICK);

    // ------------------------------------------------------------------
    // 7. Isla del Trono (arena del guardián): escalones de entrada, tres
    //    burbujeros para subir hasta el lomo de la Ballena y muro al este
    // ------------------------------------------------------------------
    for k in 0..4 {
        let top = 78 - 2 * k;
        g.rect(300 + 2 * k, top, 2, GROUND - top, tile::BRICK);
    }
    for c in [311, 323, 335] {
        g.set(c, GROUND, tile::VENT);
    }
    g.rect(346, 60, 13, 20, tile::BRICK);
    // Bóveda secreta bajo el trono
    g.rect(318, GROUND, 2, 1, tile::CRACKED);
    g.rect(314, 81, 10, 4, tile::AIR);
    g.secret(314, 81, 10, 4);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "SOAP VILLAGE", tile::SAND);
    g.shrine(341, GROUND, "THRONE ISLAND", tile::SAND);
    g.shrine(62, GROUND, "FOAMY LAGOON", tile::SAND);
    g.shrine(124, GROUND, "BUBBLE CANYON", tile::SAND);
    g.shrine(167, GROUND, "FOAM TOWER", tile::SAND);
    g.shrine(246, GROUND, "HALL OF BUBBLES", tile::SAND);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 225..=239 con aire libre encima
    g.brawl(
        "FOAM RING",
        232,
        GROUND,
        &[EnemyKind::Urchin, EnemyKind::BubbleFish, EnemyKind::Crab, EnemyKind::Jelly],
    );
    // La Ballena nada con el lomo 9 casillas sobre la arena
    g.guardian(
        GuardianKind::FoamWhale,
        "FOAM WHALE",
        323,
        GROUND - 6,
        96.0,
        8,
    );
    if let Some(w) = g.w.guardian.as_mut() {
        w.h = 56.0;
        w.y = (GROUND - 9) as f32 * TS;
        w.home_y = w.y;
    }

    // ------------------------------------------------------------------
    // 6 Perlas de Espuma (objetivos)
    // ------------------------------------------------------------------
    g.fragment(50, 70, "High up on the village Lookout");
    g.fragment(89, 63, "In the nest above the Lagoon island");
    g.fragment(140, 77, "Above Bubble Canyon");
    g.fragment(190, 42, "At the top of the Foam Tower");
    g.fragment(208, 68, "Above Urchin Rock");
    g.fragment(287, 88, "On the high shelf of the Soap Factory");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "GRANNY FOAM",
        16,
        GROUND,
        &[
            "Welcome to the Bubble Lagoon, traveler!",
            "X blows a BUBBLE. If it traps an enemy, it rises with it... and you can ride on top!",
            "Y wraps you in a FLOAT bubble: you rise slowly and steer with ◀ ▶. Once per jump.",
            "Bubble vents release bubbles that rise on their own. Stand on the one next to the Lookout.",
            "Urchin Rock has no bubble vent: trap an urchin in a bubble and ride up with it.",
            "The Foam Whale swims very high. It only hurts when you stomp its back.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "BUBBLER PEARL",
        22,
        GROUND,
        &["Soaps, hoops and bubbles of every size! ▲ to buy gear."],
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
        "BUBBLY",
        28,
        GROUND,
        &[
            "If you land on an empty bubble, you bounce really high!",
            "With ▼ in the air you pop a bubble with an enemy inside... bye-bye, enemy!",
            "The Bubbler Fish's bubbles trap you and lift you up. Press A to get out.",
            "If an enemy touches you inside your float bubble, it only pops it. It doesn't hurt you!",
        ],
        &[],
    );
    g.quest(
        2,
        "THE PEARL BLOWER",
        270,
        89,
        "BUBBLY: I dropped my pearl bubble blower in the Soap Factory! Can you bring it to me?",
        "BUBBLY: My blower is in the Soap Factory; you get there down the vine in the Hall of Bubbles.",
        "BUBBLY: My blower! Now I'll blow the biggest bubble in the lagoon. Thank you!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 5, GROUND);
    g.decor(DecorKind::Lamp, 13, GROUND);
    g.decor(DecorKind::HouseA, 19, GROUND);
    g.decor(DecorKind::HouseB, 25, GROUND);
    g.decor(DecorKind::Tub, 31, GROUND);
    g.decor(DecorKind::Wand, 56, GROUND);
    g.decor(DecorKind::Lighthouse, 60, GROUND);
    g.decor(DecorKind::Anchor, 104, GROUND);
    g.decor(DecorKind::Bush, 116, GROUND);
    g.decor(DecorKind::Wand, 128, GROUND);
    g.decor(DecorKind::Barrel, 155, GROUND);
    g.decor(DecorKind::Tub, 162, GROUND);
    g.decor(DecorKind::Flowers, 198, GROUND);
    g.decor(DecorKind::Crate, 218, GROUND);
    g.decor(DecorKind::Tub, 258, 95);
    g.decor(DecorKind::Barrel, 286, 95);
    g.decor(DecorKind::Lamp, 297, GROUND);
    g.decor(DecorKind::Statue, 344, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "VILLAGE ROUND",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "LAGOON FLIGHT",
        58,
        GROUND,
        &[(69, 77), (75, 74), (80, 76), (86, 73), (92, 76), (99, 77)],
        28,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 18, 83, 0);
    g.pickup(PickupKind::Relic, 127, 86, 0);
    g.pickup(PickupKind::Relic, 320, 83, 0);

    g.chest(52, 72, ChestLoot::Orbs(15), false);
    g.chest(90, 65, ChestLoot::Orbs(20), false);
    g.chest(151, GROUND, ChestLoot::Orbs(15), false);
    g.chest(192, 44, ChestLoot::Orbs(25), false);
    g.chest(210, 70, ChestLoot::Orbs(20), false);
    g.chest(283, 89, ChestLoot::HeartContainer, false);
    g.chest(21, 85, ChestLoot::Orbs(30), true);
    g.chest(112, 85, ChestLoot::Orbs(25), true);
    g.chest(322, 85, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(48, 70, 3, 1, 0);
    g.orbs(75, 75, 3, 1, 0);
    g.orbs(94, 76, 3, 1, 0);
    g.orbs(87, 63, 2, 1, 0);
    g.orbs(134, 90, 4, 1, 0);
    g.orbs(142, 90, 6, 1, 0);
    g.orb_arc(152, 78, 12, 4.0);
    g.orbs(182, 66, 4, 1, 0);
    g.orbs(180, 54, 4, 1, 0);
    g.orbs(183, 42, 4, 1, 0);
    g.orbs(205, 68, 2, 1, 0);
    g.orb_arc(214, 78, 8, 3.0);
    g.orbs(258, 93, 6, 1, 0);
    g.orbs(274, 93, 4, 1, 0);
    g.orb_arc(312, 78, 22, 5.0);

    for (c, r) in [(30, 74), (88, 72), (140, 86), (186, 52), (272, 92), (330, 74)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (120, 79), (165, 79), (250, 79), (339, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(56, 79), (160, 79), (226, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(64, GROUND, 1);
    g.fishing_spot(103, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables y elegibles para versión dorada)
    // ------------------------------------------------------------------
    for (c, r) in [(56, GROUND), (117, GROUND), (157, GROUND), (275, 95), (287, 95)] {
        g.enemy(EnemyKind::Crab, c, r, -1.0);
    }
    for (c, r) in [(105, GROUND), (154, GROUND), (200, GROUND), (216, GROUND), (262, 95), (296, GROUND)] {
        g.enemy(EnemyKind::Urchin, c, r, -1.0);
    }
    for (c, r) in [(72, 74), (98, 73), (140, 74), (184, 62), (236, 70), (280, 91)] {
        g.enemy(EnemyKind::BubbleFish, c, r, 1.0);
    }
    for (c, r) in [(80, 74), (150, 73)] {
        g.enemy(EnemyKind::Jelly, c, r, 1.0);
    }
    g.bat(260, 90);
    g.bat(285, 90);

    g.finish(0)
}
