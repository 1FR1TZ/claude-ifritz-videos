#!/usr/bin/env python3
"""Catálogo visual dos cenários já aprovados (vídeos finalizados), para reaproveitar em vez de construir do zero.

    python3 tools/catalogo_cenarios.py [pasta_dos_projetos] [--saida pasta]

Lê o SHOTS do web/story.js de cada projeto com quadros renderizados (frames/), pega o quadro do meio do plano mais
longo de cada combinação cenário + luz e monta uma folha (uma linha por vídeo) + um índice em markdown com o
projeto, o cenário, a luz e o quadro, para saber de onde copiar o código do world.js.
Padrão: ~/shorts → ~/shorts/_catalogo/cenarios.jpg e cenarios.md. A folha usa quadros finais (podem conter material
do usuário, como as mãos desenhadas): fica fora do repositório público.
"""
import os, re, sys, glob
from PIL import Image, ImageDraw, ImageFont

args = [a for a in sys.argv[1:] if not a.startswith('--')]
raiz = os.path.expanduser(args[0] if args else '~/shorts')
saida = os.path.expanduser(sys.argv[sys.argv.index('--saida') + 1]) if '--saida' in sys.argv else os.path.join(raiz, '_catalogo')
IGNORA = re.compile(r'^(_|demo|lab|teste)')
RX = re.compile(r"\{\s*a:\s*(\d+),\s*b:\s*(\d+),\s*set:\s*'(\w+)'(?:,\s*light:\s*'(\w+)')?")


def fonte(t):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, t)
    return ImageFont.load_default()


def titulo(p):
    mp4 = [m for m in glob.glob(os.path.join(raiz, p, 'out', '*.mp4')) if 'piloto' not in m]
    return os.path.splitext(os.path.basename(mp4[0]))[0] if mp4 else p


linhas, indice = [], ['# Catálogo de cenários aprovados', '', 'Gerado por `tools/catalogo_cenarios.py`. Para reaproveitar: copie do `web/world.js` do projeto o cenário (SETS) e a luz (LOOKS/LIGHTS) indicados.', '']
for proj in sorted(os.listdir(raiz)):
    d = os.path.join(raiz, proj)
    if IGNORA.match(proj) or not os.path.isfile(os.path.join(d, 'web', 'story.js')) or not os.path.isdir(os.path.join(d, 'frames')): continue
    shots = [(int(a), int(b), s, l or '-') for a, b, s, l in RX.findall(open(os.path.join(d, 'web', 'story.js'), encoding='utf-8').read())]
    melhor = {}
    for a, b, s, l in shots:
        if (s, l) not in melhor or b - a > melhor[(s, l)][1] - melhor[(s, l)][0]: melhor[(s, l)] = (a, b)
    celulas = []
    for (s, l), (a, b) in sorted(melhor.items()):
        f = (a + b) // 2; img = os.path.join(d, 'frames', f'f{f:04d}.jpg')
        if os.path.exists(img): celulas.append((s, l, f, img))
    if not celulas: continue
    linhas.append((proj, titulo(proj), celulas))
    indice += [f'## {titulo(proj)} (`{proj}`)', ''] + [f'- **{s}** · luz `{l}` · quadro {f}' for s, l, f, _ in celulas] + ['']

if not linhas: sys.exit('nenhum projeto com quadros renderizados em ' + raiz)
os.makedirs(saida, exist_ok=True)
TW, TH, ROT, LAB = 216, 384, 330, 44
cols = max(len(c) for _, _, c in linhas)
folha = Image.new('RGB', (ROT + cols * (TW + 16), len(linhas) * (TH + LAB + 16)), (236, 230, 216))
dr = ImageDraw.Draw(folha); F1, F2 = fonte(22), fonte(17)
for r, (proj, tit, celulas) in enumerate(linhas):
    y0 = r * (TH + LAB + 16) + 8
    palavras, lin, txt = tit.split(), '', []
    for w in palavras:
        if len(lin + ' ' + w) > 24: txt.append(lin); lin = w
        else: lin = (lin + ' ' + w).strip()
    txt.append(lin)
    for i, t in enumerate(txt[:5]): dr.text((12, y0 + 10 + i * 28), t, fill=(42, 26, 20), font=F1)
    dr.text((12, y0 + 10 + min(5, len(txt)) * 28 + 6), f'({proj})', fill=(110, 90, 80), font=F2)
    for c, (s, l, f, img) in enumerate(celulas):
        x0 = ROT + c * (TW + 16)
        folha.paste(Image.open(img).convert('RGB').resize((TW, TH)), (x0, y0))
        dr.text((x0 + 4, y0 + TH + 4), s, fill=(42, 26, 20), font=F1); dr.text((x0 + 4, y0 + TH + 26), f'{l} · q{f}', fill=(110, 90, 80), font=F2)
folha.save(os.path.join(saida, 'cenarios.jpg'), quality=86)
open(os.path.join(saida, 'cenarios.md'), 'w', encoding='utf-8').write('\n'.join(indice))
print(f'{sum(len(c) for _, _, c in linhas)} cenários de {len(linhas)} vídeos → {saida}/cenarios.jpg e cenarios.md')
