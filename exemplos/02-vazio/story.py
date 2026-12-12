# Shot table for "Como funciona o Vazio Roxo" (1813 frames @30).
import math
from eng import *
from cast import *
from worlds import *

N = 1813
SHOTS = [  # (id, a, b)
    ('hook', 0, 60), ('pull', 60, 130), ('untouch', 130, 252), ('limitless', 252, 418), ('distance', 418, 562),
    ('zeno', 562, 690), ('never', 690, 790), ('frozen', 790, 866), ('eyes', 866, 998), ('two', 998, 1068),
    ('blue', 1068, 1168), ('red', 1168, 1258), ('merge', 1258, 1340), ('big', 1340, 1406), ('erase', 1406, 1528),
    ('twist', 1528, 1642), ('opposite', 1642, 1766), ('outro', 1766, N)]
FLASH_AT = [132, 252, 998, 1304, 1528, 1742]

def shot_at(f):
    for s in SHOTS:
        if s[1] <= f < s[2]: return s
    return SHOTS[-1]

def flash(f):
    v = 0
    for a in FLASH_AT:
        if a - 1 <= f < a + 6: v = max(v, 1 - (f - a + 1) / 7)
    return v

def H_(ctx, x, y, f, sc=1.0, **kw):
    contact(ctx, x, y, 150 * sc)
    return character(ctx, x, y, HERO, f=f, seed=1, sc=sc, **kw)

def thrown(ctx, draw, f, t0, ta, p0, p1, floor, s=1.0, spin=0.25, hold=8):
    """object flies p0->p1 (arrives ta), freezes against the barrier, then drops"""
    if f < t0: return None
    if f < ta:
        t = (f - t0) / (ta - t0)
        x = lerp(p0[0], p1[0], t); y = lerp(p0[1], p1[1], t) - math.sin(t * math.pi) * 120; rot = (f - t0) * spin
    elif f < ta + hold:
        x, y = p1[0] + math.sin(f * 3) * 2, p1[1]; rot = (ta - t0) * spin
    else:
        t = (f - ta - hold) / 30.0
        x = p1[0] + t * 60; y = min(floor, p1[1] + 0.5 * 2600 * t * t); rot = (ta - t0) * spin + t * 3
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); draw(ctx, s); ctx.restore()
    return (x, y)

def lemni(a, t):
    d = 1 + math.sin(t) ** 2
    return a * math.cos(t) / d, a * math.sin(t) * math.cos(t) / d

def inf_path(ctx, cx, cy, a, prog, col, w, alpha=1.0, glw=True):
    n = max(2, int(120 * prog))
    pts = [(cx + lemni(a, -math.pi / 2 + 2 * math.pi * i / 120)[0], cy + lemni(a, -math.pi / 2 + 2 * math.pi * i / 120)[1]) for i in range(n)]
    stroke(ctx, pts, w + 10, WINK, alpha * 0.9)
    stroke(ctx, pts, w, col, alpha)
    stroke(ctx, pts, w * 0.35, '#ffffff', alpha)
    if glw: glow(ctx, pts[-1][0], pts[-1][1], w * 5, col, 0.8 * alpha)

# =============== shots ===============
def s_hook(f):
    L = LIGHTS['dusk']
    cam = cam_keys([(0, dict(x=110, y=60, z=2.25)), (60, dict(x=90, y=70, z=2.45))], f)
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, pig=(420, 0))
    def fg(ctx, lay):
        with lay(1.0) as c:
            h = H_(c, 0, 780, f, pose=dict(aR=(35, 105), aL=(10, 6)), face='smirk', look=(0.6, 0.2))
            hx, hy = h['aR']
            sphere(c, hx + 10, hy - 85, 40 + 3 * math.sin(f * 0.7), 'purple', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=11, L='dusk')

def s_pull(f):
    L = LIGHTS['dusk']
    cam = cam_keys([(60, dict(x=40, y=60, z=2.8)), (104, dict(x=0, y=230, z=1.02, e='out')), (130, dict(x=-20, y=240, z=0.98))], f)
    grow = back(ramp(f, 82, 94))
    fall = back(ramp(f, 100, 110), 1.2)
    pig_face = fall
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, pig=(420, fall))
    def fg(ctx, lay):
        with lay(1.0) as c:
            h = H_(c, 0, 780, f, pose=dict(aR=(35, 105), aL=(10, 6)), face='smirk', look=(0.6, -0.2 * grow), sway=0.3 * grow)
            hx, hy = h['aR']; r = 37 + 85 * grow + 4 * math.sin(f * 0.8)
            sphere(c, hx + 10, hy - 50 - r, r, 'purple', f)
            if 96 <= f < 104:  # pigeon shock mark
                text(c, '!', 470, -40, 90, '#ffffff')
    return dict(cam=cam, bg=bg, fg=fg, dof=lerp(11, 1.5, eout(ramp(f, 60, 100))), L='dusk')

