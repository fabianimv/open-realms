use std::collections::VecDeque;
use std::ffi::CStr;

use crate::gen::build_realm_world;
use crate::types::*;
use crate::*;

fn input(bits: u32) -> RealmInput {
    RealmInput::from_bits(bits)
}

const L: u32 = 1;
const R: u32 = 2;
const UP: u32 = 4;
const DOWN: u32 = 8;
const A: u32 = 16;
const B: u32 = 32;
const X: u32 = 64;
const Y: u32 = 128;

fn run(w: &mut RealmWorld, bits: u32, frames: usize) -> Vec<RealmEvent> {
    let mut all = Vec::new();
    for _ in 0..frames {
        all.extend(w.step(input(bits), 640.0, 360.0));
    }
    all
}

fn has_sfx(evs: &[RealmEvent], id: &str) -> bool {
    evs.iter()
        .any(|e| matches!(e, RealmEvent::Sfx(s) if *s == id))
}

fn place_on(w: &mut RealmWorld, x: f32, foot_y: f32) {
    w.player.x = x - w.player.w * 0.5;
    w.player.y = foot_y - w.player.h;
    w.player.vx = 0.0;
    w.player.vy = 0.0;
}

#[test]
fn ffi_lifecycle_and_valid_json_for_all_realms() {
    let ver = unsafe { CStr::from_ptr(plomero_engine_version()).to_str().unwrap() };
    assert!(ver.starts_with("plomero-reinos-rust 3"));
    for lvl in 0..3 {
        let h = plomero_realm_create(lvl);
        let p = plomero_realm_snapshot(h);
        let snap = unsafe { CStr::from_ptr(p).to_str().unwrap().to_string() };
        plomero_string_free(p);
        let v: serde_json::Value = serde_json::from_str(&snap).expect("snapshot JSON válido");
        let cols = v["cols"].as_u64().unwrap() as usize;
        let rows = v["rows"].as_u64().unwrap() as usize;
        assert_eq!(v["tiles"].as_str().unwrap().len(), cols * rows);
        assert!(v["npcs"].as_array().unwrap().len() >= 3);
        assert!(v["trials"].as_array().unwrap().len() == 2);
        assert!(v["chests"].as_array().unwrap().len() >= 6);

        let mut last = String::new();
        for f in 0..120 {
            let bits = if f % 40 < 20 { R | B } else { L | A };
            let p = plomero_realm_step(h, bits, 640.0, 360.0);
            last = unsafe { CStr::from_ptr(p).to_str().unwrap().to_string() };
            plomero_string_free(p);
            let _: serde_json::Value = serde_json::from_str(&last).expect("step JSON válido");
        }
        let v: serde_json::Value = serde_json::from_str(&last).unwrap();
        assert_eq!(v["frame"].as_u64(), Some(120));
        assert!(v["guardian"].is_object());
        assert!(v["music"].as_str().is_some());
        plomero_realm_destroy(h);
    }
}

#[test]
fn js_api_out_buffer() {
    let h = pe_create(1);
    let n = pe_snapshot(h);
    assert_eq!(n, pe_out_len());
    assert!(pe_out_ptr() != 0);
    let n2 = pe_step(h, 0, 640.0, 360.0);
    assert!(n2 > 100);
    assert_eq!(pe_teleport(h, 99), 0);
    pe_destroy(h);
}

#[test]
fn json_numbers_are_formatted_correctly() {
    let mut j = json::Json::with_capacity(64);
    j.f1(-0.34);
    j.ch(' ');
    j.f1(12.25);
    j.ch(' ');
    j.f1(-15.0);
    j.ch(' ');
    j.int(-1234567);
    j.ch(' ');
    j.f1(0.04);
    assert_eq!(j.s, "-0.3 12.3 -15 -1234567 0");
}

#[test]
fn fuzz_inputs_never_panic_and_stay_in_bounds() {
    for lvl in 0..3 {
        let mut w = build_realm_world(lvl);
        let mut seed = 12345u32 + lvl as u32;
        for f in 0..6000 {
            seed = seed.wrapping_mul(1_103_515_245).wrapping_add(12345);
            let bits = if f % 90 < 45 {
                (seed >> 8) & 0xFF
            } else {
                R | (seed >> 12) & (A | B | X)
            };
            let evs = w.step(input(bits), 640.0, 360.0);
            let _ = w.to_step_json(&evs, 640.0, 360.0);
            assert!(w.player.x.is_finite() && w.player.y.is_finite());
            if f % 1500 == 0 {
                // Teletransporta a cada santuario para explorar más mapa
                let n = w.shrines.len();
                w.shrines[f / 1500 % n].active = true;
                w.teleport_to_shrine(f / 1500 % n);
            }
        }
        assert!(w.explored_pct() > 0);
    }
}

