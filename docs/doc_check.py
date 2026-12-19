#!/usr/bin/env python3
"""Confere a documentação do repositório: as cópias do padrão são iguais, a instrução da voz é a mesma em todo
lugar, e nenhum valor antigo ou contraditório voltou (ex.: "ritmo acelerado mas claro", "150 palavras/min",
render de "2 a 4 h", expressões dadas como inexistentes).

uso (na raiz do repositório):  python3 docs/doc_check.py      -> sai com código 1 se houver problema
Rodado pelo docs/sync.sh. Quando um valor mudar de propósito, atualize a lista ANTIGOS abaixo junto.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
FILES = sorted(glob.glob('docs/*.md') + ['skill/animated-short-studio/SKILL.md'] +
               glob.glob('skill/animated-short-studio/references/*.md'))
MESTRE, COPIA = 'docs/02-padrao-de-qualidade.md', 'skill/animated-short-studio/references/padrao-de-qualidade.md'
VOZ = ('Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, '
       'pausas naturais no fim de cada frase, suspense na parte final')

# (regex, motivo, a linha é aceita se contiver um destes trechos)
ANTIGOS = [
    (r'ritmo acelerado mas claro', 'instrução de voz antiga (trocada por "ritmo médio" em 18/12)', []),
    (r'150 ?palavras ?(/|por) ?min|150[–-]165|~ ?150 palavras|\(150 palavras', 'velocidade de voz antiga (a real é ~170 palavras/min)', ['quando a voz real', 'velocidade de voz errada']),
    (r'2 ?(a|–|-) ?4 ?h|3[–-]10 s por quadro', 'tempo de render antigo (hoje ~0,5 s por quadro)', []),
    (r'SCALE=1[.,]3333', '2K como padrão (revertido em 13/12)', ['só com pedido', 'só se', 'revert']),
    (r'(`proud`|`angry`|`sad`)[^|]*não exist', 'expressão que passou a existir em 18/12 (proud, angry, sad, determined, cry, scared)', []),
    (r'cardtest\.html', 'prancha antiga de poses (hoje web/acoes.html, conferida pelo web/cardcheck.html)', []),
    (r'[Pp]ose de golpe com as duas mãos no personagem de corpo inteiro', 'limitação antiga (de perfil já existe: acao.js)', []),
    (r'palavra falada em amarelo', 'legenda antiga (hoje toda branca)', []),
    (r'\b60 a 80 s\b|60[–-]80 s', 'duração antiga (alvo de 70 a 80 s)', []),
    (r'~/shorts/qa_layout\.mjs|node qa_layout\.mjs', 'caminho antigo (use node tools/qa_layout.mjs 3)', []),
    (r'g\.bloom = 0[.,]35|[Bb]rilho \(bloom\) desligado', 'regra de bloom do motor v1 (no v2 o bloom só afeta emissivos)', []),
    (r'100[–-]110 BPM', 'andamento antigo (96 a 104 BPM)', []),
    (r'mistura máxima de 50 ?%', 'desfoque antigo (dofAmt 0,55)', []),
    (r'[Rr]evisão independente', 'passo nunca executado (trocado pela revisão por família)', []),
    (r'~ ?60 de cauda', 'cauda antiga de N (hoje 80 a 90 quadros depois do "Comenta aí")', []),
    (r'fade cruzado de cerca de 1 s|rampa ≥ 1 s\b', 'rampa antiga (≥ 1,5 s)', []),
]

prob = 0
def erro(msg):
    global prob
    prob += 1
    print('  -', msg)

print('cópias do padrão de qualidade:')
if open(MESTRE, 'rb').read() != open(COPIA, 'rb').read():
    erro(f'{COPIA} difere de {MESTRE} (rode bash docs/sync.sh)')
else:
    print('  ok (iguais)')

print('instrução da voz e valores antigos:')
antes = prob
for f in FILES:
    for n, linha in enumerate(open(f, encoding='utf-8'), 1):
        if 'Narrador brasileiro empolgado' in linha and VOZ not in linha:
            erro(f'{f}:{n}: instrução de voz diferente da oficial')
        for rx, motivo, aceitos in ANTIGOS:
            if re.search(rx, linha) and not any(a in linha for a in aceitos):
                erro(f'{f}:{n}: {motivo}\n      {linha.strip()[:140]}')
if prob == antes:
    print('  ok')

print('\nOK: documentação consistente' if prob == 0 else f'\n{prob} problema(s)')
sys.exit(1 if prob else 0)
