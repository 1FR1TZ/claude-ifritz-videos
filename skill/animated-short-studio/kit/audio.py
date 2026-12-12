#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Quem desenha seu anime ganha quase nada'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2343; DUR = N_FR / FPS + 0.5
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
lvl = {  # slow ramps only: tense pulse, a breath before "o outro lado", fuller for the record, softer and warmer from "existe uma luz"
    'drum': auto([(0, 0.5), (180, 0.7), (1210, 0.7), (1255, 0.25), (1290, 0.25), (1340, 0.95), (1740, 0.95), (1790, 0.5), (2343, 0.5)]),
    'hat': auto([(0, 0.3), (180, 0.55), (1210, 0.55), (1255, 0.05), (1295, 0.05), (1350, 0.75), (1740, 0.75), (1790, 0.3), (2343, 0.3)]),
    'bass': auto([(0, 0.55), (1210, 0.55), (1255, 0.3), (1290, 0.3), (1340, 0.75), (2343, 0.7)]),
    'pad': auto([(0, 1), (2343, 1)]),
    'mel': auto([(0, 0.6), (1210, 0.6), (1255, 0.4), (1295, 0.4), (1350, 1.0), (1740, 1.0), (1790, 0.8), (2343, 0.85)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(2300 / 30 * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2  # fade with the picture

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
steps = lambda f0, f1, every=11, g=0.18: [put(sfx, step(), fr(f), g) for f in range(f0, f1, every)]
sw = lambda f, g=0.07: put(sfx, whoosh(1.0), fr(f), g)  # soft tonal swell on scene changes (no noisy whoosh)
put(sfx, thud(), fr(6), 0.3); put(sfx, pop(), fr(8), 0.22)
sw(50); put(sfx, page(), fr(58), 0.3); put(sfx, pop(), fr(96), 0.3); put(sfx, ding(1568), fr(104), 0.22); put(sfx, crunch() if 'crunch' in dir() else pop(), fr(150), 0.3)
sw(183); [put(sfx, page(), fr(f), 0.08) for f in range(200, 370, 40)]
sw(374); put(sfx, page(), fr(386), 0.25); put(sfx, sparkle(), fr(462), 0.28)
sw(501); [put(sfx, tick(), fr(508 + i * 6), 0.22) for i in range(5)]; put(sfx, scratch(0.4), fr(518), 0.3)
put(sfx, page(), fr(541), 0.3); put(sfx, ding(2093), fr(562), 0.3); put(sfx, pop(), fr(616), 0.28); put(sfx, ding(1318), fr(620), 0.22)
sw(664); put(sfx, pop(), fr(672), 0.22); [put(sfx, tick(), fr(775 + i * 2.3), 0.18) for i in range(20)]; put(sfx, thud(), fr(904), 0.25)
sw(946); steps(955, 1000)
sw(996); [put(sfx, tick(), fr(1002 + i * 10), 0.12) for i in range(16)]
sw(1158); [put(sfx, pop(), fr(1170 + i * 8), 0.16) for i in range(3)]
put(sfx, boom(), fr(1258), 0.22); put(sfx, thud(), fr(1272), 0.35); put(sfx, shimmer(1.0) if 'shimmer' in dir() else sparkle(), fr(1262), 0.2)
sw(1303); [put(sfx, ding(1568 + 200 * (i % 3)), fr(1330 + i * 14), 0.1) for i in range(12)]; put(sfx, sparkle(), fr(1411), 0.3)
sw(1510); put(sfx, ding(1046), fr(1518), 0.22); [put(sfx, tick(), fr(1590 + i * 5), 0.1) for i in range(16)]; put(sfx, ding(2093), fr(1722), 0.25)
sw(1780); put(sfx, sparkle(), fr(1788), 0.3); put(sfx, pop(), fr(1850), 0.22); put(sfx, sparkle(), fr(1955), 0.28)
sw(2007); [put(sfx, page(), fr(2113 + i * 10), 0.07) for i in range(6)]; put(sfx, pop(), fr(2183), 0.25)
sw(2232); put(sfx, thud(), fr(2272), 0.2)
fs = int(2300 / 30 * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
