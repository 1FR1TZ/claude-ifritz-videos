#!/usr/bin/env python3
"""Word-by-word captions (ASS) from work/phrases.json. Words timed by syllables inside each phrase.
Spoken numbers are shown as digits (edit NUM per video). Standard (12/12/2026): 1-2 words per chunk, all white
with dark outline, ~70% of the old size, chunk pops in. Set HIGHLIGHT = True for the older look
(active word in yellow, up to 3 words)."""
HIGHLIGHT = False
import json, re
P = json.load(open('work/phrases.json'))['phrases']
V = "aeiouáéíóúâêôãõàüy"
syl = lambda w: max(1, len(re.findall(f"[{V}]+", w.lower())))
# spoken form -> on-screen form (longest first). Example from "Quem desenha seu anime ganha quase nada":
NUM = [("uns seis reais", "≈ R$ 6"), ("pouco mais de seiscentos reais", "≈ R$ 600"), ("oitenta e dois", "82"), ("dois mil e quinze", "2015"), ("dois mil e vinte e cinco", "2025"), ("onze", "11"), ("vinte e oito bilhões de dólares", "US$ 28 bilhões")]

def tokens(text):
    t = text
    toks = []
    for a, b in NUM:
        t = re.sub(a, lambda m, b=b, a=a: f"§{b}|{sum(syl(x) for x in a.split())}§", t, flags=re.I)
    for part in re.findall(r"§[^§]+§|\S+", t):
        if part.startswith('§'):
            d, w = part.strip('§').split('|'); toks.append((d, int(w)))
        else:
            clean = part.strip('.,;:!')
            if clean: toks.append((clean, syl(clean)))
    return toks

words = []  # (display, start, end, phrase_idx)
for i, p in enumerate(P):
    tk = tokens(p['text']); tot = sum(w for _, w in tk); acc = 0
    for d, w in tk:
        s = p['start'] + (p['end'] - p['start']) * acc / tot; acc += w
        e = p['start'] + (p['end'] - p['start']) * acc / tot
        words.append([d.upper(), s, e, i])

# names that must never split across chunks
PAIRS = {('TREM', 'INFINITO'), ('TREM', 'INFINITO?'), ('CASTELO', 'INFINITO'), ('CASTELO', 'INFINITO.'), ('DEMON', 'SLAYER'), ('DEMON', 'SLAYER:'), ('ESTÚDIO', 'GHIBLI')}
m = []
for w in words:
    if m and m[-1][3] == w[3] and (m[-1][0], w[0]) in PAIRS: m[-1] = [m[-1][0] + ' ' + w[0], m[-1][1], w[2], w[3]]
    else: m.append(w)
words = m
# chunks: max 3 words / 16 chars, never across a sentence end
chunks, cur = [], []
for k, w in enumerate(words):
    cur.append(w)
    txt = ' '.join(x[0] for x in cur)
    nxt = words[k + 1] if k + 1 < len(words) else None
    end_sent = P[w[3]]['text'].rstrip()[-1] in '.?!' and (nxt is None or nxt[3] != w[3])
    gap = nxt is not None and nxt[1] - w[2] > 0.25
    if len(cur) >= (3 if HIGHLIGHT else 2) or len(txt) >= (18 if HIGHLIGHT else 14) or end_sent or gap or nxt is None:
        chunks.append(cur); cur = []

def ts(x):
    x = max(0, x); h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60
    return f"{h}:{m:02d}:{s:05.2f}"
YEL, WHITE = r"{\c&H3BE4FF&}", r"{\c&HFFFFFF&}"
ev = []
for ci, ch in enumerate(chunks):
    nxt_start = chunks[ci + 1][0][1] if ci + 1 < len(chunks) else ch[-1][2] + 0.6
    chunk_end = min(nxt_start, ch[-1][2] + 0.45)
    for wi, w in enumerate(ch):
        s = w[1]; e = ch[wi + 1][1] if wi + 1 < len(ch) else chunk_end
        parts = [(YEL if (HIGHLIGHT and j == wi) else WHITE) + x[0] for j, x in enumerate(ch)]
        pop = r"{\fscx82\fscy82\t(0,90,\fscx100\fscy100)}" if wi == 0 else ""
        ev.append(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{pop}{' '.join(parts)}")
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins,{SIZE},&H00FFFFFF,&H00FFFFFF,&H00261724,&H96000000,-1,0,0,0,100,100,1,0,1,{OUT},3,2,70,70,560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
hdr = hdr.replace('{SIZE}', '108' if HIGHLIGHT else '76').replace('{OUT}', '10' if HIGHLIGHT else '8')
open('work/subs.ass', 'w', encoding='utf-8').write(hdr + '\n'.join(ev) + '\n')
print(len(chunks), 'chunks', len(ev), 'events')
for ch in chunks[:12]: print(f"{ch[0][1]:6.2f}  {' '.join(x[0] for x in ch)}")
