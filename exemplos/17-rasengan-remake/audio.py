#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Como funciona o Rasengan (remake)'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave, sys
sys.path.insert(0, '.'); from tools.sfx_vary import vary
SR = 48000; FPS = 30; N_FR = 2457; DUR = N_FR / FPS + 0.5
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
KO = [0.0, 3.201, 4.918, 5.478, 6.7, 8.632, 10.355, 11.223, 12.378, 14.97, 16.271, 18.198, 19.918, 21.565, 23.313, 25.284, 26.594, 28.95, 30.165, 31.799, 33.24, 35.693, 36.966, 40.566, 41.2, 42.778, 44.826, 47.745, 49.019, 50.964, 52.927, 56.254, 59.569, 60.348, 62.112, 65.492, 66.674, 69.436, 70.284, 70.96, 100.96]; KN = [0.0, 3.546, 5.813, 7.132, 7.819, 9.455, 11.07, 12.11, 12.94, 16.152, 18.588, 21.28, 22.709, 24.665, 26.748, 29.014, 30.81, 33.103, 34.43, 36.173, 36.983, 39.9, 41.447, 45.383, 46.239, 48.183, 50.156, 53.465, 55.329, 57.671, 58.999, 63.748, 66.977, 67.938, 70.191, 73.403, 75.044, 77.769, 78.749, 79.29, 109.29]
def fr(f): return float(np.interp(f / FPS, KO, KN))  # cue frames are on the first narration's timeline; map phrase by phrase to the new one

# ---------------- instruments ----------------
def kick(): t = t_(0.35); f = 45 + 90 * np.exp(-t * 30); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
def snare(): t = t_(0.25); return (0.6 * noise(0.25) * np.exp(-t * 18) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25))
def hat(): t = t_(0.06); n = noise(0.06); n = n - lp(n, 0.3); return n * np.exp(-t * 70) * 0.5
def pluck(f, d=0.35): t = t_(d); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 7) * env(len(t), 0.003, 0.05)
def pad(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t)
    return x * env(len(t), 0.3, 1.0) * 0.35
def bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)

# ---------------- music: retro handheld-game groove (pulse lead, triangle bass, noise drums), 96 BPM ----------------
BPM = 96; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def pulse(f, d, duty=0.25):
    t = t_(d); ph = (f * t) % 1.0; x = np.where(ph < duty, 1.0, -1.0); x = lp(x, 0.35)
    return x * env(len(t), 0.004, 0.06) * np.exp(-t * 1.5)
def tri(f, d): t = t_(d); ph = (f * t) % 1.0; return (4 * np.abs(ph - 0.5) - 1) * env(len(t), 0.004, 0.05)
def nhat(): t = t_(0.05); n = noise(0.05); return (n - lp(n, 0.4)) * np.exp(-t * 80) * 0.45
def nsnare(): t = t_(0.18); n = noise(0.18); return (n - lp(n, 0.15)) * np.exp(-t * 20) * 0.8
def nkick(): t = t_(0.25); f = 50 + 110 * np.exp(-t * 35); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
def pad(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t)
    return x * env(len(t), 0.3, 1.0) * 0.35
