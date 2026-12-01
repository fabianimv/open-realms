// Vista previa del arte: npx tsx scripts/preview-sprites.ts <grupo> -> preview/<grupo>.png
import { writeFileSync } from 'node:fs';
import { fromAscii } from '../src/game/sprites/atlas';
import { PixelCanvas } from '../src/game/sprites/pixels';
import * as Art from '../src/game/sprites/art';
import { encodePng } from './png';

const group = process.argv[2] ?? 'PLAYER';
const scale = Number(process.argv[3] ?? 6);
const defs = (Art as unknown as Record<string, Record<string, string[]>>)[group];
const names = Object.keys(defs);
const pcs = names.map((n) => fromAscii(defs[n], true));
const cellW = Math.max(...pcs.map((p) => p.w)) + 4;
const cellH = Math.max(...pcs.map((p) => p.h)) + 4;
const cols = Math.min(8, pcs.length);
const sheet = new PixelCanvas(cols * cellW, Math.ceil(pcs.length / cols) * cellH);
pcs.forEach((pc, i) => sheet.blit(pc, (i % cols) * cellW + 2, Math.floor(i / cols) * cellH + 2));
writeFileSync(`preview/${group}.png`, encodePng(sheet.w, sheet.h, sheet.data, scale, [120, 170, 220]));
console.log(names.join(' '));
