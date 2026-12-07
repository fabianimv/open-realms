// ============================================================================
// R-11 BOSQUE DE FAROLES (360 x 100): un bosque de noche eterna con la Aldea
// de los Faroleros, el Puente de Luz, el Gran Árbol, la Hondonada de los
// Sombríos con su cueva, la Torre del Faro, el Lago de la Luna, el Nido de
// las Polillas y el Claro del Eclipse, donde vuela el Búho Eclipse.
//  - X lanza un FAROL (▲ alto, ▼ corto); Y es el DESTELLO.
//  - Los bloques de luz (LUMEN_OFF en el mapa) solo existen cerca de un farol;
//    los de sombra (UMBRA) se disuelven con la luz.
//  - Ningún bloque de sombra hace de suelo sobre un peligro: solo tapan
//    túneles, sótanos y muros (el destello los disuelve bajo tus pies).
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Lantern, COLS, ROWS, 1_111_111);
    g.w.hint =
        "Aldea de los Faroleros • X lanza un FAROL, Y es el DESTELLO • ¡La luz hace aparecer caminos!"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Aldea de los Faroleros (inicio): una trampilla de sombra en el
    //    suelo tapa el sótano secreto. Se sube por la enredadera con la
    //    trampilla alumbrada (destello o farol).
    // ------------------------------------------------------------------
    g.rect(13, 81, 10, 3, tile::AIR);
    g.rect(15, GROUND, 3, 1, tile::UMBRA);
    for r in 81..84 {
        g.set(18, r, tile::VINE);
    }
    g.secret(13, 81, 10, 3);

    // ------------------------------------------------------------------
    // 2. Puente de Luz: barranco de 16 sobre pinchos. Quedan dos tablones
    //    del puente viejo y 14 casillas de puente de luz.
    // ------------------------------------------------------------------
    g.rect(48, GROUND, 16, 7, tile::AIR);
    g.rect(50, 86, 12, 1, tile::SPIKES);
    for r in 81..87 {
        g.set(48, r, tile::VINE);
        g.set(63, r, tile::VINE);
    }
    g.rect(48, GROUND, 2, 1, tile::PLANK);
    g.rect(50, GROUND, 14, 1, tile::LUMEN_OFF);

    // ------------------------------------------------------------------
    // 3. Linde del Bosque y Gran Árbol: su túnel está tapado de sombra (10
    //    de largo: hacen falta dos faroles). Por el este, una enredadera
    //    sube hasta la copa.
    // ------------------------------------------------------------------
    g.rect(80, 76, 5, 1, tile::LEAVES);
    g.rect(86, 73, 4, 1, tile::LEAVES);
    g.rect(92, 60, 10, 20, tile::ROOT);
    g.rect(92, 76, 10, 4, tile::UMBRA);
    g.rect(88, 59, 18, 1, tile::LEAVES);
    for r in 60..GROUND {
        g.set(102, r, tile::VINE);
    }
    // Sótano secreto del linde, bajo otra trampilla de sombra
    g.rect(105, 81, 9, 3, tile::AIR);
    g.rect(108, GROUND, 2, 1, tile::UMBRA);
    for r in 81..84 {
        g.set(110, r, tile::VINE);
    }
    g.secret(105, 81, 9, 3);

    // ------------------------------------------------------------------
    // 4. Hondonada de los Sombríos y Cueva de las Sombras: una trampilla de
    //    sombra lleva a la cueva. Adentro, un puente de luz de 18 sobre
    //    pinchos y un muro de sombra; se sale por la enredadera del este.
    // ------------------------------------------------------------------
    g.rect(128, GROUND, 2, 2, tile::UMBRA);
    g.rect(128, 82, 2, 4, tile::AIR);
    g.rect(126, 86, 34, 7, tile::AIR);
    g.rect(126, 91, 7, 2, tile::STONE);
    g.rect(151, 91, 9, 2, tile::STONE);
    g.rect(133, 92, 18, 1, tile::SPIKES);
    g.rect(133, 91, 18, 1, tile::LUMEN_OFF);
    for r in 82..91 {
        g.set(129, r, tile::VINE);
    }
    g.rect(154, 86, 2, 5, tile::UMBRA);
    for r in GROUND..91 {
        g.set(158, r, tile::VINE);
    }
    g.secret(156, 86, 4, 5);

    // ------------------------------------------------------------------
    // 5. Torre del Faro: escalones de luz alternados cada 3 filas. Cada
    //    farol lanzado hacia arriba (▲) enciende el escalón siguiente.
    // ------------------------------------------------------------------
    g.rect(164, 49, 1, 31, tile::BRICK);
    g.rect(178, 49, 1, 31, tile::BRICK);
    g.rect(164, 49, 15, 1, tile::BRICK);
    g.rect(164, 77, 1, 3, tile::AIR);
    g.rect(178, 77, 1, 3, tile::AIR);
    for k in 0..8 {
        let r = 77 - 3 * k;
        let c = if k % 2 == 0 { 172 } else { 165 };
        g.rect(c, r, 6, 1, tile::LUMEN_OFF);
    }
    g.rect(165, 53, 13, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 6. Lago de la Luna: dos nenúfares de luz llevan a la isla (4 de alto:
    //    desde el agua no se sube). Un farol lanzado desde la orilla cae en
    //    el primero, y otro desde su borde, en el segundo.
    // ------------------------------------------------------------------
    g.rect(184, GROUND, 26, 5, tile::WATER);
    g.rect(197, 76, 4, 9, tile::ROOT);
    g.rect(186, 79, 4, 1, tile::LUMEN_OFF);
    g.rect(191, 78, 4, 1, tile::LUMEN_OFF);

    // ------------------------------------------------------------------
    // 7. Nido de las Polillas: un tronco seco con escalones de luz. Un farol
    //    colgado del tronco alumbra los escalones de arriba.
    // ------------------------------------------------------------------
    g.rect(265, 60, 3, 20, tile::ROOT);
    for k in 0..6 {
        g.rect(261, 77 - 3 * k, 4, 1, tile::LUMEN_OFF);
    }
    g.rect(259, 59, 12, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 8. Claro del Eclipse (arena del guardián) y muro de raíces al este
    // ------------------------------------------------------------------
    g.rect(348, 56, 11, 24, tile::ROOT);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "ALDEA DE LOS FAROLEROS", tile::GRASS);
    g.shrine(341, GROUND, "CLARO DEL ECLIPSE", tile::GRASS);
    g.shrine(67, GROUND, "PUENTE DE LUZ", tile::GRASS);
    g.shrine(116, GROUND, "BOSQUE DE SOMBRAS", tile::GRASS);
    g.shrine(147, GROUND, "HONDONADA DE LOS SOMBRÍOS", tile::GRASS);
    g.shrine(216, GROUND, "LAGO DE LA LUNA", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 225..=239 con aire libre encima
    g.brawl(
        "CÍRCULO DE LOS FAROLES",
        232,
        GROUND,
        &[EnemyKind::Moth, EnemyKind::Shadeling, EnemyKind::Beetle, EnemyKind::Bat],
    );
    // El Búho planea 7 casillas sobre el claro: fuera del alcance de tus saltos
    // y a la vista bajo el HUD
    g.guardian(GuardianKind::EclipseOwl, "BÚHO ECLIPSE", 322, GROUND, 56.0, 6);
    if let Some(o) = g.w.guardian.as_mut() {
        o.h = 44.0;
        o.y = (GROUND - 7) as f32 * TS;
        o.home_y = o.y;
    }

    // ------------------------------------------------------------------
    // 6 Plumas de Luna (objetivos)
    // ------------------------------------------------------------------
    g.fragment(56, 77, "Sobre el Puente de Luz");
    g.fragment(96, 58, "En la copa del Gran Árbol");
    g.fragment(157, 89, "Tras el muro de sombra de la Cueva de las Sombras");
    g.fragment(171, 52, "En la sala del farol, en lo alto de la Torre del Faro");
    g.fragment(198, 75, "En la isla del Lago de la Luna");
    g.fragment(266, 58, "En el Nido de las Polillas");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "ABUELA CANDELA",
        20,
        GROUND,
        &[
            "¡Bienvenido al Bosque de Faroles, viajero! Aquí la noche no se acaba nunca.",
            "X lanza un FAROL. ▲+X lo lanza alto y ▼+X, corto. Tienes dos encendidos a la vez.",
            "Cerca de un farol aparecen los bloques de luz... y se disuelven los bloques de sombra.",
            "Y es el DESTELLO: un fogonazo de luz alrededor tuyo. Una vez por salto.",
            "Los sombríos son pura sombra: solo se les puede pisar cuando están alumbrados.",
            "El Búho Eclipse odia la luz. Si un farol o un destello lo encandila, cae al suelo.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "FAROLERO TILO",
        26,
        GROUND,
        &["¡Mechas, aceite y faroles de papel! ▲ para comprar equipo."],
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
        "CHISPA",
        32,
        GROUND,
        &[
            "Si lanzas el farol desde donde está el otro, el puente de luz no se corta.",
            "Si un farol choca con una pared, se queda colgado. ¡Sirve para alumbrar hacia arriba!",
            "Las polillas buscan tus faroles para apagarlos. ¡Un destello (Y) las espanta!",
            "¿Viste la sombra en el suelo de la aldea? Alúmbrala y verás lo que esconde...",
        ],
        &[],
    );
    g.quest(
        2,
        "EL FAROL DE PAPEL",
        153,
        90,
        "CHISPA: ¡Se me cayó mi farol de papel en la Cueva de las Sombras! ¿Me lo traes?",
        "CHISPA: Mi farol está al otro lado del puente de luz de la cueva. Se baja por la trampilla de la Hondonada.",
        "CHISPA: ¡Mi farol de papel! Ahora puedo jugar a las sombras chinescas. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::Lamp, 13, GROUND);
    g.decor(DecorKind::HouseA, 24, GROUND);
    g.decor(DecorKind::HouseB, 30, GROUND);
    g.decor(DecorKind::LanternArch, 40, GROUND);
    g.decor(DecorKind::Lamp, 74, GROUND);
    g.decor(DecorKind::BigTree, 77, GROUND);
    g.decor(DecorKind::BigTree, 85, GROUND);
    g.decor(DecorKind::LanternArch, 112, GROUND);
    g.decor(DecorKind::Rock, 124, GROUND);
    g.decor(DecorKind::Lamp, 135, GROUND);
    g.decor(DecorKind::Bush, 152, GROUND);
    g.decor(DecorKind::Lamp, 181, GROUND);
    g.decor(DecorKind::Lamp, 221, GROUND);
    g.decor(DecorKind::BigTree, 249, GROUND);
    g.decor(DecorKind::Bush, 280, GROUND);
    g.decor(DecorKind::LanternArch, 289, GROUND);
    g.decor(DecorKind::OwlTotem, 297, GROUND);
    g.decor(DecorKind::OwlTotem, 345, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "RONDA DE LOS FAROLES",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "SENDA DE LA HONDONADA",
        120,
        GROUND,
        &[(124, 77), (129, 75), (134, 76), (139, 74), (144, 76), (149, 77)],
        24,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 16, 83, 0);
    g.pickup(PickupKind::Relic, 107, 83, 0);
    g.pickup(PickupKind::Relic, 156, 90, 0);

    g.chest(49, 87, ChestLoot::Orbs(15), false);
    g.chest(104, GROUND, ChestLoot::Orbs(20), false);
    g.chest(152, 91, ChestLoot::Orbs(20), false);
    g.chest(175, 53, ChestLoot::Orbs(25), false);
    g.chest(199, 76, ChestLoot::Orbs(20), false);
    g.chest(269, 59, ChestLoot::HeartContainer, false);
    g.chest(21, 84, ChestLoot::Orbs(30), true);
    g.chest(112, 84, ChestLoot::Orbs(25), true);
    g.chest(157, 91, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(52, 78, 4, 2, 0);
    g.orbs(81, 74, 3, 1, 0);
    g.orbs(86, 71, 3, 1, 0);
    g.orbs(91, 57, 4, 1, 0);
    g.orbs(95, 78, 4, 1, 0);
    g.orb_arc(116, 78, 10, 3.0);
    g.orbs(135, 89, 6, 2, 0);
    g.orbs(168, 72, 2, 1, 0);
    g.orbs(173, 63, 3, 1, 0);
    g.orbs(167, 54, 3, 1, 0);
    g.orbs(187, 77, 3, 1, 0);
    g.orbs(192, 76, 3, 1, 0);
    g.orb_arc(222, 78, 8, 3.0);
    g.orbs(261, 72, 3, 1, 0);
    g.orbs(261, 63, 3, 1, 0);
    g.orb_arc(300, 78, 30, 4.0);

    for (c, r) in [(30, 74), (57, 84), (96, 77), (140, 88), (170, 66), (262, 66)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (118, 79), (160, 79), (244, 79), (338, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(72, 79), (126, 79), (226, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(182, GROUND, 1);
    g.fishing_spot(211, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables y elegibles para versión dorada)
    // ------------------------------------------------------------------
    for (c, r) in [(78, 72), (119, 73), (190, 72), (205, 70), (256, 70), (271, 62), (285, 74)] {
        g.enemy(EnemyKind::Moth, c, r, 1.0);
    }
    for (c, r) in [(76, GROUND), (106, GROUND), (124, GROUND), (138, GROUND), (154, GROUND), (157, 91), (252, GROUND), (291, GROUND)] {
        g.enemy(EnemyKind::Shadeling, c, r, -1.0);
    }
    for (c, r) in [(88, GROUND), (113, GROUND), (246, GROUND), (277, GROUND)] {
        g.enemy(EnemyKind::Beetle, c, r, -1.0);
    }
    g.bat(140, 88);
    g.bat(146, 87);

    g.finish(0)
}
