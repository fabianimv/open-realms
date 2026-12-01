// Sustituto de '@shopify/react-native-skia' para renderizar en Node (CanvasKit).
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { JsiSkApi } from '../../node_modules/@shopify/react-native-skia/lib/commonjs/skia/web';
export * from '../../node_modules/@shopify/react-native-skia/lib/commonjs/skia/types';
let api: unknown = null;
export const Skia = new Proxy({} as Record<string, unknown>, {
  get: (_t, k: string) => {
    if (!api) api = JsiSkApi((globalThis as { CanvasKit?: unknown }).CanvasKit);
    return (api as Record<string, unknown>)[k];
  },
});
