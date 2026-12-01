#!/usr/bin/env bash
# Genera vistas previas reales del juego en preview/*.png (requiere canvaskit-wasm)
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=$(mktemp -d)
npx esbuild scripts/preview/frames.ts --bundle --platform=node --format=cjs \
  --alias:@shopify/react-native-skia=./scripts/preview/skia-shim.ts \
  --outfile="$OUT/frames.cjs" --log-level=warning
node scripts/preview/run.cjs "$OUT/frames.cjs" "$@"
