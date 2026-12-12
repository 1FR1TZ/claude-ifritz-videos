#!/usr/bin/env python3
"""Word-by-word TikTok captions (ASS) from work/words_new.json (Animezorde standard)."""
import json
W = json.load(open('work/words_new.json'))
words = [[w['w'].strip(' .,;:!?…').upper() + ('?' if w['w'].rstrip().endswith('?') else ''), w['start'], w['end'], w['w'].rstrip()[-1:] in '.,:?!…'] for w in W]
words = [w for w in words if w[0].strip('?')]
PAIRS = {('VAZIO', 'ROXO'), ('SEIS', 'OLHOS'), ('PLOT', 'TWIST')}
m = []
for w in words:
    if m and (m[-1][0], w[0].strip('?')) in PAIRS and not m[-1][3]: m[-1] = [m[-1][0] + ' ' + w[0], m[-1][1], w[2], w[3]]
    else: m.append(w)
words = m
chunks, cur = [], []
for k, w in enumerate(words):
    cur.append(w)
    nxt = words[k + 1] if k + 1 < len(words) else None
    txt = ' '.join(x[0] for x in cur)
    if len(cur) >= 3 or len(txt) >= 14 or w[3] or nxt is None or (nxt[1] - w[2] > 0.25):
        chunks.append(cur); cur = []
ts = lambda x: f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
YEL, WH = r"{\c&H3BE4FF&}", r"{\c&HFFFFFF&}"
ev = []
for ci, ch in enumerate(chunks):
    nxt = chunks[ci + 1][0][1] if ci + 1 < len(chunks) else ch[-1][2] + 0.6
    cend = min(nxt, ch[-1][2] + 0.45)
    for wi, w in enumerate(ch):
        e = ch[wi + 1][1] if wi + 1 < len(ch) else cend
        body = ' '.join((YEL if j == wi else WH) + x[0] for j, x in enumerate(ch))
        pop = r"{\fscx82\fscy82\t(0,90,\fscx100\fscy100)}" if wi == 0 else ""
        ev.append(f"Dialogue: 0,{ts(w[1])},{ts(e)},Cap,,0,0,0,,{pop}{body}")
hdr = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Poppins,108,&H00FFFFFF,&H00FFFFFF,&H00261724,&H96000000,-1,0,0,0,100,100,1,0,1,10,4,2,70,70,560,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open('work/subs.ass', 'w', encoding='utf-8').write(hdr + '\n'.join(ev) + '\n')
print(len(chunks), 'chunks'); [print(f"{c[0][1]:6.2f} {' '.join(x[0] for x in c)}") for c in chunks[:8]]