def s_untouch(f):
    L = LIGHTS['dusk']
    cam = cam_keys([(130, dict(x=0, y=330, z=1.32)), (215, dict(x=30, y=320, z=1.42)), (230, dict(x=20, y=300, z=1.62, e='out')), (252, dict(x=20, y=300, z=1.66))], f)
    dx, dy, dr = kick(f, 224, 14)
    cam['x'] += dx; cam['y'] += dy; cam['r'] += dr
    cen = (0, 250); R = 330
    hits = [(166, can), (190, ball), (222, rock)]
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, pig=(420, 1))
    def fg(ctx, lay):
        with lay(1.0) as c:
            face = 'smirk' if f >= 222 else 'bored'
            H_(c, 0, 780, f, pose=dict(aL=(6, 2), aR=(6, 2), tilt=-4 if f > 222 else 0), face=face, look=(0.7, 0))
            ang = [-0.25, 0.15, -0.05]
            for (ta, dr_), a, s in zip(hits, ang, (2.0, 1.9, 2.6)):
                stop = (cen[0] + math.cos(a) * R, cen[1] + math.sin(a) * R)
                thrown(c, dr_, f, ta - 18, ta, (1050, stop[1] - 200), stop, 760, s)
            for ta, _ in hits:
                a = 1 - ramp(f, ta, ta + 12)
                if ta <= f: shimmer(c, cen[0], cen[1], R, a * (1.0 if ta == 222 else 0.7), f)
    return dict(cam=cam, bg=bg, fg=fg, dof=4, L='dusk')

def s_limitless(f):
    L = LIGHTS['night']
    cam = cam_keys([(252, dict(x=0, y=150, z=1.7)), (330, dict(x=0, y=170, z=1.6)), (410, dict(x=0, y=60, z=0.72)), (418, dict(x=0, y=55, z=0.7))], f)
    draw = smooth(ramp(f, 262, 300))
    flare = 1 - ramp(f, 300, 318) if f >= 300 else 0
    rings = smooth(ramp(f, 334, 395))
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, pig=(420, 1))
    def fg(ctx, lay):
        with lay(1.0) as c:
            pose = dict(aR=(150, 25), aL=(14, 8)) if f < 330 else dict(aR=(lerp(150, 120, ramp(f, 330, 345)), 10), aL=(lerp(14, 120, ramp(f, 330, 345)), 10))
            fingertip = H_(c, 0, 780, f, pose=pose, face='smirk' if f > 300 else 'deadpan', look=(0.5, -0.8))['aR']
            cx, cy = 120, -120
            if draw > 0:
                a = 170 * (1 + 0.6 * flare) * (1 - 0.5 * rings)
                if rings < 0.95: inf_path(c, cx, cy - 200 * rings, a, draw, '#5ff3ff', 16, 1 - rings)
                if flare > 0: glow(c, cx, cy, 500, '#5ff3ff', 0.6 * flare)
            if rings > 0:
                for k in range(10):
                    ang = k / 10 * 6.283 + f * 0.03
                    rr = 420 + 900 * rings
                    x, y = math.cos(ang) * rr, 300 + math.sin(ang) * rr * 0.45
                    inf_path(c, x, y, 60 + 60 * rings, 1, '#9fe8ff', 9, rings, glw=False)
    return dict(cam=cam, bg=bg, fg=fg, dof=lerp(9, 1, ramp(f, 340, 400)), L='night')

