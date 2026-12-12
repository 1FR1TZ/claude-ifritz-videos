#!/usr/bin/env python3
"""Soft dissolve at every hard cut, applied to rendered frames in place (run only AFTER the render is DONE).

usage: python3 tools/dissolve.py [--cuts 189,380,...] [--len 8] [--frames frames]

Cuts default to the `a:` values of the SHOTS array in web/story.js (first shot excluded).
For a cut at frame c, frame c-1 (last frame of the old shot) is blended into frames c .. c+len-1
with a smoothstep weight, so the new shot fades in over ~0.25 s. A backup of every touched frame
goes to frames/_orig/ the first time, so running it twice never stacks the blend.
"""
import argparse, os, re, shutil
import cv2

ap = argparse.ArgumentParser()
ap.add_argument("--cuts", default="")
ap.add_argument("--len", type=int, default=8)
ap.add_argument("--frames", default="frames")
a = ap.parse_args()

if a.cuts:
    cuts = [int(x) for x in a.cuts.split(",") if x.strip()]
else:
    src = open("web/story.js", encoding="utf-8").read()
    block = src[src.index("SHOTS"):]
    block = block[: block.index("];")]
    cuts = [int(x) for x in re.findall(r"\ba:\s*(\d+)", block)][1:]

orig = os.path.join(a.frames, "_orig"); os.makedirs(orig, exist_ok=True)
fn = lambda f: os.path.join(a.frames, f"f{f:04d}.jpg")
def keep(f):
    b = os.path.join(orig, f"f{f:04d}.jpg")
    if not os.path.exists(b): shutil.copy(fn(f), b)
    return b
n = 0
for c in cuts:
    if not os.path.exists(fn(c - 1)): continue
    old = cv2.imread(keep(c - 1))
    for k in range(a.len):
        f = c + k
        if not os.path.exists(fn(f)): break
        new = cv2.imread(keep(f))
        t = (k + 1) / (a.len + 1); w = t * t * (3 - 2 * t)
        cv2.imwrite(fn(f), cv2.addWeighted(old, 1 - w, new, w, 0), [cv2.IMWRITE_JPEG_QUALITY, 95]); n += 1
print(f"{len(cuts)} cuts, {n} frames blended")
