// ============================================================================
// R-17 FERIA DE FUEGOS (360 x 100): una feria nocturna de pólvora y lona.
// La Aldea de la Feria, el Callejón de las Mechas (con su Puente de Mecha y la
// Jaula de Pólvora), el Cañón Humano, el Almacén de Pólvora (con el Polvorín
// Secreto en el techo), La Noria, el Túnel del Feriante, la Carpa Mayor, el
// Lago de las Luces, la Pista de los Petardos y la Arena del Fénix.
//  - X lanza una CHISPA: enciende mechas y revienta cajas de pólvora.
//  - Y lanza un COHETE: abre una palmera de brasas que sirven de plataforma.
//  - El fuego corre por las mechas; si llega a un mortero, dispara.
// ============================================================================

use super::Gen;
use crate::sim::fireworks::{ARENA_FLOOR, PERCH_COLS, PERCH_ROW};
use crate::types::*;

const COLS: usize = 360;
const ROWS: usize = 100;
const GROUND: i32 = ARENA_FLOOR;

/// Mecha horizontal de c0 a c1 (incluidos) en la fila r
fn fuse_h(g: &mut Gen, c0: i32, c1: i32, r: i32) {
    for c in c0..=c1 {
        g.set(c, r, tile::FUSE);
    }
}

/// Mecha vertical de r0 a r1 (incluidas) en la columna c
fn fuse_v(g: &mut Gen, c: i32, r0: i32, r1: i32) {
    for r in r0..=r1 {
        g.set(c, r, tile::FUSE);
    }
}

