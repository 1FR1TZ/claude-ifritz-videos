# Original flat bean-head cast: hero sorcerer, his mirror twin, a brute, goons, a pigeon. Plus props and effects.
import math
from eng import *

SKIN = '#ffe2c2'
HERO = dict(baggy=True, coat='#22242f', coat2='#17181f', trim='#8a8fa0', pants='#363a50', shoes='#141018',
            hair='#2b2450', hair2='#40377a', skin=SKIN, build='adult')
TWIN = dict(HERO, coat='#8a2534', coat2='#661a26', trim='#f0d27a', hair='#5a1a22', hair2='#8a2e38', pants='#5a1c28')
BRUTE = dict(shirt='#6a2a3c', robe='#6a2a3c', sash='#d9a441', beads=True, pants='#3b3f52', shoes='#2a2020', skin='#f0c29a', build='stout', bald=True)
GOON = dict(shirt='#3f5a4a', robe='#3f5a4a', sash='#c9443a', band='#ece4d0', pants='#3b3f52', shoes='#2a2020', skin='#ecd0b6', build='kid')

def _arm(ctx, sx, sy, side, a1, a2, L1, L2, w, col, hand, fist=False, lw=9):
    # side: +1 for screen-right arm, -1 for left. angles in degrees from straight down, outward positive
    t1 = math.radians(a1) * side; t2 = t1 + math.radians(a2) * side
    ex, ey = sx + math.sin(t1) * L1, sy + math.cos(t1) * L1
    hx, hy = ex + math.sin(t2) * L2, ey + math.cos(t2) * L2
    limb(ctx, [(sx, sy), (ex, ey), (hx, hy)], w, col, lw)
    r = 30 if fist else 21
    ell(ctx, hx, hy, r, r, hand, lw * 0.9)
    return hx, hy

def eyes(ctx, hx, hy, face, f, seed, look=(0, 0), s=1.0, lid_col=SKIN, glowcol=None):
    ex = 52 * s; ey = hy - 4; rx, ry = 30 * s, 36 * s
    bl = blink_at(f, seed)
    lid = {'deadpan': .45, 'smirk': .45, 'bored': .62, 'smile': .15, 'angry': .3, 'shock': 0,
           'glow': .05, 'yawn': .7, 'determined': .3, 'pointy': .2}.get(face, .3)
    lid = max(lid, bl)
    for sgn in (-1, 1):
        x = hx + sgn * ex
        if face == 'strain':
            stroke(ctx, [(x - 24 * s, ey - 16), (x + 4 * s * sgn * -1, ey), (x - 24 * s, ey + 16)] if sgn < 0 else
                   [(x + 24 * s, ey - 16), (x - 4 * s, ey), (x + 24 * s, ey + 16)], 9 * s)
            continue
        if face == 'faint':
            stroke(ctx, [(x - 20, ey - 20), (x + 20, ey + 20)], 9 * s); stroke(ctx, [(x + 20, ey - 20), (x - 20, ey + 20)], 9 * s)
            continue
        if face == 'happy':
            stroke(ctx, [(x - 22 * s, ey + 8), (x, ey - 14), (x + 22 * s, ey + 8)], 9 * s); continue
        big = 1.25 if face == 'shock' else 1.0
        ell(ctx, x, ey, rx * big, ry * big, '#ffffff', 7 * s)
        px, py = x + look[0] * 10 * s, ey + 6 + look[1] * 8 * s
        if face == 'glow':
            gc = glowcol or '#5ff3ff'
            ell(ctx, px, py, 19 * s, 19 * s, gc, 0)
            ell(ctx, px, py, 19 * s, 19 * s, None, 3 * s, ink='#1a6c8a')
            ell(ctx, px, py, 11 * s, 11 * s, None, 2.5 * s, ink='#ffffff')
            dot(ctx, px, py, 6 * s, '#0d3f55')
        else:
            dot(ctx, px, py, (9 if face == 'shock' else 13) * s, INK)
        if lid > 0.02:
            ctx.save(); ctx.translate(x, ey); ctx.scale(rx * big, ry * big)
            ctx.arc(0, 0, 1, 0, 2 * math.pi); ctx.restore(); ctx.save(); ctx.clip()
            ctx.rectangle(x - 60, ey - ry * 1.3, 120, ry * 2.6 * lid); set_col(ctx, lid_col); ctx.fill()
            ctx.restore()
            stroke(ctx, [(x - rx * 1.05, ey - ry + 2 * ry * lid), (x + rx * 1.05, ey - ry + 2 * ry * lid)], 8 * s)
    # brows
    if face in ('angry', 'strain', 'determined'):
        for sgn in (-1, 1):
            x = hx + sgn * ex
            stroke(ctx, [(x - sgn * 34 * s, ey - 52 * s), (x + sgn * 26 * s, ey - 34 * s)], 12 * s)
    if face == 'shock':
        for sgn in (-1, 1):
            x = hx + sgn * ex; ctx.save(); ctx.new_path()
            ctx.arc(x, ey - 60 * s, 26 * s, math.pi * 1.15, math.pi * 1.85); set_col(ctx, INK); ctx.set_line_width(9 * s); ctx.stroke(); ctx.restore()

