# Painted worlds: city rooftop (dusk / night), canyon training ground (day), void, split mirror room.
import math
from eng import *
from cast import contact, pigeon, ring

LIGHTS = {
    'dusk': dict(top='#3a356f', mid='#d9607a', bot='#ffb06a', fog='#f2a27e', tint=(1.0, 0.9, 0.88), sun=(220, -520, '#fff1c0'),
                 bld='#7a4f86', bld2='#5b3a6e', win='#ffd77a', winA=0.35, floor='#a7889a', wall='#c49aa0', ground='#b88a7a'),
    'night': dict(top='#070b24', mid='#1a2660', bot='#3a4f9a', fog='#33457e', tint=(0.62, 0.7, 1.0), sun=None,
                  bld='#2a3466', bld2='#1c2550', win='#ffd86a', winA=1.0, floor='#4a5684', wall='#5a6898', ground='#4a5684'),
    'day': dict(top='#2f8fe0', mid='#7cc4ef', bot='#d6f0f2', fog='#bfe2ea', tint=(1.0, 1.0, 1.0), sun=(-300, -700, '#fffbe0'),
                bld='#c9744a', bld2='#a85a3a', win='#ffd86a', winA=0, floor='#d9a066', wall='#c98a55', ground='#dba46a'),
    'storm': dict(top='#1a1030', mid='#3a2260', bot='#6a3a8a', fog='#5a3a7a', tint=(0.75, 0.68, 0.95), sun=None,
                  bld='#5a3a5a', bld2='#3a2448', win='#c08aff', winA=0, floor='#7a5a7a', wall='#6a4a6a', ground='#8a6a7a'),
}

def sky(ctx, L, f, stars=False):
    g = cairo.LinearGradient(0, 0, 0, H)
    for st, c in ((0, L['top']), (0.55, L['mid']), (1, L['bot'])): g.add_color_stop_rgb(st, *C(c))
    ctx.set_source(g); ctx.paint()
    if L['sun']:
        x, y, c = L['sun']; glow(ctx, W / 2 + x * 0.6, H / 2 + y * 0.6, 520, c, 0.55); ell(ctx, W / 2 + x * .6, H / 2 + y * .6, 90, 90, c, 0)
    if stars or L is LIGHTS['night']:
        for i in range(90):
            x = rnd(i, 1) * W; y = rnd(i, 2) * H * 0.55
            tw = 0.5 + 0.5 * math.sin(f * 0.15 + i)
            dot(ctx, x, y, 1.5 + 2.5 * rnd(i, 3), '#ffffff', 0.4 + 0.5 * tw)
        if L is LIGHTS['night']:
            ell(ctx, W * 0.78, H * 0.16, 70, 70, '#fff6d8', 0); glow(ctx, W * 0.78, H * 0.16, 300, '#9fb4ff', 0.35)

def cloud(ctx, x, y, s, col, a=1.0, ink=True):
    blobs = [(-1.1, .1, .55), (-.5, -.25, .7), (.2, -.35, .8), (.85, -.05, .6), (1.3, .15, .45), (0, .2, .7)]
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s)
    for bx, by, r in blobs:
        ctx.new_sub_path(); ctx.arc(bx * 100, by * 100, r * 100, 0, 6.2832)
    if ink:
        set_col(ctx, WINK, a * 0.85); ctx.set_line_width(9 / s * 1.0); ctx.stroke_preserve()
    set_col(ctx, col, a); ctx.fill()
    ctx.new_path()
    for bx, by, r in blobs:
        ctx.new_sub_path(); ctx.arc(bx * 100 + 10, by * 100 + 22, r * 80, 0.1, 3.0)
    set_col(ctx, mul(col, (0.88, 0.86, 0.95)), a * 0.6); ctx.fill()
    ctx.restore()

def tone(c, L, fogk=0.0):
    return mix(mul(c, L['tint']), L['fog'], fogk)

