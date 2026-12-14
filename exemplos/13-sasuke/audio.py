#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'O Sasuke nunca deveria ter existido'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave, sys
sys.path.insert(0, '.'); from tools.sfx_vary import vary
import json
_R = json.load(open('work/remap.json')); _A = np.array(_R['anchors'])
SR = 48000; FPS = 30; N_FR = _R['NEW_N']; DUR = N_FR / FPS + 0.5
L = int(DUR * SR)
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.2):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    nr = min(n, int(r * SR)); e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e
def put(buf, x, at, g=1.0):
    x = np.asarray(x, float).copy(); na = min(len(x), int(0.006 * SR)); x[:na] *= np.linspace(0, 1, na)
    nr = min(len(x), int(0.03 * SR)); x[-nr:] *= np.linspace(1, 0, nr)
    i = int(at * SR); j = min(len(buf), i + len(x));
    if i < len(buf): buf[i:j] += g * x[: j - i]
def lp(x, a):  # one-pole lowpass
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def noise(d): return rng.standard_normal(int(d * SR))
def fr(f): return float(np.interp(f, _A[:, 1], _A[:, 0])) / FPS   # cue frames are plan frames -> time in the new recording

# ---------------- instruments ----------------
def kick(): t = t_(0.35); f = 45 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def snare(): t = t_(0.25); return (0.6 * noise(0.25) * np.exp(-t * 18) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25))
def hat(): t = t_(0.06); n = noise(0.06); n = n - lp(n, 0.3); return n * np.exp(-t * 70) * 0.5
def pluck(f, d=0.35): t = t_(d); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 7) * env(len(t), 0.003, 0.05)
def pad(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t)
    return x * env(len(t), 0.3, 1.0) * 0.35
def bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)

# ---------------- music: one continuous groove, fixed tempo, layers faded in/out ----------------
BPM = 104; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(50, [50, 53, 57]), (46, [46, 50, 53]), (48, [48, 52, 55]), (45, [45, 49, 52])]  # Dm Bb C A: martial minor
PENTA = [62, 65, 69, 67, 65, 64, 62, 64, 65, 69, 70, 69, 67, 65, 64, 61]  # D minor strings line
def taiko(): t = t_(0.5); f = 58 + 70 * np.exp(-t * 25); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + 0.25 * lp(noise(0.5), 0.08) * np.exp(-t * 18))
def rim(): t = t_(0.08); return (np.sin(2 * np.pi * 820 * t) * 0.6 + noise(0.08) * 0.3) * np.exp(-t * 60)
def koto(f, d=0.5):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, 1), (2, 0.45), (3, 0.2), (4, 0.1)))
    return x * np.exp(-t * 6) * env(len(t), 0.002, 0.05)
def strings(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t * (1 + 0.003 * np.sin(2 * np.pi * 5 * t))) / k for k in range(1, 7))
    return lp(x, 0.25) * env(len(t), 0.12, 0.35) * 0.5
