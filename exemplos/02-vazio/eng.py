# 2.5D cartoon engine: cairo vector drawing + OpenCV compositing.
import math, numpy as np, cv2, cairocffi as cairo

W, H, FPS = 1080, 1920, 30
INK = (0.141, 0.090, 0.149)      # plum outline for characters
WINK = (0.06, 0.045, 0.07)       # world ink

# ---------------- maths ----------------
def clamp(x, a=0.0, b=1.0): return a if x < a else b if x > b else x
def lerp(a, b, t): return a + (b - a) * t
def ramp(f, a, b): return clamp((f - a) / (b - a)) if b != a else float(f >= a)
def smooth(t): t = clamp(t); return t * t * (3 - 2 * t)
def smoother(t): t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10)
def eout(t, p=3): t = clamp(t); return 1 - (1 - t) ** p
def ein(t, p=2): t = clamp(t); return t ** p
def back(t, s=1.7): t = clamp(t) - 1; return 1 + t * t * ((s + 1) * t + s)
def spring(t, k=4.0, d=5.0):
    t = max(t, 0.0); return 1 - math.exp(-d * t) * math.cos(k * math.pi * t)
def rnd(seed, k=0):
    x = math.sin(seed * 127.1 + k * 311.7) * 43758.5453; return x - math.floor(x)
def noise1(x, seed=0):
    i = math.floor(x); fr = x - i; u = fr * fr * (3 - 2 * fr)
    return lerp(rnd(i, seed) * 2 - 1, rnd(i + 1, seed) * 2 - 1, u)

def hexc(h):
    h = h.lstrip('#'); h = ''.join(ch * 2 for ch in h) if len(h) == 3 else h; return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def C(c): return hexc(c) if isinstance(c, str) else c
def mix(a, b, t): a, b = C(a), C(b); return tuple(lerp(a[i], b[i], t) for i in range(3))
def mul(a, k):
    a = C(a)
    if isinstance(k, (int, float)): k = (k, k, k)
    k = C(k) if isinstance(k, str) else k
    return tuple(min(1, a[i] * k[i]) for i in range(3))

# ---------------- camera ----------------
def cam_keys(keys, f):
    """keys: list of (frame, dict(x,y,z,r)), optional 'e' easing name on the destination key.
    Smootherstep glide between keys, slow creep inside holds."""
    if f <= keys[0][0]: k = dict(keys[0][1])
    elif f >= keys[-1][0]: k = dict(keys[-1][1])
    else:
        for (fa, A), (fb, B) in zip(keys, keys[1:]):
            if fa <= f <= fb:
                t = (f - fa) / (fb - fa)
                e = B.get('e', 'sm')
                t = {'sm': smoother, 'out': eout, 'in': ein, 'lin': lambda x: x, 'back': back}[e](t)
                k = {n: lerp(A.get(n, 0), B.get(n, A.get(n, 0)), t) for n in ('x', 'y', 'z', 'r')}
                break
    k.setdefault('r', 0)
    # creep: never fully static
    k['x'] += 6 * math.sin(f * 0.021 + 1.3); k['y'] += 4 * math.sin(f * 0.017)
    k['z'] *= 1 + 0.004 * math.sin(f * 0.013)
    return k

def kick(f, at, amp=22, dur=7):
    """flip-shake after an impact; returns dx, dy, droll"""
    if f < at or f > at + dur: return 0, 0, 0
    t = (f - at) / dur; a = amp * (1 - t) ** 2
    s = 1 if int(f - at) % 2 == 0 else -1
    return a * s, a * 0.6 * -s, 0.012 * s * (1 - t)

# ---------------- drawing ----------------
def set_col(ctx, c, a=1.0):
    c = C(c); ctx.set_source_rgba(c[0], c[1], c[2], a)

def path(ctx, pts, close=True):
    ctx.move_to(*pts[0])
    for p in pts[1:]: ctx.line_to(*p)
    if close: ctx.close_path()

def fill_ink(ctx, fill, lw, ink=INK, alpha=1.0):
    if fill is not None:
        set_col(ctx, fill, alpha)
        if lw: ctx.fill_preserve()
        else: ctx.fill()
    if lw:
        set_col(ctx, ink, alpha); ctx.set_line_width(lw)
        ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.stroke()

def poly(ctx, pts, fill, lw=10, ink=INK, alpha=1.0):
    path(ctx, pts); fill_ink(ctx, fill, lw, ink, alpha)

def ell(ctx, cx, cy, rx, ry, fill, lw=10, ink=INK, alpha=1.0, rot=0):
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(max(rx, .01), max(ry, .01))
    ctx.arc(0, 0, 1, 0, 2 * math.pi); ctx.restore(); fill_ink(ctx, fill, lw, ink, alpha)

