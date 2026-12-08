#ifndef REINOS_ENGINE_H
#define REINOS_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/** Returns static version string (do NOT free). */
const char* reinos_engine_version(void);

/** Creates a Reinos Abiertos 2.0 world (level_index: 0=Raíces, 1=Tinta, 2=Fosa). */
uint64_t reinos_realm_create(uint32_t level_index);

/** Destroys a realm world handle. */
void reinos_realm_destroy(uint64_t handle);

/** Returns full initial grid/static snapshot JSON. Caller must free with reinos_string_free(). */
char* reinos_realm_snapshot(uint64_t handle);

/** Steps the realm simulation by 1/60s and returns delta JSON. Caller must free with reinos_string_free(). */
char* reinos_realm_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);

/** Teleports player to an unlocked shrine (returns 1 on success, 0 otherwise). */
int32_t reinos_realm_teleport(uint64_t handle, uint32_t shrine_index);

/** Serializes the realm progress (text). Caller must free with reinos_string_free(). */
char* reinos_realm_save(uint64_t handle);

/** Applies a save produced by reinos_realm_save on a freshly created realm (1 = ok). */
int32_t reinos_realm_load(uint64_t handle, const char* data);

/** Frees any string returned by reinos_realm_snapshot, reinos_realm_step or reinos_realm_save. */
void reinos_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // REINOS_ENGINE_H
