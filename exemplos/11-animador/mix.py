#!/usr/bin/env python3
"""Level-locked mix: music at 50% of the voice's gated RMS (-6 dB), SFX at <=50% with peaks <=0.7x voice peak.
usage: mix.py voice.wav music.wav sfx.wav -> work/mix.wav"""
import sys, subprocess, wave, numpy as np
SR = 48000
def load(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def grms(x, rel=-30):
    b = 2400; n = len(x) // b; r = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12)
    top = np.percentile(r, 95); g = r[r > top * 10 ** (rel / 20)]
    return np.sqrt((g ** 2).mean())
v, m, s = (load(p) for p in sys.argv[1:4])
n = len(v); m = np.pad(m, (0, max(0, n - len(m))))[:n]; s = np.pad(s, (0, max(0, n - len(s))))[:n]
rv = grms(v); pv = np.abs(v).max()
m *= 0.5 * rv / grms(m)
gs = 0.5 * rv / grms(s); gs = min(gs, 0.7 * pv / (np.abs(s).max() + 1e-9)); s *= gs
db = lambda a: 20 * np.log10(a + 1e-12)
print(f"voice gated RMS {db(rv):.1f} dBFS | music {db(grms(m)) - db(rv):+.1f} dB vs voice | sfx {db(grms(s)) - db(rv):+.1f} dB vs voice, peak {np.abs(s).max() / pv:.2f}x voice peak")
mix = v + m + s
with wave.open('work/mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(mix / max(1.0, np.abs(mix).max() / 0.98), -1, 1) * 32767).astype(np.int16).tobytes())
