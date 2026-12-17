#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'O Pikachu era o plano B'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave, sys
sys.path.insert(0, '.'); from tools.sfx_vary import vary
SR = 48000; FPS = 30; N_FR = 2236; DUR = N_FR / FPS + 0.5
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
    put(st['hat'], nhat(), at + beat / 2, 0.4)
    put(st['bass'], tri(note(root - 12), beat * 0.45), at, 0.6); put(st['bass'], tri(note(root), beat * 0.4), at + beat / 2, 0.35)
    if i % 4 == 0: put(st['pad'], sum(pad(note(n - 12), beat * 4 + 1.0) for n in ch), max(0, at - 0.15), 0.18)
    put(st['mel'], pulse(note(MEL[(i * 2) % 16]), beat * 0.45), at, 0.16); put(st['mel'], pulse(note(MEL[(i * 2 + 1) % 16]), beat * 0.45), at + beat / 2, 0.12)
def auto(points):
    xs = np.array([fr(p[0]) for p in points]); ys = np.array([p[1] for p in points])
    return np.interp(np.arange(L) / SR, xs, ys)
lvl = {  # bright story, tense pause at 'tudo muda', recess back up, sad bench/rumour (thin), night explanation (soft), climax, soft end
    'drum': auto([(0, 0.4), (90, 0.6), (920, 0.6), (950, 0.1), (985, 0.1), (1015, 0.65), (1210, 0.65), (1245, 0.15), (1480, 0.15), (1520, 0.25), (1900, 0.25), (1945, 0.8), (2236, 0.6)]),
    'hat': auto([(0, 0.3), (90, 0.5), (920, 0.5), (950, 0.0), (985, 0.0), (1015, 0.55), (1210, 0.55), (1245, 0.0), (1520, 0.0), (1560, 0.25), (1900, 0.25), (1945, 0.6), (2236, 0.45)]),
    'bass': auto([(0, 0.5), (920, 0.55), (950, 0.3), (1015, 0.6), (1210, 0.6), (1245, 0.35), (1900, 0.4), (1945, 0.75), (2236, 0.6)]),
    'pad': auto([(0, 0.9), (920, 0.9), (950, 1.2), (1015, 0.9), (1245, 1.1), (1900, 1.0), (2236, 1.0)]),
    'mel': auto([(0, 0.6), (920, 0.7), (950, 0.2), (1015, 0.75), (1210, 0.75), (1245, 0.3), (1520, 0.3), (1560, 0.45), (1900, 0.45), (1945, 0.9), (2236, 0.7)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(fr(2205) * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2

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
# 0-1 podium: soft swell, the spotlight clicks on, the "?" pops
put(sfx, whoosh(1.2), fr(0), 0.05); put(sfx, lamp(), fr(104), 0.3); put(sfx, V(pop()), fr(138), 0.18)
# 2-3 office: swell, glide to the board, red marker circle, the plush drops (thud), sparkle, plate pop
sw(185); sw(240, 0.05); sw(280, 0.05); put(sfx, V(scratch(0.5)), fr(286), 0.18); put(sfx, V(slide(0.4)), fr(330), 0.08); put(sfx, V(boing()), fr(345), 0.18); put(sfx, sparkle(), fr(347), 0.2); put(sfx, V(pop()), fr(352), 0.15)
# 4-6 manga page: page rustle, panel glides, HA HA, CRASH, stars, the dashed ghost
sw(417); put(sfx, V(page()), fr(420), 0.2); sw(456, 0.05); sw(527, 0.04); put(sfx, V(laugh()), fr(530), 0.12); sw(544, 0.04); put(sfx, V(thud()), fr(546), 0.25); put(sfx, V(puff()), fr(548), 0.12); sw(575, 0.04); put(sfx, sparkle(), fr(578), 0.18); put(sfx, V(pop()), fr(618), 0.18)
# 7 the toy shelves: glides, VS hit
sw(692); sw(730, 0.05); put(sfx, V(thud()), fr(706), 0.2); sw(768, 0.05)
# 8-9 the TV switches on; "1 ROSTO SO" pop; "tudo muda": low hit + flash
sw(818); put(sfx, tvOn(), fr(822), 0.2); sw(860, 0.05); put(sfx, V(pop()), fr(880), 0.15); put(sfx, boom(), fr(942), 0.22)
# 10-11 recess: kids cheer (blips), thumbs-up pops
sw(995); [put(sfx, V(blip(660 + 110 * (i % 3))), fr(1000 + 9 * i), 0.12) for i in range(6)]; put(sfx, V(pop()), fr(1066), 0.15); put(sfx, V(pop()), fr(1100), 0.15)
# 12 the aisle: glow shimmer
sw(1132); put(sfx, sparkle(), fr(1140), 0.18); put(sfx, sparkle(), fr(1180), 0.14)
# 13 the reserves bench: soft descending tone, sweat drip
sw(1228); put(sfx, slide(1.0), fr(1252), 0.1); put(sfx, V(tick()), fr(1262), 0.2)
# 14 rumour: balloon pop, BOATO stamp
sw(1320); put(sfx, V(pop()), fr(1332), 0.18); sw(1422, 0.04); put(sfx, stampS(), fr(1494), 0.35)
# 15-16 studio: magnifier swell, PIKA pops
sw(1507); put(sfx, whistle2(), fr(1515), 0.08); put(sfx, V(pop()), fr(1596), 0.18); put(sfx, V(pop()), fr(1620), 0.14)
# 17 globe: rings (soft blips), Brazil lights
sw(1651); [put(sfx, V(blip(990)), fr(1660 + 22 * i), 0.07) for i in range(4)]; put(sfx, ding(1318), fr(1755), 0.1)
# 18 the voice: door plate, mic
sw(1799); sw(1868, 0.05)
# 19 podium: crown falls (slide), lands (sparkle)
sw(1936); put(sfx, slide(0.6), fr(1952), 0.08); put(sfx, sparkle(), fr(1972), 0.3); put(sfx, V(thud()), fr(1972), 0.15)
# 20 final: cards pop up, "?" pop, COMENTA AI (low thud only)
sw(2087); [put(sfx, V(pop()), fr(2096 + 4 * i), 0.1) for i in range(4)]; put(sfx, V(pop()), fr(2140), 0.15); put(sfx, thud(), fr(2170), 0.2)
fs = int(fr(2205) * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
