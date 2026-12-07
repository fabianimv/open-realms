// ============================================================================
// R-13 OBSERVATORIO INVERTIDO (360 x 100): un observatorio en lo alto de un
// cerro donde la gravedad se da vuelta. La Aldea Lunar, la Galería de Cuarzo,
// la Torre del Telescopio, el Cráter de Meteoritos, la Cúpula Estelar, el
// Estanque de la Luna y la Cúpula del Cometa, donde vuela el Cometa Errante.
//  - X invierte tu gravedad (un uso por apoyo); Y lanza una estrella fugaz.
//  - Los techos son caminos: casi todo lo importante cuelga de ellos.
//  - Las rocas de meteorito sólo se rompen con una caída larga y fuerte.
// ============================================================================

use super::Gen;
use crate::sim::observatory::{ARENA_CEIL, ARENA_FLOOR, COMET_ROW};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = ARENA_FLOOR;

/// Enemigo que camina por el techo: queda colgado bajo la fila `ceil_row`
fn ceil_enemy(g: &mut Gen, kind: EnemyKind, c: i32, ceil_row: i32, dir: f32) {
    g.enemy(kind, c, ceil_row + 2, dir);
    if let Some(e) = g.w.enemies.last_mut() {
        e.y = (ceil_row + 1) as f32 * TS;
        e.home_y = e.y;
    }
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Observatory, COLS, ROWS, 1_313_131);
    g.w.hint =
        "Aldea Lunar • X invierte tu GRAVEDAD, Y lanza una ESTRELLA FUGAZ • ¡Los techos también son caminos!"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Galería de Cuarzo: un pasillo techado con cuarzo en el piso. Se
    //    cruza por el techo. Una placa en el suelo te sube y otra en el techo
    //    te baja. En medio, un piso seguro bajo un techo de meteorito: una
    //    caída hacia arriba lo rompe y abre la Bóveda escondida.
    // ------------------------------------------------------------------
    g.rect(46, 64, 47, 6, tile::BRICK);
    g.rect(62, 65, 9, 3, tile::AIR);
    g.rect(64, 68, 5, 2, tile::METEOR);
    g.secret(62, 65, 9, 3);
    g.rect(52, GROUND - 1, 9, 1, tile::QUARTZ);
    g.rect(72, GROUND - 1, 15, 1, tile::QUARTZ);
    g.rect(48, GROUND, 2, 1, tile::GRAV_PAD);
    g.rect(88, 69, 2, 1, tile::GRAV_PAD);

    // ------------------------------------------------------------------
    // 2. Torre del Telescopio: muros de ladrillo, cúpula de vidrio y tres
    //    plataformas. Se sube cayendo hacia arriba y bajando sobre ellas.
    //    Sobre la cúpula, el Cuarto del Astrónomo: se entra rompiendo la roca
    //    de meteorito de la cúpula con una caída larga desde el piso.
    // ------------------------------------------------------------------
    g.rect(96, 50, 1, 26, tile::BRICK);
    g.rect(128, 50, 1, 26, tile::BRICK);
    g.rect(96, 49, 33, 2, tile::DOME);
    g.rect(105, 43, 15, 6, tile::BRICK);
    g.rect(106, 44, 13, 5, tile::AIR);
    g.rect(111, 49, 3, 2, tile::METEOR);
    g.secret(106, 44, 13, 5);
    g.rect(100, 70, 9, 1, tile::BRICK);
    g.rect(114, 62, 11, 1, tile::BRICK);
    g.rect(100, 55, 11, 1, tile::BRICK);

    // ------------------------------------------------------------------
    // 3. Cráter de Meteoritos: una hondonada con escalones, un arco de roca
    //    flotante y un piso de meteorito. Una caída fuerte desde el arco lo
    //    rompe y se baja a la Gruta del Meteorito.
    // ------------------------------------------------------------------
    g.rect(140, GROUND, 31, 8, tile::AIR);
    g.rect(140, 82, 1, 6, tile::DIRT);
    g.rect(141, 84, 1, 4, tile::DIRT);
    g.rect(142, 86, 1, 2, tile::DIRT);
    g.rect(170, 82, 1, 6, tile::DIRT);
    g.rect(169, 84, 1, 4, tile::DIRT);
    g.rect(168, 86, 1, 2, tile::DIRT);
    g.rect(150, 88, 7, 2, tile::METEOR);
    g.rect(146, 90, 15, 5, tile::AIR);
    g.secret(146, 90, 15, 5);
    g.rect(146, 72, 17, 2, tile::STONE);

    // ------------------------------------------------------------------
    // 4. Cúpula Estelar: gran sala de vidrio. Las placas del piso te suben
    //    al techo, donde cuelga casi todo. Por fuera, una enredadera sube al
    //    tejado.
    // ------------------------------------------------------------------
    g.rect(182, 63, 1, 13, tile::BRICK);
    g.rect(232, 63, 1, 13, tile::BRICK);
    g.rect(182, 61, 51, 2, tile::DOME);
    g.rect(196, GROUND, 2, 1, tile::GRAV_PAD);
    g.rect(186, 62, 2, 1, tile::GRAV_PAD);
    for r in 60..GROUND {
        g.set(233, r, tile::VINE);
    }

    // ------------------------------------------------------------------
    // 5. Estanque de la Luna y la Roca Flotante sobre él
    // ------------------------------------------------------------------
    g.rect(241, GROUND, 21, 5, tile::WATER);
    g.rect(238, 66, 15, 2, tile::STONE);

    // ------------------------------------------------------------------
    // 6. Cúpula del Cometa (arena del guardián) y muro del este
    // ------------------------------------------------------------------
    g.rect(296, ARENA_CEIL - 1, 1, 77 - ARENA_CEIL, tile::BRICK);
    g.rect(296, ARENA_CEIL - 1, 52, 2, tile::DOME);
    g.rect(348, 56, 11, 24, tile::BRICK);
    g.rect(305, GROUND, 2, 1, tile::GRAV_PAD);
    g.rect(333, GROUND, 2, 1, tile::GRAV_PAD);
    g.rect(312, ARENA_CEIL, 2, 1, tile::GRAV_PAD);
    g.rect(328, ARENA_CEIL, 2, 1, tile::GRAV_PAD);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "ALDEA LUNAR", tile::GRASS);
    g.shrine(341, GROUND, "CÚPULA DEL COMETA", tile::GRASS);
    g.shrine(93, GROUND, "TORRE DEL TELESCOPIO", tile::GRASS);
    g.shrine(134, GROUND, "CRÁTER DE METEORITOS", tile::GRASS);
    g.shrine(178, GROUND, "CÚPULA ESTELAR", tile::GRASS);
    g.shrine(236, GROUND, "ESTANQUE DE LA LUNA", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 271..=285 con aire libre encima
    g.brawl(
        "RUEDO ORBITAL",
        278,
        GROUND,
        &[EnemyKind::Orbiter, EnemyKind::Meteorin, EnemyKind::Bat, EnemyKind::Beetle],
    );
    g.guardian(GuardianKind::WanderingComet, "COMETA ERRANTE", 322, 74, 56.0, 8);
    if let Some(b) = g.w.guardian.as_mut() {
        b.h = 40.0;
        b.y = COMET_ROW * TS - b.h * 0.5;
        b.home_y = b.y;
    }

    // ------------------------------------------------------------------
    // 6 Astrolabios (objetivos)
    // ------------------------------------------------------------------
    g.fragment(78, 70, "Colgado del techo de la Galería de Cuarzo");
    g.fragment(105, 54, "En la plataforma alta de la Torre del Telescopio");
    g.fragment(153, 94, "En la Gruta del Meteorito, bajo el cráter");
    g.fragment(207, 63, "Bajo la cúpula de la Cúpula Estelar");
    g.fragment(250, 68, "Bajo la Roca Flotante del Estanque de la Luna");
    g.fragment(210, 60, "En el tejado de la Cúpula Estelar");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "ASTRÓNOMA NÉBULA",
        20,
        GROUND,
        &[
            "¡Bienvenido al Observatorio Invertido, viajero! Aquí el cielo también es suelo.",
            "X invierte tu gravedad: caes hacia el techo y caminas por él. Toca algo para volver a usarla.",
            "Y lanza una estrella fugaz. A las selenitas y a los meteorines les da vuelta la gravedad.",
            "Las placas de gravedad te dan vuelta al pisarlas, estés en el suelo o en el techo.",
            "La roca de meteorito sólo se rompe si caes sobre ella desde muy lejos... hacia abajo o hacia arriba.",
            "El Cometa Errante arde. Derríbalo con una estrella y písalo mientras está aturdido.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "ÓPTICO LUPA",
        26,
        GROUND,
        &["¡Lentes, mapas y botas antigravedad! Bueno, botas no. ▲ para comprar equipo."],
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
        "COMETINA",
        32,
        GROUND,
        &[
            "¿Sabías que en la Galería de Cuarzo se cruza caminando por el techo?",
            "Dicen que en la Torre hay un cuarto sobre la cúpula. ¿Cómo se entrará?",
            "Si caes desde muy alto sobre una roca de meteorito, ¡crac!",
            "Desde la Roca Flotante del estanque se ve el fondo del agua al revés.",
        ],
        &[],
    );
    g.quest(
        2,
        "EL MAPA ESTELAR",
        226,
        63,
        "COMETINA: ¡Se me voló el mapa estelar y quedó pegado al techo de la Cúpula Estelar! ¿Me lo traes?",
        "COMETINA: Está colgado del techo de la Cúpula Estelar. Las placas del piso te suben.",
        "COMETINA: ¡Mi mapa! Ahora sé dónde buscar al Cometa. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::HouseA, 24, GROUND);
    g.decor(DecorKind::HouseB, 30, GROUND);
    g.decor(DecorKind::Telescope, 36, GROUND);
    g.decor(DecorKind::Telescope, 122, 62);
    g.decor(DecorKind::MoonRock, 131, GROUND);
    g.decor(DecorKind::Rock, 174, GROUND);
    g.decor(DecorKind::Orrery, 205, GROUND);
    g.decor(DecorKind::MoonRock, 219, GROUND);
    g.decor(DecorKind::Bush, 266, GROUND);
    g.decor(DecorKind::Orrery, 290, GROUND);
    g.decor(DecorKind::MoonRock, 301, GROUND);
    g.decor(DecorKind::Telescope, 345, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "CARRERA DE LAS ESTRELLAS",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (38, 76)],
        20,
    );
    g.trial(
        "ÓRBITA DE LA CÚPULA",
        189,
        GROUND,
        &[(194, 76), (199, 72), (204, 67), (209, 64), (215, 67), (221, 72)],
        26,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 66, 66, 0);
    g.pickup(PickupKind::Relic, 108, 46, 0);
    g.pickup(PickupKind::Relic, 160, 74, 0);
    g.pickup(PickupKind::Relic, 190, 60, 0);

    g.chest(38, GROUND, ChestLoot::Orbs(15), false);
    g.chest(66, GROUND, ChestLoot::Orbs(20), false);
    g.chest(119, 62, ChestLoot::Orbs(20), false);
    g.chest(185, GROUND, ChestLoot::Orbs(20), false);
    g.chest(228, GROUND, ChestLoot::HeartContainer, false);
    g.chest(265, GROUND, ChestLoot::Orbs(25), false);
    g.chest(70, 68, ChestLoot::Orbs(30), true);
    g.chest(116, 49, ChestLoot::Orbs(30), true);
    g.chest(159, 95, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(50, 71, 6, 2, 0);
    g.orbs(74, 71, 6, 2, 0);
    g.orbs(63, 78, 4, 2, 0);
    g.orbs(112, 78, 1, 0, 0);
    g.orbs(112, 60, 3, 0, -3);
    g.orbs(101, 51, 5, 2, 0);
    g.orbs(116, 60, 3, 2, 0);
    g.orbs(144, 86, 3, 1, 0);
    g.orbs(148, 75, 5, 3, 0);
    g.orbs(186, 64, 8, 5, 0);
    g.orbs(240, 69, 6, 2, 0);
    g.orb_arc(268, 78, 8, 3.0);
    g.orb_arc(300, 78, 30, 4.0);

    for (c, r) in [(30, 74), (70, 72), (120, 60), (160, 92), (225, 75), (276, 74)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (95, 79), (176, 79), (268, 79), (338, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(34, 79), (131, 79), (284, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(239, GROUND, 1);
    g.fishing_spot(263, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables; el primer dorado es un orbitón, que se
    // pisa como cualquiera)
    // ------------------------------------------------------------------
    for (c, r) in [(58, 75), (120, 72), (192, 70), (214, 70), (256, 74), (288, 72)] {
        g.enemy(EnemyKind::Orbiter, c, r, 1.0);
    }
    for (c, ceil) in [(58, 69), (82, 69), (102, 50), (150, 73), (200, 62), (218, 62)] {
        ceil_enemy(&mut g, EnemyKind::Selenite, c, ceil, -1.0);
    }
    for (c, r) in [(148, 88), (164, 88), (210, GROUND), (224, GROUND), (270, GROUND), (292, GROUND)] {
        g.enemy(EnemyKind::Meteorin, c, r, -1.0);
    }
    g.bat(158, 92);
    g.bat(104, 60);

    g.finish(0)
}
