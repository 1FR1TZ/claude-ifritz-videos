#!/usr/bin/env python3
"""Trava 1 do padrão de qualidade: confere o texto da voz antes de mandar ao usuário.

usage: python3 tools/script_check.py roteiro.txt [--plano work/FRASES.md]

roteiro.txt = o texto no formato do TTS (parágrafos separados por linha em branco, terminando em "Comenta aí").
Mostra:
  - palavras e duração estimada com a voz Puck em ritmo médio (medido em 11 narrações: 163–186 palavras/min,
    média ~170); faixa aprovada: 195–220 palavras para 70–80 s;
  - algarismos no texto (o TTS lê melhor por extenso);
  - frases longas (> 20 palavras);
  - cada junção entre parágrafos (fim de um → começo do outro) para ler uma por uma, marcando as que não
    começam com ponte ou conectivo (família H: nenhuma passagem abrupta);
  - se termina em "Comenta aí".
--plano escreve a tabela frase × ação (Trava 2, família E): uma linha por frase, com a coluna da ação visível
para preencher antes de montar as cenas e a coluna de riscos.

Detector de risco: cada frase recebe as famílias de erro que ela tende a acionar (por palavras-chave), para os
riscos aparecerem antes de qualquer cena: mãos e golpes → C; explosão, queda, arremesso → B e F; efeito de
energia → F; explicação → A e F; verbo de ação → E (a ação tem de acontecer na palavra); nome próprio → D
(personagem nosso com roupa temática; pessoa real só em placa); número → A (título ou legenda).
"""
import os, re, sys

WPM_LOW, WPM_MID, WPM_HIGH = 163, 170, 186
OK_MIN, OK_MAX = 195, 220
# começos que já ligam o parágrafo ao anterior (conectivo, retomada ou pergunta); a lista só ajuda: leia todas as junções
PONTES = ('e ', 'e,', 'mas ', 'só que', 'então', 'aí ', 'e aí', 'por isso', 'porque', 'pra ', 'para ', 'depois',
          'quando', 'foi aí', 'foi então', 'foi ', 'isso', 'esse ', 'essa ', 'esses ', 'essas ', 'nesse', 'nessa',
          'naquele', 'naquela', 'desde', 'enquanto', 'até ', 'ainda', 'mesmo', 'também', 'assim', 'logo', 'agora',
          'no fim', 'no final', 'resultado', 'ou seja', 'quer dizer', 'aliás', 'afinal', 'porém', 'só ', 'tem mais',
          'e tem', 'o motivo', 'o detalhe', 'o problema', 'a diferença', 'o segredo', 'a resposta', 'qual ', 'quem ',
          'por que', 'como ', 'sabe ', 'imagina', 'olha', 'dito isso', 'mais do que', 'antes ')


RISCOS = [  # (regex, famílias, rótulo)
    (r'\bm[ãa]os?\b|palma|dedo|bra[çc]o|segur|junt(a|ou|am) as m|selo|soco|chute|empurr|pose', 'C', 'mãos/pose'),
    (r'explo|arremess|\bjog(a|ou|am)\b|\bca(i|iu|íram)\b|queda|\bvo(a|ou|am)\b|\bbat(e|eu|em|ia|endo)\b|atravess|destr[oó]|desmoron|derrub|quebr', 'B,F', 'física/impacto'),
    (r'energia|chakra|\bki\b|raio|fogo|inc[êe]ndio|fuma[çc]a|aura|brilh|transform|magia|explos', 'F', 'efeito'),
    (r'pra entender|para entender|funciona|o segredo|o motivo|por que|a ideia|explica|ou seja', 'A,F', 'explicação'),
    (r'\bmesa\b|cadeira|sof[aá]|cama|\bsenta|\bdeita|carro|castelo|pr[ée]dio|casa\b', 'B', 'cenário/objeto'),
]
VERBOS = r'\b(explode\w*|apag\w*|junta\b|juntou|juntam|gir\w*|grit\w*|sai\b|saiu|ca[iu]\b|quebr\w*|corr\w*|pul\w*|voa\w*|acend\w*|some\b|sumiu|aparec\w*|cresc\w*|desmoron\w*|escrev\w*|desenh\w*|arremess\w*|dispar\w*|bate\b|bateu|abr(e|iu)\b|fech(a|ou)\b|chor\w*|ri\b|riu|segur\w*|empurr\w*|lan[çc]\w*|estour\w*|copi\w*|transform\w*|vir[ao]u?\b)'
NUMS = r'\b(\d+|dez|onze|doze|treze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|quatrocentos|quinhentos|seiscentos|setecentos|oitocentos|novecentos|mil|milh[õo]es|bilh[õo]es|meio s[ée]culo)\b'


