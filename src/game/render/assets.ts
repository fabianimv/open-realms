// ============================================================================
// Sube el atlas y los fondos a Skia (una vez) y prepara pinturas/rects.
// ============================================================================

import {
  AlphaType,
  BlendMode,
  ColorType,
  FilterMode,
  MipmapMode,
  Skia,
  TileMode,
  type SkImage,
  type SkPaint,
  type SkRect,
  type SkShader,
} from '@shopify/react-native-skia';
import { buildBackgrounds } from '../sprites/backgrounds';
import { buildGameAtlas } from '../sprites/gameAtlas';
import type { PixelCanvas } from '../sprites/pixels';

export interface SpriteFrame {
  src: SkRect;
  w: number;
  h: number;
}

export interface RenderAssets {
  atlas: SkImage;
  frames: Map<string, SpriteFrame>;
  bg: Map<string, { image: SkImage; w: number; h: number }>;
  spritePaint: SkPaint;
  sampling: { filter: FilterMode; mipmap: MipmapMode };
}

function toImage(width: number, height: number, pixels: Uint8Array): SkImage {
  const data = Skia.Data.fromBytes(pixels);
  const img = Skia.Image.MakeImage(
    { width, height, colorType: ColorType.RGBA_8888, alphaType: AlphaType.Unpremul },
    data,
    width * 4
  );
  if (!img) throw new Error('No se pudo crear la imagen del atlas');
  return img;
}

let cached: RenderAssets | null = null;

export function getRenderAssets(): RenderAssets {
  if (cached) return cached;
  const data = buildGameAtlas();
  const atlas = toImage(data.width, data.height, data.pixels);
  const frames = new Map<string, SpriteFrame>();
  for (const [name, f] of data.frames) {
    frames.set(name, { src: Skia.XYWHRect(f.x, f.y, f.w, f.h), w: f.w, h: f.h });
  }
  const bg = new Map<string, { image: SkImage; w: number; h: number }>();
  for (const layer of buildBackgrounds()) {
    const pc: PixelCanvas = layer.pc;
    bg.set(layer.name, { image: toImage(pc.w, pc.h, pc.data), w: pc.w, h: pc.h });
  }
  const spritePaint = Skia.Paint();
  spritePaint.setAntiAlias(false);
  spritePaint.setBlendMode(BlendMode.SrcOver);
  cached = {
    atlas,
    frames,
    bg,
    spritePaint,
    sampling: { filter: FilterMode.Nearest, mipmap: MipmapMode.None },
  };
  return cached;
}

/** Shader repetible horizontalmente para una capa de fondo con parallax. */
export function bgShader(a: RenderAssets, name: string, offsetX: number, y: number, scale: number): SkShader | null {
  const layer = a.bg.get(name);
  if (!layer) return null;
  const m = Skia.Matrix();
  m.translate(-offsetX, y);
  m.scale(scale, scale);
  return layer.image.makeShaderOptions(TileMode.Repeat, TileMode.Decal, FilterMode.Nearest, MipmapMode.None, m);
}