def mouth(ctx, hx, hy, face, f, s=1.0, talk=0.0):
    my = hy + 82 * s
    if face in ('deadpan', 'bored', 'glow'):
        if talk > 0.05:
            ell(ctx, hx, my, 18 * s, 10 * s * talk + 4, '#5a1e28', 7 * s)
        else:
            stroke(ctx, [(hx - 22 * s, my), (hx + 22 * s, my)], 8 * s)
    elif face == 'smirk':
        stroke(ctx, [(hx - 26 * s, my + 2), (hx + 10 * s, my + 2), (hx + 30 * s, my - 12)], 8 * s)
    elif face in ('smile', 'happy', 'pointy'):
        ctx.new_path(); ctx.arc(hx, my - 22 * s, 36 * s, 0.25 * math.pi, 0.75 * math.pi)
        ctx.close_path(); fill_ink(ctx, '#5a1e28', 7 * s)
    elif face == 'angry':
        ctx.new_path(); ctx.arc(hx, my + 26 * s, 30 * s, 1.2 * math.pi, 1.8 * math.pi)
        set_col(ctx, INK); ctx.set_line_width(8 * s); ctx.set_line_cap(cairo.LINE_CAP_ROUND); ctx.stroke()
    elif face == 'strain':
        stroke(ctx, [(hx - 32 * s + k * 16 * s, my + (6 if k % 2 else -6) * s) for k in range(5)], 8 * s)
    elif face == 'determined':
        stroke(ctx, [(hx - 26 * s, my + 4), (hx + 20 * s, my), (hx + 28 * s, my + 6)], 8 * s)
    elif face == 'shock':
        ell(ctx, hx, my + 6, 20 * s, 28 * s, '#5a1e28', 7 * s)
    elif face == 'yawn':
        ell(ctx, hx, my + 4, 24 * s, 34 * s, '#5a1e28', 7 * s); ell(ctx, hx, my + 22, 14 * s, 9 * s, '#e86e78', 0)
    elif face == 'faint':
        stroke(ctx, [(hx - 24, my), (hx + 24, my)], 8 * s); ell(ctx, hx + 8, my + 18, 12, 16, '#e86e78', 6)

def blink_at(f, seed):
    f = int(round(f))
    # blink every ~2.3-3.6 s, 5 frames long
    per = 70 + int(rnd(seed, 3) * 40); ph = (f + int(rnd(seed, 5) * per)) % per
    return {0: 0.5, 1: 1, 2: 1, 3: 0.6, 4: 0.25}.get(ph, 0)

def hair_hero(ctx, hx, hy, rx, ry, col, col2, sway=0.0):
    # messy spiky crown, original design (dark, short, swept tufts)
    pts = []
    n = 9
    for i in range(n + 1):
        t = i / n; a = math.pi * (1.05 + 0.9 * t)
        x = hx + math.cos(a) * rx * 1.04; y = hy + math.sin(a) * ry * 1.02 + 18
        pts.append((x, y))
        if i < n:
            a2 = math.pi * (1.05 + 0.9 * (t + 0.5 / n))
            L = 1.32 + 0.12 * math.sin(i * 2.3)
            pts.append((hx + math.cos(a2) * rx * L + sway * 30 * (1 - abs(math.cos(a2))), hy + math.sin(a2) * ry * L - 6))
    pts += [(hx + rx * 0.92, hy - ry * 0.25), (hx + rx * 0.4, hy - ry * 0.55), (hx - rx * 0.1, hy - ry * 0.48),
            (hx - rx * 0.6, hy - ry * 0.3), (hx - rx * 0.95, hy - ry * 0.05)]
    poly(ctx, pts, col, 10)
    stroke(ctx, [(hx - rx * 0.55, hy - ry * 0.72), (hx - rx * 0.1, hy - ry * 0.86), (hx + rx * 0.35, hy - ry * 0.8)], 12, col2)

