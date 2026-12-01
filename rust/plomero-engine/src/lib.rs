pub mod city;

use std::collections::HashMap;
use std::ffi::CString;
use std::os::raw::c_char;
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::{Mutex, OnceLock};

use city::{CityInput, CityWorld};

static NEXT_HANDLE: AtomicU64 = AtomicU64::new(1);
static WORLDS: OnceLock<Mutex<HashMap<u64, CityWorld>>> = OnceLock::new();

fn worlds() -> &'static Mutex<HashMap<u64, CityWorld>> {
    WORLDS.get_or_init(|| Mutex::new(HashMap::new()))
}

static VERSION_CSTR: &[u8] = b"plomero-rust 0.1.0\0";

#[no_mangle]
pub extern "C" fn plomero_engine_version() -> *const c_char {
    VERSION_CSTR.as_ptr() as *const c_char
}

#[no_mangle]
pub extern "C" fn plomero_city_create() -> u64 {
    let id = NEXT_HANDLE.fetch_add(1, Ordering::Relaxed);
    let world = CityWorld::new();
    if let Ok(mut map) = worlds().lock() {
        map.insert(id, world);
    }
    id
}

#[no_mangle]
pub extern "C" fn plomero_city_destroy(handle: u64) {
    if let Ok(mut map) = worlds().lock() {
        map.remove(&handle);
    }
}

#[no_mangle]
pub extern "C" fn plomero_city_step(
    handle: u64,
    input_bits: u32,
    view_w: f32,
    view_h: f32,
) -> *mut c_char {
    let input = CityInput::from_bits(input_bits);
    let json = if let Ok(mut map) = worlds().lock() {
        if let Some(world) = map.get_mut(&handle) {
            let events = world.step(input, view_w, view_h);
            world.to_frame_json(&events)
        } else {
            "{\"error\":\"invalid_handle\"}".to_string()
        }
    } else {
        "{\"error\":\"lock_poisoned\"}".to_string()
    };

    CString::new(json)
        .unwrap_or_else(|_| CString::new("{}").unwrap())
        .into_raw()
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

    #[test]
    fn ffi_lifecycle_and_step() {
        let ver = unsafe { CStr::from_ptr(plomero_engine_version()).to_str().unwrap() };
        assert!(ver.starts_with("plomero-rust"));

        let h = plomero_city_create();
        assert!(h > 0);

        // Walk right for 10 frames
        let mut last_json = String::new();
        for _ in 0..10 {
            let ptr = plomero_city_step(h, 2, 520.0, 288.0);
            assert!(!ptr.is_null());
            last_json = unsafe { CStr::from_ptr(ptr).to_str().unwrap().to_string() };
            plomero_string_free(ptr);
        }
        assert!(last_json.contains("\"frameCount\":10"));
        assert!(last_json.contains("\"vehicles\":["));

        plomero_city_destroy(h);
    }
}
