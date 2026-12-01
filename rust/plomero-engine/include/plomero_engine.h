#ifndef PLOMERO_ENGINE_H
#define PLOMERO_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/** Returns a static null-terminated engine version string (do NOT free). */
const char* plomero_engine_version(void);

/** Creates a new Ciudad Caos 60Hz simulation world in Rust and returns its handle. */
uint64_t plomero_city_create(void);

/** Destroys a Ciudad Caos world handle and frees its memory. */
void plomero_city_destroy(uint64_t handle);

/**
 * Steps the Ciudad Caos world by 1 fixed tick (1/60s).
 * input_bits bitmask:
 *   bit 0 (1):  left
 *   bit 1 (2):  right
 *   bit 2 (4):  up
 *   bit 3 (8):  down
 *   bit 4 (16): jump (A: Dash / Nitro)
 *   bit 5 (32): run  (B: Correr / Drift)
 *   bit 6 (64): fire (X: Arma / Cañón)
 *   bit 7 (128): spin (Y: Subir / Bajar Auto)
 *
 * Returns a heap-allocated JSON string with dynamic frame state & events.
 * Caller MUST free the returned pointer with plomero_string_free().
 */
char* plomero_city_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);

/** Frees any string returned by plomero_city_step. */
void plomero_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // PLOMERO_ENGINE_H
