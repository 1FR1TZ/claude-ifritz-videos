#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'O episódio proibido'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2068; DUR = N_FR / FPS + 0.5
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
BPM = 112; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(57, [57, 60, 64]), (53, [53, 57, 60]), (55, [55, 59, 62]), (52, [55, 59, 64])]  # Am F G Em
PENTA = [69, 72, 74, 76, 79, 81, 79, 76, 74, 72, 74, 76, 72, 69, 67, 69]  # A minor pentatonic phrase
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
    'drum': auto([(0, 0.35), (205, 0.35), (205 + E, 1), (660, 1), (660 + E, 0.4), (940, 0.4), (940 + E, 1), (1486, 1), (1513, 0), (2100, 0)]),
    'hat': auto([(0, 0), (205, 0), (205 + E, 1), (660, 1), (660 + E, 0), (940, 0), (940 + E, 1), (1486, 1), (1513, 0), (2100, 0)]),
    'bass': auto([(0, 0.7), (1486, 0.9), (1513, 0), (1790, 0), (1790 + E, 0.6), (2100, 0.6)]),
    'pad': auto([(0, 1), (1486, 1), (1513, 0), (1780, 0), (1780 + E, 1), (2100, 1)]),
    'mel': auto([(0, 0), (205, 0), (205 + E, 1), (660, 1), (660 + E, 0.6), (940, 0.6), (940 + E, 1), (1486, 1), (1513, 0), (1790, 0), (1790 + E, 0.8), (2100, 0.8)]),
}
mus = sum(st[k] * lvl[k] for k in st)
d = (1800 - 1505) / FPS; tt = t_(d)
put(mus, (np.sin(2 * np.pi * 55 * tt) + 0.4 * np.sin(2 * np.pi * 82.4 * tt)) * env(len(tt), 1.0, 1.5) * 0.35, fr(1505))
fe = int(1.2 * SR); mus[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

# ---------------- SFX ----------------
sfx = np.zeros(L)
def whoosh(d=0.6, up=True):
    n = noise(d); t = t_(d); s = np.sin(np.pi * t / d) ** 2
    a = 0.02 + 0.25 * (t / d if up else 1 - t / d); y = np.empty_like(n); st = 0.0
    for i in range(len(n)): st += a[i] * (n[i] - st); y[i] = st
    return y * s * 3
def thud(): t = t_(0.4); return (np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 20)) * t) * np.exp(-t * 10) + 0.3 * lp(noise(0.4), 0.1) * np.exp(-t * 20))
def tick(): t = t_(0.05); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 120) * 0.6
def ding(f=1320): t = t_(1.0); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4) * 0.5
def blip(f): t = t_(0.12); return np.sin(2 * np.pi * f * t) * np.exp(-t * 30) * 0.5
def siren(d, gain=1.0, dop=0.0):  # two-tone "pii-poo"
    t = t_(d); f = np.where((t % 1.2) < 0.6, 960, 770) * (1 + dop * np.tanh((t - d / 2) * 3) * -0.06)
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.25 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5
    return lp(x, 0.18) * env(len(t), 0.5, 0.8) * gain
def buzz(d, f0=80, f1=400):
    t = t_(d); f = f0 + (f1 - f0) * (t / d) ** 2; x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR))
    return lp(x + 0.5 * noise(d), 0.15) * (t / d) * 0.5
def zap(): t = t_(0.5); x = noise(0.5) * np.sin(2 * np.pi * 50 * t) ; return (lp(x, 0.4) + 0.5 * np.sign(np.sin(2 * np.pi * 1200 * t * np.exp(-t * 3)))) * np.exp(-t * 6) * 0.6
def boom(): t = t_(1.2); return (lp(noise(1.2), 0.05) * 3 + np.sin(2 * np.pi * 45 * t)) * np.exp(-t * 3) * 0.8
def pop(): t = t_(0.15); return np.sin(2 * np.pi * (300 + 900 * t / 0.15) * t) * np.exp(-t * 25) * 0.6
def warble(d=1.0): t = t_(d); return np.sin(2 * np.pi * (500 + 120 * np.sin(2 * np.pi * 6 * t)) * t) * env(len(t), 0.05, 0.3) * 0.25
def clang(): t = t_(1.4); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, k in ((330, 3), (587, 4), (1243, 6), (2011, 8))) * 0.3
def page(): t = t_(0.25); n = noise(0.25); return (n - lp(n, 0.2)) * np.exp(-t * 14) * 0.5
def click(): t = t_(0.08); return noise(0.08) * np.exp(-t * 80) * 0.7 + np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 60) * 0.3
def whistle():
    out = np.zeros(int(1.3 * SR))
    for i, (f, a, d) in enumerate([(1046, 0, 0.3), (1318, 0.32, 0.3), (1174, 0.7, 0.45)]):
        t = t_(d); x = np.sin(2 * np.pi * f * t * (1 + 0.004 * np.sin(2 * np.pi * 6 * t))) * env(len(t), 0.03, 0.1) * 0.35; s = int(a * SR); out[s:s + len(x)] += x
    return out
