#!/usr/bin/env python3
"""Level-locked mix: music at 50% of the voice's gated RMS (-6 dB), SFX at <=50% with peaks <=0.7x voice peak.
The music first gets a gentle dip in the speech band (about -4 dB centred near 1.2 kHz, 300 Hz-3.4 kHz) so the
narration stays clear without lowering the music level; the script also reports the music's attack density
(above ~4 attacks/s sounds frantic under a voice).
The voice enters DELAY s (0.1) after the picture and everything is padded to the video length (N/30 s, read from
web/story.js), so the hold after "Comenta aí" keeps music and the finish never cuts the picture short.
Pass the ORIGINAL voice (or voice_ride output), never a copy already delayed by hand.
usage: mix.py voice.wav music.wav sfx.wav [--no-dip] [--delay 0.1] -> work/mix.wav"""
import sys, re, subprocess, wave, numpy as np
SR = 48000
def load(p, af=None):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p] + (['-af', af] if af else []) + [ '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768
def grms(x, rel=-30):
    b = 2400; n = len(x) // b; r = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12)
    top = np.percentile(r, 95); g = r[r > top * 10 ** (rel / 20)]
    return np.sqrt((g ** 2).mean())
DIP = None if '--no-dip' in sys.argv else 'equalizer=f=1200:t=o:w=2.2:g=-4'
DELAY = float(sys.argv[sys.argv.index('--delay') + 1]) if '--delay' in sys.argv else 0.1
v, s = load(sys.argv[1]), load(sys.argv[3]); m = load(sys.argv[2], DIP)
try: NF = int(re.search(r"export const N\s*=\s*(\d+)", open('web/story.js').read()).group(1))
except Exception: NF = None
v = np.concatenate([np.zeros(int(DELAY * SR)), v])
if NF:
    L = int(round(NF / 30 * SR))
    if len(v) > L: print(f"WARNING: voice + delay ({len(v) / SR:.2f} s) is longer than the video ({NF} frames = {L / SR:.2f} s): raise N in story.js")
    v = np.pad(v, (0, max(0, L - len(v))))
    print(f"voice delayed {DELAY:.2f} s and padded to the video length {L / SR:.2f} s ({NF} frames)")
def attacks(x):
    b = 480; n = len(x) // b; e = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12); d = np.diff(np.log(e))
    thr = d.mean() + 2 * d.std(); peaks = np.where((d[1:-1] > thr) & (d[1:-1] >= d[:-2]) & (d[1:-1] >= d[2:]))[0]
    return len(peaks) / (len(x) / SR)
print(f"music attacks: {attacks(m):.1f}/s (keep under ~4/s under narration)")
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
