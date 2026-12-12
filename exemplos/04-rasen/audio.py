#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Como funciona o Rasengan'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2067; DUR = N_FR / FPS + 0.5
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
    'drum': auto([(0, 0.0), (150, 0.0), (150 + E, 1), (440, 1), (440 + E, 0.45), (700, 0.45), (700 + E, 1), (1395, 1), (1413, 0), (1700, 0), (1700 + 12, 1), (2067, 1)]),
    'hat': auto([(0, 0), (150, 0), (150 + E, 0.8), (440, 0.8), (440 + E, 0), (700, 0), (700 + E, 1), (1395, 1), (1413, 0), (1700, 0), (1700 + 12, 1), (2067, 1)]),
    'bass': auto([(0, 0.6), (1395, 0.9), (1413, 0), (1700, 0), (1712, 0.8), (2067, 0.8)]),
    'pad': auto([(0, 1), (1395, 1), (1413, 0.0), (1430, 0.6), (1690, 0.6), (1712, 1), (2067, 1)]),
    'mel': auto([(0, 0.6), (150, 0.6), (150 + E, 1), (1395, 1), (1413, 0), (1700, 0), (1712, 1), (2067, 1)]),
}
mus = sum(st[k] * lvl[k] for k in st)
d = (1700 - 1410) / FPS; tt = t_(d)
put(mus, (np.sin(2 * np.pi * 55 * tt) + 0.4 * np.sin(2 * np.pi * 82.4 * tt)) * env(len(tt), 1.0, 1.0) * 0.35, fr(1410))
fe = int(1.2 * SR); mus[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

# ---------------- SFX ----------------
sfx = np.zeros(L)
def whoosh(d=0.6, up=True):
    n = noise(d); t = t_(d); s = np.sin(np.pi * t / d) ** 2
    a = 0.02 + 0.25 * (t / d if up else 1 - t / d); y = np.empty_like(n); st = 0.0
    for i in range(len(n)): st += a[i] * (n[i] - st); y[i] = st
    return y * s * 3
def hum(d, f=110):  # chakra hum, spinning
    t = t_(d); x = np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 7 * t)) + 0.4 * np.sin(2 * np.pi * f * 2.01 * t)
    return x * env(len(t), 0.15, 0.3) * 0.3
def ding(f=1320): t = t_(1.0); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t * 4) * 0.5
def boom(): t = t_(1.2); return (lp(noise(1.2), 0.05) * 3 + np.sin(2 * np.pi * 45 * t)) * np.exp(-t * 3) * 0.8
def pop(): t = t_(0.15); return np.sin(2 * np.pi * (300 + 900 * t / 0.15) * t) * np.exp(-t * 25) * 0.6
def puff(): t = t_(0.5); return lp(noise(0.5), 0.12) * np.exp(-t * 8) * 1.2
def splash(): t = t_(0.8); return lp(noise(0.8), 0.25) * np.exp(-t * 5) * 0.9
def bang(): t = t_(0.5); return (lp(noise(0.5), 0.3) * 1.2 + np.sin(2 * np.pi * 90 * t)) * np.exp(-t * 12)
def fizz(): t = t_(0.5); n = noise(0.5); return (n - lp(n, 0.3)) * np.exp(-t * 6) * 0.5 + np.sin(2 * np.pi * (600 - 500 * t) * t) * np.exp(-t * 6) * 0.3
def rumble(d): t = t_(d); return lp(noise(d), 0.02) * 4 * env(len(t), 0.4, 0.6)
def wind(d): n = noise(d); t = t_(d); y = lp(n, 0.06) * (1 + 0.5 * np.sin(2 * np.pi * 0.7 * t)); return y * env(len(t), 0.5, 0.8) * 2.5

put(sfx, hum(4.8), fr(4), 0.5); put(sfx, whoosh(0.5), fr(0), 0.4); put(sfx, fizz(), fr(96), 0.5)
put(sfx, whoosh(0.6), fr(154), 0.5); put(sfx, ding(1568), fr(200), 0.25)
put(sfx, rumble(3.5), fr(236), 0.7); put(sfx, boom(), fr(268), 0.5)
put(sfx, whoosh(0.6), fr(358), 0.5)
for f in range(370, 430, 14): put(sfx, whoosh(0.3), fr(f), 0.25)
put(sfx, ding(1760), fr(430), 0.4)
put(sfx, hum(2.4, 98), fr(447), 0.4)
put(sfx, hum(4.0, 130), fr(520), 0.5); put(sfx, whoosh(1.0), fr(530), 0.4)
put(sfx, whoosh(0.9, False), fr(642), 0.6); put(sfx, pop(), fr(666), 0.5); put(sfx, ding(1320), fr(670), 0.45)
put(sfx, whoosh(0.5), fr(705), 0.5)
for f in (775, 800, 825): put(sfx, fizz(), fr(f), 0.6)
put(sfx, ding(1046), fr(860), 0.3); put(sfx, ding(1318), fr(878), 0.3); put(sfx, ding(1568), fr(896), 0.3)
put(sfx, hum(2.0, 120), fr(925), 0.35); put(sfx, splash(), fr(978), 0.8)
put(sfx, hum(2.6, 140), fr(1010), 0.4); put(sfx, bang(), fr(1084), 0.7)
put(sfx, hum(4.6, 150), fr(1112), 0.55)
for f in range(1130, 1250, 22): put(sfx, whoosh(0.25), fr(f), 0.3)
put(sfx, puff(), fr(1252), 0.8); put(sfx, ding(1568), fr(1268), 0.4); put(sfx, hum(4.0, 110), fr(1270), 0.35)
put(sfx, boom(), fr(1413), 0.45)
for f in range(1484, 1580, 14): put(sfx, fizz(), fr(f), 0.25)
put(sfx, whoosh(1.4, False), fr(1640), 0.4)
put(sfx, boom(), fr(1704), 0.5); put(sfx, wind(5.5), fr(1745), 0.7); put(sfx, ding(2093), fr(1800), 0.4)
for i in range(5): put(sfx, pop(), fr(1925 + i * 6), 0.4)
put(sfx, ding(1760), fr(1992), 0.35)
fe = int(0.9 * SR); sfx[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