# ---------------- city ----------------
def city_far(ctx, L, f):
    for i in range(26):
        x = -1700 + i * 135 + rnd(i, 1) * 40; h = 300 + rnd(i, 2) * 520; w = 110 + rnd(i, 3) * 70
        col = tone(L['bld2'], L, 0.62)
        rrect(ctx, x, 260 - h, w, h + 400, 2, col, 0)
        if L['winA'] > 0.5:
            for r in range(int(h / 50)):
                for c in range(int(w / 34)):
                    if rnd(i * 31 + r, c) > 0.62: ctx.rectangle(x + 10 + c * 34, 280 - h + r * 50, 14, 22); set_col(ctx, L['win'], 0.55); ctx.fill()

def building(ctx, x, top, w, base, L, seed, fogk, lw=7):
    col = tone(base, L, fogk)
    rrect(ctx, x, top, w, 3000, 3, col, lw, WINK)
    # side shade
    ctx.rectangle(x + w * 0.72, top + 4, w * 0.28 - 4, 3000); set_col(ctx, mul(col, 0.8), 0.7); ctx.fill()
    rrect(ctx, x - 10, top - 18, w + 20, 26, 4, mul(col, 1.12), lw, WINK)
    cols = max(2, int(w / 62)); gx = w / cols
    for r in range(16):
        for c in range(cols):
            lit = rnd(seed * 17 + r, c) < (0.55 if L['winA'] > 0.5 else 0.25)
            wc = L['win'] if lit and L['winA'] > 0 else mix(mul(col, 0.7), '#9fc8e8', 0.25)
            a = L['winA'] if lit and L['winA'] > 0 else 1
            rrect(ctx, x + c * gx + gx * 0.22, top + 40 + r * 95, gx * 0.56, 58, 3, mix(mul(col, 0.72), wc, a), 4, WINK)
    if rnd(seed, 9) > 0.4:  # water tank
        tx = x + w * (0.2 + 0.4 * rnd(seed, 10))
        for k in (0, 1): stroke(ctx, [(tx + k * 70, top - 10), (tx + 10 + k * 50, top - 90)], 7, WINK)
        rrect(ctx, tx - 10, top - 200, 90, 115, 10, tone('#8a5a3a', L, fogk), lw, WINK)
        poly(ctx, [(tx - 16, top - 196), (tx + 35, top - 245), (tx + 86, top - 196)], tone('#6a3e2a', L, fogk), lw, WINK)
    if rnd(seed, 11) > 0.6:
        stroke(ctx, [(x + w * 0.8, top - 10), (x + w * 0.8, top - 260)], 6, WINK)
        dot(ctx, x + w * 0.8, top - 262, 9, '#ff4a4a', 0.9)

def city_mid(ctx, L, f):
    xs = [(-1500, -150, 300), (-1150, -420, 260), (-820, -60, 330), (-430, -300, 250), (-120, -520, 300),
          (240, -200, 280), (560, -460, 300), (900, -120, 260), (1200, -380, 330), (1580, -200, 300)]
    for i, (x, top, w) in enumerate(xs):
        building(ctx, x, top, w, L['bld'] if i % 2 else L['bld2'], L, i + 3, 0.28)