st = {k: np.zeros(L) for k in ('drum', 'hat', 'bass', 'pad', 'mel')}
nb = int(L / SR / beat) + 1
for i in range(nb):
    at = i * beat; bar = (i // 4) % 4; root, ch = prog_[bar]
    if i % 4 == 0: put(st['drum'], taiko(), at, 1.0)
    if i % 4 == 2: put(st['drum'], taiko(), at, 0.7)
    if i % 16 == 15: put(st['drum'], taiko(), at + beat / 2, 0.55)
    if i % 4 in (1, 3): put(st['drum'], rim(), at, 0.5)
    put(st['hat'], hat(), at + beat / 2, 0.35)
    put(st['bass'], bass(note(root - 12), beat * 0.9), at, 0.5)
    if i % 4 == 0: put(st['pad'], pad(note(ch[0]), beat * 4 + 1.0) + pad(note(ch[1]), beat * 4 + 1.0) + pad(note(ch[2]), beat * 4 + 1.0), max(0, at - 0.15), 0.25)  # bars overlap: no silent gap between chords
    if i % 2 == 0: put(st['mel'], strings(note(PENTA[(i // 2) % 16]), beat * 2.2), at, 0.3)
def auto(points):  # [(frame, value)], linear between points
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
E = 30  # 1 s ramps
lvl = {  # ramps >= 1.5 s: light start, fuller from the editor, tense nightmare, mysterious name, full after the turn, soft irony
    'drum': auto([(0, 0.45), (470, 0.45), (520, 0.75), (1000, 0.75), (1050, 0.4), (1380, 0.4), (1420, 0.2), (1590, 0.2), (1640, 0.95), (1930, 0.95), (1975, 0.4), (2474, 0.45)]),
    'hat': auto([(0, 0.3), (470, 0.3), (520, 0.6), (1000, 0.6), (1050, 0.2), (1590, 0.15), (1640, 0.75), (1930, 0.75), (1975, 0.25), (2474, 0.3)]),
    'bass': auto([(0, 0.5), (1000, 0.55), (1050, 0.65), (1590, 0.45), (1640, 0.8), (1930, 0.8), (1975, 0.5), (2474, 0.55)]),
    'pad': auto([(0, 0.9), (1050, 1.0), (1590, 1.1), (2474, 1.0)]),
    'mel': auto([(0, 0.55), (470, 0.55), (520, 0.8), (1000, 0.8), (1050, 0.5), (1590, 0.5), (1640, 1.0), (1930, 1.0), (1975, 0.7), (2474, 0.8)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(fr(2440) * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2  # fade with the picture

# ---------------- SFX ----------------
sfx = np.zeros(L)
def whoosh(d=0.6, up=True):  # soft transition swell: warm tones + a breath of muffled air (no hissy 'fwah')
    d = max(d, 0.7); t = t_(d); s = np.sin(np.pi * t / d) ** 2
    f0 = 293.66 * (1 + (0.04 if up else -0.04) * t / d)
    tone = np.sin(2 * np.pi * f0 * t) + 0.5 * np.sin(2 * np.pi * f0 * 1.5 * t) + 0.25 * np.sin(2 * np.pi * f0 * 2 * t)
    air = lp(lp(noise(d), 0.03), 0.03) * 2.0
    return (tone * 0.35 + air) * s * 0.5
def ding(f=1320): t = t_(1.0); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4) * 0.5
def boom(): t = t_(1.2); return (lp(noise(1.2), 0.05) * 3 + np.sin(2 * np.pi * 45 * t)) * np.exp(-t * 3) * 0.8
def pop(): t = t_(0.15); return np.sin(2 * np.pi * (300 + 900 * t / 0.15) * t) * np.exp(-t * 25) * 0.6
def buzz(): t = t_(0.35); return np.sign(np.sin(2 * np.pi * 110 * t)) * np.exp(-t * 6) * 0.35
def tick(): t = t_(0.05); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 120) * 0.6
def puff(): t = t_(0.5); return lp(noise(0.5), 0.12) * np.exp(-t * 8) * 1.2
def creak(): t = t_(0.4); f = 180 + 60 * np.sin(2 * np.pi * 9 * t); return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * lp(noise(0.4), 0.3) * np.exp(-t * 5) * 0.6
def step(): t = t_(0.12); return lp(noise(0.12), 0.12) * np.exp(-t * 30) * 0.9
def punch(): t = t_(0.7); return (lp(noise(0.7), 0.2) * 1.5 + np.sin(2 * np.pi * (70 + 120 * np.exp(-t * 20)) * t)) * np.exp(-t * 7)
def laugh(): t = t_(1.2); return np.sin(2 * np.pi * (240 + 40 * np.sin(2 * np.pi * 7 * t)) * t) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 6 * t))) * env(len(t), 0.05, 0.3) * 0.3
def sparkle(): t = t_(0.6); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((2093, 6), (2637, 8), (3136, 10))) * 0.25
def shiver(d): t = t_(d); return lp(noise(d), 0.08) * (0.6 + 0.4 * np.sin(2 * np.pi * 14 * t)) * env(len(t), 0.1, 0.2) * 1.2
def slide(d): t = t_(d); f = 1400 * np.exp(-t * 1.4) + 300; return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.03, 0.2) * 0.35
def boing(): t = t_(0.6); f = 180 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * 0.6
def sizzle(d): n = noise(d); return (n - lp(n, 0.4)) * env(int(d * SR), 0.1, 0.3) * 0.25

def page(): t = t_(0.3); n = noise(0.3); return (n - lp(n, 0.2)) * np.exp(-t * 12) * 0.6
def scratch(d): n = noise(d); t = t_(d); return (n - lp(n, 0.5)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * t))) * env(len(t), 0.02, 0.05) * 0.4
def thud(): t = t_(0.4); return (np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 10) + 0.3 * lp(noise(0.4), 0.1) * np.exp(-t * 20))
def whistle2(): t = t_(1.0); return np.sin(2 * np.pi * (900 + 250 * np.sin(2 * np.pi * 1.5 * t)) * t) * env(len(t), 0.05, 0.2) * 0.25
R = np.random.default_rng(11)
V = lambda x: vary(x, R)                       # every repeated effect sounds a little different
steps = lambda f0, f1, every=11, g=0.16: [put(sfx, V(step()), fr(f), g) for f in range(f0, f1, every)]
sw = lambda f, g=0.07: put(sfx, whoosh(1.0), fr(f), g)  # soft tonal swell on place changes (no hissy whoosh)
# 0 hook: red cross drawn on the sketch, the editor walks in, the bulb
put(sfx, V(scratch(0.35)), fr(24), 0.3); put(sfx, V(scratch(0.3)), fr(38), 0.28); steps(98, 150); put(sfx, V(punch()), fr(156), 0.16); put(sfx, V(buzz()), fr(160), 0.12)   # the editor shouts MUDA ISSO!
# 1 1999 office
sw(186); put(sfx, thud(), fr(200), 0.25); steps(246, 300); put(sfx, V(page()), fr(304), 0.25)
# 2 the plan / only his
put(sfx, V(pop()), fr(440), 0.2)
# 3 editor enters, points, bulb
steps(478, 540, 10); put(sfx, V(pop()), fr(560), 0.22); put(sfx, ding(1760), fr(566), 0.2)
# 4 a rival: dashed ? + kick
put(sfx, V(punch()), fr(650), 0.22); put(sfx, V(pop()), fr(645), 0.2)
# 5 studying: magazines land, thought balloon
sw(698); [put(sfx, V(page()), fr(716 + i * 10), 0.2) for i in range(4)]; put(sfx, V(pop()), fr(764), 0.2); put(sfx, V(boing()), fr(780), 0.12)
# 6 the recipe: warm hero, cold genius (frost shimmer), the split
sw(852); put(sfx, V(pop()), fr(904), 0.22); put(sfx, sparkle(), fr(918), 0.2); sw(950, 0.05)
# 7-10 the nightmare: crumpled paper, kick, crosses, flipping drafts, clock, the good one
sw(1020); [put(sfx, V(page()), fr(1035 + i * 14), 0.16) for i in range(5)]; put(sfx, V(punch()), fr(1080), 0.25)
put(sfx, V(page()), fr(1120), 0.22); put(sfx, V(scratch(0.3)), fr(1152), 0.3); put(sfx, V(scratch(0.3)), fr(1164), 0.28)
put(sfx, V(page()), fr(1182), 0.22); put(sfx, V(scratch(0.3)), fr(1207), 0.3); put(sfx, V(scratch(0.3)), fr(1219), 0.28)
[put(sfx, V(page()), fr(1247 + i * 9), 0.14) for i in range(7)]
[put(sfx, V(tick()), fr(1314 + i * 4), 0.14) for i in range(9)]; put(sfx, V(pop()), fr(1342), 0.2); put(sfx, sparkle(), fr(1352), 0.26)
# 11 the name: old book, scroll
sw(1388); put(sfx, V(pop()), fr(1451), 0.22); put(sfx, koto(587, 0.8), fr(1455), 0.2); sw(1512, 0.05); put(sfx, V(pop()), fr(1527), 0.22); put(sfx, koto(784, 0.8), fr(1531), 0.2)
# 12-13 everything changes: low hit + flash, crane over the yin-yang
put(sfx, boom(), fr(1615), 0.22); put(sfx, V(punch()), fr(1616), 0.18); sw(1676, 0.06); sw(1798, 0.06); sw(1864, 0.05)
# 14-15 the irony: sweat, the heart, the editor's bulb
sw(1940); [put(sfx, V(scratch(0.2)), fr(1960 + i * 22), 0.1) for i in range(6)]; put(sfx, V(pop()), fr(2002), 0.18)
put(sfx, V(pop()), fr(2128), 0.22); put(sfx, sparkle(), fr(2132), 0.22)
put(sfx, V(pop()), fr(2198), 0.2); put(sfx, ding(1568), fr(2202), 0.16)
# 16 the question and COMENTA AI (soft low thud only)
sw(2272); put(sfx, V(pop()), fr(2324), 0.22); put(sfx, thud(), fr(2396), 0.2)
fs = int(fr(2440) * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