/// Inundación de celdas transitables desde el punto de inicio.
fn reachable(w: &RealmWorld) -> Vec<bool> {
    let passable = |t: u8| -> bool {
        if t == tile::INK_SEA || t == tile::BEDROCK {
            return false;
        }
        if !is_solid(t) || t == tile::CRACKED {
            return true;
        }
        w.realm == RealmId::Roots && tile_hardness(t, true) < i32::MAX
    };
    let mut seen = vec![false; w.cols * w.rows];
    let sc = (w.pcx() / TS) as i32;
    let sr = (w.pcy() / TS) as i32;
    let mut q = VecDeque::new();
    q.push_back((sc, sr));
    seen[sr as usize * w.cols + sc as usize] = true;
    while let Some((c, r)) = q.pop_front() {
        for (dc, dr) in [(1, 0), (-1, 0), (0, 1), (0, -1)] {
            let (nc, nr) = (c + dc, r + dr);
            if nc < 0 || nr < 0 || nc >= w.cols as i32 || nr >= w.rows as i32 {
                continue;
            }
            let i = nr as usize * w.cols + nc as usize;
            if !seen[i] && passable(w.tiles[i]) {
                seen[i] = true;
                q.push_back((nc, nr));
            }
        }
    }
    seen
}

#[test]
fn every_objective_and_treasure_is_reachable_and_not_buried() {
    for lvl in 0..3 {
        let w = build_realm_world(lvl);
        let seen = reachable(&w);
        let ok = |x: f32, y: f32| -> bool {
            let c = (x / TS) as i32;
            let r = (y / TS) as i32;
            if c < 0 || r < 0 || c >= w.cols as i32 || r >= w.rows as i32 {
                return false;
            }
            let i = r as usize * w.cols + c as usize;
            seen[i] && !is_solid(w.tiles[i])
        };
        let realm = w.realm.as_str();
        for f in &w.fragments {
            assert!(ok(f.x, f.y), "{realm}: fragmento '{}' inalcanzable", f.hint);
        }
        for b in &w.beacons {
            assert!(
                ok(b.x, b.y - 16.0),
                "{realm}: faro inalcanzable en {},{}",
                b.x / TS,
                b.y / TS
            );
        }
        for s in &w.shrines {
            assert!(
                ok(s.x, s.y - 16.0),
                "{realm}: santuario {} inalcanzable",
                s.name
            );
            let c = (s.x / TS) as i32;
            let r = (s.y / TS) as i32;
            assert!(
                is_solid(w.tile_at(c, r)),
                "{realm}: santuario {} sin suelo",
                s.name
            );
        }
        for c in &w.chests {
            assert!(
                ok(c.x, c.y - 16.0),
                "{realm}: cofre inalcanzable en {},{}",
                c.x / TS,
                c.y / TS
            );
        }
        for p in &w.pickups {
            if matches!(
                p.kind,
                PickupKind::Relic
                    | PickupKind::BigOrb
                    | PickupKind::QuestItem
                    | PickupKind::BlockCrate
            ) || p.kind.is_upgrade()
            {
                assert!(
                    ok(p.x, p.y),
                    "{realm}: {} inalcanzable en {},{}",
                    p.kind.as_str(),
                    p.x / TS,
                    p.y / TS
                );
            }
        }
        for t in &w.trials {
            assert!(
                ok(t.x, t.y - 16.0),
                "{realm}: tótem {} inalcanzable",
                t.name
            );
            for (i, &(rx, ry)) in t.rings.iter().enumerate() {
                assert!(
                    ok(rx, ry),
                    "{realm}: anillo {} de {} inalcanzable",
                    i,
                    t.name
                );
            }
        }
        for n in &w.npcs {
            assert!(ok(n.x, n.y - 16.0), "{realm}: NPC {} enterrado", n.name);
        }
        assert!(w.relics_total >= 5, "{realm}: al menos 5 reliquias");
        assert_eq!(
            w.fragments.len() + w.beacons.len(),
            w.fragments_needed as usize
        );
        assert!(w.secrets.len() >= 3, "{realm}: al menos 3 secretos");
    }
}