def rooftop(ctx, L, f, pig=None):
    """stage: parapet wall back edge at y=300, floor to bottom. pig=(x, fallen)"""
    wall = tone(L['wall'], L, 0.0); flo = tone(L['floor'], L, 0.0)
    rrect(ctx, -2600, 150, 5200, 170, 4, wall, 9, WINK)
    rrect(ctx, -2650, 132, 5300, 34, 6, mul(wall, 1.15), 9, WINK)
    for i in range(-26, 27):
        stroke(ctx, [(i * 100, 175), (i * 100, 310)], 3, mul(wall, 0.82))
    ctx.rectangle(-2600, 318, 5200, 3000); set_col(ctx, flo); ctx.fill()
    g = cairo.LinearGradient(0, 318, 0, 420); g.add_color_stop_rgba(0, 0, 0, 0, 0.35); g.add_color_stop_rgba(1, 0, 0, 0, 0)
    ctx.rectangle(-2600, 318, 5200, 110); ctx.set_source(g); ctx.fill()
    stroke(ctx, [(-2600, 318), (2600, 318)], 8, WINK)
    y = 318; k = 0
    while y < 2400:
        dy = 40 + k * 22; y += dy; k += 1
        stroke(ctx, [(-2600, y), (2600, y)], 3, mul(flo, 0.84))
    for i in range(-20, 21):
        stroke(ctx, [(i * 90, 318), (i * 90 * 4.5, 2400)], 3, mul(flo, 0.86))
    # props: AC unit + vent pipe (left), satellite dish (right)
    rrect(ctx, -1180, 120, 280, 210, 10, tone('#b8bcc8', L), 8, WINK)
    ell(ctx, -1040, 220, 70, 70, tone('#8a8e9a', L), 7, WINK)
    for a in range(4): stroke(ctx, [(-1040, 220), (-1040 + 60 * math.cos(a * 1.57 + f * 0.4), 220 + 60 * math.sin(a * 1.57 + f * 0.4))], 6, WINK)
    rrect(ctx, 980, -60, 50, 380, 8, tone('#9aa0aa', L), 7, WINK)
    ctx.new_path(); ctx.arc(1005, -60, 110, math.pi * 0.85, math.pi * 1.85); ctx.close_path(); fill_ink(ctx, tone('#e6e6ee', L), 8, WINK)
    if pig: pigeon(ctx, pig[0], 136, 1.1, f, pig[1])

def city(ctx, lay, L, f, pig=None, stage=True):
    with lay(0.06) as c:
        for i, (x, y, s) in enumerate([(-700, -700, 1.6), (300, -900, 1.3), (1100, -650, 1.5), (-1500, -880, 1.2)]):
            cloud(c, x + f * 0.4, y, s, mix(L['mid'], '#ffffff', 0.45), 0.85)
    with lay(0.15) as c: city_far(c, L, f)
    with lay(0.42) as c: city_mid(c, L, f)
    if stage:
        with lay(1.0) as c: rooftop(c, L, f, pig)

