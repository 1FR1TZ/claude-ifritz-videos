#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Treino em casa'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2306; DUR = N_FR / FPS + 0.5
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
def fr(f): return f / FPS

# ---------------- instruments ----------------
def kick(): t = t_(0.35); f = 45 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def snare(): t = t_(0.25); return (0.6 * noise(0.25) * np.exp(-t * 18) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25))
def hat(): t = t_(0.06); n = noise(0.06); n = n - lp(n, 0.3); return n * np.exp(-t * 70) * 0.5
def pluck(f, d=0.35): t = t_(d); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 7) * env(len(t), 0.003, 0.05)
def pad(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t)
    return x * env(len(t), 0.4, 0.6) * 0.35
def bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)

# ---------------- music: one continuous groove, fixed tempo, layers faded in/out ----------------
BPM = 118; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(60, [60, 64, 67]), (55, [55, 59, 62]), (57, [57, 60, 64]), (53, [53, 57, 60])]  # C G Am F
PENTA = [72, 76, 79, 76, 74, 79, 74, 71, 72, 76, 81, 79, 77, 74, 72, 74]  # A minor pentatonic phrase
def taiko(): t = t_(0.5); f = 58 + 70 * np.exp(-t * 25); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + 0.25 * lp(noise(0.5), 0.08) * np.exp(-t * 18))
def rim(): t = t_(0.08); return (np.sin(2 * np.pi * 820 * t) * 0.6 + noise(0.08) * 0.3) * np.exp(-t * 60)
def koto(f, d=0.5):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, 1), (2, 0.45), (3, 0.2), (4, 0.1)))
    return x * np.exp(-t * 6) * env(len(t), 0.002, 0.05)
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
    if i % 4 == 0: put(st['pad'], pad(note(ch[0]), beat * 4) + pad(note(ch[1]), beat * 4) + pad(note(ch[2]), beat * 4), at, 0.25)
    put(st['mel'], koto(note(PENTA[i % 16])), at, 0.32)
def auto(points):  # [(frame, value)], linear between points
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
E = 30  # 1 s ramps
lvl = {
    'drum': auto([(0, 0), (200, 0), (209, 1), (1550, 1), (1563, 0), (1770, 0), (1775, 1), (1890, 1), (1895, 0), (2120, 0), (2135, 0.5), (2306, 0.5)]),
    'hat': auto([(0, 0), (200, 0), (209, 1), (1550, 1), (1563, 0), (1770, 0), (1775, 1), (1890, 1), (1895, 0), (2306, 0)]),
    'bass': auto([(0, 0.5), (200, 0.5), (209, 0.8), (1550, 0.8), (1563, 0.3), (1770, 0.3), (1775, 0.9), (1890, 0.9), (1895, 0), (1942, 0), (1972, 0.5), (2306, 0.5)]),
    'pad': auto([(0, 1), (2306, 1)]),
    'mel': auto([(0, 0), (200, 0), (209, 1), (1550, 1), (1563, 0), (1942, 0), (1972, 0.7), (2306, 0.7)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fe = int(1.2 * SR); mus[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

# ---------------- SFX ----------------
sfx = np.zeros(L)
def whoosh(d=0.6, up=True):
    n = noise(d); t = t_(d); s = np.sin(np.pi * t / d) ** 2
    a = 0.02 + 0.25 * (t / d if up else 1 - t / d); y = np.empty_like(n); st = 0.0
    for i in range(len(n)): st += a[i] * (n[i] - st); y[i] = st
    return y * s * 3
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

put(sfx, whoosh(0.8), fr(0), 0.4); put(sfx, pop(), fr(185), 0.5); put(sfx, whoosh(0.5), fr(205), 0.6)
for f0 in (250, 288, 320): put(sfx, buzz(), fr(f0), 0.5)
put(sfx, ding(1568), fr(362), 0.3)
for f0 in range(430, 505, 9): put(sfx, tick(), fr(f0), 0.35)
for f0 in range(525, 612, 9): put(sfx, tick(), fr(f0), 0.35)
for f0 in range(635, 700, 8): put(sfx, tick(), fr(f0), 0.35)
put(sfx, sizzle(1.3), fr(661), 0.6)
for f0 in range(705, 871, 7): put(sfx, step(), fr(f0), 0.35)
for f0 in range(790, 850, 2): put(sfx, tick(), fr(f0), 0.12)
put(sfx, whoosh(0.4), fr(898), 0.5)
put(sfx, buzz(), fr(952), 0.45); put(sfx, shiver(1.4), fr(990), 0.5); put(sfx, buzz(), fr(1000), 0.45)
put(sfx, punch(), fr(1098), 0.5)
for f0 in (1166, 1194, 1222): put(sfx, creak(), fr(f0), 0.6)
put(sfx, pop(), fr(1145), 0.4); put(sfx, pop(), fr(1258), 0.4)
for f0 in range(1310, 1395, 6): put(sfx, whoosh(0.2), fr(f0), 0.15)
for f0 in range(1372, 1401, 3): put(sfx, tick(), fr(f0), 0.4)
put(sfx, ding(2093), fr(1401), 0.5)
put(sfx, laugh(), fr(1505), 0.6); put(sfx, laugh(), fr(1515), 0.4)
for f0 in range(1616, 1656, 3): put(sfx, tick(), fr(f0), 0.12)
put(sfx, slide(1.3), fr(1658), 0.5); put(sfx, boing(), fr(1700), 0.6); put(sfx, pop(), fr(1698), 0.4); put(sfx, sparkle(), fr(1725), 0.6); put(sfx, sparkle(), fr(1738), 0.4)
for f0 in range(1790, 1880, 22): put(sfx, boom(), fr(f0), 0.18)
put(sfx, whoosh(0.3), fr(1887), 0.6); put(sfx, punch(), fr(1895), 1.0); put(sfx, boom(), fr(1897), 0.6); put(sfx, ding(1760), fr(1912), 0.4)
put(sfx, whoosh(1.2, False), fr(1990), 0.25)
put(sfx, ding(1318), fr(2069), 0.35); put(sfx, pop(), fr(2135), 0.5); put(sfx, pop(), fr(2209), 0.45)
fe = int(0.9 * SR); sfx[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
