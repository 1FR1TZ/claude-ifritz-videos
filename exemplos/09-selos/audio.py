#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Os selos de mão de Naruto'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2040; DUR = N_FR / FPS + 0.5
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
    return x * env(len(t), 0.3, 1.0) * 0.35
def bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)

# ---------------- music: one continuous groove, fixed tempo, layers faded in/out ----------------
BPM = 100; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(57, [57, 60, 64]), (53, [53, 57, 60]), (55, [55, 59, 62]), (52, [52, 55, 59])]  # Am F G Em
PENTA = [69, 72, 74, 76, 79, 76, 74, 72, 69, 72, 76, 81, 79, 76, 74, 72]  # A minor pentatonic phrase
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
    if i % 4 == 0: put(st['pad'], pad(note(ch[0]), beat * 4 + 1.0) + pad(note(ch[1]), beat * 4 + 1.0) + pad(note(ch[2]), beat * 4 + 1.0), max(0, at - 0.15), 0.25)  # bars overlap: no silent gap between chords
    put(st['mel'], koto(note(PENTA[i % 16])), at, 0.32)
def auto(points):  # [(frame, value)], linear between points
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
E = 30  # 1 s ramps
lvl = {  # smooth ducks only (>= 1 s ramps): a soft dip into the "como?" beat, lighter drums in the typing gag
    'drum': auto([(0, 1), (1250, 1), (1290, 0.35), (1318, 0.35), (1360, 1), (1490, 1), (1530, 0.55), (1650, 0.55), (1690, 1), (2040, 1)]),
    'hat': auto([(0, 0.8), (1250, 0.8), (1290, 0.15), (1318, 0.15), (1360, 0.8), (2040, 0.8)]),
    'bass': auto([(0, 0.7), (1250, 0.7), (1290, 0.45), (1318, 0.45), (1360, 0.7), (2040, 0.7)]),
    'pad': auto([(0, 1), (2040, 1)]),
    'mel': auto([(0, 1), (1250, 1), (1290, 0.5), (1318, 0.5), (1360, 1), (2040, 0.85)]),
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

def page(): t = t_(0.3); n = noise(0.3); return (n - lp(n, 0.2)) * np.exp(-t * 12) * 0.6
def scratch(d): n = noise(d); t = t_(d); return (n - lp(n, 0.5)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 7 * t))) * env(len(t), 0.02, 0.05) * 0.4
def thud(): t = t_(0.4); return (np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 10) + 0.3 * lp(noise(0.4), 0.1) * np.exp(-t * 20))
def whistle2(): t = t_(1.0); return np.sin(2 * np.pi * (900 + 250 * np.sin(2 * np.pi * 1.5 * t)) * t) * env(len(t), 0.05, 0.2) * 0.25
put(sfx, whoosh(2.0), fr(0), 0.35); put(sfx, boom(), fr(2), 0.22)
for f0 in (18, 40, 62, 80): put(sfx, pop(), fr(f0), 0.3)
put(sfx, whoosh(0.9), fr(92), 0.22); put(sfx, pop(), fr(110), 0.3)
for i in range(12): put(sfx, tick(), fr(166 + i * 3), 0.3)
for f0 in (299, 309, 320, 335, 350, 369, 390, 408, 428, 453, 472, 484): put(sfx, ding(1568), fr(f0), 0.22)
put(sfx, puff(), fr(535), 0.5)
for i in range(3): put(sfx, pop(), fr(570 + i * 8), 0.35)
for i in range(4): put(sfx, tick(), fr(640 + i * 14), 0.4)
put(sfx, creak(), fr(698), 0.35); put(sfx, sparkle(), fr(700), 0.5)
put(sfx, whoosh(0.9), fr(746), 0.22)
for f0 in (796, 812, 829, 846, 862, 880): put(sfx, thud(), fr(f0), 0.4)
put(sfx, whoosh(0.5, False), fr(912), 0.35); put(sfx, boom(), fr(922), 0.45); put(sfx, sizzle(1.4), fr(924), 0.5)
put(sfx, whoosh(0.9), fr(961), 0.22)
for i in range(22): put(sfx, tick(), fr(975 + i * 3), 0.25)
put(sfx, ding(2093), fr(1036), 0.3); put(sfx, whoosh(0.9), fr(1072), 0.2)
for i in range(28): put(sfx, rim(), fr(1080 + i * 4), 0.18)
put(sfx, sparkle(), fr(1225), 0.45); put(sfx, shiver(1.8), fr(1228), 0.6); put(sfx, boom(), fr(1232), 0.4)
put(sfx, shiver(1.2), fr(1280), 0.25)
put(sfx, whoosh(0.9), fr(1314), 0.2); put(sfx, shiver(1.2), fr(1373), 0.35)
for i in range(12): put(sfx, pop(), fr(1440 + i * 5.5), 0.18)
put(sfx, whoosh(0.9), fr(1513), 0.2)
for i in range(16): put(sfx, tick(), fr(1525 + i * 6), 0.35)
for i in range(30): put(sfx, tick(), fr(1623 + i * 1.6), 0.25)
put(sfx, whoosh(0.9), fr(1668), 0.2); put(sfx, sparkle(), fr(1676), 0.4)
put(sfx, shiver(2.0), fr(1783), 0.45); put(sfx, ding(1318), fr(1785), 0.3)
put(sfx, pop(), fr(1880), 0.3); put(sfx, pop(), fr(1952), 0.4); put(sfx, ding(2093), fr(1954), 0.3)
fe = int(0.9 * SR); sfx[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