# ---------------- canyon ----------------
def canyon(ctx, lay, L, f, props=True, ground_y=380):
    with lay(0.05) as c:
        for i, (x, y, s) in enumerate([(-800, -650, 1.7), (400, -820, 1.4), (1300, -600, 1.3), (-1700, -760, 1.2)]):
            cloud(c, x + f * 0.5, y, s, '#ffffff', 0.95)
    with lay(0.12) as c:
        for i in range(12):
            x = -2200 + i * 380 + rnd(i, 1) * 120; h = 420 + rnd(i, 2) * 300
            col = tone('#9a6a8a', L, 0.55)
            poly(c, [(x - 300, 330), (x - 40, 330 - h), (x + 50, 330 - h * 0.97), (x + 330, 330)], col, 6, WINK)
            poly(c, [(x - 40, 330 - h), (x + 50, 330 - h * .97), (x + 75, 330 - h * .8), (x - 70, 330 - h * 0.8)], tone('#fff8f0', L, 0.3), 5, WINK)
    with lay(0.35) as c:
        for i in range(7):
            x = -2000 + i * 650 + rnd(i, 4) * 150; h = 380 + rnd(i, 5) * 260; w = 300 + rnd(i, 6) * 200
            col = tone(L['bld'], L, 0.2)
            pts = [(x - w * 0.7, 360), (x - w * 0.5, 360 - h), (x + w * 0.5, 360 - h * 1.02), (x + w * 0.7, 360)]
            poly(c, pts, col, 8, WINK)
            for k in range(1, 5):
                yy = 360 - h + k * h / 5
                stroke(c, [(x - w * 0.5 - k * 0.04 * w, yy), (x + w * 0.5 + k * 0.04 * w, yy + 6)], 4, mul(col, 0.78))
            poly(c, [(x + w * 0.15, 360 - h * 1.01), (x + w * 0.5, 360 - h * 1.02), (x + w * 0.7, 360), (x + w * 0.3, 360)], mul(col, 0.8), 0, alpha=0.7)
    with lay(1.0) as c:
        gc = tone(L['ground'], L)
        c.rectangle(-3000, ground_y, 6000, 3000); set_col(c, gc); c.fill()
        stroke(c, [(-3000, ground_y), (3000, ground_y)], 8, WINK)
        for i in range(40):
            x = -2600 + rnd(i, 1) * 5200; y = ground_y + 30 + rnd(i, 2) ** 1.6 * 1400; s = 0.6 + (y - ground_y) / 1400
            ell(c, x, y, 70 * s, 14 * s, mul(gc, 0.86), 0)
        for i in range(10):
            x = -2000 + i * 430; y = ground_y + 120 + rnd(i, 7) * 600
            pts = [(x, y)]
            for k in range(5): pts.append((pts[-1][0] + 40 + rnd(i, k) * 40, pts[-1][1] + (rnd(i, k + 5) - 0.5) * 40))
            stroke(c, pts, 4, mul(gc, 0.6))
        if props:
            for i in range(6):
                x = -2200 + i * 820 + rnd(i, 3) * 200; y = ground_y + 40 + rnd(i, 4) * 60
                c.save(); c.translate(x, y)
                poly(c, [(-30, 0), (-24, -150), (24, -150), (30, 0)], tone('#5aa84a', L), 7, WINK)
                for sd in (-1, 1): limb(c, [(sd * 24, -70), (sd * 70, -80), (sd * 72, -130)], 34, tone('#5aa84a', L), 7, WINK)
                c.restore()

# ---------------- void / mirror ----------------
def void(ctx, lay, f, hue='#2a0a4a'):
    g = cairo.RadialGradient(W / 2, H * 0.45, 50, W / 2, H * 0.45, H * 0.8)
    g.add_color_stop_rgb(0, *C(mix(hue, '#ffffff', 0.12))); g.add_color_stop_rgb(1, *C('#05020c'))
    ctx.set_source(g); ctx.paint()
    with lay(0.3) as c:
        for i in range(-14, 15):
            stroke(c, [(i * 160, -2000), (i * 160, 2000)], 2, '#7a4aff', 0.18)
            stroke(c, [(-2400, i * 160), (2400, i * 160)], 2, '#7a4aff', 0.18)
    with lay(0.6) as c:
        for i in range(70):
            x = (rnd(i, 1) - 0.5) * 2600; y = (rnd(i, 2) - 0.5) * 3400 - f * (0.5 + rnd(i, 3))
            y = (y + 1700) % 3400 - 1700
            dot(c, x, y, 2 + 4 * rnd(i, 4), '#d8b8ff', 0.35 + 0.4 * rnd(i, 5))

def mirror_room(ctx, lay, f, split=0.0):
    """left half cool blue, right warm red, split by a glowing seam at x=0 (world)"""
    ctx.set_source_rgb(*C('#0a0a18')); ctx.paint()
    with lay(0.5) as c:
        c.rectangle(-3000, -3000, 3000, 6000); set_col(c, '#13306a'); c.fill()
        c.rectangle(0, -3000, 3000, 6000); set_col(c, '#6a1324'); c.fill()
        for i in range(1, 12):
            ring(c, -900, -200, i * 140, 4, '#3a7bff', 0.14)
            ring(c, 900, -200, i * 140, 4, '#ff3a3a', 0.14)
    with lay(1.0) as c:
        c.rectangle(-3000, 380, 6000, 3000); set_col(c, '#1a1630'); c.fill()
        stroke(c, [(-3000, 380), (3000, 380)], 8, WINK)
        for i in range(-12, 13): stroke(c, [(i * 120, 380), (i * 120 * 5, 2400)], 3, '#2a2448')