def head(ctx, hx, hy, spec, face, f, seed, s=1.0, look=(0, 0), talk=0.0, tilt=0.0, glowcol=None, sway=0.0):
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(tilt); ctx.translate(-hx, -hy)
    stout = spec.get('build') == 'stout'
    rx, ry = (165, 168) if stout else (148, 162)
    rx *= s; ry *= s
    pts = superell(hx, hy, rx, ry, n=2.6 if stout else 2.25, top=0.85 if not stout else 1.0)
    poly(ctx, pts, spec['skin'], 11)
    # shading crescent (light from upper left)
    ctx.save(); path(ctx, pts); ctx.clip()
    ell(ctx, hx + rx * 0.95, hy + ry * 0.45, rx * 0.95, ry * 1.2, mul(spec['skin'], (0.93, 0.82, 0.8)), 0, alpha=0.45)
    ctx.restore(); poly(ctx, pts, None, 11)
    if stout:  # stubble + ears
        for i in range(14):
            dot(ctx, hx - 70 + rnd(seed, i) * 140, hy + 95 + rnd(seed, i + 30) * 45, 3.2, mul(spec['skin'], 0.62))
    eyes(ctx, hx, hy, face, f, seed, look, s, spec['skin'], glowcol)
    mouth(ctx, hx, hy, face, f, s, talk)
    if 'hair' in spec: hair_hero(ctx, hx, hy, rx, ry, spec['hair'], spec['hair2'], sway)
    if spec.get('band'):
        ctx.save(); pts_ = superell(hx, hy, rx, ry, 2.25, 0.85); path(ctx, pts_); ctx.clip()
        ctx.rectangle(hx - rx * 1.2, hy - ry * 0.62, rx * 2.4, ry * 0.2); set_col(ctx, spec['band']); ctx.fill()
        stroke(ctx, [(hx - rx * 1.2, hy - ry * 0.62), (hx + rx * 1.2, hy - ry * 0.62)], 5)
        stroke(ctx, [(hx - rx * 1.2, hy - ry * 0.42), (hx + rx * 1.2, hy - ry * 0.42)], 5)
        ctx.restore(); poly(ctx, pts_, None, 11)
        for k in (0, 1): limb(ctx, [(hx - rx * 0.95, hy - ry * 0.5), (hx - rx * 1.35, hy - ry * (0.3 - 0.25 * k) + math.sin(f * 0.3 + k) * 8)], 16, spec['band'], 5)
    if spec.get('cap'):
        ctx.new_path(); ctx.arc(hx, hy - ry * 0.35, rx * 1.02, math.pi, 2 * math.pi); ctx.close_path(); fill_ink(ctx, spec['cap'], 10)
        rrect(ctx, hx - rx * 0.2, hy - ry * 0.42, rx * 1.55, 26, 10, mul(spec['cap'], .8), 9)
    ctx.restore()

