# Synth music bed + SFX stems (48 kHz mono). Levels are set later by mix.py.
import numpy as np, wave
from scipy.signal import butter, sosfilt
SR = 48000
DUR = 64.90
n = int(DUR * SR)
rng = np.random.default_rng(3)
import warp
F = lambda fr: warp.new_time(fr)

def env(L, a=0.005, r=0.2, curve=3):
    t = np.arange(L) / SR; e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * t / max(r, 1e-4)); return e
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, c, o=2): return sosfilt(butter(o, c, 'lowpass', fs=SR, output='sos'), x)
def hp(x, c, o=2): return sosfilt(butter(o, c, 'highpass', fs=SR, output='sos'), x)
def put(buf, t, x, g=1.0):
    x = np.asarray(x, float).copy(); na = min(len(x), int(0.006 * SR)); x[:na] *= np.linspace(0, 1, na)
    nr = min(len(x), int(0.03 * SR)); x[-nr:] *= np.linspace(1, 0, nr)
    i = int(t * SR); j = min(len(buf), i + len(x))
    if j > i: buf[i:j] += x[:j - i] * g

# ---------------- music ----------------
def music():
    out = np.zeros(n)
    bpm = 112; beat = 60 / bpm; stop = F(1553)
    prog = [(45, [57, 60, 64]), (41, [57, 60, 65]), (43, [55, 59, 62]), (40, [55, 59, 64])]  # Am F G Em
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    t = 0.0; b = 0
    while t < stop:
        bar = (b // 4) % 4; root, ch = prog[bar]
        L = int(beat * SR); tt = np.arange(L) / SR
        # kick on 1,3 ; snare on 2,4
        if b % 2 == 0:
            k = np.sin(2 * np.pi * (50 + 90 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 9); put(out, t, k, 0.9)
        else:
            s = hp(rng.normal(0, 1, L), 1200) * np.exp(-tt * 22) * 0.5 + np.sin(2 * np.pi * 190 * tt) * np.exp(-tt * 30) * 0.4
            put(out, t, s, 0.55)
        # snare roll ghost on the 'and'
        put(out, t + beat / 2, hp(rng.normal(0, 1, L // 2), 3000) * np.exp(-np.arange(L // 2) / SR * 40), 0.12)
        # plucked bass: root, octave pattern
        m = root + (12 if b % 4 == 2 else 0)
        f0 = hz(m); bs = (np.sign(np.sin(2 * np.pi * f0 * tt)) * 0.3 + np.sin(2 * np.pi * f0 * tt)) * np.exp(-tt * 5)
        put(out, t, lp(bs, 900), 0.5)
        # brass pad each bar
        if b % 4 == 0:
            BL = int(beat * 4 * SR); bt = np.arange(BL) / SR
            pad = sum(np.sign(np.sin(2 * np.pi * hz(c) * bt + 0.3 * np.sin(2 * np.pi * 5 * bt))) for c in ch)
            pad = lp(pad, 1600) * np.minimum(1, bt / 0.08) * np.exp(-bt * 0.6) * 0.12
            put(out, t, pad)
            # little bell melody hit
            mel = hz(ch[-1] + 12); put(out, t + beat * 2.5, np.sin(2 * np.pi * mel * bt[:SR]) * np.exp(-bt[:SR] * 6) * 0.15)
        t += beat; b += 1
    # fade the last 20 ms before the stop
    i = int(stop * SR); fd = int(0.9 * SR); out[i - fd:i] *= np.cos(np.linspace(0, np.pi / 2, fd)) ** 2; out[i:] = 0
    # low drone after the stop, then a soft resolve chord on "oposto"
    t0 = stop; L = n - int(t0 * SR); tt = np.arange(L) / SR
    dr = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.4 * tt + np.sin(tt * 1.3))) * np.minimum(1, tt / 1.5) * 0.35
    put(out, t0, lp(dr, 300))
    t1 = F(1743); L = n - int(t1 * SR); tt = np.arange(L) / SR
    ch = sum(np.sin(2 * np.pi * hz(m) * tt) for m in (57, 61, 64, 69)) * np.minimum(1, tt / 0.05) * np.exp(-tt * 0.9) * 0.2
    put(out, t1, ch)
    fe = int(0.9 * SR); out[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2
    return out

# ---------------- sfx ----------------
def whoosh(d=0.6, lo=300, hi=3000, rise=True):
    L = int(d * SR); t = np.arange(L) / SR; x = rng.normal(0, 1, L)
    e = np.sin(np.pi * t / d) ** 2
    y = bp(x, lo, hi) * e; return y * 0.8
def thunk(f0=120, d=0.35):
    L = int(d * SR); t = np.arange(L) / SR
    return (np.sin(2 * np.pi * (f0 * 0.5 + f0 * np.exp(-t * 18)) * t) * np.exp(-t * 11) + lp(rng.normal(0, 1, L), 1500) * np.exp(-t * 40) * 0.5)
def ting(f0=1800, d=0.6):
    L = int(d * SR); t = np.arange(L) / SR
    return sum(np.sin(2 * np.pi * f0 * k * t) / k for k in (1, 2.76, 5.4)) * np.exp(-t * 7) * 0.5
def boom(d=2.0):
    L = int(d * SR); t = np.arange(L) / SR
    return (np.sin(2 * np.pi * (35 + 60 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2) + lp(rng.normal(0, 1, L), 600) * np.exp(-t * 2.5) * 0.9)
def rumble(d=2.0):
    L = int(d * SR); t = np.arange(L) / SR
    return lp(rng.normal(0, 1, L), 180) * np.sin(np.pi * t / d) * 2.5
def hum(d, f0=70, trem=7):
    L = int(d * SR); t = np.arange(L) / SR
    y = np.sin(2 * np.pi * f0 * t) + 0.4 * np.sin(2 * np.pi * f0 * 2.01 * t) + 0.2 * np.sign(np.sin(2 * np.pi * f0 * 3 * t))
    y = lp(y, 900) * (0.7 + 0.3 * np.sin(2 * np.pi * trem * t)) * np.minimum(1, t / 0.15) * np.minimum(1, (d - t) / 0.2)
    crack = hp(rng.normal(0, 1, L), 4000) * (rng.random(L) < 0.002).astype(float) * 6
    return (y + lp(crack, 9000)) * 0.6
def sparkle(d=0.8, k=10):
    L = int(d * SR); y = np.zeros(L)
    for i in range(k):
        s = ting(2400 + rng.random() * 2400, 0.3) * 0.5; put(y, rng.random() * d * 0.7, s)
    return y
def step(): L = int(0.12 * SR); t = np.arange(L) / SR; return lp(rng.normal(0, 1, L), 400) * np.exp(-t * 40) * 1.4
def beep(f0=1400): L = int(0.09 * SR); t = np.arange(L) / SR; return np.sin(2 * np.pi * f0 * t) * np.minimum(1, (0.09 - t) / 0.02) * 0.4
def buzz(d): L = int(d * SR); t = np.arange(L) / SR; return bp(np.sign(np.sin(2 * np.pi * (560 + 30 * np.sin(2 * np.pi * 9 * t)) * t)), 400, 3000) * 0.25 * np.minimum(1, np.minimum(t, d - t) / 0.1)
def scrape(d): L = int(d * SR); t = np.arange(L) / SR; return bp(rng.normal(0, 1, L), 1800, 5000) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)) * np.minimum(1, np.minimum(t, d - t) / 0.2) * 0.7
def zip_(d=0.6, up=False):
    L = int(d * SR); t = np.arange(L) / SR; fr = 300 + 1500 * (t / d if up else 1 - t / d)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 2) * 0.35
def clang(): L = int(1.2 * SR); t = np.arange(L) / SR; return sum(np.sin(2 * np.pi * f * t) for f in (420, 1130, 1870, 2650)) * np.exp(-t * 4) * 0.35
def boing(): L = int(0.5 * SR); t = np.arange(L) / SR; return np.sin(2 * np.pi * (220 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)) * t) * np.exp(-t * 6) * 0.6
def sting():
    L = int(3.5 * SR); t = np.arange(L) / SR
    return boom(3.5) * 0.9 + sum(np.sin(2 * np.pi * f * t) for f in (73.4, 77.8, 110)) * np.exp(-t * 0.8) * 0.3

def sfx():
    o = np.zeros(n)
    put(o, 0.0, hum(4.3, 92, 11), 0.35)
    put(o, F(80), whoosh(0.5, 200, 2500), 0.9); put(o, F(86), hum(1.5, 70), 0.5)
    put(o, F(100), boing(), 0.7); put(o, F(106), thunk(260, 0.2), 0.5)
    put(o, F(128), whoosh(0.4, 800, 6000), 0.7)
    for ta, g in ((166, .6), (190, .6), (222, .9)):
        put(o, F(ta - 18), whoosh(0.55, 600, 4000), 0.4); put(o, F(ta), ting(1600 + ta * 2, 0.7), g); put(o, F(ta), sparkle(0.6, 6), 0.3)
    put(o, F(222), thunk(90, 0.4), 0.55)
    put(o, F(248), whoosh(0.4, 800, 6000), 0.6)
    put(o, F(262), sparkle(1.3, 14), 0.4); put(o, F(300), ting(1200, 1.2), 0.6); put(o, F(300), whoosh(0.8, 400, 5000), 0.5)
    put(o, F(334), sparkle(2.0, 18), 0.4); put(o, F(380), whoosh(1.2, 150, 1500), 0.6)
    for k in range(6): put(o, F(426 + k * 7), step(), 0.8)
    put(o, F(484), whoosh(0.5, 300, 2500), 0.6)
    for k in range(18): put(o, F(488 + k * 5.5), step(), 0.6)
    put(o, F(515), zip_(1.0), 0.8)
    for b in [584, 600, 621, 638, 655, 671]: put(o, F(b), beep(1000 + (b - 584) * 8), 0.9); put(o, F(b), whoosh(0.2, 2000, 8000), 0.3)
    put(o, F(690), whoosh(0.4, 500, 4000), 0.5); put(o, F(752), whoosh(0.8, 150, 700), 0.4)
    put(o, F(762), ting(2600, 0.5), 0.6)
    put(o, F(788), whoosh(0.4, 500, 4000), 0.5); put(o, F(792), buzz(2.4), 0.5)
    put(o, F(876), sparkle(1.0, 10), 0.5); put(o, F(902), whoosh(0.7, 500, 7000), 0.7); put(o, F(904), ting(900, 1.0), 0.5)
    for k in range(6): put(o, F(934 + k * 2.5), beep(1800 + 200 * k), 0.5)
    put(o, F(994), whoosh(0.4, 800, 6000), 0.6)
    put(o, F(1047), ting(1300, 0.6), 0.6); put(o, F(1052), ting(1000, 0.6), 0.6)
    put(o, F(1072), hum(3.2, 55, 5), 0.7); put(o, F(1080), whoosh(1.6, 120, 1200), 0.9)
    put(o, F(1134), clang(), 0.55); put(o, F(1138), whoosh(0.6, 200, 2000), 0.7)
    for k in range(8): put(o, F(1100 + k * 6), thunk(180 + k * 20, 0.2), 0.35)
    put(o, F(1172), hum(2.8, 82, 13), 0.6); put(o, F(1206), whoosh(0.3, 400, 4000), 0.6)
    put(o, F(1213), boom(2.2), 0.6)
    for k in range(6): put(o, F(1222 + k * 4), thunk(240 - k * 15, 0.25), 0.4)
    put(o, F(1262), whoosh(1.4, 100, 3000), 0.9); put(o, F(1290), zip_(0.5, True), 0.6)
    put(o, F(1304), boom(2.0), 0.55); put(o, F(1304), sparkle(1.0, 12), 0.5)
    put(o, F(1340), rumble(2.2), 0.9); put(o, F(1340), hum(2.2, 46, 4), 0.6)
    put(o, F(1366), boing(), 0.6); put(o, F(1372), thunk(260, 0.2), 0.5)
    put(o, F(1408), whoosh(0.7, 150, 3000), 0.9); put(o, F(1416), scrape(3.4), 0.6); put(o, F(1416), hum(3.6, 50, 6), 0.5)
    put(o, F(1524), whoosh(0.4, 800, 6000), 0.6)
    put(o, F(1553), sting(), 0.7)
    put(o, F(1580), whoosh(0.5, 2000, 7000), 0.4); put(o, F(1588), ting(700, 0.8), 0.5)
    put(o, F(1610), zip_(0.7, True), 0.6); put(o, F(1610), whoosh(0.7, 300, 3000), 0.5)
    for k in range(5): put(o, F(1660 + k * 8.5), step(), 0.6)
    put(o, F(1730), whoosh(0.45, 200, 3000), 0.6); put(o, F(1742), boom(1.6), 0.5); put(o, F(1742), sparkle(1.0, 12), 0.5)
    put(o, F(1762), whoosh(0.4, 800, 6000), 0.5)
    put(o, F(1796), boing(), 0.5); put(o, F(1798), ting(2000, 0.6), 0.5)
    fe = int(0.9 * SR); o[-fe:] *= np.cos(np.linspace(0, np.pi / 2, fe)) ** 2
    return o

def save(path, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.9
    w = wave.open(path, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()

if __name__ == '__main__':
    save('music.wav', music()); save('sfx.wav', sfx()); print('stems ok')