#[test]
fn spawn_lands_on_ground_in_every_realm() {
    for lvl in 0..3 {
        let mut w = build_realm_world(lvl);
        run(&mut w, 0, 60);
        assert!(w.player.on_ground, "{} no aterriza", w.realm.as_str());
        assert!(w.player.hp == w.player.max_hp);
    }
}

#[test]
fn roots_drill_seed_dash_slam_cracked_and_secret() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 40);
    let pc = (w.pcx() / TS) as i32;
    let pr = ((w.player.y + w.player.h + 2.0) / TS) as i32;
    w.tiles[pr as usize * w.cols + pc as usize] = tile::DIRT;
    run(&mut w, DOWN | X, 30);
    assert_eq!(
        w.tile_at(pc, pr),
        tile::AIR,
        "el taladro excava hacia abajo"
    );

    let mut w = build_realm_world(0);
    run(&mut w, 0, 40);
    let seeds = w.player.seeds;
    run(&mut w, Y, 1);
    assert_eq!(w.player.seeds, seeds - 1, "plantar gasta una semilla");
    assert!(w.player.climbing);

    let mut w = build_realm_world(0);
    run(&mut w, 0, 40);
    run(&mut w, R | B, 1);
    assert!(w.player.dash_timer > 0, "dash con B");

    // Pisotón sobre el pozo agrietado de la aldea abre la sala secreta
    let mut w = build_realm_world(0);
    run(&mut w, 0, 10);
    place_on(&mut w, 76.0 * TS, 40.0 * TS);
    w.player.vy = 1.0;
    w.player.on_ground = false;
    run(&mut w, DOWN, 3);
    let evs = run(&mut w, DOWN, 40);
    assert_eq!(
        w.tile_at(75, 47),
        tile::AIR,
        "el pisotón rompe el suelo agrietado"
    );
    let evs2 = run(&mut w, 0, 60);
    assert!(has_sfx(&evs, "crumble"));
    assert!(
        w.secrets_found >= 1 || has_sfx(&evs2, "secret"),
        "descubre la sala secreta"
    );
}

#[test]
fn chest_merchant_npc_and_trial() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 30);
    // Cofre del hongo gigante
    let ch = w.chests[0].clone();
    place_on(&mut w, ch.x, ch.y);
    let evs = run(&mut w, 0, 2);
    assert!(w.chests[0].opened && has_sfx(&evs, "chest"));
    assert!(w.orbs >= 15);

    // Comprar en la tienda del Búho
    let mi = w
        .npcs
        .iter()
        .position(|n| n.kind == NpcKind::Merchant)
        .unwrap();
    let (mx, my) = (w.npcs[mi].x, w.npcs[mi].y);
    place_on(&mut w, mx + 10.0, my);
    w.orbs = 200;
    run(&mut w, 0, 2);
    assert_eq!(w.talk_npc, mi as i32);
    let evs = run(&mut w, UP, 1);
    assert!(has_sfx(&evs, "buy"));
    assert!(w.upgrades.treasure_map);
    assert!(w.orbs < 200);

    // Charla con el abuelo: ▲ avanza la línea
    let ei = w
        .npcs
        .iter()
        .position(|n| n.kind == NpcKind::Elder)
        .unwrap();
    let (ex, ey) = (w.npcs[ei].x, w.npcs[ei].y);
    place_on(&mut w, ex, ey);
    run(&mut w, 0, 2);
    run(&mut w, UP, 1);
    assert_eq!(w.npcs[ei].line, 1);

    // Desafío: tocar el tótem inicia; recolectar anillos lo completa
    let t = w.trials[0].clone();
    place_on(&mut w, t.x, t.y);
    run(&mut w, 0, 2);
    assert_eq!(w.trials[0].state, TrialState::Running);
    let relics = w.relics_collected;
    for &(rx, ry) in &t.rings {
        w.player.x = rx - w.player.w * 0.5;
        w.player.y = ry - w.player.h * 0.5;
        w.player.vy = 0.0;
        w.step(input(0), 640.0, 360.0);
    }
    assert_eq!(w.trials[0].state, TrialState::Done);
    assert_eq!(w.relics_collected, relics + 1);
}

