#ifndef REINOS_ENGINE_H
#define REINOS_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

const char* reinos_engine_version(void);
uint64_t reinos_realm_create(uint32_t level_index);
void reinos_realm_destroy(uint64_t handle);
char* reinos_realm_snapshot(uint64_t handle);
char* reinos_realm_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);
int32_t reinos_realm_teleport(uint64_t handle, uint32_t shrine_index);
char* reinos_realm_save(uint64_t handle);
int32_t reinos_realm_load(uint64_t handle, const char* data);
void reinos_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // REINOS_ENGINE_H