def s_distance(f):
    L = LIGHTS['night']
    cam = cam_keys([(418, dict(x=80, y=250, z=0.98)), (500, dict(x=60, y=260, z=1.0)), (540, dict(x=150, y=240, z=0.86)), (562, dict(x=160, y=240, z=0.84))], f)
    stretch = smooth(ramp(f, 515, 545))
    enter = eout(ramp(f, 424, 466))
    bx = lerp(1300, 520, enter)
    charge = ramp(f, 486, 500)
    run = f >= 486
    bx -= 130 * eout(charge)
    bsc = 1.12 * (1 - 0.32 * stretch)
    by = 780 - 120 * stretch
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            # space stretching: rings of the barrier ripple out from the hero and the floor streams away under the brute
            if stretch > 0:
                for k in range(7):
                    t = ((k / 7) + (f - 515) * 0.02) % 1.0
                    rr = 120 + t * 1200
                    a = stretch * (1 - t) * 0.9
                    c.save(); c.translate(-330, 790); c.scale(1, 0.22)
                    ring(c, 0, 0, rr, 10 / 0.22 * 0.3, '#5ff3ff', a); c.restore()
                    c.save(); c.translate(-330, 380); ring(c, 0, 0, rr * 0.8, 6, '#9fe8ff', a * 0.45); c.restore()
                x0, x1 = -170, bx - 60 * bsc
                for k in range(14):
                    t = ((k / 14) + f * 0.05) % 1.0
                    x = lerp(x0, x1, t ** 1.5); y = lerp(800, by + 10, t ** 1.5)
                    stroke(c, [(x, y - 12), (x + 70 * (1 - t), y - 12)], 7 * (1 - t) + 2, '#9fe8ff', stretch * 0.7)
                p = (bx - 330) / 2
                c.save(); c.translate(p, 260 - 30 * math.sin(f * 0.1)); c.scale(stretch, stretch)
                inf_path(c, 0, 0, 120, 1, '#5ff3ff', 12, stretch, glw=False); c.restore()
            H_(c, -330, 780, f, pose=dict(aL=(6, 2), aR=(6, 2)), face='bored' if stretch < 0.5 else 'smirk', look=(1, 0))
            ph = f * 0.55
            pose = dict(aL=(20, 10), aR=(20, 10))
            if run:
                pose = dict(aR=(60 + 40 * math.sin(ph), 60), aL=(60 - 40 * math.sin(ph), 60), fistL=True, fistR=True,
                            lL=(25 * math.sin(ph), 20), lR=(-25 * math.sin(ph), 20), lean=-10)
            elif f < 466:
                pose = dict(aR=(20 + 15 * math.sin(f * 0.4), 10), aL=(20 - 15 * math.sin(f * 0.4), 10), lL=(12 * math.sin(f * 0.4), 0), lR=(-12 * math.sin(f * 0.4), 0))
            contact(c, bx, by, 170 * bsc)
            character(c, bx, by - abs(math.sin(ph)) * 18 * run, BRUTE, pose, face='strain' if stretch > 0.4 else 'angry', f=f, seed=3, sc=bsc, flip=True)
            if stretch > 0.4:
                for k in range(3): sweat(c, bx - 60 * bsc, by - 900 * bsc, bsc, f, k)
    return dict(cam=cam, bg=bg, fg=fg, dof=2, L='night')

ZENO_BEATS = [584, 600, 621, 638, 655, 671]
CHEEK = (-230 + 148, 78)
PUNCH = dict(aR=(106, 0), fistR=True, aL=(25, 30), fistL=True, lL=(-14, 6), lR=(22, 0))
_HAND = {}
def punch_offset(sc=1.15):
    if sc not in _HAND:
        s_ = cairo.ImageSurface(cairo.FORMAT_RGB24, 4, 4); c_ = cairo.Context(s_)
        h = character(c_, 0, 0, BRUTE, PUNCH, face='strain', f=0, seed=3, sc=sc, flip=True)
        _HAND[sc] = h['aR']
    return _HAND[sc]

def big_fist(c, x, y, s=1.0, ghost=0.0):
    col = '#9fe8ff' if ghost else BRUTE['skin']; ink = '#5ff3ff' if ghost else INK; a = ghost if ghost else 1.0
    c.save(); c.translate(x, y); c.scale(s, s)
    rrect(c, -46, -44, 96, 88, 30, col, 9, ink, a)
    for k in range(3): stroke(c, [(-46, -22 + k * 22), (-10, -22 + k * 22)], 6, ink, a)
    rrect(c, -30, 22, 56, 28, 14, mul(col, 0.92), 8, ink, a)
    c.restore()

def punch_stage(c, f, gap, ghosts=(), hero_face='bored', yawn=False):
    sc = 1.15; ox, oy = punch_offset(sc)
    tx = CHEEK[0] + gap + 30 * sc; ty = CHEEK[1]
    bx, by = tx - ox, ty - oy
    contact(c, bx, by, 170 * sc)
    character(c, bx, by, BRUTE, PUNCH, face='strain', f=f, seed=3, sc=sc, flip=True)
    for k in range(3): sweat(c, bx - 40, by - 980, 1, f, k)
    H_(c, -230, 760, f, pose=dict(aL=(6, 2), aR=(6, 2)), face='yawn' if yawn else hero_face, look=(0.4, 0))
    big_fist(c, tx + 8, ty, 1.0)
    # afterimages of the fist at the previous halfway points
    for i, (g, a) in enumerate(ghosts):
        if a <= 0.01: continue
        gx = CHEEK[0] + g + 30 * sc + 8
        big_fist(c, gx, ty, 1.0, ghost=0.35 * a)
        glow(c, gx, ty, 70, '#5ff3ff', 0.2 * a)
    # thin barrier glint on the cheek
    stroke(c, [(CHEEK[0] + 3, ty - 70), (CHEEK[0] + 3, ty + 70)], 3, '#9fe8ff', 0.35 + 0.2 * math.sin(f * 0.6))