def character(ctx, x, y, spec, pose=None, face='deadpan', f=0, seed=1, sc=1.0, flip=False, look=(0, 0), talk=0.0,
              tilt=0.0, glowcol=None, sway=0.0, bob=0.0):
    """soles at (x, y). pose keys: aL,aR (a1,a2) arms; lL,lR (a1,a2) legs; fistL/fistR; lean (deg)"""
    p = dict(aL=(12, 8), aR=(12, 8), lL=(4, 0), lR=(4, 0), lean=0)
    if pose: p.update(pose)
    ctx.save(); ctx.translate(x, y); ctx.scale(sc * (-1 if flip else 1), sc)
    breathe = math.sin(f * 0.11 + seed) * 0.012
    ctx.rotate(math.radians(p['lean']) * 0.35)
    stout = spec.get('build') == 'stout'; kid = spec.get('build') == 'kid'
    legL = 150 if not kid else 105
    hipY = -2 * legL + 8; sh = hipY - (250 if not stout else 270) * (1 + breathe)
    bw = 105 if not stout else 150
    if kid: sh = hipY - 190; bw = 85
    lw = 10
    pants = spec.get('pants', '#333'); shoes = spec.get('shoes', INK)
    # legs
    for side, key in ((-1, 'lL'), (1, 'lR')):
        a1, a2 = p[key]; hx0 = side * bw * 0.42
        t1 = math.radians(a1) * side; t2 = t1 + math.radians(a2) * side
        kx, ky = hx0 + math.sin(t1) * legL, hipY + math.cos(t1) * legL
        fx, fy = kx + math.sin(t2) * legL, ky + math.cos(t2) * legL
        if spec.get('baggy'):
            ax, ay = lerp(kx, fx, 0.8), lerp(ky, fy, 0.8)
            limb(ctx, [(hx0, hipY + 20), (lerp(hx0, kx, 0.5) + side * 22, lerp(hipY, ky, 0.5)), (kx + side * 26, ky + 30), (ax, ay - 30)], 118, pants, lw)
            ctx.save(); ctx.translate(kx + side * 26, ky + 10)
            stroke(ctx, [(-30 * side, -60), (8 * side, 0), (-20 * side, 70)], 5, mul(pants, 0.6)); ctx.restore()
            rrect(ctx, ax - 34, ay - 14, 68, 30, 10, mul(pants, 0.85), lw)
            limb(ctx, [(ax, ay + 14), (fx, fy - 8)], 26, mul(pants, 0.85), lw)
        else:
            limb(ctx, [(hx0, hipY), (kx, ky), (fx, fy)], 34 if not stout else 44, pants, lw)
        poly(ctx, [(fx - 30, fy - 18), (fx + 30 + side * 22, fy - 14), (fx + 34 + side * 22, fy + 6), (fx - 32, fy + 6)], shoes, lw)
    # arms behind? (drawn after torso, in front)
    coat = spec.get('coat')
    if coat:
        # long coat to the knees, flared
        hem = (hipY + 40 if spec.get('baggy') else hipY + legL * 0.95) + math.sin(f * 0.2 + seed) * 4 * sway
        sw = sway * 40
        fl = 1.08 if spec.get('baggy') else 1.25
        pts = [(-bw * 0.95, sh + 30), (-bw * 0.55, sh - 10), (bw * 0.55, sh - 10), (bw * 0.95, sh + 30),
               (bw * 1.02, hipY - 40), (bw * fl + sw * .3, hem), (0 + sw * 0.2, hem + 8), (-bw * fl + sw * .3, hem), (-bw * 1.02, hipY - 40)]
        poly(ctx, pts, coat, lw)
        ctx.save(); path(ctx, pts); ctx.clip()
        poly(ctx, [(bw * 0.25, sh - 20), (bw * 1.6, sh), (bw * 1.6 + sw, hem + 20), (bw * 0.3 + sw, hem + 20)], spec['coat2'], 0)
        ctx.restore(); poly(ctx, pts, None, lw)
        if spec.get('baggy'):
            stroke(ctx, [(bw * 0.42, sh - 6), (bw * 0.42, hem + 4)], 6)
            ell(ctx, bw * 0.58, sh + 14, 9, 9, spec['trim'], 5)
            stroke(ctx, [(-bw * 0.95, hipY - 10), (bw * 0.95, hipY - 10)], 4, mul(coat, 0.6))
        else:
            stroke(ctx, [(0, sh + 20), (0 + sw * 0.5, hem)], 6)
            for k in range(3): ell(ctx, 18, sh + 70 + k * 70, 9, 9, spec['trim'], 5)
        # high collar
        poly(ctx, [(-bw * 0.62, sh - 4), (-bw * 0.5, sh - 70), (bw * 0.5, sh - 70), (bw * 0.62, sh - 4), (0, sh + 26)], spec['coat2'], lw)
    else:
        shirt = spec['shirt']
        if spec.get('robe'):
            rb = spec['robe']; hem = hipY + legL * 0.85
            pts = [(-bw * 0.95, sh + 20), (-bw * 0.5, sh - 14), (bw * 0.5, sh - 14), (bw * 0.95, sh + 20),
                   (bw * 1.05, hipY - 20), (bw * 1.28, hem), (0, hem + 10), (-bw * 1.28, hem), (-bw * 1.05, hipY - 20)]
            poly(ctx, pts, rb, lw)
            ctx.save(); path(ctx, pts); ctx.clip()
            poly(ctx, [(bw * 0.3, sh - 20), (bw * 1.6, sh), (bw * 1.6, hem + 20), (bw * 0.4, hem + 20)], mul(rb, 0.75), 0)
            ctx.restore(); poly(ctx, pts, None, lw)
            # crossed collar + sash with a paper talisman
            stroke(ctx, [(-bw * 0.45, sh - 10), (bw * 0.2, hipY - 40)], 14, mul(rb, 1.35)); stroke(ctx, [(-bw * 0.45, sh - 10), (bw * 0.2, hipY - 40)], 4)
            stroke(ctx, [(bw * 0.45, sh - 10), (-bw * 0.05, (sh + hipY) / 2)], 14, mul(rb, 1.35)); stroke(ctx, [(bw * 0.45, sh - 10), (-bw * 0.05, (sh + hipY) / 2)], 4)
            rrect(ctx, -bw * 1.06, hipY - 46, bw * 2.12, 40, 8, spec['sash'], lw)
            rrect(ctx, bw * 0.35, hipY - 20, 34, 70, 3, '#f4ecd0', 5)
            stroke(ctx, [(bw * 0.35 + 17, hipY - 8), (bw * 0.35 + 17, hipY + 36)], 4, '#c0353a')
            if spec.get('beads'):
                for k in range(11):
                    a = math.pi * (0.15 + 0.7 * k / 10)
                    ell(ctx, math.cos(a) * bw * 0.62, sh - 10 + math.sin(a) * 70, 13, 13, '#4a2a1a' if k != 5 else '#d9a441', 4)
        else:
            pts = superell(0, (sh + hipY) / 2, bw, (hipY - sh) / 2 + 20, 2.4)
            poly(ctx, pts, shirt, lw)
            ctx.save(); path(ctx, pts); ctx.clip()
            ell(ctx, bw * 0.7, (sh + hipY) / 2 + 30, bw * 0.8, (hipY - sh) * 0.7, mul(shirt, 0.72), 0, alpha=0.7)
            ctx.restore(); poly(ctx, pts, None, lw)
            poly(ctx, [(-bw * 1.02, hipY - 30), (bw * 1.02, hipY - 30), (bw, hipY + 18), (-bw, hipY + 18)], pants, lw)
    # arms
    armw = 30 if not stout else 52
    hands = {}
    L1, L2 = (125, 120) if not kid else (90, 85)
    if stout: L1, L2 = 135, 125
    sleeve = coat or spec.get('skin') if stout else (coat or spec.get('shirt'))
    for side, key, fk in ((-1, 'aL', 'fistL'), (1, 'aR', 'fistR')):
        a1, a2 = p[key]
        col = coat if coat else (spec.get('robe') or spec['skin'])
        hands[key] = _arm(ctx, side * bw * 0.85, sh + 40, side, a1, a2, L1, L2, armw, col, spec['skin'], p.get(fk, False), lw)
    # head
    hy = sh - (175 if not stout else 150) + bob
    head(ctx, 0, hy, spec, face, f, seed, 1.0 if not kid else 0.86, look, talk, math.radians(p.get('tilt', 0)) + tilt, glowcol, sway)
    ctx.restore()
    # return world-space hand positions
    out = {}
    for k, (hx_, hy_) in hands.items():
        out[k] = (x + hx_ * sc * (-1 if flip else 1), y + hy_ * sc)
    out['head'] = (x, y + hy * sc)
    return out

