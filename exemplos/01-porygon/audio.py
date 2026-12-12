#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'O episódio proibido'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2179; DUR = N_FR / FPS + 0.5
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

# ---------------- music ----------------
mus = np.zeros(L)
BPM = 104; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(57, [57, 60, 64]), (53, [53, 57, 60]), (55, [55, 59, 62]), (52, [52, 55, 59])]  # Am F G Em
mel = [69, 72, 76, 74, 72, 69, 67, 69]
def groove(t0, t1, drums=True, melody=True, hats=True, gain=1.0, fast=False):
    b = beat / (1.25 if fast else 1)
    n = int((t1 - t0) / b)
    for i in range(n):
        at = t0 + i * b; bar = (i // 4) % 4; root, ch = prog_[bar]
        if drums:
            if i % 4 in (0, 2) or (fast and i % 2 == 1 and i % 4 == 3): put(mus, kick(), at, 0.9 * gain)
            if i % 4 in (1, 3): put(mus, snare(), at, 0.45 * gain)
        if hats: put(mus, hat(), at, 0.5 * gain); put(mus, hat(), at + b / 2, 0.3 * gain)
        put(mus, bass(note(root - 12), b * 0.9), at, 0.5 * gain)
        if i % 4 == 0: put(mus, pad(note(ch[0]), b * 4) + pad(note(ch[1]), b * 4) + pad(note(ch[2]), b * 4), at, 0.25 * gain)
        if melody and i % 2 == 0: put(mus, pluck(note(mel[(i // 2) % 8])), at, 0.35 * gain)
def tense(t0, t1, gain=1.0):  # pulsing low synth, no drums
    p = 0.18; n = int((t1 - t0) / p)
    for i in range(n):
        at = t0 + i * p; put(mus, bass(note(45 + (i // 16) % 2), p * 0.8), at, 0.55 * gain * (0.6 + 0.4 * i / n))
    put(mus, pad(note(57), t1 - t0) + pad(note(60), t1 - t0) + pad(note(63), t1 - t0), t0, 0.18 * gain)
def calm(t0, t1, gain=1.0, root=57):
    d = t1 - t0
    put(mus, pad(note(root), d) + pad(note(root + 3), d) + pad(note(root + 7), d) + pad(note(root + 10), d) * 0.5, t0, 0.3 * gain)
    for i in range(int(d / (beat * 2))):
        put(mus, pluck(note([81, 79, 76, 74][i % 4]), 0.6) * 0.5, t0 + i * beat * 2, 0.3 * gain)

def section(fn, t0, t1, fin=0.8, fout=1.2):
    global mus
    keep = mus; mus = np.zeros(L); fn(t0 - fin * 0.5, t1 + fout)
    e = np.zeros(L); a, b, c, d = (int(x * SR) for x in (t0 - fin * 0.5, t0 + fin * 0.5, t1, t1 + fout))
    a = max(a, 0); e[a:b] = np.sin(np.linspace(0, np.pi / 2, b - a)) ** 2; e[b:c] = 1
    d = min(d, L); e[c:d] = np.cos(np.linspace(0, np.pi / 2, d - c)) ** 2
    mus = keep + mus * e
section(lambda a, b: groove(max(0, a), b, gain=0.85), fr(0), fr(600), fin=0.01, fout=1.0)
section(lambda a, b: groove(a, b, drums=False, gain=0.7), fr(611), fr(640))
section(lambda a, b: calm(a, b, 0.5, root=45), fr(651), fr(700))
section(lambda a, b: tense(a, b), fr(714), fr(975))
section(lambda a, b: groove(a, b, melody=False, fast=True, gain=0.8), fr(988), fr(1385))
section(lambda a, b: calm(a, b, 0.9), fr(1399), fr(1660))
section(lambda a, b: (calm(a, b, 0.7, root=50), tense(a, b, 0.4)), fr(1672), fr(1880), fout=1.0)
# sting: music stops at 1906, low drone after
d = (N_FR - 1906) / FPS; tt = t_(d)
put(mus, (np.sin(2 * np.pi * 41 * tt) + 0.4 * np.sin(2 * np.pi * 61.5 * tt)) * env(len(tt), 1.2, 1.0) * 0.35, fr(1895))
section(lambda a, b: calm(a, b, 0.5, root=52), fr(2105), N_FR / FPS - 0.9, fin=1.5, fout=0.9)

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

put(sfx, whoosh(0.5), fr(0), 0.6); put(sfx, thud(), fr(100), 0.55)
put(sfx, siren(1.4, 0.55, 1), fr(122)); put(sfx, whoosh(0.8), fr(140), 1.0)
put(sfx, whoosh(1.2, False), fr(165), 0.5)
for f in range(270, 325, 15): put(sfx, tick(), fr(f), 0.6)
put(sfx, ding(), fr(284), 0.5)
for k, f in enumerate(range(365, 445, 9)): put(sfx, blip(700 + 90 * (k % 5)), fr(f), 0.5)
put(sfx, whoosh(0.5), fr(460), 0.8); put(sfx, warble(0.6) * 0.6, fr(468))
put(sfx, whoosh(0.4), fr(528), 0.6); put(sfx, ding(1760), fr(546), 0.35)
for f in range(651, 713, 15): put(sfx, tick(), fr(f), 0.9)
put(sfx, ding(880), fr(672), 0.3)
put(sfx, whoosh(0.5), fr(710), 0.8)
put(sfx, buzz((772 - 740) / FPS), fr(740), 0.7); put(sfx, zap(), fr(772), 0.6); put(sfx, boom(), fr(786), 0.55)
put(sfx, hum((987 - 830) / FPS), fr(830), 0.6)
put(sfx, warble(1.3), fr(864), 0.5); put(sfx, warble(1.2), fr(945), 0.6)
put(sfx, whoosh(0.7, False), fr(985), 0.7)
put(sfx, warble(1.0), fr(1091), 0.5); put(sfx, thud(), fr(1176), 0.55)
for f in range(1200, 1222, 6): put(sfx, thud()[: int(0.15 * SR)] * 0.5, fr(f), 0.5)
put(sfx, siren(4.6, 0.55), fr(1255)); put(sfx, siren(3.0, 0.3), fr(1290)); put(sfx, whoosh(0.9), fr(1280), 0.8)
put(sfx, whoosh(1.4, False), fr(1337), 0.5)
put(sfx, pop(), fr(1399), 0.8)
for k in range(4): put(sfx, hum(0.9, 90 + k * 10) * 0.8, fr(1431 + k * 30))
put(sfx, whoosh(1.0), fr(1558), 0.6); put(sfx, whoosh(1.4, False), fr(1600), 0.4)
put(sfx, whoosh(0.5), fr(1668), 0.8)
for f in (1688, 1696, 1704, 1712): put(sfx, page(), fr(f), 0.8)
put(sfx, whoosh(0.4), fr(1735), 0.5)
put(sfx, click(), fr(1846), 0.45); put(sfx, thud(), fr(1856), 0.6); put(sfx, click(), fr(1862), 0.55); put(sfx, thud(), fr(1872), 0.55)
put(sfx, boom(), fr(1906), 0.55)
put(sfx, whistle(), fr(1966), 0.9); put(sfx, crackle(1.5), fr(1966), 0.5)
put(sfx, whoosh(0.4), fr(2050), 0.6); put(sfx, clang(), fr(2066), 0.55)
put(sfx, pop(), fr(2119), 0.7)

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
