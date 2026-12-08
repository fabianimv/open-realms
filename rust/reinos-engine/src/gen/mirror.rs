// ============================================================================
// R-9 PALACIO DE LOS ESPEJOS (360 x 100): palacio de mármol y azogue con la
// Plaza del Caleidoscopio, el Lago Espejo, el Abismo de Cristal, la Torre del
// Caleidoscopio, el Pozo del Rebote, el Sótano de Azogue (con una bóveda de
// vidrio) y la Sala del Trono del Arlequín de Cristal.
//  - X abre el espejo SOL y Y el espejo LUNA sobre los paneles de azogue.
//    ▲ y ▼ apuntan hacia arriba o abajo (con ◀ ▶, en diagonal). Entras por un
//    espejo y sales por el otro conservando tu impulso.
//  - El rayo de los espejos atraviesa el vidrio: lo que ves tras un cristal
//    también se alcanza.
// Las coordenadas de cada acertijo están medidas para que el rayo llegue
// (ver los tests de `sim/mirror.rs`).
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Mirror, COLS, ROWS, 909_091);
    g.w.hint =
        "Plaza del Caleidoscopio • X abre el espejo SOL, Y el espejo LUNA • ¡Entra por uno y sal por el otro!"
            .to_string();

    // Suelo de mármol, piedra debajo y marco de roca madre
    g.rect(1, GROUND, COLS as i32 - 2, 1, tile::MARBLE);
    g.rect(
        1,
        GROUND + 1,
        COLS as i32 - 2,
        ROWS as i32 - GROUND - 2,
        tile::STONE,
    );
    g.frame();

    // ------------------------------------------------------------------
    // 1. Plaza del Caleidoscopio (inicio) y Torre del Primer Reflejo
    // ------------------------------------------------------------------
    // Sótano secreto bajo el suelo agrietado de la plaza
    g.rect(15, GROUND, 2, 1, tile::CRACKED);
    g.rect(13, 81, 10, 4, tile::AIR);
    g.secret(13, 81, 10, 4);
    // Espejo de la plaza: 3 de alto (se salta); su cara este es la entrada
    g.rect(38, 77, 2, 3, tile::MIRROR);
    // Torre del Primer Reflejo: 5 de alto (no se alcanza de un salto). Sobre
    // ella, una columna de espejo que se ve en diagonal (▲ ▶) desde 42..45;
    // el portal baja solo hasta el balcón
    g.rect(50, 75, 10, 5, tile::MARBLE);
    g.rect(55, 66, 2, 9, tile::MIRROR);
    // Enredadera en la cara este para volver a la plaza
    for r in 75..GROUND {
        g.set(60, r, tile::VINE);
    }

    // ------------------------------------------------------------------
    // 2. Jardín de Cristal y Lago Espejo (se pesca en él)
    // ------------------------------------------------------------------
    g.rect(76, GROUND, 25, 7, tile::WATER);
    g.rect(86, 77, 5, 10, tile::MARBLE);
    g.rect(80, 77, 3, 1, tile::PLANK);
    g.rect(94, 77, 3, 1, tile::PLANK);
    // Gruta secreta bajo la orilla este del lago (suelo agrietado)
    g.rect(108, GROUND, 2, 1, tile::CRACKED);
    g.rect(106, 81, 8, 4, tile::AIR);
    g.secret(106, 81, 8, 4);

    // ------------------------------------------------------------------
    // 3. Abismo de Cristal: 14 de ancho, con agua abajo para no perderse.
    //    Un espejo de cada lado, de frente: se cruza de un paso.
    // ------------------------------------------------------------------
    g.rect(126, 77, 2, 3, tile::MIRROR);
    g.rect(132, GROUND, 14, 8, tile::AIR);
    g.rect(132, 88, 14, 5, tile::WATER);
    for r in GROUND..88 {
        g.set(132, r, tile::VINE);
    }
    g.rect(149, 77, 2, 3, tile::MIRROR);
    // Grotto secreto en la pared oeste del abismo
    g.rect(131, 84, 1, 3, tile::CRACKED);
    g.rect(125, 84, 6, 3, tile::AIR);
    g.secret(125, 84, 6, 3);

    // ------------------------------------------------------------------
    // 4. Torre del Caleidoscopio: paredes de mármol con paneles de espejo
    //    alternados sobre cada repisa y piso de espejo. Se sube saltando de
    //    panel en panel (las repisas de tablón no frenan el rayo).
    // ------------------------------------------------------------------
    g.rect(176, 50, 1, 30, tile::MARBLE);
    g.rect(184, 50, 1, 30, tile::MARBLE);
    g.rect(176, 50, 9, 1, tile::MARBLE);
    g.rect(176, 77, 1, 3, tile::AIR);
    g.rect(184, 77, 1, 3, tile::AIR);
    g.rect(177, GROUND, 7, 1, tile::MIRROR);
    for (k, east) in [(1, true), (2, false), (3, true), (4, false)] {
        let ledge = GROUND - 6 * k;
        if east {
            g.rect(181, ledge, 3, 1, tile::PLANK);
            g.rect(184, ledge - 3, 1, 3, tile::MIRROR);
        } else {
            g.rect(177, ledge, 3, 1, tile::PLANK);
            g.rect(176, ledge - 3, 1, 3, tile::MIRROR);
        }
    }

    // ------------------------------------------------------------------
    // 5. Pozo del Rebote: cae en el espejo del fondo y sal disparado por el
    //    del suelo hasta lo alto del acantilado
    // ------------------------------------------------------------------
    g.rect(200, GROUND, 6, 3, tile::AIR);
    g.rect(200, 83, 6, 1, tile::MIRROR);
    g.rect(207, GROUND, 2, 1, tile::MIRROR);
    g.rect(209, 76, 10, 4, tile::MARBLE);
    for r in 76..GROUND {
        g.set(219, r, tile::VINE);
    }

    // ------------------------------------------------------------------
    // 6. Salón de los Ecos (Desafío de Combate) y Sótano de Azogue
    // ------------------------------------------------------------------
    // Pozos con enredadera hacia el sótano
    g.rect(254, GROUND, 2, 8, tile::AIR);
    g.rect(290, GROUND, 2, 8, tile::AIR);
    g.rect(252, 88, 40, 7, tile::AIR);
    for r in GROUND..95 {
        g.set(254, r, tile::VINE);
        g.set(291, r, tile::VINE);
    }
    // Cristales en el techo del sótano
    for c in [258, 264, 271, 277, 287] {
        g.set(c, 87, tile::CRYSTAL);
    }
    // Espejo del sótano y Bóveda de Cristal: se ve a través del vidrio
    g.rect(262, 92, 2, 3, tile::MIRROR);
    g.rect(279, 88, 1, 7, tile::GLASS);
    g.rect(284, 88, 1, 7, tile::MIRROR);

    // ------------------------------------------------------------------
    // 7. Pasillo de los Prismas y Sala del Trono (arena del guardián):
    //    paredes de espejo para devolverle al Arlequín su propia luz
    // ------------------------------------------------------------------
    for k in 0..4 {
        let top = 78 - 2 * k;
        g.rect(300 + 2 * k, top, 2, GROUND - top, tile::MARBLE);
    }
    g.rect(308, 72, 2, 8, tile::MIRROR);
    g.rect(344, 66, 2, 14, tile::MIRROR);
    // Más allá de la sala, el palacio es macizo
    g.rect(346, 66, 13, 14, tile::MARBLE);
    // Escalones de tablón para salir de la sala
    g.rect(310, 77, 3, 1, tile::PLANK);
    g.rect(312, 74, 3, 1, tile::PLANK);
    // Bóveda secreta bajo el trono
    g.rect(318, GROUND, 2, 1, tile::CRACKED);
    g.rect(314, 81, 10, 4, tile::AIR);
    g.secret(314, 81, 10, 4);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "PLAZA DEL CALEIDOSCOPIO", tile::MARBLE);
    g.shrine(337, GROUND, "SALA DEL TRONO", tile::MARBLE);
    g.shrine(68, GROUND, "LAGO ESPEJO", tile::MARBLE);
    g.shrine(121, GROUND, "ABISMO DE CRISTAL", tile::MARBLE);
    g.shrine(191, GROUND, "TORRE DEL CALEIDOSCOPIO", tile::MARBLE);
    g.shrine(246, GROUND, "SALÓN DE LOS ECOS", tile::MARBLE);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 225..=239 con aire libre encima
    g.brawl(
        "SALÓN DE LOS ECOS",
        232,
        GROUND,
        &[EnemyKind::Mimic, EnemyKind::Prism, EnemyKind::Crab, EnemyKind::Bat],
    );
    g.guardian(
        GuardianKind::GlassHarlequin,
        "ARLEQUÍN DE CRISTAL",
        326,
        GROUND - 6,
        56.0,
        10,
    );

    // ------------------------------------------------------------------
    // 6 Lágrimas de Azogue (objetivos)
    // ------------------------------------------------------------------
    g.fragment(52, 72, "En el balcón de la Torre del Primer Reflejo");
    g.fragment(88, 74, "En la isla del Lago Espejo");
    g.fragment(147, 77, "Al otro lado del Abismo de Cristal");
    g.fragment(178, 53, "En lo alto de la Torre del Caleidoscopio");
    g.fragment(213, 73, "Sobre el acantilado del Pozo del Rebote");
    g.fragment(282, 93, "Dentro de la Bóveda de Cristal del Sótano");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "REINA LUNETA",
        18,
        GROUND,
        &[
            "¡Bienvenido al Palacio de los Espejos, viajero!",
            "X abre el espejo SOL y Y el espejo LUNA, pero sólo sobre paneles de AZOGUE.",
            "Entra por un espejo y saldrás por el otro, con todo tu impulso.",
            "Con ▲ o ▼ apuntas arriba o abajo; si además pulsas ◀ ▶, en diagonal.",
            "Párate junto al farol, apunta en diagonal (▲ ▶) a la columna de la torre y entra por el espejo de la plaza.",
            "El Arlequín de Cristal refleja todo... salvo su propia luz. Devuélvesela con tus espejos.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "VIDRIERO CUARZO",
        26,
        GROUND,
        &["¡Todo pulido y reluciente! ▲ para comprar equipo."],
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
        "DESTELLO",
        34,
        GROUND,
        &[
            "¡Si caes en un espejo del suelo, sales volando por el otro!",
            "En el Pozo del Rebote, cuanto más alto saltas, más alto sales.",
            "El rayo de los espejos atraviesa el vidrio. ¡Mira bien en el Sótano!",
            "Los Reflejos imitan tus pasos al revés: si corres hacia ellos, vienen hacia ti.",
        ],
        &[],
    );
    g.quest(
        2,
        "LA LUPA DE CUARZO",
        268,
        93,
        "DESTELLO: ¡Perdí mi lupa de cuarzo en el Sótano de Azogue! ¿Me la traes?",
        "DESTELLO: Mi lupa está en el Sótano de Azogue; se baja por la enredadera del Salón de los Ecos.",
        "DESTELLO: ¡Mi lupa! Ahora veo cada reflejo del palacio. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 6, GROUND);
    g.decor(DecorKind::Lamp, 14, GROUND);
    g.decor(DecorKind::HouseA, 22, GROUND);
    g.decor(DecorKind::HouseB, 30, GROUND);
    g.decor(DecorKind::Statue, 36, GROUND);
    g.decor(DecorKind::Lamp, 43, GROUND);
    g.decor(DecorKind::Pillar, 64, GROUND);
    g.decor(DecorKind::Flowers, 62, GROUND);
    g.decor(DecorKind::Bush, 116, GROUND);
    g.decor(DecorKind::Statue, 112, GROUND);
    g.decor(DecorKind::Lamp, 154, GROUND);
    g.decor(DecorKind::Pillar, 168, GROUND);
    g.decor(DecorKind::Flowers, 196, GROUND);
    g.decor(DecorKind::Statue, 223, GROUND);
    g.decor(DecorKind::Pillar, 262, GROUND);
    g.decor(DecorKind::Lamp, 296, GROUND);
    g.decor(DecorKind::Statue, 340, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "RONDA DE LA PLAZA",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "VUELO DEL LAGO",
        72,
        GROUND,
        &[(79, 75), (82, 74), (88, 73), (95, 74), (99, 75), (104, 76)],
        24,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 18, 83, 0);
    g.pickup(PickupKind::Relic, 127, 86, 0);
    g.pickup(PickupKind::Relic, 320, 83, 0);

    g.chest(51, 75, ChestLoot::Orbs(20), false);
    g.chest(89, 77, ChestLoot::Orbs(15), false);
    g.chest(148, GROUND, ChestLoot::Orbs(15), false);
    g.chest(216, 76, ChestLoot::Orbs(20), false);
    g.chest(282, 95, ChestLoot::HeartContainer, false);
    g.chest(21, 85, ChestLoot::Orbs(30), true);
    g.chest(112, 85, ChestLoot::Orbs(25), true);
    g.chest(322, 85, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(41, 74, 3, 1, 0);
    g.orbs(57, 73, 3, 1, 0);
    g.orb_arc(62, 78, 10, 3.0);
    g.orbs(81, 75, 3, 1, 0);
    g.orbs(95, 75, 3, 1, 0);
    g.orbs(134, 86, 10, 1, 0);
    g.orb_arc(152, 78, 14, 4.0);
    g.orbs(178, 66, 3, 1, 0);
    g.orbs(182, 60, 3, 1, 0);
    g.orbs(201, 81, 4, 1, 0);
    g.orbs(210, 74, 6, 1, 0);
    g.orb_arc(222, 78, 12, 4.0);
    g.orbs(256, 93, 6, 1, 0);
    g.orbs(270, 93, 6, 1, 0);
    g.orb_arc(314, 78, 22, 5.0);

    for (c, r) in [
        (30, 74),
        (88, 72),
        (140, 76),
        (182, 72),
        (213, 70),
        (286, 92),
    ] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (120, 79), (178, 79), (250, 79), (333, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(64, 79), (164, 79), (226, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(74, GROUND, 1);
    g.fishing_spot(102, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables y elegibles para versión dorada)
    // ------------------------------------------------------------------
    for (c, r) in [(114, GROUND), (160, GROUND), (198, GROUND), (270, 95), (296, GROUND)] {
        g.enemy(EnemyKind::Mimic, c, r, -1.0);
    }
    for (c, r) in [(84, 71), (140, 72), (170, 72), (236, 70), (284, 72)] {
        g.enemy(EnemyKind::Prism, c, r, 1.0);
    }
    for (c, r) in [(104, GROUND), (275, 95), (287, 95)] {
        g.enemy(EnemyKind::Crab, c, r, -1.0);
    }
    for (c, r) in [(156, GROUND), (240, GROUND)] {
        g.enemy(EnemyKind::Beetle, c, r, -1.0);
    }
    g.bat(260, 90);
    g.bat(287, 90);

    g.finish(0)
}