def contact(ctx, x, y, w, a=0.28):
    ell(ctx, x, y + 4, w, w * 0.16, (0.05, 0.03, 0.08), 0, alpha=a)

def pigeon(ctx, x, y, s=1.0, f=0, fallen=0.0, face='bored'):
    ctx.save(); ctx.translate(x, y); ctx.rotate(-fallen * math.pi / 2); ctx.scale(s, s)
    for k in (-1, 1): stroke(ctx, [(k * 12, -20), (k * 14, 0)], 6, '#d86a3a')
    poly(ctx, superell(0, -60, 55, 42, 2.2), '#8d96aa', 8)
    poly(ctx, [(-40, -70), (-95, -58), (-40, -45)], '#6b7488', 8)
    ell(ctx, 38, -112, 30, 32, '#9aa3b8', 8)
    ell(ctx, 28, -88, 18, 10, '#6aa889', 0, alpha=.8)
    poly(ctx, [(64, -114), (86, -108), (64, -102)], '#e8b64a', 6)
    if fallen > .5:
        stroke(ctx, [(36, -124), (52, -108)], 5); stroke(ctx, [(52, -124), (36, -108)], 5)
    else:
        ell(ctx, 44, -118, 9, 10, '#fff', 4); dot(ctx, 47, -116, 4)
        stroke(ctx, [(34, -124), (56, -124)], 4)
    ctx.restore()

