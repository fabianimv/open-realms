// ============================================================================
// R-18 RIELES DEL EXPRESO (360 x 100): un ferrocarril de montaña al atardecer.
// La Estación del Valle, el Patio de Maniobras (con su vía alta), el Viaducto
// del Barranco (con un tramo caído y la Cueva del Barranco debajo), la Mina de
// Carbón (con la Galería del Minero), la Cremallera (tres vías en escalera y
// el Depósito de Agua en la cima), el Lago del Andén, la Playa de Vías y la
// Cochera del Expreso.
//  - Y sube o baja de la VAGONETA, que corre sola por los rieles.
//  - X tiende RIELES desde el final de una vía o cambia una AGUJA.
//  - Una aguja en subida lanza la vagoneta a la vía de arriba.
// ============================================================================

use super::Gen;
use crate::sim::railway::{ARENA_FLOOR, ARENA_L, ARENA_R, EXPRESS_H, EXPRESS_W, SWITCH_COL};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = ARENA_FLOOR;

/// Vía de c0 a c1 (incluidos) en la fila r
fn rail(g: &mut Gen, c0: i32, c1: i32, r: i32) {
    for c in c0..=c1 {
        g.set(c, r, tile::RAIL);
    }
}

/// Caballete de madera bajo un viaducto: columna c de r0 a r1
fn trestle(g: &mut Gen, c: i32, r0: i32, r1: i32) {
    for r in r0..=r1 {
        if g.get(c, r) == tile::AIR {
            g.set(c, r, tile::TRESTLE);
        }
    }
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Railway, COLS, ROWS, 1_818_181);
    g.w.hint =
        "Estación del Valle • Y sube a la VAGONETA sobre los rieles • X tiende RIELES o cambia una AGUJA"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Estación del Valle: una vía corta para aprender, con su tope
    // ------------------------------------------------------------------
    rail(&mut g, 36, 48, GROUND);
    g.set(49, GROUND - 1, tile::BUMPER);

    // ------------------------------------------------------------------
    // 2. Patio de Maniobras: la aguja de 70 en subida lanza la vagoneta a la
    //    vía alta (fila 72), que termina en una cornisa de piedra.
    // ------------------------------------------------------------------
    rail(&mut g, 56, 87, GROUND);
    g.set(70, GROUND, tile::SWITCH);
    g.set(88, GROUND - 1, tile::BUMPER);
    rail(&mut g, 74, 90, 72);
    for c in [76, 82, 88] {
        trestle(&mut g, c, 73, GROUND - 1);
    }
    g.rect(91, 72, 3, 1, tile::STONE);

    // ------------------------------------------------------------------
    // 3. Viaducto del Barranco: un barranco hondo con un viaducto a la fila
    //    74. Le falta el tramo de 111 a 122: tiende rieles (X) y salta.
    // ------------------------------------------------------------------
    g.rect(98, GROUND, 45, 9, tile::AIR);
    g.rect(108, 88, 13, 1, tile::SPIKES);
    // Escalones de subida y de bajada
    for (k, c) in (94..=97).enumerate() {
        let top = 77 - k as i32;
        g.rect(c, top, 1, GROUND - top, tile::STONE);
    }
    for (k, c) in (143..=146).enumerate() {
        let top = 74 + k as i32;
        g.rect(c, top, 1, GROUND - top, tile::STONE);
    }
    rail(&mut g, 98, 110, 74);
    rail(&mut g, 123, 142, 74);
    for c in [100, 106, 110, 124, 130, 136, 142] {
        trestle(&mut g, c, 75, 88);
    }
    // Enredaderas para salir del barranco
    for r in 75..=88 {
        g.set(99, r, tile::VINE);
        g.set(141, r, tile::VINE);
    }
    // Cueva del Barranco, bajo los escalones de bajada
    g.rect(143, 84, 6, 5, tile::AIR);
    g.secret(143, 84, 6, 5);

    // ------------------------------------------------------------------
    // 4. Mina de Carbón: un túnel bajo la montaña tapado con carbón. Sólo la
    //    vagoneta lanzada lo rompe. Una enredadera sube a la Galería.
    // ------------------------------------------------------------------
    rail(&mut g, 154, 216, GROUND);
    g.rect(154, 64, 46, 12, tile::DIRT);
    g.rect(154, 64, 46, 1, tile::GRASS);
    for c in [164, 176, 188] {
        g.rect(c, 76, 1, 4, tile::COAL);
    }
    // Galería del Minero, sobre el túnel
    g.rect(186, 70, 12, 4, tile::AIR);
    g.rect(192, 74, 1, 2, tile::AIR);
    for r in 70..=79 {
        if g.get(192, r) == tile::AIR {
            g.set(192, r, tile::VINE);
        }
    }
    g.secret(186, 70, 12, 4);

    // ------------------------------------------------------------------
    // 5. La Cremallera: dos agujas en subida suben la vagoneta, vía a vía,
    //    hasta el Depósito de Agua (con una puerta de carbón).
    // ------------------------------------------------------------------
    g.set(208, GROUND, tile::SWITCH_UP);
    rail(&mut g, 214, 228, 72);
    g.set(224, 72, tile::SWITCH_UP);
    for c in [216, 226] {
        trestle(&mut g, c, 73, GROUND - 1);
    }
    rail(&mut g, 230, 246, 64);
    for c in [232, 244] {
        trestle(&mut g, c, 65, GROUND - 1);
    }
    // Depósito de Agua: techo, muros de ladrillo y puerta de carbón
    g.rect(238, 57, 10, 1, tile::BRICK);
    g.rect(238, 58, 1, 4, tile::BRICK);
    g.rect(238, 62, 1, 2, tile::COAL);
    g.rect(247, 58, 1, 6, tile::BRICK);
    g.secret(239, 58, 8, 6);

    // ------------------------------------------------------------------
    // 6. Lago del Andén
    // ------------------------------------------------------------------
    g.rect(255, GROUND, 15, 5, tile::WATER);

    // ------------------------------------------------------------------
    // 7. Cochera del Expreso: vía de tope a tope, la aguja en el medio y dos
    //    pasarelas de señales para esquivar a la locomotora.
    // ------------------------------------------------------------------
    rail(&mut g, ARENA_L + 1, ARENA_R - 1, GROUND);
    g.set(SWITCH_COL, GROUND, tile::SWITCH);
    for c in [ARENA_L, ARENA_R] {
        g.rect(c, GROUND - 2, 1, 2, tile::BUMPER);
    }
    g.rect(310, 76, 6, 1, tile::PLANK);
    g.rect(333, 76, 6, 1, tile::PLANK);
    g.rect(353, 56, 6, 24, tile::BRICK);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(7, GROUND, "ESTACIÓN DEL VALLE", tile::GRASS);
    g.shrine(292, GROUND, "COCHERA DEL EXPRESO", tile::GRASS);
    g.shrine(52, GROUND, "PATIO DE MANIOBRAS", tile::GRASS);
    g.shrine(91, GROUND, "VIADUCTO DEL BARRANCO", tile::GRASS);
    g.shrine(150, GROUND, "MINA DE CARBÓN", tile::GRASS);
    g.shrine(220, GROUND, "LA CREMALLERA", tile::GRASS);
    g.shrine(250, GROUND, "LAGO DEL ANDÉN", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 273..=287 con aire libre encima
    g.brawl(
        "PLAYA DE VÍAS",
        280,
        GROUND,
        &[EnemyKind::RailRunner, EnemyKind::CoalImp, EnemyKind::SmokePuff, EnemyKind::Bat],
    );
    // Duerme junto al tope izquierdo de su cochera
    g.guardian(GuardianKind::IronExpress, "EXPRESO DE HIERRO", ARENA_L + 6, GROUND, EXPRESS_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = EXPRESS_H;
        gd.y = GROUND as f32 * TS - EXPRESS_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Silbatos de Plata (objetivos)
    // ------------------------------------------------------------------
    g.fragment(92, 70, "En la cornisa de la vía alta del Patio de Maniobras");
    g.fragment(116, 72, "En el aire, sobre el tramo caído del Viaducto");
    g.fragment(147, 87, "En la Cueva del Barranco, bajo los escalones");
    g.fragment(195, 72, "En la Galería del Minero, sobre el túnel");
    g.fragment(234, 62, "Sobre la vía alta de la Cremallera");
    g.fragment(244, 62, "En el Depósito de Agua, tras su puerta de carbón");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "JEFA DE ESTACIÓN ANDENIA",
        20,
        GROUND,
        &[
            "¡Bienvenido a los Rieles del Expreso, viajero! Aquí todo va sobre rieles.",
            "Párate sobre una vía y pulsa Y: subes a una vagoneta que corre sola. ◀ ▶ cambia el sentido y A salta con ella.",
            "X tiende rieles desde el final de una vía. Úsalos para cruzar huecos... los más viejos se recogen solos.",
            "Junto a una aguja, X la cambia. En subida, la vagoneta sale disparada hacia la vía de arriba.",
            "La vagoneta lanzada rompe el carbón que tapa la mina. A pie, ni lo intentes.",
            "El Expreso de Hierro no frena por nada. Pero si pasa por la aguja en subida... ¡descarrila!",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "MAQUINISTA BIELO",
        26,
        GROUND,
        &["¡Todos a bordo! Repuestos para viajeros. ▲ para comprar."],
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
        "TUERQUITA",
        32,
        GROUND,
        &[
            "¡La vía de la estación tiene un tope al final! La vagoneta rebota y vuelve.",
            "En el Patio hay una aguja. Si la pones en subida, la vagoneta vuela a la vía alta.",
            "Al viaducto le falta un pedazo. Mi abuela dice que los rieles se tienden mirando al hueco.",
            "Los Correvías van y vienen por los rieles. ¡Arróllalos con tu vagoneta!",
        ],
        &[],
    );
    g.quest(
        2,
        "EL SILBATO DE PLATA",
        227,
        71,
        "TUERQUITA: ¡Se me cayó el silbato del maquinista en la Cremallera! ¿Me lo traes?",
        "TUERQUITA: Está al final de la vía del medio de la Cremallera. ¡Sube con la aguja!",
        "TUERQUITA: ¡Mi silbato! ¡Piiiii! Ya puedo despedir al Expreso. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::HouseA, 14, GROUND);
    g.decor(DecorKind::Lamp, 24, GROUND);
    g.decor(DecorKind::SignalPost, 34, GROUND);
    g.decor(DecorKind::CoalWagon, 44, GROUND);
    g.decor(DecorKind::SignalPost, 62, GROUND);
    g.decor(DecorKind::Barrel, 92, GROUND);
    g.decor(DecorKind::SignalPost, 148, GROUND);
    g.decor(DecorKind::CoalWagon, 158, GROUND);
    g.decor(DecorKind::WaterTower, 236, 64);
    g.decor(DecorKind::Lamp, 248, GROUND);
    g.decor(DecorKind::SignalPost, 272, GROUND);
    g.decor(DecorKind::CoalWagon, 289, GROUND);
    g.decor(DecorKind::Lamp, 346, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "CARRERA DE LA ESTACIÓN",
        3,
        GROUND,
        &[(8, 76), (13, 75), (18, 76), (23, 74), (28, 75), (33, 76)],
        20,
    );
    g.trial(
        "VUELTA AL LAGO",
        271,
        GROUND,
        &[(268, 76), (264, 77), (260, 76), (256, 77), (252, 76), (247, 75)],
        22,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 93, 70, 0);
    g.pickup(PickupKind::Relic, 145, 87, 0);
    g.pickup(PickupKind::Relic, 188, 72, 0);
    g.pickup(PickupKind::Relic, 242, 62, 0);

    g.chest(34, GROUND, ChestLoot::Orbs(15), false);
    g.chest(91, 72, ChestLoot::Orbs(20), false);
    g.chest(104, 89, ChestLoot::Orbs(20), false);
    g.chest(229, 72, ChestLoot::Orbs(20), false);
    g.chest(234, GROUND, ChestLoot::Orbs(20), false);
    g.chest(246, GROUND, ChestLoot::HeartContainer, false);
    g.chest(276, GROUND, ChestLoot::Orbs(25), false);
    g.chest(146, 89, ChestLoot::Orbs(30), true);
    g.chest(190, 74, ChestLoot::Orbs(30), true);
    g.chest(240, 64, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(38, 78, 10, 1, 0);
    g.orbs(57, 78, 12, 1, 0);
    g.orbs(75, 70, 10, 1, 0);
    g.orbs(99, 72, 10, 1, 0);
    g.orbs(112, 71, 10, 1, 0);
    g.orbs(124, 72, 12, 1, 0);
    g.orbs(110, 87, 10, 1, 0);
    g.orbs(156, 78, 7, 1, 0);
    g.orbs(166, 78, 9, 1, 0);
    g.orbs(178, 78, 9, 1, 0);
    g.orbs(187, 72, 8, 1, 0);
    g.orbs(215, 70, 8, 1, 0);
    g.orbs(231, 62, 6, 1, 0);
    g.orbs(256, 78, 7, 2, 0);
    g.orb_arc(300, 78, 30, 4.0);

    for (c, r) in [(30, 74), (72, 70), (117, 69), (200, 77), (238, 54), (283, 74)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (93, 79), (148, 79), (218, 79), (348, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(31, 79), (147, 79), (285, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(254, GROUND, 1);
    g.fishing_spot(270, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables; el primer dorado es un vagonero)
    // ------------------------------------------------------------------
    for (c, r) in [(62, GROUND), (84, 72), (102, 74), (134, 74), (205, GROUND)] {
        g.enemy(EnemyKind::RailRunner, c, r, 1.0);
    }
    for (c, r) in [(103, 89), (170, GROUND), (182, GROUND), (230, GROUND), (275, GROUND)] {
        g.enemy(EnemyKind::CoalImp, c, r, -1.0);
    }
    for (c, r) in [(66, 74), (116, 69), (206, 70), (262, 74), (286, 72)] {
        g.enemy(EnemyKind::SmokePuff, c, r, 1.0);
    }
    g.bat(120, 84);

    g.finish(0)
}
