// ============================================================================
// Selección del backend del motor Rust:
//  - 'native': módulo Expo PlomeroRust (staticlib iOS) en builds de desarrollo.
//  - 'js': el MISMO código Rust compilado a JavaScript (wasm2js) para Expo Go.
// Ambos hablan el mismo protocolo JSON, así que el juego es idéntico.
// ============================================================================

import { getPlomeroRustModule } from '../../modules/plomero-rust';
import { jsEngine, type EngineBackend } from './jsEngine';

export type { EngineBackend } from './jsEngine';

function makeNativeEngine(): EngineBackend | null {
  const mod = getPlomeroRustModule();
  if (!mod) return null;
  try {
    const version = mod.engineVersion();
    // Sólo se usa el binario nativo si es exactamente la misma versión que el
    // motor JS incluido en este bundle: así una actualización OTA (EAS Update)
    // con reinos o mecánicas nuevas nunca corre sobre un motor nativo viejo.
    if (version !== jsEngine.version()) return null;
  } catch {
    return null;
  }
  return {
    kind: 'native',
    version: () => mod.engineVersion(),
    create: (levelIndex) => mod.realmCreate(levelIndex),
    destroy: (handle) => mod.realmDestroy(handle),
    snapshot: (handle) => mod.realmSnapshot(handle),
    step: (handle, bits, w, h) => mod.realmStep(handle, bits, w, h),
    teleport: (handle, idx) => mod.realmTeleport(handle, idx),
    save: (handle) => (mod.realmSave ? mod.realmSave(handle) : null),
    load: (handle, data) => (mod.realmLoad ? mod.realmLoad(handle, data) : false),
  };
}

let cached: EngineBackend | null = null;

export function getEngine(): EngineBackend {
  if (!cached) cached = makeNativeEngine() ?? jsEngine;
  return cached;
}