# ---------------- props ----------------
def crate(ctx, s=1.0, ink=WINK):
    rrect(ctx, -60 * s, -60 * s, 120 * s, 120 * s, 6, '#c98a45', 8, ink)
    for k in (-1, 1): stroke(ctx, [(-60 * s, k * 25 * s), (60 * s, k * 25 * s)], 5, ink)
    stroke(ctx, [(-55 * s, -55 * s), (55 * s, 55 * s)], 7, '#a06a30'); stroke(ctx, [(-55 * s, -55 * s), (55 * s, 55 * s)], 2, ink)
def barrel(ctx, s=1.0, ink=WINK):
    poly(ctx, superell(0, 0, 50 * s, 70 * s, 3.2), '#b84a32', 8, ink)
    for k in (-1, 1): stroke(ctx, [(-50 * s, k * 38 * s), (50 * s, k * 38 * s)], 9, '#5a5a66'); stroke(ctx, [(-50 * s, k * 38 * s), (50 * s, k * 38 * s)], 2, ink)
def rock(ctx, s=1.0, seed=1, col='#a59484', ink=WINK):
    pts = [(math.cos(a) * 60 * s * (0.75 + 0.35 * rnd(seed, i)), math.sin(a) * 48 * s * (0.75 + 0.35 * rnd(seed, i + 9)))
           for i, a in enumerate([j * 2 * math.pi / 9 for j in range(9)])]
    poly(ctx, pts, col, 8, ink)
    poly(ctx, [(p[0] * 0.5 + 12 * s, p[1] * 0.5 + 14 * s) for p in pts[:5]], mul(col, .8), 0, alpha=.6)
def cone(ctx, s=1.0, ink=WINK):
    poly(ctx, [(-22 * s, -80 * s), (22 * s, -80 * s), (44 * s, 0), (-44 * s, 0)], '#f07a2a', 8, ink)
    poly(ctx, [(-33 * s, -40 * s), (33 * s, -40 * s), (38 * s, -24 * s), (-38 * s, -24 * s)], '#ffffff', 0)
    rrect(ctx, -58 * s, -6 * s, 116 * s, 14 * s, 4, '#d0602a', 7, ink)
def sign(ctx, s=1.0, ink=WINK):
    rrect(ctx, -7 * s, -40 * s, 14 * s, 160 * s, 4, '#9aa0aa', 7, ink)
    pts = [(math.cos(math.pi / 8 + k * math.pi / 4) * 62 * s, -90 * s + math.sin(math.pi / 8 + k * math.pi / 4) * 62 * s) for k in range(8)]
    poly(ctx, pts, '#d8443a', 8, ink); poly(ctx, [(p[0] * 0.8, -90 * s + (p[1] + 90 * s) * 0.8) for p in pts], None, 4, '#ffffff')
def car(ctx, s=1.0, col='#3aa0c8', ink=WINK):
    rrect(ctx, -130 * s, -70 * s, 260 * s, 70 * s, 18, col, 9, ink)
    poly(ctx, [(-75 * s, -70 * s), (-50 * s, -125 * s), (60 * s, -125 * s), (90 * s, -70 * s)], col, 9, ink)
    poly(ctx, [(-58 * s, -76 * s), (-40 * s, -114 * s), (5 * s, -114 * s), (5 * s, -76 * s)], '#cfeaf5', 6, ink)
    poly(ctx, [(15 * s, -76 * s), (15 * s, -114 * s), (55 * s, -114 * s), (75 * s, -76 * s)], '#cfeaf5', 6, ink)
    for k in (-1, 1): ell(ctx, k * 80 * s, 0, 32 * s, 32 * s, '#2a2630', 8, ink); ell(ctx, k * 80 * s, 0, 13 * s, 13 * s, '#b0b4bc', 4, ink)
def tire(ctx, s=1.0, ink=WINK):
    ell(ctx, 0, 0, 46 * s, 46 * s, '#2a2630', 8, ink); ell(ctx, 0, 0, 20 * s, 20 * s, '#8a8e96', 5, ink)
