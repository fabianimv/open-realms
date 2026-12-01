#ifndef PLOMERO_ENGINE_H
#define PLOMERO_ENGINE_H

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

const char* plomero_engine_version(void);
uint64_t plomero_city_create(void);
void plomero_city_destroy(uint64_t handle);
char* plomero_city_step(uint64_t handle, uint32_t input_bits, float view_w, float view_h);
void plomero_string_free(char* ptr);

#ifdef __cplusplus
}
#endif

#endif // PLOMERO_ENGINE_H
