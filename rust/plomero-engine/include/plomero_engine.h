#ifndef PLOMERO_ENGINE_H
#define PLOMERO_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/** Returns static version string (do NOT free). */
const char* plomero_engine_version(void);

/** Creates a Reinos Abiertos 2.0 world (level_index: 0=Raíces, 1=Tinta, 2=Fosa). */
uint64_t plomero_realm_create(uint32_t level_index);

/** Destroys a realm world handle. */
void plomero_realm_destroy(uint64_t handle);

/** Returns full initial grid/static snapshot JSON. Caller must free with plomero_string_free(). */
char* plomero_realm_snapshot(uint64_t handle);

/** Steps the realm simulation by 1/60s and returns delta JSON. Caller must free with plomero_string_free(). */
char* plomero_realm_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);

/** Teleports player to an unlocked shrine (returns 1 on success, 0 otherwise). */
int32_t plomero_realm_teleport(uint64_t handle, uint32_t shrine_index);

/** Serializes the realm progress (text). Caller must free with plomero_string_free(). */
char* plomero_realm_save(uint64_t handle);

/** Applies a save produced by plomero_realm_save on a freshly created realm (1 = ok). */
int32_t plomero_realm_load(uint64_t handle, const char* data);

/** Frees any string returned by plomero_realm_snapshot, plomero_realm_step or plomero_realm_save. */
void plomero_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // PLOMERO_ENGINE_H
