// ============================================================================
// R-12 JARDÍN DEL GIGANTE (360 x 100): un jardín donde todo es enorme. La
// Aldea Semilla, la Pradera de Zarzas, el Muro de Galletas y la Despensa, el
// Hormiguero, la Mesa del Picnic, la Maceta Gigante, el Charco de la Rana y
// el Claro del Escarabajo, donde embiste el Escarabajo Acorazado.
//  - X te ENCOGE (o te devuelve a tu tamaño); Y te hace GIGANTE un rato.
//  - Las ratoneras sólo dejan pasar al diminuto y las hojas sólo lo
//    aguantan a él. Las galletas y las zarzas sólo ceden ante el gigante.
//  - Para crecer hace falta espacio: los pasajes de diminuto tienen salida
//    sin necesidad de crecer.
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Garden, COLS, ROWS, 1_212_121);
    g.w.hint =
        "Aldea Semilla • X te ENCOGE, Y te hace GIGANTE • ¡Cada tamaño abre caminos distintos!"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Aldea Semilla (inicio): una ratonera en el suelo tapa el sótano
    //    secreto. El diminuto cae por ella y sale trepando la enredadera.
    // ------------------------------------------------------------------
    g.rect(12, 81, 9, 2, tile::AIR);
    g.rect(15, GROUND, 2, 1, tile::RATONERA);
    for r in 81..83 {
        g.set(16, r, tile::VINE);
    }
    g.secret(12, 81, 9, 2);

    // ------------------------------------------------------------------
    // 2. Pradera de Zarzas: 28 casillas de espinas. Por encima, un camino
    //    de hojas que sólo aguanta al diminuto; el gigante las aplasta.
    // ------------------------------------------------------------------
    g.rect(50, 78, 28, 2, tile::ZARZA);
    g.rect(47, 78, 2, 1, tile::HOJA);
    for k in 0..7 {
        g.rect(51 + 4 * k, 76, 2, 1, tile::HOJA);
    }
    g.rect(63, 74, 2, 1, tile::HOJA);

    // ------------------------------------------------------------------
    // 3. Muro de Galletas (12 de alto): sólo un gigante lo atraviesa. Tras
    //    él, el suelo de galleta de la Despensa: un pisotón de gigante lo
    //    rompe y se baja a la despensa secreta (se sale por la enredadera).
    // ------------------------------------------------------------------
    g.rect(94, 68, 5, 12, tile::GALLETA);
    g.rect(102, 81, 8, 3, tile::AIR);
    g.rect(104, GROUND, 3, 1, tile::GALLETA);
    for r in 81..84 {
        g.set(105, r, tile::VINE);
    }
    g.secret(102, 81, 8, 3);

    // ------------------------------------------------------------------
    // 4. Hormiguero: se entra por una ratonera en el suelo. Dos cámaras
    //    separadas por otra ratonera; en la Cámara de la Reina, hojas para
    //    subir. Se sale por la enredadera del este (y su ratonera).
    // ------------------------------------------------------------------
    g.rect(120, GROUND, 2, 1, tile::RATONERA);
    g.rect(120, 81, 2, 7, tile::AIR);
    g.rect(116, 88, 21, 4, tile::AIR);
    g.rect(137, 88, 1, 4, tile::RATONERA);
    g.rect(138, 85, 19, 7, tile::AIR);
    for k in 0..3 {
        g.rect(144, 90 - 2 * k, 3, 1, tile::HOJA);
    }
    g.set(157, GROUND, tile::RATONERA);
    for r in 81..92 {
        g.set(157, r, tile::VINE);
    }
    g.secret(138, 85, 19, 7);

    // ------------------------------------------------------------------
    // 5. Mesa del Picnic: escalones de cajas de fósforos, un mantel de
    //    tablones y una caja de galletas que sólo el gigante abre.
    // ------------------------------------------------------------------
    g.rect(166, 77, 1, 3, tile::ROOT);
    g.rect(168, 74, 1, 6, tile::ROOT);
    g.rect(170, 71, 1, 9, tile::ROOT);
    g.rect(172, 68, 29, 1, tile::PLANK);
    g.rect(174, 69, 1, 11, tile::ROOT);
    g.rect(198, 69, 1, 11, tile::ROOT);
    g.rect(188, 63, 6, 5, tile::GALLETA);
    g.rect(189, 64, 4, 3, tile::AIR);

    // ------------------------------------------------------------------
    // 6. Maceta Gigante: el diminuto sube por las hojas pegadas a la maceta
    //    y luego por las del tallo, hasta la flor.
    // ------------------------------------------------------------------
    g.rect(212, 66, 11, 14, tile::BRICK);
    g.rect(213, 66, 9, 1, tile::DIRT);
    for k in 0..6 {
        g.rect(209, 78 - 2 * k, 3, 1, tile::HOJA);
    }
    g.rect(217, 51, 1, 15, tile::ROOT);
    for k in 0..7 {
        g.rect(214, 64 - 2 * k, 3, 1, tile::HOJA);
    }
    g.rect(213, 50, 9, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 7. Charco de la Rana: nenúfares (hojas) para el diminuto y, bajo la
    //    orilla este, una gruta tras una ratonera sumergida.
    // ------------------------------------------------------------------
    g.rect(236, GROUND, 24, 5, tile::WATER);
    for k in 0..5 {
        g.rect(239 + 4 * k, 79, 2, 1, tile::HOJA);
    }
    g.rect(260, 82, 1, 3, tile::RATONERA);
    g.rect(261, 81, 6, 5, tile::WATER);
    g.secret(261, 81, 6, 5);

    // ------------------------------------------------------------------
    // 8. Claro del Escarabajo (arena del guardián) y muro de raíces al este
    // ------------------------------------------------------------------
    g.rect(348, 56, 11, 24, tile::ROOT);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "ALDEA SEMILLA", tile::GRASS);
    g.shrine(341, GROUND, "CLARO DEL ESCARABAJO", tile::GRASS);
    g.shrine(84, GROUND, "PRADERA DE ZARZAS", tile::GRASS);
    g.shrine(112, GROUND, "HORMIGUERO", tile::GRASS);
    g.shrine(162, GROUND, "MESA DEL PICNIC", tile::GRASS);
    g.shrine(230, GROUND, "CHARCO DE LA RANA", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 269..=283 con aire libre encima
    g.brawl(
        "RUEDO DEL JARDÍN",
        276,
        GROUND,
        &[EnemyKind::Ant, EnemyKind::Ladybug, EnemyKind::Beetle, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::ArmoredBeetle, "ESCARABAJO ACORAZADO", 322, GROUND, 64.0, 8);
    if let Some(b) = g.w.guardian.as_mut() {
        b.h = 44.0;
        b.y = GROUND as f32 * TS - b.h;
        b.home_y = b.y;
    }

    // ------------------------------------------------------------------
    // 6 Semillas de Oro (objetivos)
    // ------------------------------------------------------------------
    g.fragment(64, 73, "Sobre las hojas de la Pradera de Zarzas");
    g.fragment(106, 83, "En la Despensa, bajo el suelo de galleta");
    g.fragment(145, 85, "En la Cámara de la Reina del Hormiguero");
    g.fragment(190, 66, "En la caja de galletas de la Mesa del Picnic");
    g.fragment(217, 49, "En la flor de la Maceta Gigante");
    g.fragment(264, 84, "En la gruta del Charco de la Rana");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "ABUELA MARGARITA",
        20,
        GROUND,
        &[
            "¡Bienvenido al Jardín del Gigante, viajero! Aquí hasta las hormigas son grandes.",
            "X te ENCOGE. Diminuto pasas por las ratoneras y te paras sobre las hojas.",
            "Y te hace GIGANTE unos segundos: rompes galletas y aplastas zarzas y bichos.",
            "Para crecer necesitas espacio. Si no cabes, sal a un lugar más amplio.",
            "La concha de los caracoles sólo cede bajo el pie de un gigante.",
            "El Escarabajo Acorazado embiste muy fuerte. Sólo un gigante lo frena... y lo da vuelta.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "JARDINERO TRÉBOL",
        26,
        GROUND,
        &["¡Semillas, abono y herramientas! ▲ para comprar equipo."],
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
        "BROTE",
        32,
        GROUND,
        &[
            "¿Viste la rejilla en el suelo de la aldea? Si fueras diminuto, cabrías...",
            "Siendo gigante, si caes con fuerza sobre una galleta, ¡la haces migas!",
            "Las hojas de la Maceta Gigante llegan hasta la flor. Pero hay que ser chiquito.",
            "En el Charco hay una ratonera bajo el agua. ¿Qué habrá al otro lado?",
        ],
        &[],
    );
    g.quest(
        2,
        "LA REGADERA",
        133,
        91,
        "BROTE: ¡Las hormigas se llevaron mi regadera al Hormiguero! ¿Me la traes?",
        "BROTE: La entrada del Hormiguero es una ratonera en el suelo. Sólo cabe alguien diminuto.",
        "BROTE: ¡Mi regadera! Ahora las semillas crecerán enormes. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::HouseA, 24, GROUND);
    g.decor(DecorKind::HouseB, 30, GROUND);
    g.decor(DecorKind::Bush, 80, GROUND);
    g.decor(DecorKind::Rock, 90, GROUND);
    g.decor(DecorKind::Thimble, 117, GROUND);
    g.decor(DecorKind::FlowerPot, 150, GROUND);
    g.decor(DecorKind::Thimble, 204, GROUND);
    g.decor(DecorKind::Bush, 225, GROUND);
    g.decor(DecorKind::WateringCan, 266, GROUND);
    g.decor(DecorKind::Bush, 288, GROUND);
    g.decor(DecorKind::WateringCan, 293, GROUND);
    g.decor(DecorKind::FlowerPot, 126, GROUND);
    g.decor(DecorKind::Rock, 298, GROUND);
    g.decor(DecorKind::Thimble, 306, GROUND);
    g.decor(DecorKind::FlowerPot, 345, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "CARRERA DEL TRÉBOL",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "SALTOS DEL CHARCO",
        226,
        GROUND,
        &[(238, 77), (242, 76), (246, 77), (250, 76), (254, 77), (258, 77)],
        24,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 13, 82, 0);
    g.pickup(PickupKind::Relic, 103, 83, 0);
    g.pickup(PickupKind::Relic, 154, 91, 0);
    g.pickup(PickupKind::Relic, 220, 65, 0);
    g.pickup(PickupKind::Relic, 265, 82, 0);
    g.pickup(PickupKind::Relic, 182, 67, 0);

    g.chest(46, GROUND, ChestLoot::Orbs(15), false);
    g.chest(129, 92, ChestLoot::Orbs(20), false);
    g.chest(150, 92, ChestLoot::Orbs(25), false);
    g.chest(178, 68, ChestLoot::Orbs(20), false);
    g.chest(216, 66, ChestLoot::Orbs(25), false);
    g.chest(196, 68, ChestLoot::HeartContainer, false);
    g.chest(19, 83, ChestLoot::Orbs(30), true);
    g.chest(108, 84, ChestLoot::Orbs(25), true);
    g.chest(155, 92, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(51, 75, 4, 4, 0);
    g.orbs(67, 75, 3, 4, 0);
    g.orbs(86, 78, 3, 1, 0);
    g.orbs(122, 90, 6, 2, 0);
    g.orbs(139, 90, 4, 1, 0);
    g.orbs(167, 75, 2, 2, 0);
    g.orbs(176, 66, 5, 2, 0);
    g.orbs(209, 75, 3, 1, 0);
    g.orbs(209, 69, 3, 1, 0);
    g.orbs(214, 59, 3, 1, 0);
    g.orbs(214, 53, 3, 1, 0);
    g.orbs(240, 77, 5, 4, 0);
    g.orb_arc(286, 78, 10, 3.0);
    g.orb_arc(300, 78, 30, 4.0);

    for (c, r) in [(30, 74), (57, 74), (141, 87), (184, 66), (215, 57), (262, 83)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (110, 79), (164, 79), (268, 79), (338, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(81, 79), (128, 79), (284, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(234, GROUND, 1);
    g.fishing_spot(261, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables y elegibles para versión dorada; el
    // primer dorado es una hormiga)
    // ------------------------------------------------------------------
    for (c, r) in [
        (44, GROUND),
        (125, 92),
        (132, 92),
        (148, 92),
        (180, GROUND),
        (192, GROUND),
        (206, GROUND),
        (292, GROUND),
        (302, GROUND),
    ] {
        g.enemy(EnemyKind::Ant, c, r, -1.0);
    }
    for (c, r) in [(60, 71), (100, 62), (186, 60), (248, 73), (296, 70)] {
        g.enemy(EnemyKind::Ladybug, c, r, 1.0);
    }
    for (c, r) in [(91, GROUND), (184, GROUND), (286, GROUND), (310, GROUND)] {
        g.enemy(EnemyKind::Snail, c, r, -1.0);
    }
    g.bat(126, 89);
    g.bat(152, 87);

    g.finish(0)
}