def zeno_state(f):
    n = sum(smooth(ramp(f, b - 2, b + 7)) for b in ZENO_BEATS[1:])
    gap = 400 * 0.5 ** n
    gap += (1 - eout(ramp(f, 564, 584))) * 380
    ghosts = []
    for k, b in enumerate(ZENO_BEATS[1:]):
        if f >= b + 2: ghosts.append((400 * 0.5 ** k, 1 - 0.5 * ramp(f, b, b + 40)))
    return n, gap, ghosts

def s_zeno(f):
    L = LIGHTS['night']
    n, gap, ghosts = zeno_state(f)
    z = 0.86 * 2 ** (n * 0.44)
    w = smooth(n / 2.2)
    cam = dict(x=lerp(CHEEK[0] + 330, CHEEK[0] + gap * 0.5 + 20 / z, w), y=lerp(300, CHEEK[1] - 40 / z, w), z=z, r=0.015 * math.sin(f * 0.05))
    for b in ZENO_BEATS[1:]:
        dx, dy, dr = kick(f, b + 1, 7, 5); cam['x'] += dx / z; cam['y'] += dy / z
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c: punch_stage(c, f, gap, ghosts)
    return dict(cam=cam, bg=bg, fg=fg, dof=8 + 2 * n, L='night')

def s_never(f):
    L = LIGHTS['night']
    gap = lerp(12.5, 5, smooth(ramp(f, 690, 745)))
    cam = cam_keys([(690, dict(x=CHEEK[0] + 30, y=CHEEK[1] - 20, z=3.9)), (708, dict(x=CHEEK[0] + 30, y=CHEEK[1] - 20, z=4.0)),
                    (742, dict(x=40, y=-20, z=1.75)), (790, dict(x=40, y=-10, z=1.85))], f)
    yawn = ramp(f, 752, 758) * (1 - ramp(f, 776, 784))
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            punch_stage(c, f, gap + math.sin(f * 2.1) * 1.5, (), yawn=yawn > 0.5)
            if 760 <= f < 776:
                a = 1 - ramp(f, 760, 776)
                glow(c, CHEEK[0] + gap / 2, CHEEK[1], 120, '#9fe8ff', 0.7 * a)
    return dict(cam=cam, bg=bg, fg=fg, dof=9, L='night')

def s_frozen(f):
    L = LIGHTS['night']
    cam = cam_keys([(790, dict(x=-140, y=290, z=0.98)), (866, dict(x=140, y=270, z=1.06))], f)
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, pig=(420, 1))
    def fg(ctx, lay):
        with lay(1.0) as c:
            j = lambda k: (math.sin(f * 1.7 + k) * 3, math.cos(f * 1.3 + k) * 3)
            # goons frozen mid-punch, leaning in
            for side, x in ((-1, -560), (1, 560)):
                contact(c, x, 790, 120)
                character(c, x + j(side)[0], 790, GOON, dict(aR=(92, -4), fistR=True, lean=12, lL=(-20, 10), lR=(25, 0)),
                          face='shock', f=f, seed=7 + side, sc=1.05, flip=(side > 0))
            H_(c, 0, 780, f, pose=dict(aL=(30, 120), aR=(30, 120)), face='bored', look=(0, 0.8))
            c.save(); c.translate(0, 330); book(c, 1.2); c.restore()
            items = [(tomato, -300, -60, 1.3), (pie, 300, -120, 1.3), (ball, -360, 300, 1.2), (can, 320, 260, 1.3)]
            for k, (dr, x, y, s) in enumerate(items):
                dx, dy = j(k); c.save(); c.translate(x + dx, y + dy); c.rotate(0.3 * k); dr(c, s); c.restore()
            c.save(); c.translate(150 + j(9)[0], -260); mosquito(c, 2.4, f); c.restore()
            shimmer(c, 0, 330, 440, 0.35 + 0.15 * math.sin(f * 0.3), f)
    return dict(cam=cam, bg=bg, fg=fg, dof=3, L='night')

