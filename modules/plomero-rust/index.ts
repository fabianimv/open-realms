import { requireOptionalNativeModule } from 'expo-modules-core';

export interface PlomeroRustNativeModule {
  engineVersion(): string;
  cityCreate(): number;
  cityDestroy(handle: number): void;
  cityStep(handle: number, inputBits: number, viewW: number, viewH: number): string;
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
