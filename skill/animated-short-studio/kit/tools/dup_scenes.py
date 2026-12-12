#!/usr/bin/env python3
"""Find scenes that look too much like scenes of videos already delivered (mass production keeps it original).

usage:
  python3 tools/dup_scenes.py add  <name> [frames_dir]       store this video's shots in the library
  python3 tools/dup_scenes.py check [frames_dir] [--limit 0.35]  compare this video against the library

Library: $SCENE_LIB or ~/shorts/_scene_lib/<name>.npz. Each shot is described by two frames (50% and 85%
of the shot): grayscale detail (image minus its blurred self, so flat colour shifts don't matter) plus a
coarse colour grid. Distance = 1 - correlation (0 = identical). Pairs under --limit are reported; change
set, angle or light of the new shot until it clears. Shots come from SHOTS in web/story.js.
"""
import sys, os, re, glob
import numpy as np, cv2

LIB = os.environ.get("SCENE_LIB", os.path.expanduser("~/shorts/_scene_lib"))
argv = sys.argv[1:]
limit = 0.35
if "--limit" in argv:
    k = argv.index("--limit"); limit = float(argv[k + 1]); del argv[k:k + 2]
args = argv

def shots():
    src = open("web/story.js", encoding="utf-8").read()
    N = int(re.search(r"export const N\s*=\s*(\d+)", src).group(1))
    block = src[src.index("SHOTS"):]; block = block[: block.index("];")]
    st = [int(x) for x in re.findall(r"\ba:\s*(\d+)", block)]
    return [(s, (st[i + 1] - 1) if i + 1 < len(st) else N - 1) for i, s in enumerate(st)]

def desc(path):
    im = cv2.imread(path)
    if im is None: return None
    g = cv2.cvtColor(cv2.resize(im, (72, 128), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32)
    det = g - cv2.GaussianBlur(g, (0, 0), 6)
    col = cv2.resize(im, (6, 10), interpolation=cv2.INTER_AREA).astype(np.float32).ravel() / 255
    v = np.concatenate([det.ravel() / (det.std() + 1e-6), col * 8])
    return (v - v.mean()) / (v.std() + 1e-6)

def describe(fr):
    out = []
    for i, (a, b) in enumerate(shots()):
        ds = [desc(os.path.join(fr, f"f{int(a + (b - a) * q):04d}.jpg")) for q in (0.5, 0.85)]
        ds = [d for d in ds if d is not None]
        if ds: out.append((i, a, b, np.stack(ds)))
    return out

cmd = args[0] if args else "check"
if cmd == "add":
    name = args[1]; fr = args[2] if len(args) > 2 else "frames"
    os.makedirs(LIB, exist_ok=True); d = describe(fr)
    np.savez_compressed(os.path.join(LIB, name + ".npz"), meta=np.array([[i, a, b] for i, a, b, _ in d]),
                        desc=np.stack([x[3][0] for x in d]), desc2=np.stack([x[3][-1] for x in d]))
    print(f"{name}: {len(d)} shots stored in {LIB}")
else:
    fr = args[1] if len(args) > 1 else "frames"
    mine = describe(fr); hits = []
    for f in glob.glob(os.path.join(LIB, "*.npz")):
        z = np.load(f); name = os.path.basename(f)[:-4]
        for (i, a, b, D) in mine:
            for k, (j, ja, jb) in enumerate(z["meta"]):
                dist = min(1 - float(np.dot(D[x], z[key][k]) / len(D[x])) for x in range(len(D)) for key in ("desc", "desc2"))
                hits.append((dist, i, a, b, name, int(j)))
    hits.sort(); bad = [h for h in hits if h[0] <= limit]
    for dist, i, a, b, name, j in (bad or hits[:3]):
        print(f"{'REPEATED' if dist <= limit else 'closest'}: shot {i} ({a}-{b}) ~ {name} shot {j}: distance {dist:.3f}")
    print(f"{len(bad)} repeated shots (limit {limit}; same shot = 0, different videos usually > 0.6)")