def can(ctx, s=1.0, ink=WINK):
    rrect(ctx, -22 * s, -38 * s, 44 * s, 76 * s, 8, '#e04848', 6, ink); stroke(ctx, [(-22 * s, -8 * s), (22 * s, -8 * s)], 8, '#ffffff')
def tomato(ctx, s=1.0, ink=INK):
    ell(ctx, 0, 0, 38 * s, 32 * s, '#e0453a', 7, ink); poly(ctx, [(-14 * s, -30 * s), (0, -22 * s), (14 * s, -30 * s), (0, -40 * s)], '#4a9a3a', 5, ink)
def pie(ctx, s=1.0, ink=INK):
    poly(ctx, [(-50 * s, 0), (50 * s, 0), (40 * s, 18 * s), (-40 * s, 18 * s)], '#c98a45', 7, ink)
    ell(ctx, 0, -2 * s, 52 * s, 18 * s, '#fff6ea', 7, ink); dot(ctx, 0, -10 * s, 9 * s, '#d83a4a')
def ball(ctx, s=1.0, ink=INK):
    ell(ctx, 0, 0, 34 * s, 34 * s, '#f2c23a', 7, ink); stroke(ctx, [(-34 * s, 0), (34 * s, 0)], 5, ink)
    ctx.new_path(); ctx.arc(0, 0, 34 * s, -0.5, 0.5); ctx.set_line_width(5); set_col(ctx, ink); ctx.stroke()
def mosquito(ctx, s=1.0, f=0):
    ell(ctx, 0, 0, 16 * s, 8 * s, '#4a4050', 4); ell(ctx, 14 * s, -3 * s, 7 * s, 7 * s, '#4a4050', 4)
    stroke(ctx, [(20 * s, -2 * s), (36 * s, 4 * s)], 3)
    wf = math.sin(f * 2.5) * 0.4
    for k in (-1, 1): ell(ctx, -2 * s, -10 * s, 12 * s, 6 * s, '#e6f2ff', 3, alpha=.8, rot=k * 0.5 + wf)
def book(ctx, s=1.0, col='#3a8a6a'):
    poly(ctx, [(-70 * s, -50 * s), (0, -40 * s), (70 * s, -50 * s), (70 * s, 40 * s), (0, 50 * s), (-70 * s, 40 * s)], col, 8)
    poly(ctx, [(-62 * s, -42 * s), (0, -32 * s), (62 * s, -42 * s), (62 * s, 32 * s), (0, 42 * s), (-62 * s, 32 * s)], '#fbf4e4', 5)
    stroke(ctx, [(0, -32 * s), (0, 42 * s)], 5)
    for k in range(4):
        for sd in (-1, 1): stroke(ctx, [(sd * 12 * s, (-18 + k * 14) * s), (sd * 50 * s, (-22 + k * 14) * s)], 3, '#9a9488')
def magnet(ctx, s=1.0, ink=WINK):
    ctx.save(); ctx.scale(s, s)
    ctx.new_path(); ctx.arc(0, 0, 200, math.pi, 2 * math.pi); ctx.line_to(200, 220); ctx.line_to(110, 220); ctx.line_to(110, 0)
    ctx.arc_negative(0, 0, 110, 0, math.pi); ctx.line_to(-110, 220); ctx.line_to(-200, 220); ctx.close_path()
    fill_ink(ctx, '#d8443a', 12, ink)
    for sd in (-1, 1): rrect(ctx, sd * 155 - 45, 160, 90, 70, 4, '#e8e8ee', 10, ink)
    ctx.restore()

PROPS = [crate, barrel, rock, cone, sign, tire, can, crate, rock, barrel]

