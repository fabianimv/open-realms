// Captura fotogramas reales del juego (motor Rust JS + renderer Skia) a PNG.
// Uso: npm run preview:frames  -> preview/frame_*.png
import { writeFileSync } from 'node:fs';
import { jsEngine } from '../../src/engine/jsEngine';
import * as Engine from '../../src/engine/generated/plomeroEngine';
import { createRealmSession, stepRealmSession, teleportRealmSession } from '../../src/game/realmBridge';
import { drawRealm } from '../../src/game/render/renderer';
import type { InputState, RealmView } from '../../src/game/types';
import { Skia } from '@shopify/react-native-skia';

const VW = 780;
const VH = 360;
const fontData = (globalThis as { __FONT__?: Uint8Array }).__FONT__;

function blank(p: Partial<InputState> = {}): InputState {
  return { left: false, right: false, up: false, down: false, jump: false, run: false, fire: false, spin: false, ...p };
}

function shot(name: string, w: RealmView, scale = 1.5): void {
  const surface = Skia.Surface.MakeOffscreen(Math.round(VW * scale), Math.round(VH * scale))!;
  const canvas = surface.getCanvas();
  canvas.scale(scale, scale);
  const tf = fontData ? Skia.Typeface.MakeFreeTypeFaceFromData(Skia.Data.fromBytes(fontData)) : null;
  const font = tf ? Skia.Font(tf, 16) : null;
  drawRealm(canvas, w, VW, VH, font, { hud: true, showCompass: true });
  surface.flush();
  const img = surface.makeImageSnapshot();
  writeFileSync(`preview/${name}.png`, Buffer.from(img.encodeToBytes()));
  console.log('preview/' + name + '.png');
}

const plan: Array<{ realm: number; name: string; shrine?: number; frames: number; input?: Partial<InputState>; night?: boolean; boss?: boolean; walk?: number }> = [
  { realm: 0, name: 'frame_roots_talk', frames: 30, walk: 44 },
  { realm: 0, name: 'frame_roots_boss', frames: 90, boss: true },
  { realm: 1, name: 'frame_ink_boss', frames: 120, boss: true },
  { realm: 2, name: 'frame_magnet_boss', frames: 120, boss: true },
  { realm: 0, name: 'frame_roots_village', frames: 90, input: { right: true } },
  { realm: 0, name: 'frame_roots_tree', shrine: 2, frames: 40 },
  { realm: 0, name: 'frame_roots_crystal', shrine: 4, frames: 50, input: { right: true } },
  { realm: 0, name: 'frame_roots_altar', shrine: 1, frames: 40 },
  { realm: 0, name: 'frame_roots_night', shrine: 6, frames: 40, night: true },
  { realm: 1, name: 'frame_ink_port', frames: 60, input: { right: true } },
  { realm: 1, name: 'frame_ink_ship', shrine: 3, frames: 40 },
  { realm: 2, name: 'frame_magnet_dock', frames: 60, input: { right: true } },
  { realm: 2, name: 'frame_magnet_lab', shrine: 5, frames: 40 },
  { realm: 2, name: 'frame_magnet_factory', shrine: 2, frames: 40 },
];

const only = process.argv[3];
for (const p of plan) {
  if (only && !p.name.includes(only)) continue;
  const s = createRealmSession(p.realm, jsEngine);
  Engine.pe_debug(s.handle, 1, 0);
  if (p.night) Engine.pe_debug(s.handle, 2, 4000);
  for (let f = 0; f < 10; f++) stepRealmSession(s, blank(), VW, VH);
  if (p.shrine != null && !teleportRealmSession(s, p.shrine)) console.warn('no se pudo viajar a', p.shrine);
  if (p.boss) Engine.pe_debug(s.handle, 3, 0);
  if (p.walk) for (let f = 0; f < p.walk; f++) stepRealmSession(s, blank({ right: true }), VW, VH);
  for (let f = 0; f < p.frames; f++) stepRealmSession(s, blank(f < p.frames - 10 ? p.input : {}), VW, VH);
  shot(p.name, s.world);
}