def s_eyes(f):
    L = LIGHTS['night']
    cam = cam_keys([(866, dict(x=0, y=60, z=2.3)), (880, dict(x=0, y=60, z=2.4)), (930, dict(x=0, y=60, z=4.0)), (998, dict(x=0, y=62, z=4.3))], f)
    glowon = f >= 879
    flare = (1 - ramp(f, 904, 924)) if f >= 904 else 0
    tgt = ramp(f, 934, 946)
    def bg(ctx, lay): sky(ctx, L, f); city(ctx, lay, L, f, stage=False)
    def fg(ctx, lay):
        with lay(1.0) as c:
            h = H_(c, 0, 780, f, face='glow' if glowon else 'deadpan', look=(0, 0))
            hx, hy = h['head']
            if glowon:
                for sg in (-1, 1):
                    glow(c, hx + sg * 52, hy + 2, 90 + 120 * flare, '#5ff3ff', 0.55 + 0.4 * flare)
                    for i in range(3):
                        rr = 30 + ((f - 879) * 2.2 + i * 25) % 80
                        ring(c, hx + sg * 52, hy + 2, rr, 2.5, '#9fe8ff', max(0, 0.7 - rr / 115))
            if tgt > 0:
                for k in range(6):
                    x = hx + (rnd(k, 1) - 0.5) * 380; y = hy + (rnd(k, 2) - 0.5) * 600
                    x += math.sin(f * 0.05 + k) * 10
                    if abs(x - hx) < 140 and abs(y - hy) < 100: y += 160
                    s = lerp(2.2, 1, eout(ramp(f, 934 + k * 2, 944 + k * 2)))
                    a = tgt * (0.6 + 0.4 * math.sin(f * 0.5 + k))
                    dot(c, x, y, 5, '#ffd27a', a)
                    for q in range(4):
                        ang = q * math.pi / 2 + 0.785
                        stroke(c, [(x + math.cos(ang) * 16 * s, y + math.sin(ang) * 16 * s), (x + math.cos(ang) * 30 * s, y + math.sin(ang) * 30 * s)], 4, '#5ff3ff', a)
                    ring(c, x, y, 24 * s, 3, '#5ff3ff', a * 0.8)
    return dict(cam=cam, bg=bg, fg=fg, dof=10, L='night')

def s_two(f):
    L = LIGHTS['day']
    cam = cam_keys([(998, dict(x=0, y=250, z=1.15)), (1068, dict(x=0, y=220, z=1.32))], f)
    b = back(ramp(f, 1047, 1056)); r = back(ramp(f, 1052, 1061))
    lift = smooth(ramp(f, 1002, 1030))
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            h = H_(c, 0, 780, f, pose=dict(aL=(lerp(10, 80, lift), lerp(5, -60, lift)), aR=(lerp(10, 80, lift), lerp(5, -60, lift))), face='determined' if f > 1045 else 'deadpan', look=(0, -0.3))
            (lx, ly), (rx, ry) = h['aL'], h['aR']
            if b > 0: sphere(c, lx, ly - 70, 34 * b, 'blue', f, min(1, b))
            if r > 0: sphere(c, rx, ry - 70, 34 * r, 'red', f, min(1, r))
    return dict(cam=cam, bg=bg, fg=fg, dof=5, L='day')

def debris(c, f, k, x, y, s, rot):
    c.save(); c.translate(x, y); c.rotate(rot); PROPS[k % len(PROPS)](c, s); c.restore()

def s_blue(f):
    L = LIGHTS['day']
    cam = cam_keys([(1068, dict(x=120, y=200, z=0.82)), (1130, dict(x=140, y=180, z=0.86)), (1168, dict(x=160, y=170, z=0.8))], f)
    S = (260, 60)
    grow = back(ramp(f, 1072, 1082))
    mag = back(ramp(f, 1134, 1144))
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            if mag > 0:
                c.save(); c.translate(S[0], S[1] - 40); c.scale(mag * 1.2, mag * 1.2); magnet(c); c.restore()
            H_(c, -420, 820, f, pose=dict(aR=(110, -15), aL=(12, 6)), face='smirk', look=(1, -0.3), sway=0.4)
            for k in range(14):
                t0 = 1082 + k * 3.5; t1 = t0 + 34
                p = ein(ramp(f, t0, t1), 2.2)
                if p >= 1: continue
                a0 = rnd(k, 1) * 6.283; r0 = 900 + rnd(k, 2) * 500
                ang = a0 + p * 3.2; rr = r0 * (1 - p)
                x = S[0] + math.cos(ang) * rr; y = S[1] + math.sin(ang) * rr * 0.75
                debris(c, f, k, x, y, (1.1 + 0.5 * rnd(k, 3)) * (1 - 0.7 * p), f * 0.12 * (1 + k % 3))
            if f >= 1138:
                p = ein(ramp(f, 1138, 1160), 2)
                if p < 1: debris_car(c, lerp(-900, S[0], p), lerp(820, S[1], p), 1.2 * (1 - 0.7 * p), f * 0.15)
            r = 80 * grow + 5 * math.sin(f * 0.6)
            for i in range(10):
                ang = i / 10 * 6.283 - f * 0.09; rr = 180 + ((f * 9 + i * 41) % 320)
                stroke(c, [(S[0] + math.cos(ang) * rr, S[1] + math.sin(ang) * rr), (S[0] + math.cos(ang + 0.25) * (rr - 70), S[1] + math.sin(ang + 0.25) * (rr - 70))], 6, '#bfe3ff', 0.6 * grow)
            if grow > 0: sphere(c, S[0], S[1], r, 'blue', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=2.5, L='day')

def debris_car(c, x, y, s, rot):
    c.save(); c.translate(x, y); c.rotate(rot); car(c, s); c.restore()

