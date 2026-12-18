#!/bin/bash
# Creates a new video project from the kit.
# usage: bash setup.sh ~/shorts/<slug> [assets_dir] [fonts_dir]
#   assets_dir: folder with the Kenney kits (default: ../../../assets/kenney next to this repo, or ~/shorts/assets)
#   fonts_dir:  folder with Anton-Regular.ttf and Poppins-Bold.ttf (default: ../../../assets/fontes)
# Needs: Node 22+, Python 3 (numpy, pillow, opencv-python), ffmpeg, Playwright with Chromium.
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"
DST="$1"; [ -z "$DST" ] && { echo "usage: setup.sh <project_dir> [assets_dir] [fonts_dir]"; exit 1; }
REPO="$(cd "$KIT/../../.." && pwd)"
ASSETS="${2:-$REPO/assets/kenney}"; [ -d "$ASSETS" ] || ASSETS="$HOME/shorts/assets"
FONTS="${3:-$REPO/assets/fontes}"
mkdir -p "$DST"/{work,frames,stills,out,final,fonts}
cp -r "$KIT"/web "$DST"/
cp "$KIT"/*.py "$KIT"/*.mjs "$KIT"/finish.sh "$DST"/
cp "$KIT"/RODADAS_modelo.md "$DST"/work/RODADAS.md
cp -r "$KIT"/tools "$DST"/
cp "$FONTS"/Anton-Regular.ttf "$FONTS"/Poppins-Bold.ttf "$DST"/fonts/ 2>/dev/null || echo "fonts not found in $FONTS (captions/covers need Anton + Poppins Bold)"
ln -sfn "$ASSETS" "$DST"/web/assets
cd "$DST"
# Playwright: reuse an install from an earlier project (no network needed), else try npm
if ! node --input-type=module -e "import 'playwright'" 2>/dev/null; then
  for nm in "$HOME"/shorts/*/node_modules; do
    if [ -d "$nm/playwright" ] && [ "$(cd "$nm/.." && pwd)" != "$DST" ]; then ln -sfn "$(readlink -f "$nm")" node_modules; break; fi
  done
fi
if ! node --input-type=module -e "import 'playwright'" 2>/dev/null; then
  npm i -s playwright >/dev/null 2>&1
  node --input-type=module -e "import 'playwright'" 2>/dev/null || echo "install Playwright: npm i playwright && npx playwright install chromium"
fi
python3 -c "import numpy, PIL, cv2" 2>/dev/null || echo "install: pip install numpy pillow opencv-python"
echo "project ready: $DST"
echo "web/story.js, web/world.js and web/cast.js are the worked example ('Quem desenha seu anime ganha quase nada'): replace them for the new video."
echo "hand/arm sprites (user library, not in GitHub): copy web/sprites/ from the last project if the video needs close-up hands."