def rrect(ctx, x, y, w, h, r, fill, lw=10, ink=INK, alpha=1.0):
    r = min(r, w / 2, h / 2)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0); ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi); ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi)
    ctx.close_path(); fill_ink(ctx, fill, lw, ink, alpha)

def stroke(ctx, pts, w, col=INK, alpha=1.0, close=False):
    path(ctx, pts, close); set_col(ctx, col, alpha); ctx.set_line_width(w)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.set_line_join(cairo.LINE_JOIN_ROUND); ctx.stroke()

def limb(ctx, pts, w, col, lw=8, ink=INK):
    stroke(ctx, pts, w + 2 * lw, ink); stroke(ctx, pts, w, col)

def dot(ctx, x, y, r, col=INK, alpha=1.0):
    ctx.arc(x, y, r, 0, 2 * math.pi); set_col(ctx, col, alpha); ctx.fill()

def superell(cx, cy, rx, ry, n=2.3, top=1.0, k=48):
    pts = []
    for i in range(k):
        a = 2 * math.pi * i / k; c, s = math.cos(a), math.sin(a)
        x = rx * math.copysign(abs(c) ** (2 / n), c)
        e = n if s > 0 else n * top
        y = ry * math.copysign(abs(s) ** (2 / e), s)
        pts.append((cx + x, cy + y))
    return pts

def glow(ctx, x, y, r, col, a=1.0, core=0.0):
    """additive radial glow"""
    c = C(col); g = cairo.RadialGradient(x, y, r * core, x, y, r)
    g.add_color_stop_rgba(0, c[0], c[1], c[2], a); g.add_color_stop_rgba(0.35, c[0], c[1], c[2], a * 0.45)
    g.add_color_stop_rgba(1, c[0], c[1], c[2], 0)
    ctx.save(); ctx.set_operator(cairo.OPERATOR_ADD); ctx.set_source(g)
    ctx.arc(x, y, r, 0, 2 * math.pi); ctx.fill(); ctx.restore()

def text(ctx, s, x, y, size, col, bold=True, anchor=0.5):
    ctx.select_font_face('DejaVu Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size); xb, yb, w, h, _, _ = ctx.text_extents(s)
    ctx.move_to(x - w * anchor - xb, y); set_col(ctx, col); ctx.show_text(s)

# ---------------- layers ----------------
class Layer:
    def __init__(self, ctx, cam): self.ctx, self.cam = ctx, cam
    def __call__(self, p):
        """context manager applying camera with parallax p"""
        cam = self.cam; ctx = self.ctx
        class _L:
            def __enter__(s):
                ctx.save(); ctx.translate(W / 2 + cam.get('sx', 0), H / 2 + cam.get('sy', 0))
                ctx.rotate(cam['r'] * min(1, p + 0.3)); z = cam['z'] ** p if p > 0 else 1
                ctx.scale(z, z); ctx.translate(-cam['x'] * p, -cam['y'] * p); return ctx
            def __exit__(s, *a): ctx.restore()
        return _L()

# ---------------- post ----------------
_yy, _xx = np.mgrid[0:H, 0:W]
_r = np.sqrt(((_xx - W / 2) / (W * 0.62)) ** 2 + ((_yy - H / 2) / (H * 0.6)) ** 2)
VIGN = np.clip(1.08 - 0.42 * _r ** 2.2, 0.55, 1.0).astype(np.float32)
VIGN8 = (VIGN * 255).astype(np.uint8)
VIGN8 = cv2.merge([VIGN8] * 3)
def _grain():
    rng = np.random.default_rng(7)
    lo = cv2.resize(rng.normal(0, 1, (48, 27)).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)
    mid = cv2.resize(rng.normal(0, 1, (240, 135)).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)
    st = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=9, sigmaY=1.2)
    g = 1 + 0.035 * lo + 0.03 * mid + 0.05 * st / st.std()
    g = np.clip(g * 235, 0, 255).astype(np.uint8)
    return cv2.merge([g] * 3)
GRAIN = _grain()   # multiply with scale 1/235 -> ~1.0 mean

def surf_to_np(s):
    s.flush(); a = np.ndarray((H, s.get_stride() // 4, 4), np.uint8, s.get_data())[:, :W]
    return a

def blur(img, px):
    if px <= 0.3: return img
    sm = cv2.resize(img, (W // 2, H // 2), interpolation=cv2.INTER_AREA)
    sm = cv2.GaussianBlur(sm, (0, 0), px / 2)
    return cv2.resize(sm, (W, H), interpolation=cv2.INTER_LINEAR)

def ink_edges(img, strength=0.85):
    """extra black ink on strong colour edges of the world (depth-less approximation)"""
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    return img
