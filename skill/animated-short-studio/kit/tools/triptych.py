#!/usr/bin/env python3
"""Per-shot preview: START / MIDDLE / END of every shot, before the full render.

step 1  python3 tools/triptych.py frames      -> prints the frame list for render.mjs
step 2  node render.mjs stills/trip "<list>"
step 3  python3 tools/triptych.py sheet       -> stills/triptych.jpg (one row per shot)

Shots come from the `a:` values of SHOTS in web/story.js and `export const N`. Each row shows
the shot 6 frames after it starts (after the dissolve), the middle and 6 frames before it ends,
so you can see whether entry, hold and exit tell the beat's idea.
"""
import sys, re, os
from PIL import Image, ImageDraw

src = open("web/story.js", encoding="utf-8").read()
N = int(re.search(r"export const N\s*=\s*(\d+)", src).group(1))
block = src[src.index("SHOTS"):]; block = block[: block.index("];")]
starts = [int(x) for x in re.findall(r"\ba:\s*(\d+)", block)]
shots = [(s, (starts[i + 1] - 1) if i + 1 < len(starts) else N - 1) for i, s in enumerate(starts)]
pick = lambda a, b: [min(b, a + 6), (a + b) // 2, max(a, b - 6)]

if sys.argv[1:2] == ["frames"]:
    print(",".join(str(f) for a, b in shots for f in pick(a, b)))
else:
    d = "stills/trip"; tw, th = 240, 426
    im = Image.new("RGB", (3 * tw + 120, len(shots) * (th + 8)), "white"); dr = ImageDraw.Draw(im)
    for r, (a, b) in enumerate(shots):
        y = r * (th + 8); dr.text((8, y + 8), f"shot {r}\n{a}-{b}\n{(b - a + 1) / 30:.1f}s", fill="black")
        for c, f in enumerate(pick(a, b)):
            p = os.path.join(d, f"f{f:04d}.jpg")
            if os.path.exists(p): im.paste(Image.open(p).resize((tw, th)), (120 + c * tw, y))
    os.makedirs("stills", exist_ok=True); im.save("stills/triptych.jpg", quality=85)
    print("stills/triptych.jpg", len(shots), "shots")
