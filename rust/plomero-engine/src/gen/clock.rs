// ============================================================================
// R-5 RELOJERÍA ETERNA (360 x 100): una ciudad-reloj donde el tiempo es la
// herramienta. X detiene el tiempo (péndulos, enemigos, disparos y cintas),
// Y crea un ECO: vuelves 2 s atrás y tu eco sigue pisando las placas que
// abren las compuertas. Jefe: el Gran Relojero (sólo cae si congelas el tiempo).
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = 80;

/// Muro de ladrillo con una compuerta del tiempo de 3 casillas abajo.
fn gate_wall(g: &mut Gen, c: i32, top: i32, floor: i32, plates: &[(i32, i32)], need_all: bool) {
    g.rect(c, top, 1, floor - 3 - top, tile::BRICK);
    g.time_gate(plates, c, floor - 3, 3, need_all);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Clock, COLS, ROWS, 918_273);
    g.w.hint =
        "Plaza del Reloj • X DETIENE el tiempo • Y crea un ECO: vuelves 2 s atrás".to_string();

    // Suelo de la ciudad: latón arriba, ladrillo debajo, roca madre en los bordes
    g.rect(1, GROUND, COLS as i32 - 2, 1, tile::BRASS);
    g.rect(
        1,
        GROUND + 1,
        COLS as i32 - 2,
        ROWS as i32 - GROUND - 2,
        tile::BRICK,
    );
    for r in 0..(ROWS as i32) {
        g.set(0, r, tile::BEDROCK);
        g.set(COLS as i32 - 1, r, tile::BEDROCK);
    }
    g.rect(0, ROWS as i32 - 1, COLS as i32, 1, tile::BEDROCK);

    // ------------------------------------------------------------------
    // 1. Plaza del Reloj (inicio): fuente para pescar y sótano secreto
    // ------------------------------------------------------------------
    g.rect(44, GROUND, 6, 2, tile::WATER);
    g.rect(22, 76, 5, 1, tile::PLANK);
    g.rect(31, 73, 5, 1, tile::PLANK);
    g.rect(40, 75, 4, 1, tile::PLANK);
    g.rect(52, 76, 5, 1, tile::PLANK);
    g.rect(16, GROUND, 2, 1, tile::CRACKED);
    g.rect(14, 81, 10, 3, tile::AIR);
    g.secret(14, 81, 10, 3);
    // Compuerta de práctica: la placa está al lado
    gate_wall(&mut g, 63, 50, GROUND, &[(60, GROUND)], false);

    // ------------------------------------------------------------------
    // 2. Taller de Engranajes: cintas sobre pinchos y pasillo de péndulos
    // ------------------------------------------------------------------
    g.rect(72, GROUND, 28, 2, tile::AIR);
    g.rect(72, GROUND + 2, 28, 1, tile::SPIKES);
    g.rect(74, 77, 6, 1, tile::BELT_L);
    g.rect(83, 75, 6, 1, tile::BELT_R);
    g.rect(92, 77, 5, 1, tile::BELT_L);
    // Pasillo de péndulos (techo bajo: no se saltan, se esquivan o se congelan)
    g.rect(101, 75, 19, 1, tile::BRASS);
    g.rect(101, 60, 19, 15, tile::BRICK);
    // Primera compuerta del eco: la placa queda lejos (9 casillas)
    gate_wall(&mut g, 131, 40, GROUND, &[(122, GROUND)], false);

    // ------------------------------------------------------------------
    // 3. Torre del Péndulo: plataformas en zigzag, péndulos y cucús
    // ------------------------------------------------------------------
    g.rect(171, 40, 1, GROUND - 3 - 40, tile::BRICK);
    for (i, r) in (0..13).map(|i| (i, 74 - 3 * i)) {
        if i % 2 == 0 {
            g.rect(134, r, 16, 1, tile::PLANK);
        } else {
            g.rect(148, r, 18, 1, tile::PLANK);
        }
    }
    g.rect(140, 35, 20, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 4. Salón de los Ecos (subterráneo): puzles de placas y compuertas
    // ------------------------------------------------------------------
    g.rect(176, 86, 75, 10, tile::AIR);
    g.rect(176, 96, 75, 1, tile::BRASS);
    g.rect(176, GROUND, 3, 6, tile::AIR);
    g.rect(246, GROUND, 3, 6, tile::AIR);
    for r in GROUND..96 {
        g.set(178, r, tile::VINE);
        g.set(247, r, tile::VINE);
    }
    // Eco simple: placa a 10 casillas de la compuerta
    gate_wall(&mut g, 200, 86, 96, &[(190, 96)], false);
    // Eco doble: tú en una placa y tu eco en la otra
    gate_wall(&mut g, 230, 86, 96, &[(219, 96), (227, 96)], true);
    // Bodega secreta tras una pared agrietada
    g.rect(251, 93, 1, 3, tile::CRACKED);
    g.rect(252, 92, 6, 4, tile::AIR);
    g.secret(252, 92, 6, 4);

    // ------------------------------------------------------------------
    // 5. Jardín de Arena: oasis, dunas y relojes de arena gigantes
    // ------------------------------------------------------------------
    g.rect(252, GROUND, 48, 1, tile::SAND);
    g.rect(270, GROUND, 6, 2, tile::WATER);
    g.rect(276, 77, 6, 1, tile::BELT_R);
    g.rect(284, 74, 4, 1, tile::BRASS);
    g.rect(289, 71, 5, 1, tile::BELT_L);
    g.rect(282, 68, 5, 1, tile::BRASS);
    g.rect(288, 65, 7, 1, tile::BRASS);

    // ------------------------------------------------------------------
    // 6. Campanario del Gran Relojero (arena del jefe) con bóveda secreta
    // ------------------------------------------------------------------
    g.rect(302, 50, 1, GROUND - 3 - 50, tile::BRICK);
    g.rect(356, 50, 1, GROUND - 50, tile::BRICK);
    g.rect(309, 76, 5, 1, tile::PLANK);
    g.rect(345, 76, 5, 1, tile::PLANK);
    g.rect(320, 81, 12, 3, tile::AIR);
    g.rect(322, GROUND, 2, 1, tile::CRACKED);
    g.secret(320, 81, 12, 3);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal y guardián
    // ------------------------------------------------------------------
    g.shrine(10, GROUND, "PLAZA DEL RELOJ", tile::BRASS);
    g.shrine(329, GROUND, "CAMPANARIO", tile::BRASS);
    g.shrine(140, GROUND, "TORRE DEL PÉNDULO", tile::BRASS);
    g.shrine(186, 96, "SALÓN DE LOS ECOS", tile::BRASS);
    g.shrine(258, GROUND, "JARDÍN DE ARENA", tile::SAND);
    g.shrine(67, GROUND, "TALLER DE ENGRANAJES", tile::BRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate (3.7): tres oleadas de enemigos del reino
    g.brawl("RING DE ENGRANAJES", 216, 80, &[EnemyKind::Windup, EnemyKind::Bat, EnemyKind::Windup]);
    g.guardian(
        GuardianKind::ClockMaster,
        "GRAN RELOJERO",
        329,
        74,
        56.0,
        10,
    );

    // Engranajes dorados (objetivos)
    g.fragment(86, 73, "Sobre la cinta del Taller");
    g.fragment(117, 78, "Al final del pasillo de péndulos");
    g.fragment(150, 33, "En la cima de la Torre del Péndulo");
    g.fragment(207, 94, "Tras la compuerta del eco");
    g.fragment(240, 94, "Tras la compuerta de las dos placas");
    g.fragment(290, 64, "En lo alto del Jardín de Arena");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Sage,
        "RELOJERA ANCIANA",
        19,
        GROUND,
        &[
            "Aquí el tiempo obedece. Pulsa X y todo se detiene unos segundos.",
            "Congelados, los enemigos no hacen daño y los péndulos se quedan quietos.",
            "Pulsa Y y volverás a donde estabas hace 2 segundos... ¡pero tu eco se queda!",
            "Tu eco sigue pisando las placas doradas. Úsalo para abrir compuertas lejanas.",
            "El Gran Relojero sólo cae al suelo cuando el tiempo está detenido.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "BÚHO RELOJERO",
        27,
        GROUND,
        &["¡Tic-tac! ▲ para comprar."],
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
        "TIC",
        37,
        GROUND,
        &[
            "¡Pisa la placa dorada y la compuerta se abre un ratito!",
            "Si la placa está lejos: espera junto a la compuerta, corre a la placa y pulsa Y.",
            "La silueta morada te muestra adónde te llevará el eco.",
        ],
        &[],
    );
    g.quest(
        2,
        "LA LLAVE DE CUERDA",
        293,
        64,
        "TIC: ¡Perdí la llave de cuerda de mi soldadito! Creo que quedó en lo alto del Jardín de Arena.",
        "TIC: La llave está arriba de todo, en el Jardín de Arena. ¡Las cintas te ayudan a subir!",
        "TIC: ¡Mi llave! ¡Mi soldadito vuelve a marchar! Toma, para ti.",
    );
    g.decor(DecorKind::Lamp, 14, GROUND);
    g.decor(DecorKind::Clock, 31, GROUND);
    g.decor(DecorKind::HouseA, 56, GROUND);
    g.decor(DecorKind::Sign, 59, GROUND);
    g.decor(DecorKind::Gear, 67, GROUND);
    g.decor(DecorKind::Barrel, 100, GROUND);
    g.decor(DecorKind::Clock, 160, GROUND);
    g.decor(DecorKind::Sign, 174, GROUND);
    g.decor(DecorKind::Gear, 196, 96);
    g.decor(DecorKind::Pillar, 215, 96);
    g.decor(DecorKind::Sign, 244, GROUND);
    g.decor(DecorKind::Flowers, 266, GROUND);
    g.decor(DecorKind::Bush, 279, GROUND);
    g.decor(DecorKind::Gear, 298, GROUND);
    g.decor(DecorKind::Pillar, 304, GROUND);
    g.decor(DecorKind::Statue, 316, GROUND);
    g.decor(DecorKind::Statue, 342, GROUND);
    g.decor(DecorKind::Pillar, 354, GROUND);

    g.trial(
        "RELOJ DE LA PLAZA",
        4,
        GROUND,
        &[(24, 74), (33, 71), (42, 73), (50, 72), (54, 74), (58, 77)],
        20,
    );
    g.trial(
        "ESCALERA DEL PÉNDULO",
        164,
        GROUND,
        &[
            (152, 72),
            (140, 66),
            (156, 60),
            (140, 54),
            (156, 48),
            (150, 40),
        ],
        34,
    );

    // ------------------------------------------------------------------
    // Cofres, reliquias, orbes, pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 19, 83, 0);
    g.pickup(PickupKind::Relic, 255, 95, 0);
    g.pickup(PickupKind::Relic, 326, 83, 0);

    g.chest(54, 76, ChestLoot::Orbs(15), false);
    g.chest(114, GROUND, ChestLoot::Orbs(15), false);
    g.chest(140, 74, ChestLoot::Orbs(12), false);
    g.chest(211, 96, ChestLoot::HeartContainer, false);
    g.chest(243, 96, ChestLoot::Orbs(25), false);
    g.chest(296, GROUND, ChestLoot::Orbs(18), false);
    g.chest(22, 84, ChestLoot::Orbs(30), true);
    g.chest(256, 96, ChestLoot::Orbs(30), true);
    g.chest(330, 84, ChestLoot::HeartContainer, true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(23, 75, 4, 1, 0);
    g.orbs(32, 72, 4, 1, 0);
    g.orb_arc(73, 76, 26, 6.0);
    g.orbs(103, 78, 14, 1, 0);
    g.orbs(136, 72, 10, 1, 0);
    g.orbs(150, 57, 12, 1, 0);
    g.orbs(180, 94, 8, 1, 0);
    g.orbs(203, 94, 10, 1, 0);
    g.orbs(232, 94, 10, 1, 0);
    g.orb_arc(260, 78, 10, 4.0);
    g.orbs(277, 75, 5, 1, 0);
    g.orb_arc(306, 78, 20, 5.0);
    for (c, r) in [
        (33, 70),
        (86, 70),
        (156, 33),
        (214, 92),
        (285, 66),
        (311, 74),
    ] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (142, 79), (188, 95), (262, 79), (334, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(40, 79), (172, 79), (264, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(42, GROUND, 1);
    g.fishing_spot(268, GROUND, 1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos
    // ------------------------------------------------------------------
    for c in [105, 110, 115] {
        g.enemy(EnemyKind::Pendulum, c, 77, 1.0);
    }
    for r in [58, 46] {
        g.enemy(EnemyKind::Pendulum, 149, r, 1.0);
    }
    for (c, r) in [
        (68, GROUND),
        (108, GROUND),
        (184, 96),
        (212, 96),
        (238, 96),
        (281, GROUND),
    ] {
        g.enemy(EnemyKind::Windup, c, r, -1.0);
    }
    for (c, r, d) in [
        (136, 62, 1.0),
        (166, 50, -1.0),
        (205, 90, -1.0),
        (299, 74, -1.0),
    ] {
        g.enemy(EnemyKind::Cuckoo, c, r, d);
    }
    g.bat(195, 87);
    g.bat(222, 87);

    g.finish(0)
}