def tick(): t = t_(0.05); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 120) * 0.6
def taiko(): t = t_(0.5); f = 70 + 60 * np.exp(-t * 18); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + 0.2 * lp(noise(0.5), 0.1) * np.exp(-t * 20)
def flute(f, d): t = t_(d); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t); return (np.sin(2 * np.pi * f * vib * t) + 0.15 * np.sin(4 * np.pi * f * t)) * env(len(t), 0.06, 0.12) * 0.6
BPM = 104; beat = 60 / BPM
prog_ = [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (40, [56, 59, 64])]  # Am F G E (ninja minor)
MEL = [69, 72, 74, 76, 74, 72, 71, 69, 72, 76, 79, 77, 76, 74, 71, 68]
st = {k: np.zeros(L) for k in ('drum', 'hat', 'bass', 'pad', 'mel', 'sad')}
nb = int(L / SR / beat) + 1
for i in range(nb):
    at = i * beat; bar = (i // 4) % 4; root, ch = prog_[bar]
    if i % 4 in (0, 2): put(st['drum'], taiko(), at, 0.7)
    if i % 4 == 3: put(st['drum'], taiko(), at + beat * 0.5, 0.4)
    if i % 4 in (1, 3): put(st['drum'], snare(), at, 0.14)
    put(st['hat'], hat(), at + beat * 0.5, 0.28)
    put(st['bass'], bass(note(root - 12), beat * 0.9), at, 0.45)
    if i % 4 == 0: put(st['pad'], sum(pad(note(n - 12), beat * 4 + 1.0) for n in ch), max(0, at - 0.15), 0.16); put(st['sad'], sum(pad(note(n - 12), beat * 4 + 1.0) for n in ch), max(0, at - 0.15), 0.2)
    if i % 2 == 0: put(st['mel'], flute(note(MEL[(i // 2) % 16]), beat * 1.8), at, 0.22)
    put(st['mel'], pluck(note(ch[i % 3] + 12), beat * 0.5), at + beat * 0.5, 0.1)
def auto(points):
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
lvl = {  # ninja groove; drops to a sad pad for the memorial (1432-1528), rises at dawn (1529)
    'drum': auto([(0, 0.4), (90, 0.6), (1415, 0.6), (1440, 0.0), (1520, 0.0), (1545, 0.65), (2204, 0.6)]),
    'hat': auto([(0, 0.3), (90, 0.5), (1415, 0.5), (1440, 0.0), (1520, 0.0), (1545, 0.5), (2204, 0.4)]),
    'bass': auto([(0, 0.5), (1415, 0.5), (1440, 0.15), (1520, 0.15), (1545, 0.55), (2204, 0.5)]),
    'pad': auto([(0, 0.8), (1415, 0.8), (1440, 0.0), (1520, 0.0), (1545, 1.0), (2204, 1.0)]),
    'mel': auto([(0, 0.7), (1415, 0.7), (1440, 0.25), (1520, 0.25), (1545, 0.8), (2204, 0.7)]),
    'sad': auto([(0, 0.0), (1420, 0.0), (1445, 1.0), (1515, 1.0), (1540, 0.0), (2204, 0.0)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(fr(2160) * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2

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
V = lambda x: vary(x, R)
sw = lambda f, g=0.07: put(sfx, whoosh(1.0), fr(f), g)
def lamp(): t = t_(0.5); return (lp(noise(0.5), 0.3) * np.exp(-t * 30) + 0.5 * np.sin(2 * np.pi * 120 * t) * np.exp(-t * 6)) * 0.8
def stampS(): t = t_(0.6); return (lp(noise(0.6), 0.15) * 2 + np.sin(2 * np.pi * (80 + 60 * np.exp(-t * 30)) * t)) * np.exp(-t * 9)
def tvOn(): t = t_(0.8); return (np.sin(2 * np.pi * 15600 * t) * 0.05 + (noise(0.8) - lp(noise(0.8), 0.3)) * 0.4) * env(len(t), 0.02, 0.4)
def blip(f=880): t = t_(0.12); ph = (f * t) % 1; return np.where(ph < 0.5, 1.0, -1.0) * np.exp(-t * 20) * 0.4
def whir(d, f0=180): t = t_(d); f = f0 + 40 * np.sin(2 * np.pi * 3 * t); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 + lp(noise(d), 0.15) * 0.8) * env(len(t), 0.1, 0.2) * 0.5
def splash(): t = t_(0.6); n = noise(0.6); return (n - lp(n, 0.3)) * np.exp(-t * 7) * 0.7 + lp(noise(0.6), 0.1) * np.exp(-t * 10)
# 0 hook: unstable sphere fizz; 1 the shuriken whine + stamp
put(sfx, whir(3.0, 150), fr(0), 0.06); put(sfx, V(puff()), fr(56), 0.18); sw(96); put(sfx, whir(2.2, 320), fr(96), 0.07); put(sfx, stampS(), fr(150), 0.3)
# 2 rewind: fast reversed ticks
sw(164, 0.05); [put(sfx, V(tick()), fr(170 + 4 * k), 0.09) for k in range(18)]
# 3 the inventor; 4 tailed-beast bomb rumble + shock
sw(259); put(sfx, sparkle(), fr(330), 0.1); sw(372); put(sfx, boom(), fr(380), 0.12); put(sfx, boom(), fr(470), 0.22)
# 5 pages flip, sphere forms
sw(490, 0.05); [put(sfx, V(page()), fr(f), 0.15) for f in (492, 507, 524)]; put(sfx, whir(0.6), fr(536), 0.08); put(sfx, sparkle(), fr(540), 0.12)
# 6-8 lab: spinning, compression, X
sw(555); put(sfx, whir(3.5, 200), fr(560), 0.06); put(sfx, whir(2.8, 260), fr(670), 0.07); put(sfx, ding(1320), fr(745), 0.08); sw(759, 0.05); put(sfx, V(buzz()), fr(768), 0.12)
# 9-11 steps: badges, water splash, rubber tear, held balloon hum
sw(798); put(sfx, V(pop()), fr(800), 0.1); put(sfx, splash(), fr(888), 0.25); sw(906, 0.05); put(sfx, V(pop()), fr(908), 0.1); put(sfx, punch(), fr(938), 0.16)
sw(955); put(sfx, V(pop()), fr(957), 0.1); put(sfx, whir(4.5, 170), fr(960), 0.06)
# 12-13 struggle, smoke poof, the clone; the sphere steadies
sw(1109); put(sfx, whir(2.0, 140), fr(1112), 0.06); put(sfx, puff(), fr(1176), 0.3); put(sfx, V(boing()), fr(1186), 0.08); sw(1206, 0.05); put(sfx, whir(2.6, 230), fr(1210), 0.07); put(sfx, V(pop()), fr(1236), 0.1); put(sfx, ding(1568), fr(1262), 0.08)
# 14 elements cycling (blips), 15 memorial (soft chime only)
sw(1293); [put(sfx, V(blip(660 + 110 * (k % 5))), fr(1345 + 16 * k), 0.08) for k in range(5)]; put(sfx, ding(988), fr(1440), 0.06)
# 16-17 dawn: sphere sparkle, the wind blades spin up
sw(1529); put(sfx, sparkle(), fr(1556), 0.12); sw(1588, 0.05); put(sfx, whir(3.2, 300), fr(1598), 0.09); put(sfx, sparkle(), fr(1650), 0.12)
# 18 x-ray crackles; 19 stamp
sw(1688); [put(sfx, V(tick()), fr(1705 + 9 * k), 0.12) for k in range(10)]; sw(1811, 0.05); put(sfx, stampS(), fr(1840), 0.3)
# 20 throw: whoosh away, far boom
sw(1863); put(sfx, whir(1.6, 320), fr(1870), 0.07); put(sfx, whoosh(1.0), fr(1913), 0.08); sw(1925, 0.05); put(sfx, boom(), fr(1950), 0.24)
# 21 elements again; COMENTA AI (low thud)
sw(2000); [put(sfx, V(blip(660 + 110 * (k % 5))), fr(2000 + 14 * k), 0.06) for k in range(7)]; put(sfx, thud(), fr(2108), 0.2)
fs = int(fr(2170) * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
