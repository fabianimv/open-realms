pub mod physics;
pub mod types;
pub mod world_gen;

use std::collections::HashMap;
use std::ffi::CString;
use std::os::raw::c_char;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, OnceLock};

use types::{RealmInput, RealmWorld};
use world_gen::build_realm_world;

static NEXT_HANDLE: AtomicU64 = AtomicU64::new(1);
static WORLDS: OnceLock<Mutex<HashMap<u64, RealmWorld>>> = OnceLock::new();

fn worlds() -> &'static Mutex<HashMap<u64, RealmWorld>> {
    WORLDS.get_or_init(|| Mutex::new(HashMap::new()))
}

static VERSION_CSTR: &[u8] = b"plomero-reinos-rust 2.0.0\0";

#[no_mangle]
pub extern "C" fn plomero_engine_version() -> *const c_char {
    VERSION_CSTR.as_ptr() as *const c_char
}

#[no_mangle]
pub extern "C" fn plomero_realm_create(level_index: u32) -> u64 {
    let id = NEXT_HANDLE.fetch_add(1, Ordering::Relaxed);
    let world = build_realm_world(level_index as usize);
    if let Ok(mut map) = worlds().lock() {
        map.insert(id, world);
    }
    id
}

#[no_mangle]
pub extern "C" fn plomero_realm_destroy(handle: u64) {
    if let Ok(mut map) = worlds().lock() {
        map.remove(&handle);
    }
}

#[no_mangle]
pub extern "C" fn plomero_realm_snapshot(handle: u64) -> *mut c_char {
    let json = if let Ok(map) = worlds().lock() {
        if let Some(world) = map.get(&handle) {
            world.to_snapshot_json()
        } else {
            "{\"error\":\"invalid_handle\"}".to_string()
        }
    } else {
        "{\"error\":\"lock_poisoned\"}".to_string()
    };
    CString::new(json).unwrap_or_else(|_| CString::new("{}").unwrap()).into_raw()
}

#[no_mangle]
pub extern "C" fn plomero_realm_step(
    handle: u64,
    input_bits: u32,
    view_w: f32,
    view_h: f32,
) -> *mut c_char {
    let input = RealmInput::from_bits(input_bits);
    let json = if let Ok(mut map) = worlds().lock() {
        if let Some(world) = map.get_mut(&handle) {
            let events = world.step(input, view_w, view_h);
            world.to_step_json(&events)
        } else {
            "{\"error\":\"invalid_handle\"}".to_string()
        }
    } else {
        "{\"error\":\"lock_poisoned\"}".to_string()
    };
    CString::new(json).unwrap_or_else(|_| CString::new("{}").unwrap()).into_raw()
}

#[no_mangle]
pub extern "C" fn plomero_realm_teleport(handle: u64, shrine_index: u32) -> i32 {
    if let Ok(mut map) = worlds().lock() {
        if let Some(world) = map.get_mut(&handle) {
            return if world.teleport_to_shrine(shrine_index as usize) { 1 } else { 0 };
        }
    }
    0
}

#[no_mangle]
pub extern "C" fn plomero_string_free(ptr: *mut c_char) {
    if ptr.is_null() {
        return;
    }
    unsafe {
        let _ = CString::from_raw(ptr);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::ffi::CStr;
    use types::{paint, tile, TS};

    #[test]
    fn ffi_all_three_realms_lifecycle_and_features() {
        let ver = unsafe { CStr::from_ptr(plomero_engine_version()).to_str().unwrap() };
        assert!(ver.starts_with("plomero-reinos-rust"));

        for lvl in 0..3 {
            let h = plomero_realm_create(lvl);
            assert!(h > 0);
            let snap_ptr = plomero_realm_snapshot(h);
            let snap = unsafe { CStr::from_ptr(snap_ptr).to_str().unwrap().to_string() };
            plomero_string_free(snap_ptr);
            assert!(snap.contains("\"shrines\":["));

            // Step 30 frames walking right & jumping
            let mut last = String::new();
            for f in 0..30 {
                let bits = if f < 10 { 2 | 16 } else { 2 };
                let p = plomero_realm_step(h, bits, 640.0, 360.0);
                last = unsafe { CStr::from_ptr(p).to_str().unwrap().to_string() };
                plomero_string_free(p);
            }
            assert!(last.contains("\"frame\":30"));
            assert!(last.contains("\"guardian\":{"));
            plomero_realm_destroy(h);
        }
    }

    #[test]
    fn roots_drill_vines_slam_and_guardian_fight() {
        let mut w = build_realm_world(0);
        // Drill down on solid ground below player
        for _ in 0..30 {
            w.step(RealmInput::default(), 640.0, 360.0);
        }
        let pc = ((w.player.x + w.player.w * 0.5) / TS).floor() as i32;
        let pr = ((w.player.y + w.player.h + 2.0) / TS).floor() as i32;
        assert_ne!(w.tile_at(pc, pr), tile::AIR);
        // Replace stone floor with dirt right under player to test drill
        w.tiles[pr as usize * w.cols + pc as usize] = tile::DIRT;
        for _ in 0..25 {
            w.step(RealmInput { down: true, fire: true, ..Default::default() }, 640.0, 360.0);
        }
        assert_eq!(w.tile_at(pc, pr), tile::AIR);

        // Plant vine with Y
        let seeds0 = w.player.seeds;
        w.step(RealmInput { spin: true, ..Default::default() }, 640.0, 360.0);
        assert_eq!(w.player.seeds, seeds0 - 1);

        // Dash with B
        w.step(RealmInput { run: true, right: true, ..Default::default() }, 640.0, 360.0);
        assert!(w.player.dash_timer > 0);

        // Collecting all 6 fragments activates King Mole guardian
        for f in &mut w.fragments {
            f.taken = true;
        }
        w.fragments[0].taken = false;
        w.player.x = w.fragments[0].x - 5.0;
        w.player.y = w.fragments[0].y - 5.0;
        w.step(RealmInput::default(), 640.0, 360.0);
        assert!(w.guardian.as_ref().unwrap().active);
        assert!(!w.portal_open);

        // Defeating guardian opens the sanctuary portal
        w.player.dash_timer = 0;
        if let Some(ref mut g) = w.guardian {
            g.hp = 1;
            w.player.x = g.x;
            w.player.y = g.y - w.player.h - 2.0;
            w.player.vy = 5.0;
        }
        w.step(RealmInput::default(), 640.0, 360.0);
        assert!(w.guardian.as_ref().unwrap().defeated);
        assert!(w.portal_open);
    }

    #[test]
    fn ink_painting_beacons_and_teleports() {
        let mut w = build_realm_world(1);
        for _ in 0..30 {
            w.step(RealmInput::default(), 640.0, 360.0);
        }
        // Shoot blue paint downward onto island
        w.step(RealmInput { down: true, fire: true, ..Default::default() }, 640.0, 360.0);
        assert!(!w.projectiles.is_empty());
        for _ in 0..25 {
            w.step(RealmInput::default(), 640.0, 360.0);
        }
        let has_blue_paint = w.paint.iter().any(|&p| p == paint::BLUE);
        assert!(has_blue_paint);

        // Unlock and teleport to shrine 2
        w.shrines[2].active = true;
        assert!(w.teleport_to_shrine(2));
        assert_eq!(w.respawn_shrine, 2);
    }
}