def s_red(f):
    L = LIGHTS['day']
    cam = cam_keys([(1168, dict(x=150, y=200, z=0.95)), (1212, dict(x=150, y=200, z=1.0)), (1226, dict(x=150, y=180, z=0.78, e='out')), (1258, dict(x=170, y=180, z=0.75))], f)
    dx, dy, dr = kick(f, 1213, 30, 9); cam['x'] += dx; cam['y'] += dy; cam['r'] += dr
    S = (230, 90)
    grow = back(ramp(f, 1172, 1182))
    blast = ramp(f, 1213, 1250)
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            # brute in the distance, blown away
            bp = eout(ramp(f, 1218, 1250), 2)
            if bp < 1:
                bx = 900 + bp * 1500; by = 420 - math.sin(bp * 3) * 500
                character(c, bx, by, BRUTE, dict(aL=(150, 20), aR=(150, 20), lL=(40, 30), lR=(-30, 30)) if bp > 0 else None,
                          face='shock' if bp > 0 else 'angry', f=f, seed=3, sc=0.45, flip=True, tilt=bp * 6)
            H_(c, -380, 820, f, pose=dict(aR=(105, -10), aL=(12, 6)), face='determined', look=(1, 0), sway=0.6 * blast + 0.2)
            if f < 1213:
                for k in range(10):
                    ang = k / 10 * 6.283 + f * 0.05; rr = 110 + 20 * math.sin(f + k)
                    debris(c, f, k, S[0] + math.cos(ang) * rr, S[1] + math.sin(ang) * rr * 0.8, 0.6, f * 0.1 + k)
            else:
                for k in range(14):
                    ang = rnd(k, 5) * 6.283; d = eout(blast, 2) * (1200 + 500 * rnd(k, 6))
                    debris(c, f, k, S[0] + math.cos(ang) * (110 + d), S[1] + math.sin(ang) * (90 + d) * 0.8, 0.7 + blast, f * 0.3 + k)
                ring(c, S[0], S[1], 120 + 1600 * eout(blast), 40 * (1 - blast) + 4, '#ffd0b0', 1 - blast)
                ring(c, S[0], S[1], 80 + 1100 * eout(blast), 16 * (1 - blast) + 2, '#ffffff', 1 - blast)
                dust(c, S[0], 600, ramp(f, 1213, 1243), 3.0, seed=4)
            if grow > 0: sphere(c, S[0], S[1], 78 * grow * (1 + 0.25 * (1 - blast) * (f >= 1213)), 'red', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=2.5, L='day')

def s_merge(f):
    L = LIGHTS['day']
    cam = cam_keys([(1258, dict(x=0, y=120, z=1.3)), (1300, dict(x=0, y=60, z=1.5)), (1340, dict(x=0, y=50, z=1.6))], f)
    m = ein(ramp(f, 1266, 1305), 1.6)
    born = back(ramp(f, 1304, 1316))
    C0 = (0, -270)
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            if f < 1305: speedlines(c, C0[0], C0[1], f, 22, 300, 1200, '#ffffff', 0.25 * m)
            else: speedlines(c, C0[0], C0[1], f, 30, 260, 1300, '#e8c8ff', 0.35)
            H_(c, 0, 860, f, pose=dict(aL=(160, -20), aR=(160, -20)), face='determined' if f < 1304 else 'smirk', look=(0, 0.5), sway=0.5)
            if f < 1305:
                rr = 260 * (1 - m); ang = f * (0.12 + 0.5 * m)
                sphere(c, C0[0] + math.cos(ang) * rr, C0[1] + math.sin(ang) * rr * 0.5, 60, 'blue', f)
                sphere(c, C0[0] - math.cos(ang) * rr, C0[1] - math.sin(ang) * rr * 0.5, 60, 'red', f)
            else:
                sphere(c, C0[0], C0[1], 110 * born + 4 * math.sin(f * 0.9), 'purple', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=6, L='day')

def s_big(f):
    L = LIGHTS['storm']
    cam = cam_keys([(1340, dict(x=0, y=60, z=0.9, r=-0.06)), (1406, dict(x=40, y=40, z=1.0, r=-0.08))], f)
    cam['r'] += math.sin(f * 1.7) * 0.004
    fall = back(ramp(f, 1366, 1376), 1.2)
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f, props=False)
    def fg(ctx, lay):
        with lay(1.0) as c:
            c.save(); c.translate(620, 520); rock(c, 2.0, 3, '#8a7a8a'); c.restore()
            pigeon(c, 610, 450, 1.1, f, fall)
            for k in range(9):
                x = -700 + k * 170 + rnd(k, 1) * 60; y = 700 - ((f - 1340) * (3 + 2 * rnd(k, 2))) % 900
                c.save(); c.translate(x, y); rock(c, 0.35 + 0.3 * rnd(k, 3), k, '#9a8a9a'); c.restore()
            for k in range(6):
                pts = [(0, 820)]
                for q in range(5): pts.append((pts[-1][0] + (rnd(k, q) - 0.5) * 160 + (k - 2.5) * 60, pts[-1][1] + 40 + rnd(k, q + 7) * 50))
                stroke(c, pts, 6, WINK, 0.8)
            H_(c, 0, 820, f, pose=dict(aL=(165, -10), aR=(165, -10)), face='smirk', look=(0, -1), sway=1.0)
            r = 250 + 8 * math.sin(f * 0.5)
            sphere(c, 0, -450, r, 'purple', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=1.5, L='storm')

