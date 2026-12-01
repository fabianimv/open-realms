import { writeFileSync } from 'node:fs';
import { buildGameAtlas } from '../src/game/sprites/gameAtlas';
import { encodePng } from './png';
const t0 = performance.now();
const a = buildGameAtlas();
console.log(`atlas ${a.width}x${a.height} frames=${a.frames.size} ${(performance.now() - t0).toFixed(1)}ms`);
writeFileSync('preview/atlas.png', encodePng(a.width, a.height, a.pixels, 2, [40, 44, 60]));