pub fn build() -> RealmWorld {
    let mut g = Gen::new(RealmId::Fireworks, COLS, ROWS, 1_717_171);
    g.w.hint =
        "Aldea de la Feria • X lanza una CHISPA que enciende mechas • Y lanza un COHETE que deja brasas para subir"
            .to_string();

    // Pasto, tierra, piedra y marco de roca madre
    let w = COLS as i32 - 2;
    g.rect(1, GROUND, w, 1, tile::GRASS);
    g.rect(1, GROUND + 1, w, 4, tile::DIRT);
    g.rect(1, 85, w, ROWS as i32 - 86, tile::STONE);
    g.frame();

    // ------------------------------------------------------------------
    // 1. Callejón de las Mechas: un Puente de Mecha sobre un foso de púas.
    //    Bajo el puente cuelga la Jaula de Pólvora: si el puente arde, el
    //    fuego la revienta y deja ver lo que guarda.
    // ------------------------------------------------------------------
    g.rect(54, GROUND, 15, 4, tile::AIR);
    g.rect(54, GROUND + 4, 15, 1, tile::SPIKES);
    fuse_h(&mut g, 54, 68, GROUND);
    // Jaula: techo y paredes de pólvora, piso de piedra
    g.rect(59, 81, 5, 1, tile::POWDER);
    g.set(59, 82, tile::POWDER);
    g.set(63, 82, tile::POWDER);
    g.rect(59, 83, 5, 1, tile::STONE);
    g.rect(59, 84, 5, 1, tile::STONE);
    g.secret(60, 82, 3, 1);

    // ------------------------------------------------------------------
    // 2. Cañón Humano: una mecha larga corre por el suelo hasta un mortero.
    //    Si estás parado encima cuando dispara, vuelas hasta el Mirador.
    // ------------------------------------------------------------------
    fuse_h(&mut g, 74, 83, GROUND - 1);
    g.set(84, GROUND - 1, tile::MORTAR);
    g.rect(82, 70, 9, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 3. Almacén de Pólvora: una puerta y un tabique de cajas que estallan en
    //    cadena. En la sala del fondo, un mortero bajo un techo de pólvora: un
    //    cohete alto (▲ + Y) abre el techo y el mortero te sube al Polvorín.
    // ------------------------------------------------------------------
    g.rect(100, 70, 35, 1, tile::TENT);
    g.rect(100, 70, 1, 10, tile::TENT);
    g.rect(134, 70, 1, 10, tile::TENT);
    g.rect(100, 77, 1, 3, tile::POWDER);
    // Pilas de cajas en la primera sala
    g.rect(104, 77, 2, 3, tile::POWDER);
    g.rect(107, 78, 2, 2, tile::POWDER);
    // Tabique de cajas entre las salas
    g.rect(112, 71, 1, 9, tile::POWDER);
    // Sala del mortero
    fuse_h(&mut g, 116, 127, GROUND - 1);
    g.set(128, GROUND - 1, tile::MORTAR);
    g.rect(127, 70, 3, 1, tile::POWDER);
    // Polvorín Secreto, sobre el techo
    g.rect(121, 63, 14, 1, tile::TENT);
    g.rect(121, 63, 1, 7, tile::TENT);
    g.rect(134, 63, 1, 7, tile::TENT);
    g.secret(122, 64, 12, 6);

    // ------------------------------------------------------------------
    // 4. La Noria: góndolas de madera en círculo alrededor del eje. La más
    //    baja queda a 6 casillas del suelo: se sube con las brasas de los
    //    cohetes (Y), de góndola en góndola, hasta la cima.
    // ------------------------------------------------------------------
    let (ax, ay) = (161, 62);
    for k in 0..8 {
        let ang = k as f32 * std::f32::consts::FRAC_PI_4;
        let c = ax + (ang.cos() * 12.0).round() as i32;
        let r = ay + (ang.sin() * 12.0).round() as i32;
        g.rect(c - 1, r, 3, 1, tile::PLANK);
    }
    g.rect(ax - 1, ay - 1, 2, 2, tile::TENT);

    // ------------------------------------------------------------------
    // 5. Túnel del Feriante: un tapón de pólvora en el suelo. Una chispa lo
    //    revienta y se baja al túnel; una enredadera ayuda a salir.
    // ------------------------------------------------------------------
    g.rect(180, GROUND, 2, 2, tile::POWDER);
    g.rect(168, 82, 19, 3, tile::AIR);
    g.rect(168, 85, 19, 1, tile::STONE);
    for r in 81..85 {
        g.set(182, r, tile::VINE);
    }
    g.secret(168, 82, 19, 3);

    // ------------------------------------------------------------------
    // 6. Carpa Mayor: una carpa de lona con techo a dos aguas. Dentro, dos
    //    morteros en cadena: el del suelo te sube al trapecio y el del
    //    trapecio, a la cima de la carpa.
    // ------------------------------------------------------------------
    for c in 190..=230 {
        let roof = 58 + (c - 210_i32).abs() / 2;
        g.set(c, roof, tile::TENT);
        g.set(c, roof + 1, tile::TENT);
    }
    g.rect(190, 68, 1, 9, tile::TENT);
    g.rect(230, 68, 1, 9, tile::TENT);
    fuse_h(&mut g, 196, 203, GROUND - 1);
    g.set(204, GROUND - 1, tile::MORTAR);
    g.rect(200, 70, 9, 1, tile::PLANK);
    fuse_h(&mut g, 201, 206, 69);
    g.set(207, 69, tile::MORTAR);
    g.rect(206, 62, 6, 1, tile::PLANK);

    // ------------------------------------------------------------------
    // 7. Lago de las Luces
    // ------------------------------------------------------------------
    g.rect(242, GROUND, 17, 5, tile::WATER);

    // ------------------------------------------------------------------
    // 8. Arena del Fénix: tres torres de lona con un mortero arriba; una mecha
    //    sube por el costado derecho de cada una. Muro de lona al fondo.
    // ------------------------------------------------------------------
    for &pc in PERCH_COLS.iter() {
        g.rect(pc, PERCH_ROW + 1, 1, GROUND - PERCH_ROW - 1, tile::TENT);
        g.set(pc, PERCH_ROW, tile::MORTAR);
        fuse_h(&mut g, pc + 1, pc + 4, GROUND - 1);
        fuse_v(&mut g, pc + 1, PERCH_ROW, GROUND - 2);
        g.w.phoenix_perches.push((pc, PERCH_ROW));
    }
    g.rect(350, 58, 9, 22, tile::TENT);

    g.compute_surface();

    // ------------------------------------------------------------------
    // Santuarios, portal, Desafío de Combate y guardián
    // ------------------------------------------------------------------
    g.shrine(7, GROUND, "ALDEA DE LA FERIA", tile::GRASS);
    g.shrine(291, GROUND, "ARENA DEL FÉNIX", tile::GRASS);
    g.shrine(48, GROUND, "CALLEJÓN DE LAS MECHAS", tile::GRASS);
    g.shrine(95, GROUND, "ALMACÉN DE PÓLVORA", tile::GRASS);
    g.shrine(141, GROUND, "LA NORIA", tile::GRASS);
    g.shrine(186, GROUND, "CARPA MAYOR", tile::GRASS);
    g.shrine(236, GROUND, "LAGO DE LAS LUCES", tile::GRASS);
    g.portal_at_shrine(1);
    // Desafío de Combate: suelo firme en 267..=281 con aire libre encima
    g.brawl(
        "PISTA DE LOS PETARDOS",
        274,
        GROUND,
        &[EnemyKind::Firecracker, EnemyKind::SparkSprite, EnemyKind::Pinwheel, EnemyKind::Bat],
    );
    // Duerme en el suelo, entre la primera y la segunda torre (el gong queda
    // a su izquierda, lejos de las mechas); al despertar vuela a posarse sobre
    // el mortero más cercano
    g.guardian(GuardianKind::PowderPhoenix, "FÉNIX DE PÓLVORA", PERCH_COLS[0] + 10, GROUND, 48.0, 8);
    g.w.phoenix_perch = 1;

    // ------------------------------------------------------------------
    // 6 Estrellas de Feria (objetivos)
    // ------------------------------------------------------------------
    g.fragment(62, 82, "En la Jaula de Pólvora, bajo el Puente de Mecha");
    g.fragment(88, 69, "En el Mirador, sobre el Cañón Humano");
    g.fragment(131, 68, "En el Polvorín Secreto, sobre el Almacén de Pólvora");
    g.fragment(ax, ay - 13, "En la góndola más alta de La Noria");
    g.fragment(170, 83, "En el Túnel del Feriante, bajo el suelo");
    g.fragment(209, 61, "En el trapecio alto de la Carpa Mayor");
    g.w.fragments_needed = 6;

    // ------------------------------------------------------------------
    // Habitantes, misión, tienda y desafíos de anillos
    // ------------------------------------------------------------------
    g.npc(
        NpcKind::Elder,
        "PIROTÉCNICA CENTELLA",
        20,
        GROUND,
        &[
            "¡Bienvenido a la Feria de Fuegos, viajero! Esta noche todo arde... con cuidado.",
            "X lanza una chispa. Con ▲ la lanzas alto y con ▼ hacia el suelo. Enciende las mechas y revienta la pólvora.",
            "El fuego corre por la mecha. ¡Corre más que él si estás encima! Las mechas se reponen solas.",
            "Si el fuego llega a un mortero, dispara. Párate encima y vuela como una bala de cañón.",
            "Y lanza un cohete: su palmera deja brasas que puedes pisar un momento. Con ▲ + Y vuela mucho más alto.",
            "El Fénix de Pólvora se posa sobre los morteros de su arena. Ningún golpe lo toca... salvo un disparo de mortero.",
        ],
        &[],
    );
    g.npc(
        NpcKind::Merchant,
        "FERIANTE CONFETI",
        26,
        GROUND,
        &["¡Pasen y vean! Todo lo que necesita un artificiero. ▲ para comprar."],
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
        "CHISPITA",
        32,
        GROUND,
        &[
            "¡Las cajas de pólvora explotan en cadena! Una chispa en una y revientan todas las vecinas.",
            "Bajo el Puente de Mecha hay una jaula de pólvora. Si el puente se quemara... ¡bum!",
            "Entre La Noria y la Carpa hay un tapón de pólvora en el suelo. Lánzale una chispa hacia abajo (▼ + X).",
            "Las Chispas Bailarinas encienden las mechas que tocan. ¡Ojo cuando cruces un puente!",
        ],
        &[],
    );
    g.quest(
        2,
        "LA BENGALA DORADA",
        ax + 8,
        ay + 7,
        "CHISPITA: ¡Mi bengala dorada se quedó en una góndola de La Noria! ¿Me la traes?",
        "CHISPITA: Está en una góndola de La Noria. Sube con las brasas de tus cohetes (Y).",
        "CHISPITA: ¡Mi bengala! Esta noche la enciendo en la Carpa Mayor. ¡Gracias!",
    );

    // Decoración del mundo (>= 12)
    g.decor(DecorKind::Sign, 4, GROUND);
    g.decor(DecorKind::Tent, 14, GROUND);
    g.decor(DecorKind::FairStall, 24, GROUND);
    g.decor(DecorKind::Carousel, 38, GROUND);
    g.decor(DecorKind::RocketRack, 44, GROUND);
    g.decor(DecorKind::Lamp, 71, GROUND);
    g.decor(DecorKind::RocketRack, 90, GROUND);
    g.decor(DecorKind::Barrel, 102, GROUND);
    g.decor(DecorKind::FairStall, 148, GROUND);
    g.decor(DecorKind::Lamp, 176, GROUND);
    g.decor(DecorKind::Carousel, 218, GROUND);
    g.decor(DecorKind::Lamp, 233, GROUND);
    g.decor(DecorKind::FairStall, 263, GROUND);
    g.decor(DecorKind::RocketRack, 286, GROUND);
    g.decor(DecorKind::Flowers, 345, GROUND);

    // 2 Desafíos de anillos
    g.trial(
        "CARRERA DE LA FERIA",
        3,
        GROUND,
        &[(8, 76), (14, 75), (20, 76), (26, 74), (32, 75), (40, 76)],
        20,
    );
    g.trial(
        "VUELO SOBRE EL LAGO",
        262,
        GROUND,
        &[(259, 76), (255, 77), (251, 76), (247, 77), (243, 76), (239, 75)],
        22,
    );

    // ------------------------------------------------------------------
    // Reliquias, cofres, orbes, bloques y pesca
    // ------------------------------------------------------------------
    g.pickup(PickupKind::Relic, 130, 74, 0);
    g.pickup(PickupKind::Relic, ax - 12, ay - 1, 0);
    g.pickup(PickupKind::Relic, 227, 72, 0);
    g.pickup(PickupKind::Relic, 184, 83, 0);

    g.chest(38, GROUND, ChestLoot::Orbs(15), false);
    g.chest(72, GROUND, ChestLoot::Orbs(20), false);
    g.chest(85, 70, ChestLoot::Orbs(20), false);
    g.chest(109, GROUND, ChestLoot::Orbs(20), false);
    g.chest(196, GROUND, ChestLoot::Orbs(20), false);
    g.chest(226, GROUND, ChestLoot::HeartContainer, false);
    g.chest(266, GROUND, ChestLoot::Orbs(25), false);
    g.chest(124, 70, ChestLoot::Orbs(30), true);
    g.chest(175, 85, ChestLoot::Orbs(30), true);
    g.chest(60, 83, ChestLoot::Orbs(30), true);

    g.orb_arc(20, 78, 10, 4.0);
    g.orbs(55, 77, 13, 1, 0);
    g.orbs(76, 77, 6, 1, 0);
    g.orbs(84, 72, 6, 1, 0);
    g.orbs(101, 76, 3, 0, -1);
    g.orbs(114, 76, 8, 1, 0);
    g.orbs(124, 67, 6, 1, 0);
    g.orbs(ax - 2, ay + 10, 5, 1, 0);
    g.orbs(170, 84, 5, 2, 0);
    g.orbs(194, 76, 8, 1, 0);
    g.orbs(201, 68, 5, 1, 0);
    g.orbs(243, 78, 7, 2, 0);
    g.orb_arc(264, 78, 8, 3.0);
    g.orb_arc(298, 78, 30, 4.0);

    for (c, r) in [(30, 74), (66, 77), (118, 74), (ax + 12, ay - 1), (214, 66), (276, 74)] {
        g.pickup(PickupKind::BigOrb, c, r, 0);
    }
    for (c, r) in [(12, 79), (92, 79), (178, 79), (270, 79), (343, 79)] {
        g.pickup(PickupKind::Heart, c, r, 420);
    }
    for (c, r) in [(34, 79), (138, 79), (284, 79)] {
        g.pickup(PickupKind::BlockCrate, c, r, 900);
    }
    g.fishing_spot(240, GROUND, 1);
    g.fishing_spot(260, GROUND, -1);
    g.w.player.blocks = 10;

    // ------------------------------------------------------------------
    // Enemigos (todos derrotables; el primer dorado es un petardito, que se
    // pisa como cualquiera)
    // ------------------------------------------------------------------
    for (c, r) in [(64, GROUND), (110, GROUND), (208, GROUND), (225, GROUND), (268, GROUND), (284, GROUND)] {
        g.enemy(EnemyKind::Firecracker, c, r, -1.0);
    }
    for (c, r) in [(58, 76), (92, 74), (150, 72), (176, 73), (215, 71), (251, 75)] {
        g.enemy(EnemyKind::SparkSprite, c, r, 1.0);
    }
    for (c, r) in [(90, GROUND), (155, GROUND), (170, GROUND), (212, GROUND), (234, GROUND), (280, GROUND)] {
        g.enemy(EnemyKind::Pinwheel, c, r, -1.0);
    }
    g.bat(172, 84);

    g.finish(0)
}
