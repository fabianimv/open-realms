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
  /** Guardado de partida (texto). null si el backend no lo soporta. */
  save(handle: number): string | null;
  load(handle: number, data: string): boolean;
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

/** Codificador UTF-8 sin depender de TextEncoder. */
export function encodeUtf8(s: string): Uint8Array {
  const out: number[] = [];
  for (let i = 0; i < s.length; i++) {
    let cp = s.charCodeAt(i);
    if (cp >= 0xd800 && cp < 0xdc00 && i + 1 < s.length) {
      cp = 0x10000 + ((cp - 0xd800) << 10) + (s.charCodeAt(++i) - 0xdc00);
    }
    if (cp < 0x80) out.push(cp);
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 63));
    else if (cp < 0x10000) out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    else out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
  }
  return Uint8Array.from(out);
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
  save: (handle) => readOut(Engine.pe_save(handle)),
  load: (handle, data) => {
    const bytes = encodeUtf8(data);
    const ptr = Engine.pe_in_alloc(bytes.length);
    if (!ptr) return false;
    new Uint8Array(Engine.memory.buffer, ptr, bytes.length).set(bytes);
    return Engine.pe_load(handle, bytes.length) === 1;
  },
};
