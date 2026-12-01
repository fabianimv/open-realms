// ============================================================================
// REINOS ABIERTOS 2.0 - Renderizador GPU Skia (60fps sin GC)
// Cielo día/noche, linterna nocturna/cueva, pintura, agua, brújula,
// estelas de Dash/Sismo, 3 Jefes Guardianes y Minimapa con Niebla.
// ============================================================================

import {
  PaintStyle,
  Skia,
  type SkCanvas,
  type SkColor,
  type SkFont,
} from '@shopify/react-native-skia';
import { fragmentsCollected } from './realmFallback';
import { EXPLORE_CELL, PAINT, REALM_TILE, T, type RealmGuardian, type RealmWorld } from './types';

const TS = REALM_TILE;

const fill = Skia.Paint();
fill.setStyle(PaintStyle.Fill);
fill.setAntiAlias(true);
const tileFill = Skia.Paint();
tileFill.setStyle(PaintStyle.Fill);
tileFill.setAntiAlias(false);
const stroke = Skia.Paint();
stroke.setStyle(PaintStyle.Stroke);
stroke.setAntiAlias(true);
const textPaint = Skia.Paint();
textPaint.setAntiAlias(true);

const colorCache = new Map<string, SkColor>();
function col(hex: string): SkColor {
  let c = colorCache.get(hex);
  if (!c) {
    c = Skia.Color(hex);
    colorCache.set(hex, c);
  }
  return c;
}

const ACCENT_MAP: Record<string, string> = { Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ú: 'U', Ü: 'U', '¡': '!', '¿': '?' };
function pixelSafe(s: string): string {
  return s.replace(/[ÁÉÍÓÚÜ¡¿]/g, (ch) => ACCENT_MAP[ch] ?? ch);
}

function rect(canvas: SkCanvas, x: number, y: number, w: number, h: number, hex: string, aa = false): void {
  const p = aa ? fill : tileFill;
  p.setColor(col(hex));
  canvas.drawRect(Skia.XYWHRect(x, y, w, h), p);
}

function rrect(canvas: SkCanvas, x: number, y: number, w: number, h: number, r: number, hex: string): void {
  fill.setColor(col(hex));
  canvas.drawRRect(Skia.RRectXY(Skia.XYWHRect(x, y, w, h), r, r), fill);
}

function circle(canvas: SkCanvas, x: number, y: number, r: number, hex: string): void {
  fill.setColor(col(hex));
  canvas.drawCircle(x, y, r, fill);
}

function ring(canvas: SkCanvas, x: number, y: number, r: number, hex: string, w: number): void {
  stroke.setColor(col(hex));
  stroke.setStrokeWidth(w);
  canvas.drawCircle(x, y, r, stroke);
}

function drawText(
  canvas: SkCanvas,
  font: SkFont | null | undefined,
  s: string,
  x: number,
  y: number,
  hex: string,
  scale = 0.56
): void {
  if (!font) return;
  const safe = pixelSafe(s);
  canvas.save();
  canvas.translate(x, y);
  canvas.scale(scale, scale);
  textPaint.setColor(col('#000000'));
  canvas.drawText(safe, 1.5, 1.5, textPaint, font);
  textPaint.setColor(col(hex));
  canvas.drawText(safe, 0, 0, textPaint, font);
  canvas.restore();
}

function textWidth(font: SkFont | null | undefined, s: string, scale: number): number {
  const safe = pixelSafe(s);
  if (!font) return safe.length * 10 * scale;
  return font.getTextWidth(safe) * scale;
}

const PAINT_HEX: Record<number, string> = {
  [PAINT.BLUE]: '#3b82f6',
  [PAINT.ORANGE]: '#f97316',
  [PAINT.GREEN]: '#22c55e',
};

