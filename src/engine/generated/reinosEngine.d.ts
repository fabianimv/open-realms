// Tipos del motor Rust compilado a JavaScript (wasm2js). Ver scripts/build-engine-js.mjs
export const memory: { readonly buffer: ArrayBuffer };
export function pe_create(levelIndex: number): number;
export function pe_destroy(handle: number): void;
export function pe_snapshot(handle: number): number;
export function pe_step(handle: number, inputBits: number, viewW: number, viewH: number): number;
export function pe_teleport(handle: number, shrineIndex: number): number;
export function pe_version(): number;
export function pe_out_ptr(): number;
export function pe_out_len(): number;
export function pe_debug(handle: number, cmd: number, arg: number): number; // 1 santuarios, 2 reloj, 3 jefe, 4 orbes, 5 posición (col<<16|fila), 6 mejoras de tienda
export function pe_save(handle: number): number;
export function pe_in_alloc(len: number): number;
export function pe_load(handle: number, len: number): number;