#[test]
fn trial_times_out() {
    let mut w = build_realm_world(1);
    run(&mut w, 0, 30);
    let t = w.trials[0].clone();
    place_on(&mut w, t.x, t.y);
    run(&mut w, 0, 2);
    assert_eq!(w.trials[0].state, TrialState::Running);
    run(&mut w, L, t.time_limit as usize + 5);
    assert_eq!(w.trials[0].state, TrialState::Idle);
    assert!(w.active_trial.is_none());
}

#[test]
fn guardian_wakes_and_portal_clears_realm() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 20);
    for f in &mut w.fragments {
        f.taken = true;
    }
    w.fragments[0].taken = false;
    let (fx, fy) = (w.fragments[0].x, w.fragments[0].y);
    w.player.x = fx - 10.0;
    w.player.y = fy - 14.0;
    run(&mut w, 0, 1);
    assert!(w.guardian.as_ref().unwrap().active, "el Topo Rey despierta");
    run(&mut w, 0, 2);
    assert_eq!(w.music, "boss");

    let g = w.guardian.as_mut().unwrap();
    g.hp = 1;
    let (gx, gy) = (g.x, g.y);
    w.player.dash_timer = 0;
    w.player.x = gx + 10.0;
    w.player.y = gy - w.player.h - 2.0;
    w.player.vy = 6.0;
    w.player.invuln = 30;
    run(&mut w, 0, 1);
    assert!(
        w.guardian.as_ref().unwrap().defeated,
        "pisotón derrota al guardián"
    );
    assert!(w.portal_open);

    let (portal_x, portal_y) = (w.portal_x, w.portal_y);
    place_on(&mut w, portal_x, portal_y);
    let evs = run(&mut w, 0, 2);
    assert!(w.cleared);
    assert!(evs.iter().any(|e| matches!(e, RealmEvent::Cleared { .. })));
}

#[test]
fn ink_paint_lights_beacon_and_bounces() {
    let mut w = build_realm_world(1);
    run(&mut w, 0, 30);
    let b = w.beacons[0].clone();
    assert_eq!(b.color, paint::BLUE);
    place_on(&mut w, b.x - 90.0, b.y);
    w.player.facing = 1.0;
    run(&mut w, X, 1);
    run(&mut w, 0, 30);
    assert!(w.beacons[0].lit, "la tinta azul enciende el faro azul");

    // Pintura azul tutorial en la isla 2 hace rebotar
    let mut w = build_realm_world(1);
    run(&mut w, 0, 10);
    place_on(&mut w, 84.0 * TS + 16.0, 50.0 * TS);
    w.player.on_ground = false;
    let evs = run(&mut w, 0, 40);
    assert!(has_sfx(&evs, "spring"), "rebote en tinta azul");
}

#[test]
fn magnet_polarity_flip_and_launch() {
    let mut w = build_realm_world(2);
    run(&mut w, 0, 30);
    let pol = w.player.polarity;
    run(&mut w, Y, 1);
    assert_eq!(w.player.polarity, -pol);
    // Sobre el riel magnético rojo/azul: invertir al color igual lanza
    run(&mut w, 0, 12);
    place_on(&mut w, 76.0 * TS + 16.0, 36.0 * TS);
    w.player.polarity = -1;
    run(&mut w, 0, 2);
    w.player.polarity = -1;
    w.player.polarity_cooldown = 0;
    w.prev_spin = false;
    let evs = run(&mut w, Y, 1);
    assert!(
        has_sfx(&evs, "magnet_launch"),
        "polaridad igual lanza al jugador"
    );
    assert!(w.player.vy < -10.0);
}

#[test]
fn mushroom_bounces_player() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 10);
    // Seta rebotadora en la superficie (col 84)
    let c = 84;
    let r = (0..w.rows as i32)
        .find(|&r| w.tile_at(c, r) == tile::MUSHROOM)
        .unwrap();
    place_on(&mut w, c as f32 * TS + 16.0, r as f32 * TS - 40.0);
    w.player.on_ground = false;
    let evs = run(&mut w, 0, 20);
    assert!(has_sfx(&evs, "bounce"));
}

#[test]
fn music_changes_by_zone() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 5);
    assert_eq!(w.music, "roots_day");
    w.shrines[4].active = true;
    w.teleport_to_shrine(4);
    run(&mut w, 0, 60);
    assert_eq!(w.music, "caves");

    let mut w = build_realm_world(2);
    run(&mut w, 0, 5);
    assert_eq!(w.music, "magnet");
    w.shrines[5].active = true;
    w.teleport_to_shrine(5);
    w.player.y += 120.0;
    run(&mut w, 0, 60);
    assert_eq!(w.music, "abyss");
}