function drawGuardian(canvas: SkCanvas, g: RealmGuardian, frame: number, font: SkFont | null | undefined): void {
  const flash = g.hurtTimer > 0 && Math.floor(frame / 2) % 2 === 0;
  const cx = g.x + g.w * 0.5;
  const cy = g.y + g.h * 0.5;

  if (g.kind === 'king_mole') {
    rrect(canvas, g.x, g.y + 8, g.w, g.h - 8, 12, flash ? '#ffffff' : '#78350f');
    circle(canvas, cx, g.y + 12, 16, flash ? '#ffffff' : '#92400e');
    // Corona y taladro nasal
    rrect(canvas, cx - 10, g.y - 4, 20, 8, 2, '#facc15');
    circle(canvas, cx - 7, g.y + 12, 3, '#ef4444');
    circle(canvas, cx + 7, g.y + 12, 3, '#ef4444');
    rrect(canvas, cx - 6, g.y + 18, 12, 10, 3, '#e2e8f0');
  } else if (g.kind === 'chroma_kraken') {
    const aura = PAINT_HEX[g.neededColor] ?? '#3b82f6';
    ring(canvas, cx, cy, 32 + Math.sin(frame * 0.15) * 3, aura, 3);
    circle(canvas, cx, cy - 4, 22, flash ? '#ffffff' : '#a21caf');
    for (let i = -2; i <= 2; i++) {
      rrect(canvas, cx + i * 9 - 3, cy + 12, 6, 16 + Math.sin(frame * 0.2 + i) * 4, 3, aura);
    }
    circle(canvas, cx - 8, cy - 6, 4, '#fef08a');
    circle(canvas, cx + 8, cy - 6, 4, '#fef08a');
  } else {
    const polHex = g.polarity === 1 ? '#ef4444' : '#3b82f6';
    ring(canvas, cx, cy, 30 + Math.sin(frame * 0.14) * 3, polHex, 3);
    rrect(canvas, g.x + 2, g.y + 2, g.w - 4, g.h - 4, 14, flash ? '#ffffff' : '#1e293b');
    circle(canvas, cx, cy, 12, polHex);
    circle(canvas, cx, cy, 5, '#fef08a');
  }

  // Barra de vida flotante del Guardián
  const bw = 64;
  const bx = cx - bw * 0.5;
  const by = g.y - 16;
  rrect(canvas, bx - 1, by - 1, bw + 2, 8, 3, '#020617');
  const ratio = Math.max(0, Math.min(1, g.hp / g.maxHp));
  rrect(canvas, bx, by, bw * ratio, 6, 2, g.phase === 2 ? '#ef4444' : '#facc15');
  drawText(canvas, font, g.name, cx - textWidth(font, g.name, 0.42) * 0.5, by - 4, '#fef08a', 0.42);
}

