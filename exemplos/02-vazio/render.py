import sys, os, numpy as np, cv2, cairocffi as cairo
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from eng import *
import story, warp

GRADE = {  # BGR gain, lift
    'dusk': ((0.97, 0.98, 1.04), (8, 0, 10)), 'night': ((1.04, 0.98, 0.95), (14, 4, 0)), 'day': ((1.0, 1.0, 1.02), (0, 0, 0)),
    'storm': ((1.04, 0.95, 1.0), (14, 0, 10)), 'void': ((1, 1, 1), (0, 0, 0)), 'mirror': ((1, 1, 1), (0, 0, 0))}

def render(f):
    sc = story.scene(f)
    cam = sc['cam']
    bgS = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(bgS); sc['bg'](ctx, Layer(ctx, cam))
    arr = surf_to_np(bgS)
    img = np.ascontiguousarray(arr[:, :, :3])
    img = cv2.multiply(img, GRAIN, scale=1 / 235)
    img = blur(img, sc.get('dof', 0))
    if sc.get('bgpost'): img = sc['bgpost'](img)
    buf = np.empty((H, W, 4), np.uint8); buf[:, :, :3] = img; buf[:, :, 3] = 255
    fgS = cairo.ImageSurface.create_for_data(memoryview(buf.reshape(-1)), cairo.FORMAT_RGB24, W, H, W * 4)
    ctx2 = cairo.Context(fgS); sc['fg'](ctx2, Layer(ctx2, cam)); fgS.flush()
    out = np.ascontiguousarray(buf[:, :, :3])
    g, l = GRADE.get(sc.get('L'), GRADE['day'])
    out = cv2.multiply(out, VIGN8, scale=1 / 255)
    out = cv2.transform(out, np.diag(g).astype(np.float32)) if g != (1, 1, 1) else out
    if any(l): out = cv2.add(out, np.full_like(out, l))
    fl = sc.get('flash', 0)
    if fl > 0: out = cv2.addWeighted(out, 1 - fl, np.full_like(out, 255), fl, 0)
    return out

def job(args):
    f, outdir = args
    p = f'{outdir}/f{f:04d}.jpg'
    if os.environ.get('RESUME') and os.path.exists(p): return f
    cv2.imwrite(p, render(warp.story_frame(f)), [cv2.IMWRITE_JPEG_QUALITY, 93]); return f

def parse(spec):
    out = []
    for part in spec.split(','):
        if '-' in part: a, b = map(int, part.split('-')); out += range(a, b + 1)
        else: out.append(int(part))
    return out

if __name__ == '__main__':
    outdir, spec = sys.argv[1], sys.argv[2]
    os.makedirs(outdir, exist_ok=True)
    frames = parse(spec)
    procs = int(os.environ.get('PROCS', 2))
    with Pool(procs) as pool:
        for i, f in enumerate(pool.imap_unordered(job, [(f, outdir) for f in frames], chunksize=4)):
            if i % 50 == 0: print(f'{i}/{len(frames)}', flush=True)
    print('done', len(frames))
