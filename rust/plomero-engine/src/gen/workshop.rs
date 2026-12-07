// ============================================================================
// R-14 TALLER DE PAPEL (360 x 100): un mundo de papel, cartón y pegamento.
// La Aldea de Papel, el Muro de Papel, el Barranco del Pliegue (con el Sótano
// de Recortes), la Torre de Cartón, el Bosque de Grullas, el Estanque de
// Origami, la Biblioteca de Papel y el Nido de la Monarca.
//  - X recorta con TIJERAS una hoja de papel y te la llevas (hasta 3).
//  - Y la PEGA donde apuntas: un muro, un puente o un escalón.
//  - El cartón no se corta. Los pliegues se doblan si te quedas encima.
// ============================================================================

use super::Gen;
use crate::sim::workshop::{ARENA_FLOOR, ARENA_ROOF, MONARCH_ROW};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = ARENA_FLOOR;

/// Hoja que se repone sola (resma)
fn resma(g: &mut Gen, c: i32, r: i32) {
    g.set(c, r, tile::PAPER);
    g.w.paper_refill.push((c, r));
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Workshop, COLS, ROWS, 1_414_141);
    g.w.hint =
        "Aldea de Papel • X recorta papel con las TIJERAS, Y lo PEGA donde apuntas • ¡Llevas hasta 3 hojas!"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Muro de Papel: un pasillo techado de cartón. Un muro de papel lo
    //    cierra de suelo a techo: se recorta la fila de abajo para pasar. Más
    //    allá, un foso de púas demasiado ancho para saltarlo: se pegan las
    //    hojas como puente. Dentro del muro hay un hueco con un tesoro.
    // ------------------------------------------------------------------
    g.rect(51, 71, 14, 1, tile::CARDBOARD);
    g.rect(54, 72, 3, 8, tile::PAPER);
    g.set(55, 75, tile::AIR);
    g.rect(58, GROUND, 5, 2, tile::AIR);
    g.rect(58, GROUND + 1, 5, 1, tile::SPIKES);

    // ------------------------------------------------------------------
    // 2. Barranco del Pliegue: un puente de pliegues sobre un barranco.
    //    Si te quedas parado se doblan y caes. Abajo, tras una pared de
    //    papel, el Sótano de Recortes. Una enredadera sube de vuelta.
    // ------------------------------------------------------------------
    g.rect(68, GROUND, 17, 8, tile::AIR);
    for r in GROUND..88 {
        g.set(68, r, tile::VINE);
    }
    for c in 69..85 {
        let post = (c - 69) % 3 == 2;
        g.set(c, GROUND, if post { tile::CARDBOARD } else { tile::FOLD });
    }
    // Sótano de Recortes (secreto): se entra recortando la pared de papel
    g.rect(85, 84, 13, 4, tile::AIR);
    g.rect(85, 86, 1, 2, tile::PAPER);
    g.secret(86, 84, 12, 4);

    // ------------------------------------------------------------------
    // 3. Torre de Cartón: tres pisos. Los de papel se recortan desde abajo
    //    (▲ + X), y con esa hoja se pega un escalón para subir. El del medio
    //    es de cartón y tiene un hueco al fondo. Arriba, tras una puerta de
    //    papel, el Cuarto de Origami.
    // ------------------------------------------------------------------
    g.rect(92, 63, 1, 15, tile::CARDBOARD);
    g.rect(122, 63, 1, 15, tile::CARDBOARD);
    g.rect(92, 63, 31, 1, tile::CARDBOARD);
    g.rect(93, 76, 29, 1, tile::PAPER);
    g.rect(93, 72, 29, 1, tile::CARDBOARD);
    g.rect(118, 72, 2, 1, tile::AIR);
    g.rect(93, 68, 29, 1, tile::PAPER);
    g.rect(100, 74, 1, 2, tile::PAPER);
    g.rect(112, 70, 1, 2, tile::PAPER);
    // Cuarto de Origami (secreto)
    g.rect(122, 62, 10, 1, tile::CARDBOARD);
    g.rect(131, 62, 1, 7, tile::CARDBOARD);
    g.rect(123, 68, 8, 1, tile::CARDBOARD);
    g.rect(122, 66, 1, 2, tile::PAPER);
    g.secret(123, 63, 8, 5);

    // ------------------------------------------------------------------
    // 4. Bosque de Grullas: columnas de cartón cada vez más altas. Una resma
    //    al pie da las hojas para pegar los escalones. Más allá, un foso con
    //    púas y un puente de pliegues.
    // ------------------------------------------------------------------
    for r in 77..GROUND {
        resma(&mut g, 136, r);
    }
    g.rect(140, 77, 2, 3, tile::CARDBOARD);
    g.rect(145, 73, 2, 7, tile::CARDBOARD);
    g.rect(150, 69, 2, 11, tile::CARDBOARD);
    g.rect(155, 65, 2, 15, tile::CARDBOARD);
    g.rect(166, GROUND, 7, 2, tile::AIR);
    g.rect(166, GROUND + 1, 7, 1, tile::SPIKES);
    for c in 166..173 {
        g.set(c, GROUND, if c == 168 || c == 171 { tile::CARDBOARD } else { tile::FOLD });
    }

    // ------------------------------------------------------------------
    // 5. Estanque de Origami: un islote de cartón con una resma y, encima,
    //    una repisa alta
    // ------------------------------------------------------------------
    g.rect(181, GROUND, 23, 5, tile::WATER);
    g.rect(190, GROUND, 5, 1, tile::CARDBOARD);
    resma(&mut g, 194, 78);
    resma(&mut g, 194, 79);
    g.rect(190, 74, 4, 1, tile::CARDBOARD);

    // ------------------------------------------------------------------
    // 6. Biblioteca de Papel: dos pisos con estantes de papel que se
    //    recortan para pasar. Una enredadera sube al piso de arriba. Sobre el
    //    techo, la Sala de Lectura: se entra recortando el techo de papel.
    // ------------------------------------------------------------------
    g.rect(212, 67, 1, 11, tile::CARDBOARD);
    g.rect(262, 67, 1, 11, tile::CARDBOARD);
    g.rect(212, 67, 51, 1, tile::CARDBOARD);
    g.rect(213, 71, 49, 1, tile::CARDBOARD);
    for r in 71..GROUND {
        g.set(214, r, tile::VINE);
    }
    for c in [220, 234, 248] {
        g.rect(c, 75, 2, 5, tile::PAPER);
    }
    for c in [236, 254] {
        g.rect(c, 68, 1, 3, tile::PAPER);
    }
    g.rect(246, 67, 2, 1, tile::PAPER);
    // Sala de Lectura (secreta)
    g.rect(239, 62, 15, 1, tile::CARDBOARD);
    g.rect(239, 62, 1, 5, tile::CARDBOARD);
    g.rect(253, 62, 1, 5, tile::CARDBOARD);
    g.secret(240, 63, 13, 4);

    // ------------------------------------------------------------------
    // 7. Nido de la Monarca (arena del guardián): techo y muros de cartón y
    //    resmas en el suelo para recargar hojas durante la pelea
    // ------------------------------------------------------------------
    g.rect(296, ARENA_ROOF, 1, 77 - ARENA_ROOF, tile::CARDBOARD);
    g.rect(296, ARENA_ROOF - 1, 52, 2, tile::CARDBOARD);
    g.rect(348, 56, 11, 24, tile::CARDBOARD);
    for c in [300, 301, 336, 337] {
        resma(&mut g, c, GROUND);
    }

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "ALDEA DE PAPEL", tile::GRASS);
    g.shrine(341, GROUND, "NIDO DE LA MONARCA", tile::GRASS);
    g.shrine(88, GROUND, "TORRE DE CARTÓN", tile::GRASS);
    g.shrine(132, GROUND, "BOSQUE DE GRULLAS", tile::GRASS);
    g.shrine(178, GROUND, "ESTANQUE DE ORIGAMI", tile::GRASS);
    g.shrine(208, GROUND, "BIBLIOTECA DE PAPEL", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 271..=285 con aire libre encima
    g.brawl(
        "RUEDO DE RECORTES",
        278,
        GROUND,
        &[EnemyKind::PaperFrog, EnemyKind::PaperCrane, EnemyKind::PaperPlane, EnemyKind::Bat],
    );
    g.guardian(GuardianKind::PaperMonarch, "GRULLA MONARCA", 322, 76, 56.0, 8);
    if let Some(b) = g.w.guardian.as_mut() {
        b.h = 36.0;
        b.y = MONARCH_ROW * TS - b.h * 0.5;
        b.home_y = b.y;
    }

    // ------------------------------------------------------------------
    // 6 Sellos de Lacre (objetivos)
    // ------------------------------------------------------------------
    g.fragment(55, 75, "En un hueco dentro del Muro de Papel");
    g.fragment(94, 87, "En el Sótano de Recortes, bajo el barranco");
    g.fragment(105, 67, "En el último piso de la Torre de Cartón");
    g.fragment(155, 64, "En la columna más alta del Bosque de Grullas");
    g.fragment(192, 73, "En la repisa sobre el islote del Estanque de Origami");
    g.fragment(258, 70, "En el piso de arriba de la Biblioteca de Papel");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "MAESTRA PLIEGUE",
        20,
        GROUND,
        &[
            "¡Bienvenido al Taller de Papel, viajero! Aquí todo se recorta y se pega.",
            "X son tus tijeras: recortan la hoja de papel que tengas delante y te la llevas. Puedes cargar 3.",
            "Y es el pegamento: pega una hoja delante de ti, con ▼ en el hueco del suelo o bajo tus pies si saltas.",
            "Con ▲ las tijeras cortan hacia arriba. Así se abren los techos de papel.",
            "El cartón es demasiado grueso: ni lo intentes. Y no te quedes parado sobre un pliegue.",
            "La Grulla Monarca barre su nido a ras del suelo. Pega una hoja en su camino y verás.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "PAPELERO RECORTE",
        26,
        GROUND,
        &["¡Papel, cartón y pegamento del bueno! Bueno, sólo vendo equipo. ▲ para comprar."],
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
        "TIJERITA",
        32,
        GROUND,
        &[
            "¿Viste el muro de papel? Recorta la fila de abajo y pasas agachado... bueno, sin agacharte.",
            "Dicen que en el Muro de Papel hay un hueco con algo brillante adentro.",
            "En la torre, recorta el techo y pega la hoja bajo tus pies. ¡Así se sube!",
            "Las resmas del bosque se reponen solas. ¡Papel infinito!",
        ],
        &[],
    );
    g.quest(
        2,
        "EL MOLDE DE GRULLA",
        150,
        68,
        "TIJERITA: ¡Se me voló el molde para doblar grullas! Quedó sobre una columna del Bosque de Grullas. ¿Me lo traes?",
        "TIJERITA: Está sobre una columna de cartón del bosque. Pega escalones con las hojas de la resma.",
        "TIJERITA: ¡Mi molde! Ahora te doblo una grulla de las buenas. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::HouseA, 24, GROUND);
    g.decor(DecorKind::HouseB, 30, GROUND);
    g.decor(DecorKind::GiantScissors, 36, GROUND);
    g.decor(DecorKind::Pencils, 47, GROUND);
    g.decor(DecorKind::Pencils, 127, GROUND);
    g.decor(DecorKind::GiantScissors, 161, GROUND);
    g.decor(DecorKind::PaperBoat, 185, GROUND);
    g.decor(DecorKind::PaperBoat, 199, GROUND);
    g.decor(DecorKind::Pencils, 226, GROUND);
    g.decor(DecorKind::Bush, 266, GROUND);
    g.decor(DecorKind::GiantScissors, 290, GROUND);
    g.decor(DecorKind::Pencils, 345, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "CARRERA DE PAPEL",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "VUELO DE GRULLAS",
        158,
        GROUND,
        &[(162, 76), (166, 74), (170, 75), (174, 72), (177, 75), (180, 73)],
        22,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 76, 87, 0);
    g.pickup(PickupKind::Relic, 128, 66, 0);
    g.pickup(PickupKind::Relic, 145, 72, 0);
    g.pickup(PickupKind::Relic, 250, 65, 0);

    g.chest(38, GROUND, ChestLoot::Orbs(15), false);
    g.chest(64, GROUND, ChestLoot::Orbs(20), false);
    g.chest(80, 88, ChestLoot::Orbs(20), false);
    g.chest(108, 76, ChestLoot::Orbs(20), false);
    g.chest(176, GROUND, ChestLoot::Orbs(20), false);
    g.chest(228, GROUND, ChestLoot::HeartContainer, false);
    g.chest(268, GROUND, ChestLoot::Orbs(25), false);
    g.chest(90, 88, ChestLoot::Orbs(30), true);
    g.chest(125, 68, ChestLoot::Orbs(30), true);
    g.chest(243, 67, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(52, 78, 2, 1, 0);
    g.orbs(58, 77, 5, 1, 0);
    g.orbs(70, 78, 6, 3, 0);
    g.orbs(72, 86, 4, 3, 0);
    g.orbs(88, 86, 4, 2, 0);
    g.orbs(96, 78, 6, 4, 0);
    g.orbs(96, 74, 5, 4, 0);
    g.orbs(97, 66, 5, 4, 0);
    g.orbs(140, 75, 1, 0, 0);
    g.orbs(145, 71, 1, 0, 0);
    g.orbs(184, 77, 5, 2, 0);
    g.orbs(218, 78, 5, 4, 0);
    g.orbs(238, 69, 5, 3, 0);
    g.orb_arc(268, 78, 8, 3.0);
    g.orb_arc(300, 78, 30, 4.0);

    for (c, r) in [(30, 74), (66, 74), (114, 66), (152, 66), (198, 76), (276, 74)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (90, 79), (176, 79), (270, 79), (338, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(34, 79), (130, 79), (284, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(179, GROUND, 1);
    g.fishing_spot(205, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables; el primer dorado es una rana, que se pisa
    // como cualquiera)
    // ------------------------------------------------------------------
    for (c, r) in [(64, GROUND), (110, GROUND), (176, GROUND), (232, 71), (270, GROUND), (292, GROUND)] {
        g.enemy(EnemyKind::PaperFrog, c, r, -1.0);
    }
    for (c, r) in [(44, 74), (138, 72), (162, 70), (196, 74), (226, 76), (286, 72)] {
        g.enemy(EnemyKind::PaperCrane, c, r, 1.0);
    }
    for (c, r) in [(78, 77), (116, 75), (188, 77), (200, 71), (241, 77), (256, 70)] {
        g.enemy(EnemyKind::PaperPlane, c, r, 1.0);
    }
    g.bat(78, 85);
    g.bat(95, 85);

    g.finish(0)
}
