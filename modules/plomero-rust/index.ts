import { requireOptionalNativeModule } from 'expo-modules-core';

export interface PlomeroRustNativeModule {
  engineVersion(): string;
  realmCreate(levelIndex: number): number;
  realmDestroy(handle: number): void;
  realmSnapshot(handle: number): string;
  realmStep(handle: number, inputBits: number, viewW: number, viewH: number): string;
  realmTeleport(handle: number, shrineIndex: number): boolean;
  /** Disponible desde el motor 3.1 (guardado de partida). */
  realmSave?(handle: number): string;
  realmLoad?(handle: number, data: string): boolean;
}

const nativeMod: PlomeroRustNativeModule | null = (() => {
  try {
    return requireOptionalNativeModule<PlomeroRustNativeModule>('PlomeroRust');
  } catch {
    return null;
  }
})();

export function isRustNativeAvailable(): boolean {
  return nativeMod !== null;
}

export function getRustEngineVersion(): string | null {
  return nativeMod ? nativeMod.engineVersion() : null;
}

export function getPlomeroRustModule(): PlomeroRustNativeModule | null {
  return nativeMod;
}
