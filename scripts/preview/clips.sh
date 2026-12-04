#!/usr/bin/env bash
# Graba clips reales del juego y arma el GIF del README (requiere ffmpeg).
#   npm run preview:clips           -> docs/media/trailer.gif
#   npm run preview:clips -- drill  -> sólo graba el clip "drill" (sin GIF)
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=$(mktemp -d)
npx esbuild scripts/preview/clips.ts --bundle --platform=node --format=cjs \
  --alias:@shopify/react-native-skia=./scripts/preview/skia-shim.ts \
  --outfile="$OUT/clips.cjs" --log-level=warning
node scripts/preview/run.cjs "$OUT/clips.cjs" "$@"
[ $# -gt 0 ] && exit 0
command -v ffmpeg >/dev/null || { echo "ffmpeg no está instalado: quedan los PNG en preview/clips/"; exit 0; }
# Une los clips en orden en una sola secuencia de fotogramas
SEQ="$OUT/seq"; mkdir -p "$SEQ"; n=0
for clip in village drill bridge hook freeze piano ice star; do
  for f in preview/clips/$clip/*.png; do cp "$f" "$SEQ/$(printf '%05d' $n).png"; n=$((n+1)); done
done
mkdir -p docs/media
ffmpeg -loglevel error -y -framerate 15 -i "$SEQ/%05d.png" \
  -vf "split[a][b];[a]palettegen=max_colors=256:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle" \
  docs/media/trailer.gif
echo "docs/media/trailer.gif ($n fotogramas, $(du -h docs/media/trailer.gif | cut -f1))"
