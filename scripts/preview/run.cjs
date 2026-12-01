// Carga CanvasKit + fuente y ejecuta el bundle de vistas previas.
const path = require('node:path');
const fs = require('node:fs');
const CanvasKitInit = require('canvaskit-wasm/bin/full/canvaskit');
(async () => {
  const dir = path.dirname(require.resolve('canvaskit-wasm/bin/full/canvaskit'));
  globalThis.CanvasKit = await CanvasKitInit({ locateFile: (f) => path.join(dir, f) });
  const fontPath = require.resolve('@expo-google-fonts/press-start-2p/400Regular/PressStart2P_400Regular.ttf');
  globalThis.__FONT__ = new Uint8Array(fs.readFileSync(fontPath));
  require(path.resolve(process.argv[2]));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
