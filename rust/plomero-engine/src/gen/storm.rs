// ============================================================================
// R-4 CUMBRES DEL TRUENO (360 x 110): ciudadela flotante sobre un mar de nubes
// de tormenta. Gancho (X) para columpiarse de anillos, Ráfaga (Y) en el aire,
// rayos que hay que atraer a los pararrayos, nubes frágiles y el Titán.
// ============================================================================

use super::Gen;
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 110;
const SEA: i32 = 102;

/// Isla de mármol: borde superior de mármol y roca que se afina hacia abajo.
fn isle(g: &mut Gen, c: i32, top: i32, w: i32, h: i32) {
    g.rect(c, top, w, 1, tile::MARBLE);
    for i in 1..h {
        let inset = (i * i) / 4;
        if w - inset * 2 <= 1 {
            break;
        }
        g.rect(c + inset, top + i, w - inset * 2, 1, tile::ROCK);
    }
}

/// Torre de mármol con andamios de nube (se atraviesan desde abajo) a ambos lados.
fn tower(g: &mut Gen, c: i32, top: i32, bottom: i32) {
    g.rect(c, top, 4, bottom - top, tile::MARBLE);
    let mut r = top + 3;
    while r < bottom - 1 {
        g.rect(c - 3, r, 3, 1, tile::CLOUD);
        g.rect(c + 4, r, 3, 1, tile::CLOUD);
        r += 3;
    }
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Storm, COLS, ROWS, 271_441);
    g.w.hint =
        "Puerto Celeste • X lanza el GANCHO a los anillos, Y es la RÁFAGA en el aire".to_string();

    for r in 0..(ROWS as i32) {
        g.w.tiles[r as usize * COLS] = tile::BEDROCK;
        g.w.tiles[r as usize * COLS + COLS - 1] = tile::BEDROCK;
    }
    for c in 0..COLS {
        g.w.tiles[(ROWS - 1) * COLS + c] = tile::BEDROCK;
        for r in (SEA as usize)..(ROWS - 1) {
            g.w.tiles[r * COLS + c] = tile::CLOUD_SEA;
        }
    }

    // ------------------------------------------------------------------
    // 1. Puerto Celeste (inicio) con gruta secreta
    // ------------------------------------------------------------------
    isle(&mut g, 4, 70, 48, 12);
    g.rect(24, 70, 3, 1, tile::CRACKED);
    g.rect(16, 71, 12, 3, tile::AIR);
    g.rect(16, 74, 12, 1, tile::ROCK);
    g.secret(16, 71, 12, 3);
    g.rect(44, 64, 6, 1, tile::CLOUD);

    // ------------------------------------------------------------------
    // 2. Puentes de Viento: islotes, anillos de gancho y nubes frágiles
    // ------------------------------------------------------------------
    for (c, r) in [(57, 60), (83, 59), (132, 56), (145, 52)] {
        g.set(c, r, tile::ANCHOR);
    }
    isle(&mut g, 63, 72, 14, 6);
    isle(&mut g, 90, 70, 9, 5);
    g.rect(99, 70, 14, 1, tile::CRUMBLE);
    isle(&mut g, 113, 68, 14, 7);
    g.rect(78, 66, 4, 1, tile::CRUMBLE);
    g.zone(ZoneKind::Updraft, 104, 74, 5, 26, 0.85);

    // ------------------------------------------------------------------
    // 3. Torres del Trueno: tormenta eléctrica y pararrayos
    // ------------------------------------------------------------------
    g.zone(ZoneKind::Storm, 140, 18, 100, 84, 0.0);
    isle(&mut g, 146, 88, 92, 8);
    for (c, top) in [(152, 52), (172, 44), (196, 38), (220, 48)] {
        tower(&mut g, c, top, 88);
    }
    // Sala secreta dentro de la segunda torre
    g.rect(173, 64, 2, 4, tile::AIR);
    g.rect(172, 65, 1, 3, tile::CRACKED);
    g.secret(173, 64, 2, 4);
    for (c, r) in [
        (162, 40),
        (184, 34),
        (208, 30),
        (230, 40),
        (160, 70),
        (208, 64),
    ] {
        g.set(c, r, tile::ANCHOR);
    }
    for (c, r, w) in [(158, 60, 5), (182, 56, 6), (204, 52, 5), (226, 62, 5)] {
        g.rect(c, r, w, 1, tile::CRUMBLE);
    }
    g.zone(ZoneKind::Updraft, 241, 40, 5, 60, 0.82);

    // Nido bajo, sobre el mar de nubes
    isle(&mut g, 230, 98, 16, 3);

    // ------------------------------------------------------------------
    // 4. Jardín Colgante (zona tranquila)
    // ------------------------------------------------------------------
    for (c, top, w) in [(248, 60, 14), (266, 52, 12), (284, 58, 14)] {
        g.rect(c, top, w, 1, tile::GRASS);
        g.rect(c, top + 1, w, 2, tile::DIRT);
        g.rect(c + 2, top + 3, w - 4, 1, tile::DIRT);
        for k in 0..3 {
            let vc = c + 2 + k * (w / 3);
            for r in (top + 4)..(top + 12) {
                g.set(vc, r, tile::VINE);
            }
        }
    }
    g.rect(256, 44, 6, 1, tile::LEAVES);
    g.rect(276, 40, 6, 1, tile::LEAVES);
    for (c, r) in [(262, 46), (282, 44), (298, 48), (300, 36)] {
        g.set(c, r, tile::ANCHOR);
    }

    // ------------------------------------------------------------------
    // 5. Ciudadela del Titán y bastiones inferiores
    // ------------------------------------------------------------------
    g.zone(ZoneKind::Storm, 302, 44, 54, 58, 0.0);
    g.rect(304, 40, 50, 2, tile::MARBLE); // piso de la arena
    g.rect(304, 34, 2, 6, tile::MARBLE);
    g.rect(352, 34, 2, 6, tile::MARBLE);
    g.zone(ZoneKind::Updraft, 300, 30, 4, 70, 0.84);
    g.rect(312, 34, 6, 1, tile::CLOUD);
    g.rect(340, 34, 6, 1, tile::CLOUD);
    isle(&mut g, 306, 70, 14, 6); // bastión oeste
    isle(&mut g, 336, 66, 14, 6); // bastión este
    g.rect(322, 56, 10, 1, tile::CRUMBLE);
    for (c, r) in [(312, 58), (346, 54), (328, 48)] {
        g.set(c, r, tile::ANCHOR);
    }
    // Bóveda secreta bajo la arena (se entra con un pisotón sobre las grietas)
    g.rect(321, 42, 12, 4, tile::MARBLE);
    g.rect(322, 42, 10, 3, tile::AIR);
    g.rect(322, 40, 2, 2, tile::CRACKED);
    g.secret(322, 42, 10, 3);

    g.compute_surface();
    for c in 0..COLS {
        g.w.surface_row[c] = ROWS as i16;
    }

    // ------------------------------------------------------------------
    // Santuarios, portal y guardián
    // ------------------------------------------------------------------
    g.shrine(12, 70, "PUERTO CELESTE", tile::MARBLE);
    g.shrine(329, 40, "CIUDADELA", tile::MARBLE);
    g.shrine(120, 68, "MIRADOR DEL VIENTO", tile::MARBLE);
    g.shrine(198, 38, "TORRE CENTRAL", tile::MARBLE);
    g.shrine(234, 98, "NIDO DEL HALCÓN", tile::MARBLE);
    g.shrine(272, 52, "JARDÍN COLGANTE", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate (3.7): tres oleadas de enemigos del reino
    g.brawl("COLUMNATA DEL TRUENO", 186, 88, &[EnemyKind::Beetle, EnemyKind::Hawk, EnemyKind::Gargoyle]);
    g.guardian(
        GuardianKind::StormTitan,
        "TITÁN DEL TRUENO",
        329,
        33,
        64.0,
        10,
    );

    // Pararrayos: 6 objetivos + 2 en la arena para aturdir al Titán
    for (c, r) in [
        (153, 52),
        (173, 44),
        (221, 48),
        (186, 88),
        (309, 70),
        (340, 66),
    ] {
        g.rod(c, r, false);
    }
    g.rod(308, 40, true);
    g.rod(350, 40, true);
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Sage,
        "ORÁCULO NUBE",
        18,
        70,
        &[
            "La tormenta castiga a quien camina bajo ella.",
            "Párate junto a un PARARRAYOS cuando veas el aviso: ¡el rayo lo cargará!",
            "Seis pararrayos cargados despiertan al Titán del Trueno.",
            "El Titán sólo baja la guardia cuando su rayo cae en un pararrayos de la arena.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "GRULLA MERCADER",
        30,
        70,
        &["¡Cruac! ▲ para comprar."],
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
        "VIENTITO",
        40,
        70,
        &[
            "¡Lanza el gancho (X) cerca de un anillo dorado y columpíate!",
            "Mientras cuelgas: ▲ sube la cuerda, ▼ la baja, A te suelta con impulso.",
            "Las nubes grises se desmoronan... ¡no te quedes quieto!",
        ],
        &[],
    );
    g.quest(
        2,
        "LA COMETA",
        300,
        34,
        "VIENTITO: ¡El viento se llevó mi cometa hasta el Jardín Colgante! ¿Me la traes?",
        "VIENTITO: Mi cometa quedó enganchada en lo alto, al final del Jardín Colgante.",
        "VIENTITO: ¡Mi cometa! ¡Ahora vuela más alto que nunca!",
    );
    g.decor(DecorKind::Sign, 7, 70);
    g.decor(DecorKind::Tent, 32, 70);
    g.decor(DecorKind::Lamp, 36, 70);
    g.decor(DecorKind::HouseB, 45, 70);
    g.decor(DecorKind::Pillar, 66, 72);
    g.decor(DecorKind::Pillar, 124, 68);
    g.decor(DecorKind::Statue, 116, 68);
    g.decor(DecorKind::Pillar, 306, 40);
    g.decor(DecorKind::Pillar, 352, 40);
    g.decor(DecorKind::Statue, 320, 40);
    g.decor(DecorKind::Statue, 338, 40);
    g.decor(DecorKind::BigTree, 255, 60);
    g.decor(DecorKind::Flowers, 270, 52);
    g.decor(DecorKind::Bush, 290, 58);
    g.decor(DecorKind::Antenna, 160, 88);

    g.trial(
        "CARRERA DEL GANCHO",
        70,
        72,
        &[
            (83, 64),
            (95, 66),
            (106, 64),
            (120, 62),
            (132, 60),
            (145, 56),
        ],
        30,
    );
    g.trial(
        "VUELO DEL JARDÍN",
        252,
        60,
        &[
            (258, 54),
            (262, 48),
            (270, 46),
            (282, 46),
            (290, 52),
            (298, 50),
            (300, 40),
        ],
        34,
    );

    // ------------------------------------------------------------------
    // Mejoras, cofres, reliquias, orbes, pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::UpLongHook, 118, 66, 0);
    g.pickup(PickupKind::UpDoubleGust, 197, 36, 0);
    g.pickup(PickupKind::Relic, 22, 73, 0);
    g.pickup(PickupKind::Relic, 174, 66, 0);
    g.pickup(PickupKind::Relic, 327, 44, 0);

    g.chest(48, 64, ChestLoot::Orbs(15), false);
    g.chest(74, 72, ChestLoot::Orbs(12), false);
    g.chest(123, 68, ChestLoot::HeartContainer, false);
    g.chest(239, 98, ChestLoot::Orbs(25), false);
    g.chest(268, 52, ChestLoot::Orbs(18), false);
    g.chest(345, 66, ChestLoot::Orbs(20), false);
    g.chest(24, 74, ChestLoot::Orbs(30), true);
    g.chest(329, 45, ChestLoot::HeartContainer, true);

    g.orb_arc(52, 66, 10, 4.0);
    g.orb_arc(77, 66, 12, 5.0);
    g.orbs(100, 68, 12, 1, 0);
    g.orb_arc(126, 62, 20, 8.0);
    g.orbs(150, 84, 20, 4, 0);
    g.orbs(176, 40, 6, 6, -1);
    g.orb_arc(242, 58, 10, 4.0);
    g.orbs(250, 58, 10, 1, 0);
    g.orbs(268, 50, 8, 1, 0);
    g.orb_arc(306, 66, 12, 4.0);
    for (c, r) in [
        (45, 62),
        (110, 60),
        (170, 30),
        (215, 44),
        (276, 38),
        (318, 54),
        (243, 94),
    ] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(16, 69), (118, 67), (200, 37), (262, 59), (330, 39)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(40, 69), (92, 69), (250, 59), (320, 69)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(50, 70, 1);
    g.fishing_spot(231, 98, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos
    // ------------------------------------------------------------------
    for (c, r) in [
        (117, 64),
        (153, 50),
        (173, 42),
        (221, 46),
        (309, 66),
        (340, 62),
    ] {
        g.enemy(EnemyKind::Gargoyle, c, r, -1.0);
    }
    for (c, r) in [(165, 30), (190, 26), (214, 28), (236, 34), (326, 52)] {
        g.enemy(EnemyKind::StormCloud, c, r, 1.0);
    }
    for (c, r) in [(60, 56), (100, 54), (140, 46), (256, 40), (296, 44)] {
        g.enemy(EnemyKind::Hawk, c, r, -1.0);
    }
    for (c, r) in [(66, 72), (124, 68), (276, 52)] {
        g.enemy(EnemyKind::Crab, c, r, 1.0);
    }

    g.finish(0)
}