def hum(d, f=60): t = t_(d); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 15734 / 8 * t) * 0.1) * env(len(t), 0.2, 0.3) * 0.25
def crackle(d): n = noise(d); m = (rng.random(len(n)) > 0.997).astype(float); return lp(m * 3, 0.5) * 0.4

def chug(d, rate=4.0):
    out = np.zeros(int(d * SR)); n = int(d * rate)
    for i in range(n):
        x = noise(0.12); x = x - lp(x, 0.15); x = lp(x, 0.5) * np.exp(-t_(0.12) * 30) * (0.8 if i % 2 else 0.5)
        s0 = int(i / rate * SR); out[s0:s0 + len(x)] += x[: len(out) - s0]
    return out
def toot(d=0.9):
    t = t_(d); e = env(len(t), 0.05, 0.25)
    return sum(np.sin(2 * np.pi * f * t) for f in (466, 554, 698)) * e * 0.25 + lp(noise(d), 0.3) * e * 0.08
def splash(): t = t_(0.8); return lp(noise(0.8), 0.25) * np.exp(-t * 5) * 0.9
def glass(): t = t_(0.6); return (noise(0.6) - lp(noise(0.6), 0.5)) * np.exp(-t * 9) * 0.7 + sum(np.sin(2 * np.pi * f * t) for f in (3100, 4300, 5200)) * np.exp(-t * 12) * 0.12
def step(): t = t_(0.15); return lp(noise(0.15), 0.12) * np.exp(-t * 30) * 0.9

put(sfx, whoosh(0.6), fr(0), 0.5); put(sfx, glass(), fr(94), 0.8); put(sfx, thud(), fr(96), 0.4)
put(sfx, whoosh(1.0, False), fr(214), 0.5)
for f in range(260, 360, 30): put(sfx, ding(1760), fr(f), 0.12)
put(sfx, toot(1.1), fr(368), 0.9); put(sfx, whoosh(0.7), fr(372), 0.9); None
for k2_ in range(12): put(sfx, tick(), fr(432 + k2_ * 5), 0.5)
put(sfx, ding(1320), fr(494), 0.5)
for k2_ in range(10): put(sfx, tick(), fr(540 + k2_ * 4.5), 0.5)
put(sfx, ding(1568), fr(587), 0.5)
put(sfx, whoosh(0.6), fr(592), 0.8); None; put(sfx, toot(0.8), fr(615), 0.6)
put(sfx, whoosh(1.4, False), fr(671), 0.5)
for f in range(1192, 1268, 16): put(sfx, whoosh(0.25), fr(f), 0.35); put(sfx, ding(988), fr(760), 0.35)
put(sfx, ding(2093), fr(810), 0.4); put(sfx, splash(), fr(846), 0.7); put(sfx, warble(1.0), fr(850), 0.4)
for f in range(955, 1095, 24): put(sfx, step(), fr(f), 0.6)
put(sfx, toot(0.8), fr(1106), 0.7); put(sfx, whoosh(0.9), fr(1112), 1.0); None; put(sfx, ding(1760), fr(1150), 0.5)
None; put(sfx, toot(1.0), fr(1268), 0.6)
put(sfx, pop(), fr(1282), 0.7); put(sfx, whoosh(0.5), fr(1284), 0.5); put(sfx, ding(1568), fr(1302), 0.6)
for f in list(range(1300, 1398, 36)) + list(range(1399, 1512, 36)):
    for i in range(4): put(sfx, pop(), fr(f + i * 9), 0.35)
put(sfx, boom(), fr(1513), 0.55)
for f in (1688, 1728, 1758): put(sfx, pop(), fr(f), 0.6); put(sfx, ding(1320 + (f - 1688) * 4), fr(f + 2), 0.35)
put(sfx, whoosh(1.0), fr(1792), 0.6); put(sfx, warble(1.0), fr(1836), 0.5)
put(sfx, pop(), fr(1880), 0.6)
fe = int(0.9 * SR); sfx[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
