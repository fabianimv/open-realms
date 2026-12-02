#ifndef PLOMERO_ENGINE_H
#define PLOMERO_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

const char* plomero_engine_version(void);
uint64_t plomero_realm_create(uint32_t level_index);
void plomero_realm_destroy(uint64_t handle);
char* plomero_realm_snapshot(uint64_t handle);
char* plomero_realm_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);
int32_t plomero_realm_teleport(uint64_t handle, uint32_t shrine_index);
char* plomero_realm_save(uint64_t handle);
int32_t plomero_realm_load(uint64_t handle, const char* data);
void plomero_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // PLOMERO_ENGINE_H
