// ============================================================================
// Motor Rust compilado a JavaScript (wasm2js) — corre en Expo Go y en Node.
// Sin dependencias de React Native para poder testearlo con `npm run verify`.
// ============================================================================

import * as Engine from './generated/plomeroEngine';

export interface EngineBackend {
  kind: 'native' | 'js';
  version(): string;
  create(levelIndex: number): number;
  destroy(handle: number): void;
  snapshot(handle: number): string;
  step(handle: number, inputBits: number, viewW: number, viewH: number): string;
  teleport(handle: number, shrineIndex: number): boolean;
}

type Decoder = { decode(input: Uint8Array): string };
const nativeDecoder: Decoder | null = (() => {
  try {
    const TD = (globalThis as { TextDecoder?: new (label?: string) => Decoder }).TextDecoder;
    return TD ? new TD('utf-8') : null;
  } catch {
    return null;
  }
})();

/** Decodificador UTF-8 de respaldo (Hermes antiguos sin TextDecoder). */
export function decodeUtf8(bytes: Uint8Array): string {
  if (nativeDecoder) return nativeDecoder.decode(bytes);
  let out = '';
  const chunk: number[] = [];
  for (let i = 0; i < bytes.length; ) {
    const b = bytes[i++];
    let cp = b;
    if (b >= 0xf0) {
      cp = ((b & 0x07) << 18) | ((bytes[i++] & 0x3f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    } else if (b >= 0xe0) {
      cp = ((b & 0x0f) << 12) | ((bytes[i++] & 0x3f) << 6) | (bytes[i++] & 0x3f);
    } else if (b >= 0xc0) {
      cp = ((b & 0x1f) << 6) | (bytes[i++] & 0x3f);
    }
    if (cp > 0xffff) {
      cp -= 0x10000;
      chunk.push(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff));
    } else {
      chunk.push(cp);
    }
    if (chunk.length >= 4096) {
      out += String.fromCharCode.apply(null, chunk);
      chunk.length = 0;
    }
  }
  if (chunk.length > 0) out += String.fromCharCode.apply(null, chunk);
  return out;
}

function readOut(len: number): string {
  return decodeUtf8(new Uint8Array(Engine.memory.buffer, Engine.pe_out_ptr(), len));
}

export const jsEngine: EngineBackend = {
  kind: 'js',
  version: () => readOut(Engine.pe_version()),
  create: (levelIndex) => Engine.pe_create(levelIndex),
  destroy: (handle) => Engine.pe_destroy(handle),
  snapshot: (handle) => readOut(Engine.pe_snapshot(handle)),
  step: (handle, bits, w, h) => readOut(Engine.pe_step(handle, bits, w, h)),
  teleport: (handle, idx) => Engine.pe_teleport(handle, idx) === 1,
};