const BUILD: u32 = 256;

#[test]
fn build_under_feet_in_the_ocean_and_launch() {
    let mut w = build_realm_world(2);
    run(&mut w, 0, 20);
    // En pleno mar abisal
    w.player.x = 240.0 * TS;
    w.player.y = 75.0 * TS;
    w.player.vy = 0.0;
    run(&mut w, 0, 5);
    assert!(w.player.swimming);
    let blocks = w.player.blocks;
    let evs = run(&mut w, BUILD, 1);
    assert!(has_sfx(&evs, "build"), "construye bajo los pies en el agua");
    assert_eq!(w.player.blocks, blocks - 1);
    let c = (w.pcx() / TS) as i32;
    let r = ((w.player.y + w.player.h + 2.0) / TS) as i32;
    assert!(
        magnet_polarity(w.tile_at(c, r)) != 0,
        "en R-3 el bloque es un imán"
    );
    assert_ne!(
        magnet_polarity(w.tile_at(c, r)),
        w.player.polarity,
        "polaridad opuesta"
    );
}

#[test]
fn ink_bridge_and_dash_recovers_block() {
    let mut w = build_realm_world(1);
    run(&mut w, 0, 20);
    // Borde este del muelle de Puerto Tinta (tablones hasta c 67)
    place_on(&mut w, 67.0 * TS + 16.0, 60.0 * TS);
    w.player.facing = 1.0;
    run(&mut w, 0, 3);
    assert!(w.player.on_ground);
    let evs = run(&mut w, BUILD, 1);
    assert!(has_sfx(&evs, "build"));
    let fc = ((w.pcx() + w.player.facing * (w.player.w * 0.5 + 12.0)) / TS) as i32;
    assert_eq!(
        w.tile_at(fc, 60),
        tile::BUILT,
        "puente de caja delante, a nivel del piso"
    );
    // Caída salvada: construir en el aire
    let mut w2 = build_realm_world(1);
    run(&mut w2, 0, 20);
    w2.player.x = 70.0 * TS;
    w2.player.y = 75.0 * TS;
    w2.player.vy = 3.0;
    w2.player.on_ground = false;
    run(&mut w2, BUILD, 1);
    run(&mut w2, 0, 10);
    assert!(
        w2.player.on_ground,
        "aterriza sobre la caja recién construida"
    );
    // Pulsar de nuevo alarga el puente una casilla más
    run(&mut w, 0, 2);
    run(&mut w, BUILD, 1);
    assert_eq!(w.tile_at(fc + 1, 60), tile::BUILT, "el puente se alarga");
    // Con ▲ la caja va a la altura del cuerpo (escalón/muro)
    run(&mut w, 0, 2);
    run(&mut w, UP | BUILD, 1);
    assert_eq!(
        w.tile_at(fc, 59),
        tile::BUILT,
        "muro de caja a la altura del cuerpo"
    );
    // El dash recupera el muro
    let blocks = w.player.blocks;
    run(&mut w, 0, 40);
    run(&mut w, R | B, 1);
    run(&mut w, 0, 6);
    assert_eq!(w.tile_at(fc, 59), tile::AIR, "el dash recupera la caja");
    assert_eq!(w.player.blocks, blocks + 1);
}

#[test]
fn roots_drilling_gives_blocks_and_builds_dirt() {
    let mut w = build_realm_world(0);
    run(&mut w, 0, 40);
    assert_eq!(w.player.blocks, 0);
    let pc = (w.pcx() / TS) as i32;
    let pr = ((w.player.y + w.player.h + 2.0) / TS) as i32;
    w.tiles[pr as usize * w.cols + pc as usize] = tile::DIRT;
    run(&mut w, DOWN | X, 30);
    assert!(w.player.blocks >= 1, "taladrar tierra da bloques");
    run(&mut w, 0, 30);
    // Salta y construye bajo los pies
    run(&mut w, A, 10);
    let before = w.player.blocks;
    run(&mut w, BUILD, 1);
    assert_eq!(w.player.blocks, before - 1);
}

