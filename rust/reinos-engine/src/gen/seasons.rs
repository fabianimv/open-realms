// ============================================================================
// R-20 BOSQUE DE LAS ESTACIONES (360 x 100): un valle donde el año gira
// cuando tú quieres.
// La Aldea del Almendro, las Terrazas de Flores (con la Gran Flor y la
// Madriguera), los Robles Grandes (sobre el Barranco de Zarzas), la
// Hondonada de Otoño (con el Tronco Hueco), el Lago Espejo (con la Isla de
// Hielo), el Claro del Ciervo y el Campamento de la Cosecha.
//  - X pasa a la estación siguiente y Y vuelve a la anterior.
//  - Primavera: flores. Verano: copas. Otoño: montones de hojas. Invierno:
//    hielo y ventisqueros.
// ============================================================================

use super::Gen;
use crate::sim::seasons::{
    slot_tile, ARENA_FLOOR, CANOPY, DRIFT, FLOWER, LEAF, POND, POND_C0, POND_C1, SPRING, STAG_H, STAG_W,
};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
/// Suelo del oeste, cima de las Terrazas de Flores y meseta del este
const G: i32 = 78;
const TER: i32 = 66;
const EAST: i32 = 70;

/// Casillas de temporada: se ponen como en primavera y se anotan
fn slots(g: &mut Gen, kind: u8, c0: i32, c1: i32, r0: i32, r1: i32) {
    for r in r0..=r1 {
        for c in c0..=c1 {
            let i = (r as usize * g.w.cols + c as usize) as u32;
            if g.w.season_cells.iter().any(|&(j, _)| j == i) {
                continue;
            }
            g.set(c, r, slot_tile(kind, SPRING));
            g.w.season_cells.push((i, kind));
        }
    }
}

