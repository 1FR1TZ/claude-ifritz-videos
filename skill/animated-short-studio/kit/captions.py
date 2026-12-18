#!/usr/bin/env python3
"""Word-by-word captions (ASS) from work/phrases.json. Words timed by syllables inside each phrase.
Standard (12/12/2026): 1-2 words per chunk, all white with dark outline, ~70% of the old size, chunk pops in.
Set HIGHLIGHT = True for the older look (active word in yellow, up to 3 words).
Numbers: spoken numbers from 10 up are shown as digits automatically ("cinquenta anos" -> "50 ANOS",
"mil novecentos e noventa e nove" -> "1999", "duzentos e vinte milhões" -> "220 MILHÕES"). NUM is only for
exceptions (money, approximations). The voice enters DELAY s after the picture in mix.py, so captions shift too."""
HIGHLIGHT = False
DELAY = 0.1   # same as mix.py: the voice starts 0.1 s after the picture
import json, re
P = json.load(open('work/phrases.json'))['phrases']
for _p in P: _p['start'] += DELAY; _p['end'] += DELAY
V = "aeiouáéíóúâêôãõàüy"
syl = lambda w: max(1, len(re.findall(f"[{V}]+", w.lower())))
# exceptions only (spoken form -> on-screen form, longest first), e.g. ("uns seis reais", "≈ R$ 6")
NUM = []

# ---- spoken Portuguese numbers -> digits ----
_U = {'zero': 0, 'um': 1, 'uma': 1, 'dois': 2, 'duas': 2, 'três': 3, 'tres': 3, 'quatro': 4, 'cinco': 5, 'seis': 6,
      'sete': 7, 'oito': 8, 'nove': 9, 'dez': 10, 'onze': 11, 'doze': 12, 'treze': 13, 'catorze': 14, 'quatorze': 14,
      'quinze': 15, 'dezesseis': 16, 'dezessete': 17, 'dezoito': 18, 'dezenove': 19, 'vinte': 20, 'trinta': 30,
      'quarenta': 40, 'cinquenta': 50, 'sessenta': 60, 'setenta': 70, 'oitenta': 80, 'noventa': 90, 'cem': 100,
      'cento': 100, 'duzentos': 200, 'duzentas': 200, 'trezentos': 300, 'trezentas': 300, 'quatrocentos': 400,
      'quatrocentas': 400, 'quinhentos': 500, 'quinhentas': 500, 'seiscentos': 600, 'seiscentas': 600,
      'setecentos': 700, 'setecentas': 700, 'oitocentos': 800, 'oitocentas': 800, 'novecentos': 900, 'novecentas': 900}
_BIG = {'milhão': 'MILHÃO', 'milhões': 'MILHÕES', 'bilhão': 'BILHÃO', 'bilhões': 'BILHÕES'}
def _num_run(ws):
    """value and display of a run of number words (no 'e' at the ends)"""
    total, cur, big = 0, 0, None
    for w in ws:
        if w == 'e': continue
        if w == 'mil': total += (cur or 1) * 1000; cur = 0
        elif w in _BIG: big = _BIG[w]
        else: cur += _U[w]
    val = total + cur
    if big: return val, f"{val} {big}"
    if 1000 <= val <= 2100 or val < 10000: return val, str(val)
    return val, f"{val:,}".replace(',', '.')
def spoken_numbers(text):
    """[(start, end, display, syllables)] of number runs worth showing as digits (value >= 10, or with milhões)"""
    toks = [(m.start(), m.end(), m.group(0)) for m in re.finditer(r"[\wÀ-ú]+[.,;:!?…]*", text)]
    out, i = [], 0
    isnum = lambda w: w in _U or w == 'mil' or w in _BIG
    while i < len(toks):
        w = toks[i][2].lower().rstrip('.,;:!?…')
        if not isnum(w): i += 1; continue
        j, run = i, [w]
        while j + 1 < len(toks) and toks[j][2][-1] not in '.,;:!?…':
            nx = toks[j + 1][2].lower().rstrip('.,;:!?…')
            if isnum(nx): run.append(nx); j += 1
            elif nx == 'e' and j + 2 < len(toks) and toks[j + 1][2][-1] not in '.,;:!?…' and isnum(toks[j + 2][2].lower().rstrip('.,;:!?…')):
                run += ['e', toks[j + 2][2].lower().rstrip('.,;:!?…')]; j += 2
            else: break
        val, disp = _num_run(run)
        if val >= 10 or any(r in _BIG for r in run):
            out.append((toks[i][0], toks[j][1], disp, sum(syl(x) for x in run)))
        i = j + 1
    return out

def tokens(text):
    t = text
    toks = []
    for a, b in NUM:
        t = re.sub(a, lambda m, b=b, a=a: f"§{b}|{sum(syl(x) for x in a.split())}§", t, flags=re.I)
    for a, b, d, n in reversed(spoken_numbers(t)):
        if '§' not in t[a:b]: t = t[:a] + f"§{d}|{n}§" + t[b:]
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