def riscos(frase, primeira=False):
    """famílias de risco, verbos de ação e nomes próprios de uma frase"""
    f = frase.lower(); fam, rot = set(), []
    for rx, fs, r in RISCOS:
        if re.search(rx, f): fam |= set(fs.split(',')); rot.append(r)
    verbos = sorted({m.group(1) for m in re.finditer(VERBOS, f)})
    if verbos: fam.add('E')
    if re.search(NUMS, f): fam.add('A'); rot.append('número')
    palavras = re.findall(r"[\wÀ-ú]+", frase)
    nomes = sorted({w for i, w in enumerate(palavras) if i > 0 and w[:1].isupper() and w.lower() not in ('é', 'e', 'o', 'a', 'os', 'as', 'eu', 'comenta')})
    if nomes: fam.add('D')
    return sorted(fam), rot, verbos, nomes


def sentences(text):
    parts = re.split(r'(?<=[.!?…])\s+', text.strip())
    return [p.strip() for p in parts if p.strip()]


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    raw = open(sys.argv[1], encoding='utf-8').read().strip()
    paras = [re.sub(r'\s+', ' ', p).strip() for p in re.split(r'\n\s*\n', raw) if p.strip()]
    words = re.findall(r"[\wÀ-ú'-]+", raw)
    n = len(words)
    print(f"palavras: {n}  |  duração estimada: {60 * n / WPM_HIGH:.0f}–{60 * n / WPM_LOW:.0f} s (média {60 * n / WPM_MID:.0f} s)")
    if n > OK_MAX: print(f"  ACIMA da faixa ({OK_MIN}–{OK_MAX}): cortar ~{n - OK_MAX} palavras para caber em 70–80 s")
    elif n < OK_MIN: print(f"  abaixo da faixa ({OK_MIN}–{OK_MAX}): o vídeo deve ficar com menos de 70 s")
    else: print("  dentro da faixa de 70–80 s")
    print(f"parágrafos: {len(paras)}" + ("  (BLOCO ÚNICO: dividir um parágrafo por momento da história)" if len(paras) < 4 else ""))

    probs = 0
    digits = re.findall(r'\d+', raw)
    if digits:
        probs += 1; print(f"ALGARISMOS no texto da voz (escrever por extenso): {', '.join(sorted(set(digits)))}")
    for p in paras:
        for s in sentences(p):
            k = len(re.findall(r"[\wÀ-ú'-]+", s))
            if k > 20: probs += 1; print(f"frase longa ({k} palavras): {s[:90]}…")
    if not re.search(r'comenta a[ií]\W*$', raw, re.I):
        probs += 1; print('NÃO termina em "Comenta aí"')

    print("\nJUNÇÕES ENTRE PARÁGRAFOS (ler cada uma: o começo se liga ao fim do anterior?)")
    for i in range(1, len(paras)):
        prev, cur = sentences(paras[i - 1])[-1], sentences(paras[i])[0]
        ok = cur.lower().startswith(PONTES)
        if not ok: probs += 1
        print(f"\n {i}→{i + 1} {'' if ok else '[CONFERIR PONTE]'}\n   …{prev[-110:]}\n   → {cur[:110]}")

    print("\nRISCOS POR FRASE (famílias do padrão de qualidade; conferir na folha de personagens e no plano)")
    cont = {}
    for p in paras:
        for k, sen in enumerate(sentences(p)):
            fam, rot, verbos, nomes = riscos(sen, primeira=(k == 0))
            for x in fam: cont[x] = cont.get(x, 0) + 1
            if fam:
                det = []
                if verbos: det.append('ação na palavra: ' + ', '.join(verbos))
                if nomes: det.append('nomes: ' + ', '.join(nomes))
                if rot: det.append(', '.join(dict.fromkeys(rot)))
                print(f"  [{','.join(fam)}] {sen[:70]}{'…' if len(sen) > 70 else ''}  ({'; '.join(det)})")
    if cont: print('  total por família: ' + ' · '.join(f'{k} {v}' for k, v in sorted(cont.items())))

    if '--plano' in sys.argv:
        out = sys.argv[sys.argv.index('--plano') + 1]
        rows = ["# Frase × ação visível (Trava 2)", "",
                "Cada frase precisa de uma ação própria na tela. Verbo de ação na fala = a ação acontecendo na palavra.",
                "Frase que relembra várias coisas mostra um flash de cada uma.", "",
                "| # | Frase | Riscos | Ação visível (o que acontece na tela) | Cenário / plano |", "|---|---|---|---|---|"]
        k = 0
        for p in paras:
            for j, s in enumerate(sentences(p)):
                k += 1; fam, rot, verbos, nomes = riscos(s, primeira=(j == 0))
                tag = ','.join(fam) + (f" ({', '.join(verbos)})" if verbos else '')
                rows.append(f"| {k} | {s.replace('|', '/')} | {tag} |  |  |")
        if os.path.dirname(out): os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w', encoding='utf-8').write('\n'.join(rows) + '\n')
        print(f"\ntabela frase × ação: {out} ({k} frases)")
    print(f"\n{probs} ponto(s) para conferir")


if __name__ == '__main__':
    main()
