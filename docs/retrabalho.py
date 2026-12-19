#!/usr/bin/env python3
"""Placar do retrabalho: conta os pedidos de correção por família de erro (docs/registro-de-retrabalho.md) e mostra
onde está o maior retrabalho, no geral e nos últimos vídeos.

uso (na raiz do repositório):  python3 docs/retrabalho.py [--ultimos 5]
"""
import os, re, sys
from collections import Counter, OrderedDict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOMES = {'A': 'enquadramento', 'B': 'física e contato', 'C': 'mãos, braços e poses', 'D': 'desenho de personagem',
         'E': 'imagem fora da fala', 'F': 'encenação e efeitos', 'G': 'render e processo', 'H': 'roteiro e narração',
         'I': 'som', 'Pub': 'publicação'}
ult = int(sys.argv[sys.argv.index('--ultimos') + 1]) if '--ultimos' in sys.argv else 5
linhas = []
for l in open(os.path.join(ROOT, 'docs/registro-de-retrabalho.md'), encoding='utf-8'):
    c = [x.strip() for x in l.strip().strip('|').split('|')]
    if len(c) == 5 and re.match(r'\d{2}/\d{2}/\d{4}', c[0]):
        linhas.append(c)
videos = list(OrderedDict.fromkeys(c[1] for c in linhas))


def placar(rows):
    cnt = Counter()
    for c in rows:
        for f in re.split(r'[,\s]+', c[3]):
            if f in NOMES: cnt[f] += 1
    return cnt


tot = placar(linhas)
print(f'{len(linhas)} pedidos em {len(videos)} vídeos\n')
print('Geral:')
for f, n in tot.most_common(): print(f'  {f} {NOMES[f]:<24} {"█" * n} {n}')
rec = [c for c in linhas if c[1] in videos[-ult:]]
r = placar(rec)
print(f'\nÚltimos {min(ult, len(videos))} vídeos:')
for f, n in r.most_common(): print(f'  {f} {NOMES[f]:<24} {"█" * n} {n}')
if r:
    f, n = r.most_common(1)[0]
    print(f'\nPrioridade: família {f} ({NOMES[f]}), com {n} pedido(s). Ver a Parte 3 do padrão e a Parte 4 (limitações do motor).')