export function drawRealmWorld(
  canvas: SkCanvas,
  w: RealmWorld,
  viewW: number,
  viewH: number,
  font: SkFont | null | undefined,
  opts: { hud?: boolean; showCompass?: boolean } = {}
): void {
  const showHud = opts.hud !== false;
  const showCompass = opts.showCompass !== false;

  // 1. Cielo según Reino y Día/Noche
  let skyTop = '#0c4a6e';
  let skyBot = '#38bdf8';
  if (w.realm === 'roots') {
    if (w.isNight) {
      skyTop = '#020617';
      skyBot = '#1e1b4b';
    } else {
      skyTop = '#0369a1';
      skyBot = '#bae6fd';
    }
  } else if (w.realm === 'ink') {
    skyTop = '#3b0764';
    skyBot = '#f472b6';
  } else {
    skyTop = '#020617';
    skyBot = '#0f172a';
  }
  rect(canvas, 0, 0, viewW, viewH * 0.55, skyTop);
  rect(canvas, 0, viewH * 0.55, viewW, viewH * 0.45, skyBot);

  // Capas de fondo Parallax por Reino
  if (w.realm === 'roots') {
    const hillCol = w.isNight ? '#0f172a' : '#0284c7';
    const treeCol = w.isNight ? '#1e293b' : '#15803d';
    for (let i = -1; i < Math.ceil(viewW / 140) + 2; i++) {
      const hx = ((i * 140 - w.cameraX * 0.18) % (viewW + 280) + (viewW + 280)) % (viewW + 280) - 140;
      circle(canvas, hx + 70, viewH * 0.86, 86 + (Math.abs(i) % 3) * 16, hillCol);
      const tx = ((i * 110 - w.cameraX * 0.32) % (viewW + 220) + (viewW + 220)) % (viewW + 220) - 110;
      rect(canvas, tx + 32, viewH * 0.72, 10, 48, '#451a03');
      circle(canvas, tx + 37, viewH * 0.68, 26, treeCol);
    }
  } else if (w.realm === 'ink') {
    for (let i = -1; i < Math.ceil(viewW / 160) + 2; i++) {
      const cx = ((i * 160 - w.cameraX * 0.15 + w.frame * 0.2) % (viewW + 320) + (viewW + 320)) % (viewW + 320) - 160;
      rrect(canvas, cx, 36 + (Math.abs(i) % 3) * 28, 72, 20, 10, 'rgba(255, 255, 255, 0.22)');
      const ix = ((i * 190 - w.cameraX * 0.25) % (viewW + 380) + (viewW + 380)) % (viewW + 380) - 190;
      rrect(canvas, ix, viewH * 0.64 + (Math.abs(i) % 2) * 22, 68, 16, 6, 'rgba(88, 28, 135, 0.45)');
    }
  } else {
    for (let i = -1; i < Math.ceil(viewW / 150) + 2; i++) {
      const px = ((i * 150 - w.cameraX * 0.22) % (viewW + 300) + (viewW + 300)) % (viewW + 300) - 150;
      rect(canvas, px + 40, 0, 22, viewH, 'rgba(30, 41, 59, 0.45)');
      circle(canvas, px + 51, 90 + (Math.abs(i) % 3) * 55, 6, i % 2 === 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(59, 130, 246, 0.4)');
    }
  }

  if (w.realm === 'roots' && w.isNight) {
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 97 - w.cameraX * 0.15) % viewW + viewW) % viewW;
      const sy = (i * 53) % (viewH * 0.65);
      circle(canvas, sx, sy, i % 3 === 0 ? 1.8 : 1.1, '#fef9c3');
    }
  }

  const shakeX = w.shake > 0 ? Math.sin(w.frame * 1.9) * w.shake : 0;
  const shakeY = w.shake > 0 ? Math.cos(w.frame * 2.3) * w.shake * 0.6 : 0;
  canvas.save();
  canvas.translate(-w.cameraX + shakeX, -w.cameraY + shakeY);

  // 2. Zonas de corriente ascendente / burbujas
  for (const z of w.zones) {
    if (z.x + z.w < w.cameraX || z.x > w.cameraX + viewW) continue;
    if (z.kind === 'updraft') {
      rect(canvas, z.x, z.y, z.w, z.h, 'rgba(224, 242, 254, 0.14)', true);
      for (let i = 0; i < 6; i++) {
        const yOff = ((w.frame * 3 + i * 70) % z.h);
        rect(canvas, z.x + 12 + (i % 4) * 32, z.y + z.h - yOff, 3, 18, 'rgba(255,255,255,0.45)');
      }
    } else {
      rect(canvas, z.x, z.y, z.w, z.h, 'rgba(56, 189, 248, 0.15)', true);
      for (let i = 0; i < 7; i++) {
        const by = z.y + z.h - ((w.frame * 2 + i * 95) % z.h);
        const bx = z.x + 16 + ((i * 23) % Math.max(20, z.w - 32));
        ring(canvas, bx, by, 5 + (i % 3), '#bae6fd', 1.4);
      }
    }
  }

  // 3. Tiles visibles
  const c0 = Math.max(0, Math.floor(w.cameraX / TS) - 1);
  const c1 = Math.min(w.cols - 1, Math.ceil((w.cameraX + viewW) / TS) + 1);
  const r0 = Math.max(0, Math.floor(w.cameraY / TS) - 1);
  const r1 = Math.min(w.rows - 1, Math.ceil((w.cameraY + viewH) / TS) + 1);

  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const idx = r * w.cols + c;
      const t = w.tiles[idx];
      if (t === T.AIR) {
        if (w.backdropRow && r > w.backdropRow[c]) {
          rect(canvas, c * TS, r * TS, TS, TS, 'rgba(15, 23, 42, 0.55)');
        }
        continue;
      }
      const x = c * TS;
      const y = r * TS;
      switch (t) {
        case T.DIRT:
          rect(canvas, x, y, TS, TS, '#78350f');
          rect(canvas, x + 4, y + 6, 5, 4, '#92400e');
          break;
        case T.GRASS:
          rect(canvas, x, y, TS, TS, '#78350f');
          rect(canvas, x, y, TS, 9, '#22c55e');
          rect(canvas, x, y, TS, 3, '#86efac');
          break;
        case T.STONE:
          rect(canvas, x, y, TS, TS, '#475569');
          rect(canvas, x + 2, y + 2, TS - 4, TS - 4, '#64748b');
          break;
        case T.BEDROCK:
          rect(canvas, x, y, TS, TS, '#0f172a');
          break;
        case T.ORE:
          rect(canvas, x, y, TS, TS, '#475569');
          circle(canvas, x + 16, y + 16, 7, '#facc15');
          break;
        case T.CRYSTAL:
          rect(canvas, x, y, TS, TS, '#3b0764');
          rrect(canvas, x + 8, y + 6, 16, 20, 4, '#c084fc');
          break;
        case T.ROOT:
          rect(canvas, x, y, TS, TS, '#713f12');
          rect(canvas, x + 6, y, 4, TS, '#a16207');
          break;
        case T.VINE:
          rect(canvas, x + 13, y, 6, TS, '#16a34a');
          circle(canvas, x + 10, y + 10, 4, '#4ade80');
          circle(canvas, x + 22, y + 22, 4, '#4ade80');
          break;
        case T.NIGHT_PLAT:
          if (w.isNight) {
            rrect(canvas, x + 1, y + 4, TS - 2, 10, 4, '#fde047');
          } else {
            ring(canvas, x + 16, y + 10, 5, 'rgba(253, 224, 71, 0.35)', 1.5);
          }
          break;
        case T.CLOUD:
          rrect(canvas, x, y + 4, TS, 14, 7, '#f8fafc');
          break;
        case T.PLANK:
          rect(canvas, x, y, TS, 10, '#b45309');
          rect(canvas, x, y, TS, 3, '#f59e0b');
          break;
        case T.ROCK:
          rect(canvas, x, y, TS, TS, '#334155');
          rect(canvas, x, y, TS, 4, '#64748b');
          break;
        case T.WATER:
          rect(canvas, x, y, TS, TS, 'rgba(14, 165, 233, 0.42)', true);
          break;
        case T.CORAL:
          rect(canvas, x, y, TS, TS, '#9d174d');
          rect(canvas, x, y, TS, 5, '#f472b6');
          break;
        case T.METAL:
          rect(canvas, x, y, TS, TS, '#1e293b');
          rect(canvas, x + 2, y + 2, TS - 4, TS - 4, '#334155');
          break;
        case T.MAGNET_RED:
          rect(canvas, x, y, TS, TS, '#dc2626');
          rrect(canvas, x + 5, y + 5, TS - 10, TS - 10, 4, '#fca5a5');
          break;
        case T.MAGNET_BLUE:
          rect(canvas, x, y, TS, TS, '#2563eb');
          rrect(canvas, x + 5, y + 5, TS - 10, TS - 10, 4, '#93c5fd');
          break;
        case T.INK_SEA:
          rect(canvas, x, y, TS, TS, '#581c87');
          rect(canvas, x, y, TS, 5, '#e879f9');
          break;
        case T.SPIKES:
          rect(canvas, x + 4, y + 18, 8, 14, '#e2e8f0');
          rect(canvas, x + 20, y + 18, 8, 14, '#e2e8f0');
          break;
      }

      const paintCol = w.paint[idx];
      if (paintCol !== PAINT.NONE) {
        const hex = PAINT_HEX[paintCol];
        if (hex) {
          rect(canvas, x, y, TS, 6, hex);
          rect(canvas, x, y, 5, TS, hex);
          rect(canvas, x + TS - 5, y, 5, TS, hex);
        }
      }
    }
  }

  // 4. Girasoles, Santuarios, Portal, Faros, Fragmentos y Objetos
  for (const sf of w.sunflowers) {
    if (sf.x < w.cameraX - 40 || sf.x > w.cameraX + viewW + 40) continue;
    rect(canvas, sf.x - 3, sf.y - 20, 6, 20, '#16a34a');
    circle(canvas, sf.x, sf.y - 24, 12, w.isNight ? '#475569' : '#facc15');
    circle(canvas, sf.x, sf.y - 24, 6, '#78350f');
  }

  for (const s of w.shrines) {
    if (s.x < w.cameraX - 60 || s.x > w.cameraX + viewW + 60) continue;
    rrect(canvas, s.x - 16, s.y - 44, 32, 44, 6, s.active ? '#eab308' : '#475569');
    if (s.active) {
      circle(canvas, s.x, s.y - 28, 7 + Math.sin(w.frame * 0.12) * 2, '#fef08a');
    }
  }

  // Portal del Santuario Inicial
  {
    const px = w.portal.x;
    const py = w.portal.y - 46;
    ring(canvas, px, py, 24, w.portal.open ? '#38bdf8' : '#475569', 4);
    if (w.portal.open) {
      circle(canvas, px, py, 16 + Math.sin(w.frame * 0.18) * 3, 'rgba(56, 189, 248, 0.6)');
    }
  }

  for (const b of w.beacons) {
    if (b.x < w.cameraX - 50 || b.x > w.cameraX + viewW + 50) continue;
    const cHex = PAINT_HEX[b.color] ?? '#38bdf8';
    rrect(canvas, b.x - 10, b.y - 38, 20, 38, 4, '#334155');
    circle(canvas, b.x, b.y - 34, b.lit ? 11 : 7, b.lit ? cHex : '#0f172a');
    ring(canvas, b.x, b.y - 34, 12, cHex, 2.5);
  }

  for (const f of w.fragments) {
    if (f.taken || f.x < w.cameraX - 40 || f.x > w.cameraX + viewW + 40) continue;
    const bob = Math.sin(w.frame * 0.1 + f.id) * 4;
    ring(canvas, f.x, f.y + bob, 14, '#fef08a', 2);
    circle(canvas, f.x, f.y + bob, 8, '#f472b6');
  }

  for (const pk of w.pickups) {
    if (pk.taken || pk.x < w.cameraX - 40 || pk.x > w.cameraX + viewW + 40) continue;
    const bob = Math.sin((w.frame + pk.bob) * 0.1) * 3;
    if (pk.kind === 'orb') {
      circle(canvas, pk.x, pk.y + bob, 6, '#38bdf8');
    } else if (pk.kind === 'heart') {
      circle(canvas, pk.x, pk.y + bob, 7, '#ef4444');
    } else if (pk.kind === 'seed') {
      circle(canvas, pk.x, pk.y + bob, 7, '#4ade80');
    } else if (pk.kind === 'relic') {
      ring(canvas, pk.x, pk.y + bob, 12, '#fde047', 2.5);
      circle(canvas, pk.x, pk.y + bob, 7, '#f59e0b');
    } else {
      rrect(canvas, pk.x - 10, pk.y - 10 + bob, 20, 20, 5, '#eab308');
      circle(canvas, pk.x, pk.y + bob, 5, '#ffffff');
    }
  }

  // 5. Enemigos y Guardián
  for (const en of w.enemies) {
    if (!en.alive || en.x < w.cameraX - 60 || en.x > w.cameraX + viewW + 60) continue;
    const flash = en.hurtTimer > 0 && Math.floor(w.frame / 2) % 2 === 0;
    const colHex =
      flash ? '#ffffff' :
      en.kind === 'mole' ? '#92400e' :
      en.kind === 'shade' ? '#312e81' :
      en.kind === 'gull' ? '#f8fafc' :
      en.kind === 'eraser' ? '#e879f9' :
      en.kind === 'jelly' ? '#38bdf8' :
      en.kind === 'crab' ? '#ef4444' : '#64748b';
    rrect(canvas, en.x, en.y, en.w, en.h, 6, colHex);
    circle(canvas, en.x + (en.dir > 0 ? en.w - 6 : 6), en.y + 7, 2.5, '#fef08a');
  }

  if (w.guardian && w.guardian.active && !w.guardian.defeated) {
    drawGuardian(canvas, w.guardian, w.frame, font);
  }

  // 6. Proyectiles & Jugador
  for (const pr of w.projectiles) {
    if (pr.kind === 'pulse' || pr.kind === 'shockwave') {
      const r = (20 - pr.life) * 5.5 + 14;
      ring(canvas, pr.x, pr.y, r, pr.kind === 'shockwave' ? '#facc15' : '#60a5fa', 3);
    } else {
      circle(canvas, pr.x, pr.y, pr.kind === 'boss_orb' ? 8 : 6, PAINT_HEX[pr.color] ?? '#f97316');
    }
  }

  {
    const p = w.player;
    const blink = p.invuln > 0 && Math.floor(w.frame / 3) % 2 === 0;
    if (!blink) {
      if (p.dashTimer > 0) {
        rrect(canvas, p.x - p.facing * 12, p.y + 2, p.w, p.h - 4, 6, 'rgba(56, 189, 248, 0.55)');
      }
      if (p.slamming) {
        ring(canvas, p.x + p.w * 0.5, p.y + p.h * 0.5, 22, '#facc15', 3);
      }
      if (w.realm === 'magnet') {
        ring(canvas, p.x + p.w * 0.5, p.y + p.h * 0.5, 19, p.polarity === 1 ? '#ef4444' : '#3b82f6', 2);
      }
      rrect(canvas, p.x, p.y + 8, p.w, p.h - 8, 5, '#2563eb');
      rrect(canvas, p.x - 1, p.y, p.w + 2, 10, 4, '#ef4444');
      circle(canvas, p.x + (p.facing > 0 ? p.w - 4 : 4), p.y + 11, 2.5, '#fef9c3');
    }
  }

  for (const pa of w.particles) {
    circle(canvas, pa.x, pa.y, pa.size, pa.color);
  }
  for (const ft of w.floatTexts) {
    drawText(canvas, font, ft.text, ft.x - textWidth(font, ft.text, 0.48) * 0.5, ft.y, ft.color, 0.48);
  }

  canvas.restore();

  // Oscuridad nocturna / subterránea ligera con linterna en R-1
  if (w.realm === 'roots' && (w.isNight || w.player.y > 42 * TS)) {
    const px = w.player.x + w.player.w * 0.5 - w.cameraX;
    const py = w.player.y + w.player.h * 0.5 - w.cameraY;
    ring(canvas, px, py, 145, 'rgba(2, 6, 23, 0.25)', 120);
  }

  if (!showHud) return;

  // 7. HUD en Canvas + Brújula Direccional + Minimapa
  const got = fragmentsCollected(w);
  rrect(canvas, 48, 8, 220, 26, 8, 'rgba(15, 23, 42, 0.85)');
  const hearts = '♥'.repeat(Math.max(0, w.player.hp)) + '♡'.repeat(Math.max(0, w.player.maxHp - w.player.hp));
  drawText(canvas, font, `${w.code}  ${hearts}`, 58, 25, '#fca5a5', 0.48);
  drawText(canvas, font, `★ ${got}/${w.fragmentsNeeded}  🏅 ${w.relicsCollected}/${w.relicsTotal}`, 158, 25, '#fef08a', 0.46);

  // Barra secundaria por reino (Semillas / Color / Oxígeno)
  rrect(canvas, 276, 8, 128, 26, 8, 'rgba(15, 23, 42, 0.85)');
  if (w.realm === 'roots') {
    drawText(canvas, font, `🌱 ${w.player.seeds}  ● ${w.orbs}`, 286, 25, '#86efac', 0.48);
  } else if (w.realm === 'ink') {
    const cName = w.player.paintColor === 1 ? 'AZUL' : w.player.paintColor === 2 ? 'NARANJA' : 'VERDE';
    drawText(canvas, font, `🎨 ${cName}`, 286, 25, PAINT_HEX[w.player.paintColor], 0.48);
  } else {
    const oxPct = Math.round((w.player.oxygen / w.player.maxOxygen) * 100);
    const polStr = w.player.polarity === 1 ? 'N(+)' : 'S(-)';
    drawText(canvas, font, `${polStr}  O2 ${oxPct}%`, 284, 25, w.player.polarity === 1 ? '#fca5a5' : '#93c5fd', 0.46);
  }

  // Brújula hacia el objetivo pendiente o Portal
  if (showCompass) {
    let tx: number | null = null;
    let ty: number | null = null;
    let label = 'META';
    if (w.portal.open) {
      tx = w.portal.x;
      ty = w.portal.y;
      label = 'PORTAL';
    } else if (w.guardian?.active && !w.guardian.defeated) {
      tx = w.guardian.x + w.guardian.w * 0.5;
      ty = w.guardian.y + w.guardian.h * 0.5;
      label = 'JEFE';
    } else {
      let bestD = Infinity;
      const pcx = w.player.x + w.player.w * 0.5;
      const pcy = w.player.y + w.player.h * 0.5;
      for (const f of w.fragments) {
        if (!f.taken) {
          const d = Math.hypot(f.x - pcx, f.y - pcy);
          if (d < bestD) { bestD = d; tx = f.x; ty = f.y; label = 'FRAG'; }
        }
      }
      for (const b of w.beacons) {
        if (!b.lit) {
          const d = Math.hypot(b.x - pcx, b.y - pcy);
          if (d < bestD) { bestD = d; tx = b.x; ty = b.y; label = 'FARO'; }
        }
      }
    }
    if (tx != null && ty != null) {
      const ang = Math.atan2(ty - (w.player.y + w.player.h * 0.5), tx - (w.player.x + w.player.w * 0.5));
      const bx = 432;
      const by = 21;
      circle(canvas, bx, by, 13, 'rgba(15, 23, 42, 0.85)');
      ring(canvas, bx, by, 13, '#38bdf8', 1.5);
      circle(canvas, bx + Math.cos(ang) * 8, by + Math.sin(ang) * 8, 3.5, '#facc15');
      drawText(canvas, font, label, bx + 18, by + 4, '#e2e8f0', 0.4);
    }
  }

  // Minimapa compacto con niebla de guerra arriba a la derecha
  const mw = 96;
  const mh = Math.round((w.rows / w.cols) * mw);
  const mx = viewW - mw - 10;
  const my = 8;
  rrect(canvas, mx - 2, my - 2, mw + 4, mh + 4, 6, 'rgba(2, 6, 23, 0.88)');
  ring(canvas, mx + mw * 0.5, my + mh * 0.5, 1, 'rgba(0,0,0,0)', 0); // keep stroke ready
  const cellW = mw / w.exploredCols;
  const cellH = mh / w.exploredRows;
  for (let er = 0; er < w.exploredRows; er++) {
    for (let ec = 0; ec < w.exploredCols; ec++) {
      if (w.explored[er * w.exploredCols + ec] > 0) {
        rect(canvas, mx + ec * cellW, my + er * cellH, cellW + 0.5, cellH + 0.5, '#1e293b');
      }
    }
  }
  const pxm = mx + ((w.player.x + w.player.w * 0.5) / (w.cols * TS)) * mw;
  const pym = my + ((w.player.y + w.player.h * 0.5) / (w.rows * TS)) * mh;
  circle(canvas, pxm, pym, 2.5, '#4ade80');
  for (const s of w.shrines) {
    if (!s.active) continue;
    circle(canvas, mx + (s.x / (w.cols * TS)) * mw, my + (s.y / (w.rows * TS)) * mh, 1.8, '#facc15');
  }

  // Badge del motor activo (Rust vs Expo Go fallback)
  drawText(
    canvas,
    font,
    w.engineBackend === 'rust' ? 'RUST 60HZ' : 'EXPO GO',
    mx + 4,
    my + mh + 13,
    w.engineBackend === 'rust' ? '#fb923c' : '#7dd3fc',
    0.42
  );

  // Barra superior de Jefe Guardián cuando está activo
  if (w.guardian && w.guardian.active && !w.guardian.defeated) {
    const bw = 220;
    const bx = (viewW - bw) * 0.5;
    const by = 42;
    rrect(canvas, bx - 6, by - 4, bw + 12, 26, 8, 'rgba(2, 6, 23, 0.88)');
    const gTitle = `👑 ${w.guardian.name}  (${w.guardian.hp}/${w.guardian.maxHp})`;
    drawText(canvas, font, gTitle, bx + 4, by + 8, '#fde047', 0.44);
    rrect(canvas, bx, by + 12, bw, 7, 3, '#1e293b');
    const ratio = Math.max(0, Math.min(1, w.guardian.hp / w.guardian.maxHp));
    rrect(canvas, bx, by + 12, bw * ratio, 7, 3, w.guardian.phase === 2 ? '#ef4444' : '#f97316');
  }

  // Banner de pista activa
  if (w.hintTimer > 0 && w.hint) {
    const hw = Math.min(viewW - 40, textWidth(font, w.hint, 0.48) + 22);
    const hx = (viewW - hw) * 0.5;
    rrect(canvas, hx, viewH - 36, hw, 24, 8, 'rgba(15, 23, 42, 0.88)');
    drawText(canvas, font, w.hint, hx + 11, viewH - 19, '#fef08a', 0.48);
  }
}