#[test]
fn quest_accept_find_and_complete() {
    for lvl in 0..3 {
        let mut w = build_realm_world(lvl);
        run(&mut w, 0, 20);
        let q = w.quest.clone().expect("cada reino tiene una misión");
        let (nx, ny) = (w.npcs[q.npc].x, w.npcs[q.npc].y);
        place_on(&mut w, nx, ny);
        run(&mut w, 0, 2);
        run(&mut w, UP, 1);
        assert_eq!(w.quest.as_ref().unwrap().state, 1, "acepta la misión");
        let item = w
            .pickups
            .iter()
            .position(|p| p.kind == PickupKind::QuestItem)
            .unwrap();
        let (ix, iy) = (w.pickups[item].x, w.pickups[item].y);
        w.player.x = ix - w.player.w * 0.5;
        w.player.y = iy - w.player.h * 0.5;
        w.player.vy = 0.0;
        w.step(input(0), 640.0, 360.0);
        assert!(w.quest.as_ref().unwrap().found, "encuentra el objeto");
        let hp = w.player.max_hp;
        let orbs = w.orbs;
        place_on(&mut w, nx, ny);
        run(&mut w, 0, 2);
        let evs = run(&mut w, UP, 1);
        assert!(has_sfx(&evs, "quest"));
        assert_eq!(w.quest.as_ref().unwrap().state, 3);
        assert!(w.player.max_hp > hp || hp == MAX_HP_CAP);
        assert!(w.orbs >= orbs + 30);
    }
}

#[test]
fn bubble_elevator_lifts_fast() {
    let mut w = build_realm_world(2);
    run(&mut w, 0, 20);
    let z = w
        .zones
        .iter()
        .find(|z| z.kind == ZoneKind::Bubbles)
        .unwrap()
        .clone();
    w.player.x = z.x + 10.0;
    w.player.y = z.y + z.h * 0.5;
    w.player.vy = 0.0;
    run(&mut w, UP, 20);
    assert!(
        w.player.vy < -6.0,
        "las burbujas suben rápido ({})",
        w.player.vy
    );
}

#[test]
fn save_and_load_round_trip() {
    for lvl in 0..3 {
        let mut w = build_realm_world(lvl);
        run(&mut w, 0, 20);
        // Progreso: abrir un cofre, tomar un fragmento/encender faro, cambiar mapa
        let ch = w.chests[0].clone();
        place_on(&mut w, ch.x, ch.y);
        run(&mut w, 0, 3);
        if let Some(f) = w.fragments.first_mut() {
            f.taken = true;
        }
        if let Some(b) = w.beacons.first_mut() {
            b.lit = true;
        }
        w.upgrades.double_jump = true;
        w.orbs = 77;
        w.player.blocks = 9;
        w.shrines[2].active = true;
        let (c, r) = (40, 5);
        w.tiles[r * w.cols + c] = tile::BUILT;
        w.paint[(r + 1) * w.cols + c] = paint::GREEN;
        w.explored[3] = 1;
        let text = w.to_save_string();
        assert!(
            text.len() < 20_000,
            "guardado compacto ({} bytes)",
            text.len()
        );

        let mut w2 = build_realm_world(lvl);
        assert!(w2.apply_save(&text), "carga el guardado");
        assert!(w2.chests[0].opened);
        assert_eq!(w2.fragments_collected(), w.fragments_collected());
        assert!(w2.upgrades.double_jump);
        assert_eq!(w2.orbs, 77);
        assert_eq!(w2.player.blocks, 9);
        assert!(w2.shrines[2].active);
        assert_eq!(w2.tiles[r * w2.cols + c], tile::BUILT);
        assert_eq!(w2.paint[(r + 1) * w2.cols + c], paint::GREEN);
        assert_eq!(w2.explored[3], 1);
        // Un guardado de otro reino no se aplica
        let mut other = build_realm_world((lvl + 1) % 3);
        assert!(!other.apply_save(&text));
        // Sigue funcionando tras cargar
        run(&mut w2, R, 30);
    }
    // API para JS: buffer de entrada
    let h = pe_create(0);
    let n = pe_save(h);
    assert!(n > 50);
    let text = save(h);
    let ptr = pe_in_alloc(text.len() as u32);
    assert!(ptr != 0);
    IN.lock().unwrap().copy_from_slice(text.as_bytes());
    assert_eq!(pe_load(h, text.len() as u32), 1);
    pe_destroy(h);
}