# ---------------- effects ----------------
def sphere(ctx, x, y, r, kind, f, a=1.0):
    col = {'blue': ('#3a7bff', '#bfe3ff', '#1a2f9a'), 'red': ('#ff3a3a', '#ffd0b0', '#8a1020'),
           'purple': ('#a04cff', '#f2ddff', '#3a0a6a')}[kind]
    glow(ctx, x, y, r * 4.2, col[0], 0.55 * a)
    glow(ctx, x, y, r * 2.0, col[1], 0.5 * a)
    g = cairo.RadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r)
    c1, c2, c3 = C(col[1]), C(col[0]), C(col[2])
    g.add_color_stop_rgba(0, *c1, a); g.add_color_stop_rgba(0.55, *c2, a); g.add_color_stop_rgba(1, *c3, a)
    ctx.arc(x, y, r, 0, 2 * math.pi); ctx.set_source(g); ctx.fill()
    ctx.arc(x, y, r, 0, 2 * math.pi); set_col(ctx, WINK, a); ctx.set_line_width(max(4, r * 0.05)); ctx.stroke()
    # swirling energy arcs
    for i in range(5):
        ph = f * (0.18 + 0.05 * i) + i * 1.3
        ctx.new_path(); ctx.arc(x, y, r * (0.55 + 0.1 * i), ph, ph + 1.4)
        set_col(ctx, '#ffffff', 0.55 * a); ctx.set_line_width(max(2, r * 0.045)); ctx.stroke()
    # crackle sparks
    for i in range(6):
        ang = rnd(int(f / 2) + i, 4) * 6.283; d1 = r * 1.05; d2 = r * (1.25 + 0.3 * rnd(int(f / 2), i))
        m = (ang + 0.25)
        stroke(ctx, [(x + math.cos(ang) * d1, y + math.sin(ang) * d1), (x + math.cos(m) * (d1 + d2) / 2, y + math.sin(m) * (d1 + d2) / 2),
                     (x + math.cos(ang) * d2, y + math.sin(ang) * d2)], max(2, r * 0.04), col[1], 0.85 * a)

def ring(ctx, x, y, r, w, col, a=1.0):
    ctx.new_path(); ctx.arc(x, y, r, 0, 2 * math.pi); set_col(ctx, col, a); ctx.set_line_width(w); ctx.stroke()

def shimmer(ctx, x, y, r, a, f, col='#9fe8ff'):
    """invisible-barrier flash: hex lattice dome"""
    if a <= 0.01: return
    ctx.save(); ctx.arc(x, y, r, 0, 2 * math.pi); ctx.clip()
    glow(ctx, x, y, r, col, 0.25 * a)
    s = 46
    for j in range(-int(r / s) - 2, int(r / s) + 2):
        for i in range(-int(r / s) - 2, int(r / s) + 2):
            cx = x + i * s * 1.5; cy = y + j * s * 1.732 + (i % 2) * s * 0.866
            d = math.hypot(cx - x, cy - y) / r
            if d > 1: continue
            pts = [(cx + math.cos(k * math.pi / 3) * s * 0.92, cy + math.sin(k * math.pi / 3) * s * 0.92) for k in range(6)]
            stroke(ctx, pts, 3, col, a * (0.25 + 0.75 * d ** 2), close=True)
    ctx.restore()
    ring(ctx, x, y, r, 5, col, 0.8 * a)

def speedlines(ctx, cx, cy, f, n=26, r0=420, r1=1400, col='#ffffff', a=0.5):
    for i in range(n):
        ang = i / n * 6.283 + rnd(i, int(f / 3)) * 0.2
        rr = r0 + rnd(i, int(f / 2)) * 160
        w = 4 + rnd(i, 7) * 10
        x0, y0 = cx + math.cos(ang) * rr, cy + math.sin(ang) * rr
        x1, y1 = cx + math.cos(ang) * r1, cy + math.sin(ang) * r1
        ctx.move_to(x0, y0); ctx.line_to(x1 + math.cos(ang + 1.57) * w, y1 + math.sin(ang + 1.57) * w)
        ctx.line_to(x1 - math.cos(ang + 1.57) * w, y1 - math.sin(ang + 1.57) * w); ctx.close_path()
        set_col(ctx, col, a); ctx.fill()

def dust(ctx, x, y, t, s=1.0, col='#e8dcc8', seed=0):
    if t <= 0 or t >= 1: return
    for i in range(7):
        ang = math.pi + i / 6 * math.pi
        d = eout(t) * (80 + 50 * rnd(seed, i)) * s
        r = (30 + 20 * rnd(seed, i + 3)) * s * (1 - t * 0.6)
        ell(ctx, x + math.cos(ang) * d * 1.4, y + math.sin(ang) * d * 0.5, r, r * 0.85, col, 6 * s, WINK, alpha=1 - t)

def sweat(ctx, x, y, s, f, k=0):
    t = ((f + k * 11) % 24) / 24
    ctx.save(); ctx.translate(x + k * 20, y + t * 60); ctx.scale(s, s)
    poly(ctx, [(0, -24), (12, 0), (8, 12), (-8, 12), (-12, 0)], '#bfe8ff', 5)
    ctx.restore()