/// Columna de tierra con pasto arriba, desde `top` hasta el suelo `floor`
fn step(g: &mut Gen, c: i32, w: i32, top: i32, floor: i32) {
    g.rect(c, top, w, 1, tile::GRASS);
    g.rect(c, top + 1, w, floor - top, tile::DIRT);
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Seasons, COLS, ROWS, 2_020_202);
    g.w.hint = "Blossom Village • X brings the next SEASON • Y the previous one • Each season changes the grove"
        .to_string();

    let w = COLS as i32 - 2;
    // Suelo: pasto, tierra y piedra
    g.rect(1, G, w, 1, tile::GRASS);
    g.rect(1, G + 1, w, 4, tile::DIRT);
    g.rect(1, G + 5, w, ROWS as i32 - G - 6, tile::STONE);
    // Meseta del este (Claro del Ciervo y Campamento)
    let ew = w - 252;
    g.rect(253, EAST, ew, 1, tile::GRASS);
    g.rect(253, EAST + 1, ew, 4, tile::DIRT);
    g.rect(253, EAST + 5, ew, G - EAST + 4, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Terrazas de Flores: una loma alta. En primavera los capullos se
    //    abren en escaleras de flores; abajo, la Madriguera.
    // ------------------------------------------------------------------
    step(&mut g, 58, 42, TER, G);
    step(&mut g, 100, 2, 69, G);
    step(&mut g, 102, 2, 72, G);
    step(&mut g, 104, 2, 75, G);
    // Madriguera: un túnel bajo desde el pie de la loma y una cámara
    g.rect(58, 75, 10, 3, tile::AIR);
    g.rect(66, 72, 14, 6, tile::AIR);
    g.rect(58, G, 22, 1, tile::DIRT);
    g.secret(66, 72, 14, 6);

    // ------------------------------------------------------------------
    // 2. Robles Grandes: el Barranco de Zarzas, con tres troncos. En verano
    //    sus copas forman un puente de hojas.
    // ------------------------------------------------------------------
    g.rect(113, G, 39, 12, tile::AIR);
    g.rect(113, 89, 39, 1, tile::SPIKES);
    for c in [119, 131, 143] {
        g.rect(c, 73, 2, 17, tile::BARK);
    }

    // ------------------------------------------------------------------
    // 3. Hondonada de Otoño: un hoyo hondo con dos repisas. Sólo los
    //    montones de hojas del otoño te sacan de un salto.
    // ------------------------------------------------------------------
    g.rect(164, G, 35, 12, tile::AIR);
    g.rect(164, 90, 35, 1, tile::GRASS);
    step(&mut g, 164, 5, 84, 89);
    step(&mut g, 194, 5, 84, 89);
    // Tronco Hueco, en la pared del este (se entra desde la repisa)
    g.rect(199, 80, 5, 4, tile::AIR);
    g.rect(199, 79, 6, 1, tile::BARK);
    g.rect(204, 80, 1, 4, tile::BARK);
    g.rect(199, 84, 5, 1, tile::BARK);
    g.secret(199, 80, 5, 4);

    // ------------------------------------------------------------------
    // 4. Lago Espejo: agua honda, la Isla de Hielo y el acantilado del
    //    este. En invierno se hiela y se junta nieve contra el acantilado.
    // ------------------------------------------------------------------
    g.rect(209, G, 44, 1, tile::AIR);
    g.rect(209, G + 1, 44, 15, tile::WATER);
    g.rect(209, 94, 44, 1, tile::SAND);
    g.rect(229, 74, 3, 20, tile::ROCK);
    g.rect(238, 89, 7, 1, tile::ROCK);

    // ------------------------------------------------------------------
    // 5. Claro del Ciervo: la charca en medio del claro
    // ------------------------------------------------------------------
    g.rect(POND_C0, EAST, POND_C1 - POND_C0 + 1, 3, tile::WATER);

    // ------------------------------------------------------------------
    // 6. Campamento de la Cosecha: el estanque de pesca
    // ------------------------------------------------------------------
    g.rect(343, EAST, 8, 4, tile::WATER);

    // ------------------------------------------------------------------
    // Casillas de temporada
    // ------------------------------------------------------------------
    // Flores: la escalera de la loma, la Gran Flor y la flor de la cometa
    for (c, r) in [(50, 75), (53, 72), (56, 69), (68, 63), (71, 60), (74, 57), (88, 63), (91, 60)] {
        slots(&mut g, FLOWER, c, c + 1, r, r);
    }
    // Copas: rama baja, puente de hojas, copas altas y rama baja del este
    slots(&mut g, CANOPY, 108, 112, 75, 75);
    slots(&mut g, CANOPY, 113, 151, 72, 72);
    slots(&mut g, CANOPY, 125, 138, 69, 69);
    slots(&mut g, CANOPY, 128, 135, 66, 66);
    slots(&mut g, CANOPY, 152, 155, 75, 75);
    // Montones de hojas en el fondo de la hondonada y en las repisas
    slots(&mut g, LEAF, 172, 174, 89, 89);
    slots(&mut g, LEAF, 188, 190, 89, 89);
    slots(&mut g, LEAF, 165, 167, 83, 83);
    slots(&mut g, LEAF, 195, 197, 83, 83);
    // Ventisqueros: rampa de nieve contra el acantilado y escalones de la isla
    slots(&mut g, DRIFT, 244, 246, 77, 78);
    slots(&mut g, DRIFT, 247, 249, 74, 78);
    slots(&mut g, DRIFT, 250, 252, 71, 78);
    slots(&mut g, DRIFT, 226, 227, 77, 78);
    slots(&mut g, DRIFT, 233, 234, 77, 78);
    // Charcas que se hielan: el lago (menos la isla) y la del claro
    for c in 209..=252 {
        if !(229..=231).contains(&c) {
            slots(&mut g, POND, c, c, G + 1, G + 1);
        }
    }
    slots(&mut g, POND, POND_C0, POND_C1, ARENA_FLOOR, ARENA_FLOOR);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(7, G, "BLOSSOM VILLAGE", tile::GRASS);
    g.shrine(318, EAST, "HARVEST CAMP", tile::GRASS);
    g.shrine(62, TER, "FLOWER TERRACES", tile::GRASS);
    g.shrine(158, G, "GREAT OAKS", tile::GRASS);
    g.shrine(181, 90, "AUTUMN HOLLOW", tile::GRASS);
    g.shrine(204, G, "MIRROR LAKE", tile::GRASS);
    g.shrine(259, EAST, "ELDER'S GLADE", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 325..=339 con aire libre encima
    g.brawl(
        "ORCHARD BRAWL",
        332,
        EAST,
        &[EnemyKind::Hedgehog, EnemyKind::Bumblebee, EnemyKind::Frostling, EnemyKind::Bat],
    );
    // Pasta en su claro, del lado este de la charca
    g.guardian(GuardianKind::ElderStag, "ELDER STAG", 296, ARENA_FLOOR, STAG_W, 8);
    if let Some(gd) = g.w.guardian.as_mut() {
        gd.h = STAG_H;
        gd.y = ARENA_FLOOR as f32 * TS - STAG_H;
        gd.home_y = gd.y;
    }

    // ------------------------------------------------------------------
    // 6 Semillas del Año (objetivos)
    // ------------------------------------------------------------------
    g.fragment(75, 55, "On top of the Great Bloom (only in spring)");
    g.fragment(131, 64, "In the crown of the tallest oak (only in summer)");
    g.fragment(77, 76, "In the rabbit burrow under the Flower Terraces");
    g.fragment(202, 82, "Inside the hollow log of Autumn Hollow");
    g.fragment(231, 72, "On the Ice Isle of Mirror Lake (climb it in winter)");
    g.fragment(242, 91, "Under the ledge at the bottom of Mirror Lake");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "KEEPER WILLOW",
        22,
        G,
        &[
            "Welcome to Season Grove, traveler! Here the year turns when you ask it to.",
            "Press X for the next season and Y for the previous one: spring, summer, autumn and winter.",
            "In spring the buds open into flowers you can climb. In summer the oak crowns grow thick enough to walk on.",
            "In autumn the leaves pile up: jump on a pile and it throws you sky high. In winter the ponds freeze over.",
            "The Elder Stag charges through its glade. Nothing stops it... unless the ground is slippery.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "TRADER HAZEL",
        33,
        G,
        &["Gear for every season! ▲ to buy."],
        &[
            (ShopKind::TreasureMap, 25),
            (ShopKind::BlockPack, 20),
            (ShopKind::DashTurbo, 70),
            (ShopKind::HeartContainer, 55),
            (ShopKind::OrbMagnet, 40),
        ],
    );
    g.npc(
        NpcKind::Kid,
        "LITTLE FERN",
        39,
        G,
        &[
            "The Great Bloom only opens in spring. From the top you can see the whole grove!",
            "Hedgehogs roll into spiky balls in autumn. Don't stomp them then!",
            "In winter the bumblebees sleep on the ground and the frostlings throw snowballs.",
            "Mirror Lake freezes in winter. My big brother skates on it all day!",
        ],
        &[],
    );
    g.quest(
        2,
        "THE RUNAWAY KITE",
        92,
        58,
        "LITTLE FERN: The wind took my kite up to the flower terraces! Can you get it back for me?",
        "LITTLE FERN: It got stuck on a flower high above the terraces. Those only open in spring!",
        "LITTLE FERN: My kite! I'll fly it every season now. Thank you!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 3, G);
    g.decor(DecorKind::HouseA, 13, G);
    g.decor(DecorKind::Scarecrow, 18, G);
    g.decor(DecorKind::Lamp, 27, G);
    g.decor(DecorKind::BigTree, 30, G);
    g.decor(DecorKind::Birdhouse, 36, G);
    g.decor(DecorKind::Flowers, 44, G);
    g.decor(DecorKind::Bush, 85, TER);
    g.decor(DecorKind::Flowers, 96, TER);
    g.decor(DecorKind::Bush, 162, G);
    g.decor(DecorKind::Fence, 206, G);
    g.decor(DecorKind::BigTree, 264, EAST);
    g.decor(DecorKind::BigTree, 309, EAST);
    g.decor(DecorKind::Scarecrow, 314, EAST);
    g.decor(DecorKind::Lamp, 323, EAST);
    g.decor(DecorKind::Birdhouse, 339, EAST);
    g.decor(DecorKind::HouseB, 355, EAST);

    // 2 Desafíos de anillos
    g.trial(
        "BLOSSOM DASH",
        3,
        G,
        &[(8, 74), (13, 73), (18, 74), (23, 72), (28, 73), (33, 74)],
        20,
    );
    g.trial(
        "CANOPY RUN",
        106,
        G,
        &[(114, 70), (120, 70), (126, 70), (132, 70), (138, 70), (144, 70)],
        20,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 133, 71, 0);
    g.pickup(PickupKind::Relic, 197, 82, 0);
    g.pickup(PickupKind::Relic, 240, 92, 0);
    g.pickup(PickupKind::Relic, 346, 68, 0);

    g.chest(37, G, ChestLoot::Orbs(15), false);
    g.chest(95, TER, ChestLoot::Orbs(20), false);
    g.chest(186, 90, ChestLoot::Orbs(20), false);
    g.chest(208, G, ChestLoot::Orbs(20), false);
    g.chest(229, 74, ChestLoot::Orbs(25), false);
    g.chest(200, 84, ChestLoot::HeartContainer, false);
    g.chest(356, EAST, ChestLoot::Orbs(25), false);
    g.chest(74, G, ChestLoot::Orbs(30), true);
    g.chest(247, 94, ChestLoot::Orbs(30), true);

    g.orb_arc(44, 76, 10, 2.0);
    g.orbs(50, 73, 2, 1, 0);
    g.orbs(53, 70, 2, 1, 0);
    g.orbs(56, 67, 2, 1, 0);
    g.orbs(64, 64, 20, 1, 0);
    g.orbs(68, 61, 2, 1, 0);
    g.orbs(71, 58, 2, 1, 0);
    g.orbs(60, 76, 6, 1, 0);
    g.orbs(108, 73, 5, 1, 0);
    g.orb_arc(113, 70, 12, 1.0);
    g.orbs(139, 70, 12, 1, 0);
    g.orbs(126, 67, 12, 1, 0);
    g.orbs(168, 88, 18, 1, 0);
    g.orbs(173, 82, 3, 0, -2);
    g.orbs(212, 77, 16, 1, 0);
    g.orbs(214, 84, 12, 1, 0);
    g.orbs(236, 86, 10, 1, 0);
    g.orbs(245, 75, 2, 1, -1);
    g.orbs(254, 68, 10, 1, 0);
    g.orb_arc(306, 68, 40, 3.0);

    for (c, r) in [(30, 70), (75, 74), (131, 70), (190, 86), (236, 84), (276, 66)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 76), (64, 64), (158, 76), (183, 88), (204, 76), (259, 68)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(24, 76), (160, 76), (320, 68)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(341, EAST, 1);
    g.fishing_spot(352, EAST, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables; el primer dorado es un erizo)
    // ------------------------------------------------------------------
    for (c, r) in [(52, G), (92, TER), (110, G), (176, 90), (312, EAST)] {
        g.enemy(EnemyKind::Hedgehog, c, r, 1.0);
    }
    for (c, r) in [(46, 74), (82, 62), (122, 69), (146, 69), (186, 84), (226, 76)] {
        g.enemy(EnemyKind::Bumblebee, c, r, -1.0);
    }
    for (c, r) in [(154, G), (192, 90), (207, G), (322, EAST), (354, EAST)] {
        g.enemy(EnemyKind::Frostling, c, r, -1.0);
    }

    g.finish(0)
}
