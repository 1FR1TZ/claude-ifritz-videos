#!/usr/bin/env python3
"""Synthesize music + SFX stems for 'A Jump recusou Attack on Titan'. Writes work/music.wav, work/sfx.wav (48 kHz mono)."""
import numpy as np, wave
SR = 48000; FPS = 30; N_FR = 2345; DUR = N_FR / FPS + 0.5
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
lvl = {  # every change is a slow ramp (>= 1.5 s): gentle dip into "tudo muda" and "e o rascunho?"
    'drum': auto([(0, 0.75), (1170, 0.75), (1225, 0.2), (1255, 0.2), (1320, 0.95), (1760, 0.95), (1805, 0.45), (1845, 0.45), (1900, 0.9), (2345, 0.9)]),
    'hat': auto([(0, 0.55), (1170, 0.55), (1225, 0.05), (1260, 0.05), (1330, 0.75), (1760, 0.75), (1805, 0.25), (1850, 0.25), (1905, 0.65), (2345, 0.65)]),
    'bass': auto([(0, 0.6), (1170, 0.6), (1225, 0.3), (1255, 0.3), (1320, 0.72), (2345, 0.72)]),
    'pad': auto([(0, 1), (2345, 1)]),
    'mel': auto([(0, 0.7), (1170, 0.7), (1225, 0.45), (1260, 0.45), (1330, 1.0), (1760, 1.0), (1805, 0.6), (1850, 0.6), (1905, 1.0), (2345, 1.0)]),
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
steps = lambda f0, f1, every=11, g=0.22: [put(sfx, step(), fr(f), g) for f in range(f0, f1, every)]
put(sfx, whoosh(2.0), fr(0), 0.28); put(sfx, pop(), fr(6), 0.28); put(sfx, pop(), fr(16), 0.28); put(sfx, page(), fr(30), 0.4)
put(sfx, whoosh(0.5, False), fr(80), 0.3); put(sfx, thud(), fr(86), 0.5); put(sfx, puff(), fr(87), 0.35)
put(sfx, whoosh(0.9), fr(122), 0.13); steps(131, 246); put(sfx, whoosh(1.6), fr(250), 0.22)
put(sfx, whoosh(0.9), fr(300), 0.13); put(sfx, page(), fr(310), 0.45); put(sfx, sparkle(), fr(326), 0.35)
put(sfx, ding(1568), fr(382), 0.22); put(sfx, sparkle(), fr(386), 0.25)
put(sfx, whoosh(0.9), fr(447), 0.13); put(sfx, page(), fr(455), 0.35); put(sfx, scratch(0.45), fr(491), 0.45); put(sfx, scratch(0.6), fr(516), 0.45)
put(sfx, slide(0.9), fr(556), 0.35)
put(sfx, whoosh(0.9), fr(607), 0.13); put(sfx, thud(), fr(669), 0.35); put(sfx, sparkle(), fr(670), 0.3)
steps(716, 798); put(sfx, ding(1318), fr(800), 0.25)
put(sfx, whoosh(0.9), fr(829), 0.13); put(sfx, page(), fr(838), 0.3); put(sfx, ding(2093), fr(862), 0.35); put(sfx, sparkle(), fr(864), 0.3)
put(sfx, whoosh(0.9), fr(907), 0.13); put(sfx, whoosh(0.4, False), fr(966), 0.25); put(sfx, thud(), fr(975), 0.35); put(sfx, boing(), fr(1008), 0.2)
put(sfx, whoosh(0.6), fr(1031), 0.22); [put(sfx, page(), fr(f), 0.3) for f in (1036, 1042, 1048)]; put(sfx, boing(), fr(1050), 0.3)
put(sfx, whoosh(0.4, False), fr(1086), 0.22); put(sfx, thud(), fr(1092), 0.35); put(sfx, puff(), fr(1093), 0.3); put(sfx, sparkle(), fr(1096), 0.2)
put(sfx, whoosh(0.9), fr(1149), 0.13); put(sfx, pop(), fr(1160), 0.25)
put(sfx, whoosh(0.8, False), fr(1206), 0.25); put(sfx, boom(), fr(1228), 0.32); put(sfx, shiver(1.4), fr(1230), 0.3)
put(sfx, whoosh(0.9), fr(1281), 0.22); put(sfx, shiver(3.5), fr(1340), 0.3); [put(sfx, laugh(), fr(f), 0.18) for f in (1345, 1362, 1380)]
eo_ = lambda t: 1 - (1 - t) ** 3
_last = None
for _f in range(1400, 1442):  # one soft pop each time a new volume lands (follows the eased growth on screen)
    _n = round(3 + 21 * eo_(min(1, max(0, (_f - 1402) / 38))))
    if _last is not None and _n != _last and (_n % 2 == 0): put(sfx, pop(), fr(_f), 0.16)
    _last = _n
put(sfx, ding(1568), fr(1434), 0.25)
put(sfx, whoosh(0.9), fr(1464), 0.13); [put(sfx, tick(), fr(1478 + i * 3.3), 0.3) for i in range(18)]
put(sfx, whoosh(0.7), fr(1543), 0.28); put(sfx, sparkle(), fr(1548), 0.35); put(sfx, pop(), fr(1600), 0.3)
put(sfx, whoosh(1.2), fr(1681), 0.15); put(sfx, lp(shiver(2.0), 0.3), fr(1697), 0.35); put(sfx, boom(), fr(1712), 0.22)  # rumble while the giant rises, low hit when its head clears the wall
put(sfx, whoosh(0.9), fr(1794), 0.13); put(sfx, creak(), fr(1804), 0.2)
put(sfx, whoosh(0.9), fr(1838), 0.13); put(sfx, ding(1568), fr(1880), 0.28); put(sfx, slide(0.6), fr(1925), 0.25); put(sfx, boing(), fr(1951), 0.22)
put(sfx, whoosh(1.2), fr(2006), 0.08); put(sfx, sparkle(), fr(2068), 0.3)  # no wind noise on the wall-top shots
put(sfx, whoosh(0.9), fr(2128), 0.06); put(sfx, pop(), fr(2160), 0.25); put(sfx, thud(), fr(2268), 0.2)
fs = int(2300 / 30 * SR); sfx[fs:] *= np.cos(np.linspace(0, np.pi / 2, len(sfx) - fs)) ** 2

def save(name, x):
    x = x[: int(N_FR / FPS * SR)]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.9
    with wave.open(name, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
save('work/music.wav', mus); save('work/sfx.wav', sfx)
print('ok', len(mus) / SR)
