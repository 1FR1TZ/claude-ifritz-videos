#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'Ele ficou super forte com um treino em casa'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave, sys
sys.path.insert(0, '.'); from tools.sfx_vary import vary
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
    return x * env(len(t), 0.3, 1.0) * 0.35
def bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)

# ---------------- music: one continuous groove, fixed tempo, layers faded in/out ----------------
BPM = 96; beat = 60 / BPM
note = lambda m: 440 * 2 ** ((m - 69) / 12)
prog_ = [(48, [48, 52, 55]), (43, [43, 47, 50]), (45, [45, 48, 52]), (41, [41, 45, 48])]  # C G Am F: upbeat training groove
PENTA = [64, 67, 72, 71, 67, 64, 62, 64, 65, 69, 72, 71, 69, 67, 65, 62]  # bright line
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
lvl = {  # acts: bright training, tense 'piora' (sparser), explanation, sad price (drop), climax full, soft ending
    'drum': auto([(0, 0.6), (880, 0.6), (930, 0.35), (1320, 0.35), (1360, 0.55), (1560, 0.55), (1600, 0.12), (1760, 0.12), (1800, 0.95), (1940, 0.95), (1990, 0.4), (2306, 0.45)]),
    'hat': auto([(0, 0.5), (880, 0.5), (930, 0.25), (1560, 0.3), (1600, 0.0), (1760, 0.0), (1800, 0.75), (1940, 0.75), (1990, 0.25), (2306, 0.3)]),
    'bass': auto([(0, 0.55), (880, 0.55), (930, 0.6), (1560, 0.55), (1600, 0.35), (1760, 0.35), (1800, 0.85), (1940, 0.85), (1990, 0.5), (2306, 0.55)]),
    'pad': auto([(0, 0.8), (1560, 0.9), (1600, 1.1), (1760, 1.1), (1800, 0.9), (2306, 1.0)]),
    'mel': auto([(0, 0.7), (880, 0.7), (930, 0.5), (1560, 0.5), (1600, 0.3), (1760, 0.3), (1800, 1.0), (1940, 1.0), (1990, 0.7), (2306, 0.8)]),
}
mus = sum(st[k] * lvl[k] for k in st)
fs = int(fr(2280) * SR); mus[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(mus) - fs)) ** 2  # fade with the picture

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
# 0-2 hook: the sofa goes up (swell + creak), "doubt it?" pop, the sofa thuds down
put(sfx, whoosh(1.2), fr(0), 0.06); put(sfx, V(pop()), fr(186), 0.2); put(sfx, V(tick()), fr(211), 0.3)
# 3 time jump to the guy with hair, stretch
sw(207); put(sfx, V(boing()), fr(222), 0.1)
# 4 no gym / whey / machine: an X stamp each, price tag pop
sw(247, 0.05); put(sfx, V(buzz()), fr(254), 0.12); sw(282, 0.05); put(sfx, V(buzz()), fr(292), 0.12); sw(314, 0.05); put(sfx, V(pop()), fr(318), 0.2); put(sfx, V(buzz()), fr(338), 0.14)
# 5 just him and the floor
put(sfx, V(sparkle()), fr(364), 0.12)
# 6 push-ups: a soft step-thud each rep (curve of exFig: lowest point at t = 0.5 of each 26-frame rep), jelly wobble
[put(sfx, V(step()), fr(417 + 13 + 26 * i), 0.18) for i in range(2)]; put(sfx, V(boing()), fr(458), 0.16); put(sfx, V(boing()), fr(478), 0.12)
# 7 sit-ups: breath puffs per rep, the thought balloon pops
[put(sfx, V(puff()), fr(513 + 12 + 24 * i), 0.08) for i in range(2)]; put(sfx, V(pop()), fr(552), 0.2)
# 8 squats, then the fire
[put(sfx, V(step()), fr(623 + 12 + 24 * i), 0.15) for i in range(2)]; put(sfx, sizzle(1.2), fr(658), 0.5); put(sfx, V(sizzle(0.8)), fr(680), 0.3)
# 9 flat on the floor, "?"
put(sfx, V(puff()), fr(704), 0.1); put(sfx, V(pop()), fr(712), 0.2)
# 10-13 the run: footsteps on every contact (run cycle 18 f, 2 contacts), cuts with swells, rain hiss
sw(737); [put(sfx, V(step()), fr(f), 0.13) for f in range(741, 871, 9)]; sw(794, 0.05); sw(813, 0.05); sw(831, 0.05); put(sfx, lp(lp(noise(1.3), 0.2), 0.2) * env(int(1.3 * SR), 0.2, 0.4) * 1.5, fr(831), 0.12)
# 14-15 easy? then it gets worse (low hit, music thins)
sw(871); put(sfx, V(pop()), fr(884), 0.15); put(sfx, boom(), fr(900), 0.16)
# 16-17 summer (sizzle, AC off buzz) and winter (shiver)
sw(937, 0.05); put(sfx, sizzle(1.5), fr(940), 0.25); put(sfx, V(buzz()), fr(946), 0.12); sw(986, 0.05); put(sfx, shiver(1.3), fr(990), 0.22); put(sfx, V(buzz()), fr(994), 0.12)
# 18 punch in the air, knocking the head, dizzy stars
sw(1035, 0.05); put(sfx, V(punch()), fr(1056), 0.2); [put(sfx, V(tick()), fr(1077 + 6 * i), 0.18) for i in range(4)]; put(sfx, sparkle(), fr(1082), 0.14)
# 19 bandage, push-ups, creaking knees, push-ups again
put(sfx, V(pop()), fr(1120), 0.12); [put(sfx, V(step()), fr(1155 + 20 * i), 0.14) for i in range(1)]; [put(sfx, V(creak()), fr(1178 + 28 * i), 0.2) for i in range(3)]; [put(sfx, V(step()), fr(1267 + 22 * i), 0.14) for i in range(2)]
# 20 three years: calendar pages
sw(1308, 0.05); [put(sfx, V(page()), fr(f), 0.22) for f in (1316, 1325)]
# 21 chalk on the board, +100 MIL hit
sw(1337); put(sfx, V(scratch(0.5)), fr(1344), 0.25); put(sfx, V(scratch(0.5)), fr(1376), 0.25); put(sfx, V(punch()), fr(1401), 0.2); put(sfx, ding(1568), fr(1403), 0.12)
# 22 the secret, the crowd laughs
sw(1429); put(sfx, V(pop()), fr(1432), 0.18); [put(sfx, V(laugh()), fr(1506 + 6 * i), 0.2) for i in range(3)]
# 23-24 the price: low drone hit, hair falls, TING
sw(1563, 0.05); put(sfx, boom(), fr(1658), 0.2); [put(sfx, V(slide(0.5)), fr(1702 + 3 * i), 0.08) for i in range(4)]; put(sfx, sparkle(), fr(1727), 0.3); put(sfx, ding(2093), fr(1729), 0.14)
# 25 the monster stomps, the hero strolls, ONE punch
sw(1775); [put(sfx, thud(), fr(f), 0.2) for f in (1780, 1806, 1832)]; steps(1792, 1840, 11, 0.12); put(sfx, whoosh(0.7), fr(1900), 0.08); put(sfx, punch(), fr(1912), 0.4); put(sfx, boom(), fr(1912), 0.3); put(sfx, whoosh(0.9, False), fr(1914), 0.08); put(sfx, sparkle(), fr(1942), 0.22)
# 26 boring: a yawn (soft descending tone)
sw(1942, 0.05); put(sfx, slide(1.0), fr(1984), 0.1)
# 27 hobby: sofa thump, pop
sw(2039); put(sfx, V(puff()), fr(2042), 0.1); put(sfx, V(pop()), fr(2070), 0.18)
# 28 the question and COMENTA AI (soft low thud only)
sw(2127); put(sfx, V(pop()), fr(2147), 0.2); put(sfx, thud(), fr(2209), 0.2)
fs = int(fr(2280) * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
