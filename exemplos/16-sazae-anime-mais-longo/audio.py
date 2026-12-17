#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'O anime mais longo do mundo não é One Piece'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave, sys
sys.path.insert(0, '.'); from tools.sfx_vary import vary
SR = 48000; FPS = 30; N_FR = 2100; DUR = N_FR / FPS + 0.5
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
prog_ = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])]  # C Am F G
MEL = [72, 76, 79, 76, 74, 71, 74, 79, 72, 69, 72, 76, 77, 76, 74, 71]
st = {k: np.zeros(L) for k in ('drum', 'hat', 'bass', 'pad', 'mel')}
nb = int(L / SR / beat) + 1
for i in range(nb):
    at = i * beat; bar = (i // 4) % 4; root, ch = prog_[bar]
    if i % 4 in (0, 2): put(st['drum'], nkick(), at, 0.9)
    if i % 4 in (1, 3): put(st['drum'], nsnare(), at, 0.45)
    put(st['hat'], nhat(), at + beat * 0.66, 0.35)
    put(st['bass'], tri(note(root - 12), beat * 0.45), at, 0.6); put(st['bass'], tri(note(root), beat * 0.4), at + beat / 2, 0.35)
    if i % 4 == 0: put(st['pad'], sum(pad(note(n - 12), beat * 4 + 1.0) for n in ch), max(0, at - 0.15), 0.18)
    put(st['mel'], pluck(note(MEL[(i * 2) % 16]), beat * 0.9), at, 0.32); put(st['mel'], pluck(note(MEL[(i * 2 + 1) % 16]), beat * 0.6), at + beat * 0.66, 0.24)
def auto(points):
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
lvl = {  # warm TV jazz; thin pause at "Mas o detalhe" (1346), back for the decades (1782), soft end
    'drum': auto([(0, 0.35), (60, 0.5), (1320, 0.5), (1360, 0.1), (1760, 0.1), (1800, 0.55), (2100, 0.5)]),
    'hat': auto([(0, 0.3), (60, 0.5), (1320, 0.5), (1360, 0.0), (1760, 0.0), (1800, 0.5), (2100, 0.4)]),
    'bass': auto([(0, 0.5), (1320, 0.55), (1360, 0.3), (1760, 0.3), (1800, 0.6), (2100, 0.55)]),
    'pad': auto([(0, 0.9), (1320, 0.9), (1360, 1.2), (1760, 1.2), (1800, 0.9), (2100, 1.0)]),
    'mel': auto([(0, 0.7), (1320, 0.7), (1360, 0.25), (1760, 0.25), (1800, 0.85), (2100, 0.7)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(fr(2070) * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2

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
# 0-1 TV switches on (click + hum), ball roll, toy ship, X
put(sfx, whoosh(1.2), fr(0), 0.05); put(sfx, lamp(), fr(20), 0.25); put(sfx, tvOn(), fr(22), 0.12); [put(sfx, V(tick()), fr(40 + 8 * i), 0.1) for i in range(7)]; put(sfx, V(slide(0.5)), fr(118), 0.06); put(sfx, V(buzz()), fr(128), 0.12)
# 2 calendar, glide to TV, label pop
sw(167); sw(250, 0.05); put(sfx, V(pop()), fr(290), 0.15)
# 3 the 1970 title: cheer blips + confetti sparkle
sw(354); [put(sfx, V(blip(660 + 110 * (i % 3))), fr(382 + 7 * i), 0.12) for i in range(6)]; put(sfx, sparkle(), fr(384), 0.2)
# 4 calendar flipping years
sw(450); [put(sfx, V(page()), fr(452 + 6 * i), 0.14) for i in range(8)]
# 5 the hero gets two X
sw(505); put(sfx, V(buzz()), fr(534), 0.14); put(sfx, V(buzz()), fr(571), 0.14)
# 6 the family: soft pop on the wave
sw(599); put(sfx, V(pop()), fr(640), 0.12)
# 7-8 tapes stacking (ticks along the growth curve), three stories, second tower
sw(731); [put(sfx, V(tick()), fr(754 + int(84 * (k / 10) ** 0.6)), 0.12) for k in range(10)]; put(sfx, V(pop()), fr(790), 0.12); put(sfx, V(page()), fr(850), 0.2)
sw(900); [put(sfx, V(tick()), fr(925 + 5 * k), 0.1) for k in range(9)]
# 9 podium, trophy lands
sw(1028); put(sfx, V(slide(0.5)), fr(1050), 0.07); put(sfx, V(thud()), fr(1068), 0.2); put(sfx, sparkle(), fr(1068), 0.25)
# 10 the book closes, FIM stamp
sw(1178); put(sfx, V(page()), fr(1252), 0.25); put(sfx, stampS(), fr(1290), 0.3)
# 11-12 studio: hush, door plate, counter ticks up to 55
sw(1346); sw(1541); [put(sfx, V(blip(990)), fr(1640 + int(100 * (k / 11) ** 0.7)), 0.06) for k in range(11)]; put(sfx, ding(1318), fr(1745), 0.1)
# 13 the decades: soft flashes
sw(1782); put(sfx, sparkle(), fr(1850), 0.15); put(sfx, sparkle(), fr(1910), 0.15)
# 14 final: wave, COMENTA AI (low thud only)
sw(1965); put(sfx, V(pop()), fr(1992), 0.12); put(sfx, thud(), fr(2034), 0.2)
fs = int(fr(2070) * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