def erase_band(f):
    """screen-space band for the purple trail in s_erase: x from launch to sphere"""
    return None

def s_erase(f):
    L = LIGHTS['day']
    cam = cam_keys([(1406, dict(x=-420, y=60, z=0.62)), (1528, dict(x=1500, y=60, z=0.62, e='lin'))], f)
    p = ramp(f, 1414, 1522)
    sx = lerp(-900, 2600, p ** 1.05); sy = 20
    R = 230
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def bgpost(img):
        z = cam['z']
        X0 = W / 2 + (-900 - cam['x']) * z; X1 = W / 2 + (sx - cam['x']) * z
        Y = H / 2 + (sy - cam['y']) * z; r = R * z * 1.05
        return erase(img, X0, X1, Y, r, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            H_(c, -1080, 760, f, pose=dict(aR=(95, -5), aL=(12, 6)), face='smirk', look=(1, 0), sway=0.5)
            glow(c, sx, sy, R * 3.5, '#a04cff', 0.35)
            sphere(c, sx, sy, R, 'purple', f)
            for k in range(8):
                xx = sx - 300 - k * 120 - (f * 23 % 120); stroke(c, [(xx, sy - R * 0.8 + k * 40), (xx - 200, sy - R * 0.8 + k * 40)], 6, '#e8c8ff', 0.4)
    return dict(cam=cam, bg=bg, fg=fg, dof=0, L='day', bgpost=bgpost)

def erase(img, X0, X1, Y, r, f, Ytop=None):
    import numpy as np
    x0 = int(max(0, min(W, X0))); x1 = int(max(0, min(W, X1)))
    if x1 - x0 < 2: return img
    y0, y1 = int(max(0, Y - r)), int(min(H, Y + r))
    if y1 <= y0: return img
    mask = np.zeros((H, W), np.uint8)
    pts = []
    for x in range(x0, x1 + 1, 12):
        pts.append((x, Y - r + 6 * math.sin(x * 0.05)))
    for x in range(x1, x0 - 1, -12):
        pts.append((x, Y + r + 6 * math.sin(x * 0.043 + 1)))
    cv2.fillPoly(mask, [np.array(pts, np.int32)], 255)
    cv2.circle(mask, (int(X1), int(Y)), int(r), 255, -1)
    mask = cv2.GaussianBlur(mask, (0, 0), 2)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    ed = cv2.Canny(gray, 40, 120)
    ed = cv2.GaussianBlur(ed, (0, 0), 0.8)
    paper = np.full_like(img, (235, 243, 248))
    yy = np.arange(H)[:, None]; xx = np.arange(W)[None, :]
    gridm = ((yy % 64) == 0) | ((xx % 64) == 0)
    paper[gridm] = (222, 226, 232)
    paper = paper.astype(np.int16) - (ed[:, :, None].astype(np.int16) * 0.45).astype(np.int16)
    paper = np.clip(paper, 0, 255).astype(np.uint8)
    m = (mask.astype(np.float32) / 255)[:, :, None]
    out = (img.astype(np.float32) * (1 - m) + paper.astype(np.float32) * m).astype(np.uint8)
    # dark rim on the cut edge
    rim = cv2.morphologyEx(mask, cv2.MORPH_GRADIENT, np.ones((5, 5), np.uint8))
    out[rim > 128] = (60, 30, 70)
    return out

def s_twist(f):
    cam = cam_keys([(1528, dict(x=0, y=0, z=1.0)), (1560, dict(x=0, y=0, z=1.08)), (1642, dict(x=0, y=0, z=1.35, r=0.05))], f)
    dx, dy, dr = kick(f, 1560, 26, 9); cam['x'] += dx; cam['y'] += dy; cam['r'] += dr
    slide = smooth(ramp(f, 1570, 1590))
    red_in = back(ramp(f, 1588, 1598))
    flip = smooth(ramp(f, 1612, 1630))
    def bg(ctx, lay): void(ctx, lay, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            bx = lerp(0, -250, slide)
            if slide > 0:
                a = slide
                stroke(c, [(0, -900), (0, 900)], 10, '#ffffff', 0.85 * a); glow(c, 0, 0, 600, '#c8a8ff', 0.15 * a)
            # chevrons: blue pulls in, red pushes out
            def chev(x, y, ang, col, a):
                pts = [(x + math.cos(ang + 2.5) * 30, y + math.sin(ang + 2.5) * 30), (x, y), (x + math.cos(ang - 2.5) * 30, y + math.sin(ang - 2.5) * 30)]
                stroke(c, pts, 7, col, a)
            bcol = mix('#3a7bff', '#ff3a3a', flip)
            for k in range(8):
                ang = k / 8 * 6.283
                t = ((f * 0.03 + k * 0.13) % 1)
                dd_in = 260 - 120 * t; dd_out = 140 + 120 * t
                dd = lerp(dd_in, dd_out, flip)
                dirn = ang + math.pi if flip < 0.5 else ang
                chev(bx + math.cos(ang) * dd, math.sin(ang) * dd, dirn, mix('#9fd0ff', '#ffb0a0', flip), 0.8 * (1 - abs(flip - 0.5) * 0)) if f >= 1536 else None
                if red_in > 0:
                    chev(250 + math.cos(ang) * (140 + 120 * t), math.sin(ang) * (140 + 120 * t), ang, '#ffb0a0', 0.8 * min(1, red_in))
            c.save(); c.translate(bx, 0); c.scale(max(0.05, abs(math.cos(flip * math.pi))), 1)
            kind = 'blue' if flip < 0.5 else 'red'
            sphere(c, 0, 0, 120 * back(ramp(f, 1530, 1540)), kind, f); c.restore()
            if red_in > 0: sphere(c, 250, 0, 120 * red_in, 'red', f)
    return dict(cam=cam, bg=bg, fg=fg, dof=0, L='void')

def s_opposite(f):
    cam = cam_keys([(1642, dict(x=0, y=260, z=0.98)), (1700, dict(x=0, y=240, z=1.05)), (1742, dict(x=0, y=150, z=1.45, e='in')), (1766, dict(x=0, y=150, z=1.5))], f)
    dx, dy, dr = kick(f, 1743, 26, 9); cam['x'] += dx; cam['y'] += dy; cam['r'] += dr
    walk = smooth(ramp(f, 1656, 1700))
    reach = smooth(ramp(f, 1692, 1740))
    burst = back(ramp(f, 1742, 1752))
    def bg(ctx, lay): mirror_room(ctx, lay, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            x = lerp(560, 240, walk)
            st = math.sin(f * 0.5) * (walk > 0 and walk < 1)
            pose = dict(aR=(lerp(12, 82, reach), lerp(6, -10, reach)), aL=(12, 6), lL=(12 * st, 0), lR=(-12 * st, 0))
            H_(c, -x, 780, f, pose=pose, face='determined' if f < 1742 else 'smirk', look=(1, 0))
            contact(c, x, 780, 150)
            character(c, x, 780, TWIN, pose, face='determined' if f < 1742 else 'smirk', f=f, seed=4, flip=True, look=(1, 0))
            if f >= 1742:
                sphere(c, 0, 390, 88 * burst + 4 * math.sin(f), 'purple', f)
                ring(c, 0, 390, 140 + 1500 * eout(ramp(f, 1742, 1766)), 30 * (1 - ramp(f, 1742, 1766)) + 3, '#e8c8ff', 1 - ramp(f, 1742, 1766))
    return dict(cam=cam, bg=bg, fg=fg, dof=2, L='mirror')

def s_outro(f):
    L = LIGHTS['day']
    cam = cam_keys([(1766, dict(x=-60, y=200, z=1.4)), (1813, dict(x=-40, y=170, z=1.55))], f)
    wave = ramp(f, 1792, 1800)
    hop = math.sin(ramp(f, 1796, 1808) * math.pi) * 40
    def bg(ctx, lay): sky(ctx, L, f); canyon(ctx, lay, L, f)
    def bgpost(img):
        z = cam['z']; Y = H / 2 + (-260 - cam['y']) * z
        return erase(img, -10, W + 10, Y, 150 * z, f)
    def fg(ctx, lay):
        with lay(1.0) as c:
            a = (lerp(12, 150, wave), lerp(6, 20 + 25 * math.sin(f * 0.7), wave))
            H_(c, 0, 820 - hop, f, pose=dict(aR=a, aL=(12, 6)), face='smile' if f > 1772 else 'smirk', look=(0, 0))
    return dict(cam=cam, bg=bg, fg=fg, dof=5, L='day', bgpost=bgpost)

FN = {'hook': s_hook, 'pull': s_pull, 'untouch': s_untouch, 'limitless': s_limitless, 'distance': s_distance, 'zeno': s_zeno,
      'never': s_never, 'frozen': s_frozen, 'eyes': s_eyes, 'two': s_two, 'blue': s_blue, 'red': s_red, 'merge': s_merge,
      'big': s_big, 'erase': s_erase, 'twist': s_twist, 'opposite': s_opposite, 'outro': s_outro}

def scene(f):
    sid = shot_at(f)[0]; sc = FN[sid](f); sc['flash'] = flash(f); sc['id'] = sid; return sc
