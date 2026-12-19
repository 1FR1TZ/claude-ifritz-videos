#!/usr/bin/env python3
"""Revisão pré-publicação: confere o vídeo pronto contra o padrão de qualidade antes de subir.

uso (na pasta do projeto):  python3 tools/revisao.py "out/<Título>.mp4" [--entrega final] [--layout] [--sem-look]

Parte automática (gera out/revisao.md, o laudo):
  duração da narração e segurada depois do "Comenta aí" · volume (LUFS e pico) · quadros congelados ou pretos ·
  música e efeitos em relação à voz · legenda (números por extenso, palavras por bloco, atraso) · planos e cortes ·
  títulos · expressões inexistentes e push 0 no story.js · tamanho do roteiro · capas, texto do post e nomes de
  arquivo da entrega · imagem (lookmatch) · layout (--layout roda o qa_layout, leva ~1 a 2 min).
Parte visual (folhas em stills/revisao/ para olhar família por família):
  frase × imagem (um quadro no meio de cada frase) e teste de celular (quadros no tamanho de uma tela de celular).
O laudo termina com as 9 perguntas das famílias A a I para a revisão visual. Veredito: "pronto para subir" só sem
nenhum vermelho; amarelo é ponto de atenção, que o usuário decide.
"""
import glob, json, os, re, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

VERDE, AMARELO, VERMELHO = 'verde', 'amarelo', 'vermelho'
ICON = {VERDE: '🟢', AMARELO: '🟡', VERMELHO: '🔴'}
DELAY = 0.1
NUMEROS = {'DEZ', 'ONZE', 'DOZE', 'TREZE', 'CATORZE', 'QUATORZE', 'QUINZE', 'DEZESSEIS', 'DEZESSETE', 'DEZOITO',
           'DEZENOVE', 'VINTE', 'TRINTA', 'QUARENTA', 'CINQUENTA', 'SESSENTA', 'SETENTA', 'OITENTA', 'NOVENTA',
           'CEM', 'CENTO', 'DUZENTOS', 'TREZENTOS', 'QUATROCENTOS', 'QUINHENTOS', 'SEISCENTOS', 'SETECENTOS',
           'OITOCENTOS', 'NOVECENTOS', 'MIL'}

if not os.environ.get('CHROME'):
    cand = sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))
    if cand: os.environ['CHROME'] = cand[-1]
args = sys.argv[1:]
if not args or args[0].startswith('--'):
    print(__doc__); sys.exit(1)
MP4 = args[0]
ENTREGA = args[args.index('--entrega') + 1] if '--entrega' in args else ('final' if os.path.isdir('final') else 'entrega')
TITULO = os.path.splitext(os.path.basename(MP4))[0]
itens = []   # (família, item, estado, detalhe)


def add(fam, item, estado, detalhe):
    itens.append((fam, item, estado, detalhe))


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def dur(p):
    try: return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).stdout)
    except Exception: return None


def load(p, sr=48000):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768


def grms(x, rel=-30):
    b = 2400; n = len(x) // b
    if n == 0: return 1e-9
    r = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12); top = np.percentile(r, 95); g = r[r > top * 10 ** (rel / 20)]
    return np.sqrt((g ** 2).mean())


db = lambda a: 20 * np.log10(a + 1e-12)
br = lambda x, d=1: f'{x:.{d}f}'.replace('.', ',')
T = dur(MP4)
if T is None:
    print('não achei o vídeo', MP4); sys.exit(1)
P = json.load(open('work/phrases.json', encoding='utf-8'))['phrases'] if os.path.exists('work/phrases.json') else []
story = open('web/story.js', encoding='utf-8').read() if os.path.exists('web/story.js') else ''

# ---- duração e segurada (E, H) ----
if P:
    narr = P[-1]['end']
    add('H', 'Duração da narração', VERDE if 70 <= narr <= 80 else AMARELO, f'{br(narr)} s (alvo de 70 a 80 s)')
    hold = T - (narr + DELAY)
    add('E', 'Segurada depois do "Comenta aí"', VERDE if 2.3 <= hold <= 3.5 else (AMARELO if 1.5 <= hold <= 4.5 else VERMELHO),
        f'{br(hold)} s (padrão 2,5 a 3 s)')
for cand in ('roteiro.txt', 'script.txt'):
    if os.path.exists(cand):
        w = len(re.findall(r"[\wÀ-ú'-]+", open(cand, encoding='utf-8').read()))
        add('H', 'Tamanho do roteiro', VERDE if 195 <= w <= 220 else AMARELO, f'{w} palavras em {cand} (faixa de 195 a 220)')
        break

# ---- volume, congelado, preto (I, G) ----
log = run(['ffmpeg', '-hide_banner', '-i', MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', log); pk = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', log)
if I:
    i = float(I[-1]); add('I', 'Volume final', VERDE if -15 <= i <= -13 else AMARELO, f'{br(i)} LUFS (alvo −14)')
if pk:
    p = float(pk[-1]); add('I', 'Pico', VERDE if p <= -0.8 else VERMELHO, f'{br(p)} dBFS (limite −1)')
log = run(['ffmpeg', '-hide_banner', '-i', MP4, '-vf', 'freezedetect=n=0.001:d=0.4,blackdetect=d=0.1:pix_th=0.10', '-an', '-f', 'null', '-']).stderr
fz = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', log)]
bk = [float(x) for x in re.findall(r'black_start:([\d.]+)', log) if float(x) < T - 0.8]
add('G', 'Quadros congelados', VERDE if not fz else VERMELHO, 'nenhum' if not fz else 'em ' + ', '.join(f'{br(x)} s' for x in fz))
add('G', 'Quadros pretos (fora do fade final)', VERDE if not bk else VERMELHO, 'nenhum' if not bk else 'em ' + ', '.join(f'{br(x)} s' for x in bk))

# ---- música e efeitos (I): o mix.py iguala a música a −6 dB da voz; aqui conferimos se o mix está atualizado
# e a densidade de ataques da trilha (acima de ~4 por segundo, a trilha briga com a narração) ----
def ataques(x, sr=48000):
    b = 480; n = len(x) // b
    if n < 3: return 0.0
    e = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12); d = np.diff(np.log(e))
    thr = d.mean() + 2 * d.std(); pk = np.where((d[1:-1] > thr) & (d[1:-1] >= d[:-2]) & (d[1:-1] >= d[2:]))[0]
    return len(pk) / (len(x) / sr)
if os.path.exists('work/mix.wav'):
    fontes = [f for f in ['work/music.wav', 'work/sfx.wav'] + glob.glob('voice*.wav') if os.path.exists(f)]
    velho = [f for f in fontes if os.path.getmtime(f) > os.path.getmtime('work/mix.wav') + 1]
    add('I', 'Mixagem atualizada', VERDE if not velho else VERMELHO,
        'feita depois da trilha, dos efeitos e da voz' if not velho else 'mudaram depois do mix: ' + ', '.join(velho) + ' (rodar o mix.py de novo)')
else:
    add('I', 'Mixagem', AMARELO, 'work/mix.wav não encontrado')
if os.path.exists('work/music.wav'):
    a = ataques(load('work/music.wav'))
    add('I', 'Ataques da trilha por segundo', VERDE if a <= 4 else AMARELO, f'{br(a)} (máximo ~4 sob a narração)')

# ---- legenda (A, E) ----
if os.path.exists('work/subs.ass'):
    ev = []
    for l in open('work/subs.ass', encoding='utf-8'):
        if l.startswith('Dialogue:'):
            parts = l.rstrip('\n').split(',', 9); t0 = parts[1]
            h, mi, se = t0.split(':'); start = int(h) * 3600 + int(mi) * 60 + float(se)
            ev.append((start, re.sub(r'\{[^}]*\}', '', parts[9]).strip()))
    blocos = sorted(set(t for _, t in ev))
    palavras_num = sorted({w for t in blocos for w in re.findall(r'[A-ZÀ-Ú]+', t) if w in NUMEROS})
    add('A', 'Números na legenda', VERDE if not palavras_num else VERMELHO,
        'em algarismos' if not palavras_num else 'por extenso: ' + ', '.join(palavras_num) + ' (regenere com o captions.py atual)')
    longos = [t for t in blocos if len(t.split()) > 2]
    add('A', 'Palavras por bloco de legenda', VERDE if not longos else AMARELO,
        'até 2' if not longos else f'{len(longos)} bloco(s) com mais de 2 palavras, ex.: "{longos[0]}"')
    if P and ev:
        d = ev[0][0] - P[0]['start']
        add('E', 'Atraso da legenda em relação à fala', VERDE if abs(d - DELAY) <= 0.06 else AMARELO,
            f'{d:+.2f} s (padrão +0,10 s, igual ao da voz)'.replace('.', ','))

# ---- planos, cortes, títulos, motor (F, A, G) ----
if story:
    mN = re.search(r'export const N\s*=\s*(\d+)', story)
    blk = story[story.index('SHOTS'):] if 'SHOTS' in story else ''
    blk = blk[: blk.index('];')] if '];' in blk else ''
    st = [int(x) for x in re.findall(r'\ba:\s*(\d+)', blk)]
    if st and mN:
        n = int(mN.group(1)); lens = np.diff(st + [n]) / 30
        add('F', 'Planos', VERDE, f'{len(st)} planos, média de {br(lens.mean())} s (as trocas de 1 a 2 s vêm dos movimentos de câmera)')
    tit = sorted({t for t in re.findall(r"\bH\(\s*'([^']+)'", story) + re.findall(r'\bH\(\s*"([^"]+)"', story) if 'COMENTA' not in t.upper()})
    add('A', 'Títulos (fora o "COMENTA AÍ")', VERDE if 2 <= len(tit) <= 5 else AMARELO, f'{len(tit)}: ' + ' · '.join(tit) if tit else 'nenhum encontrado no story.js')
    p0 = len(re.findall(r'push:\s*0(?![.\d])', story))
    add('G', '`push: 0` no story.js', VERDE if not p0 else AMARELO, 'nenhum' if not p0 else f'{p0} ocorrência(s): conferir se há movimento na cena')
    # fotossensibilidade: clarões (FLASHES) e quadros de impacto (IMPACTOS) somados, no máximo 3 em qualquer 1 s
    ev = []
    for nome in ('FLASHES', 'IMPACTOS'):
        m = re.search(nome + r'\s*=\s*\[([^\]]*)\]', story)
        if m: ev += [int(v) for v in re.findall(r'\d+', m.group(1))]
    ev += [int(v) for v in re.findall(r'g\.(?:flash|impact)\s*=\s*\(?\s*f\s*>=\s*(\d+)', story)]  # clarões escritos direto no plano
    ev.sort(); pior = max((sum(1 for e in ev if a <= e < a + 30) for a in ev), default=0)
    add('F', 'Clarões e quadros de impacto por segundo', VERDE if pior <= 3 else VERMELHO,
        f'{len(ev)} no vídeo, no máximo {pior} em 1 s (limite 3: fotossensibilidade)')
# ---- entrega: capas, texto do post, nomes (publicação) ----
if os.path.isdir(ENTREGA):
    for nome in (f'Capa principal - {TITULO}.png', f'Capa alternativa - {TITULO}.png'):
        p = os.path.join(ENTREGA, nome)
        if os.path.exists(p):
            w, h = Image.open(p).size
            add('Pub', nome, VERDE if (w, h) == (1080, 1920) else VERMELHO, f'{w}×{h}')
        else:
            add('Pub', nome, AMARELO, 'não encontrada (gerada no "finalizar")')
    txt = os.path.join(ENTREGA, f'Hashtags e Títulos - {TITULO}.txt')
    if os.path.exists(txt):
        t = open(txt, encoding='utf-8').read(); linha = next((l for l in t.splitlines() if l.startswith('Capa:')), '')
        partes = dict(x.split(':', 1) for x in linha.split(' · ') if ':' in x)
        capa = partes.get('Capa', '').strip(); tags = re.findall(r'#\w+', partes.get('Hashtags', ''))
        add('Pub', 'Capa (texto)', VERDE if 0 < len(capa.split()) <= 5 else VERMELHO, f'"{capa}" ({len(capa.split())} palavras, máximo 5)')
        add('Pub', 'Hashtags', VERDE if 3 <= len(tags) <= 6 else VERMELHO, f'{len(tags)}: ' + ' '.join(tags))
        leg = partes.get('Legenda', '').strip()
        add('Pub', 'Legenda do post', VERDE if leg and '?' in leg else AMARELO, (leg[:90] + '…') if len(leg) > 90 else (leg or 'vazia'))
        extras = [l for l in t.splitlines() if l.strip().startswith('- ')]
        add('Pub', 'Opções extras de capa', VERDE if len(extras) >= 2 else AMARELO, f'{len(extras)}')
    else:
        add('Pub', 'Texto do post', AMARELO, 'não encontrado (gerado no "finalizar")')
    for f in os.listdir(ENTREGA):
        if os.path.isfile(os.path.join(ENTREGA, f)) and re.search(r"[&#'\"]", f):
            add('Pub', 'Nome de arquivo', VERMELHO, f'caractere proibido em "{f}"')

# ---- imagem (lookmatch) e layout ----
META = {'lum': ('brilho', 0.36, 0.54), 'lum_std': ('contraste', 0.20, 0.29), 'p2': ('ponto de preto', 0.03, 0.12),
        'p98': ('ponto de branco', 0.87, 1.0), 'sat': ('saturação', 0.38, 0.65), 'detail': ('detalhe', 0.041, 0.073),
        'moving': ('quadros em movimento', 0.60, 1.0), 'cuts_min': ('cortes por minuto', 5, 21)}
if '--sem-look' not in args and os.path.exists('tools/lookmatch.py'):
    run([sys.executable, 'tools/lookmatch.py', MP4, '--every', '30', '--json', 'out/lookmatch.json'])
    try:
        J = json.load(open('out/lookmatch.json')); ag = J.get('agg', {})
        fora = [(k, v) for k, v in ag.items() if k in META and not (META[k][1] <= v <= META[k][2])]
        fmt = lambda v: f'{v:.2f}'.replace('.', ',') if v < 5 else f'{v:.0f}'
        det = '; '.join(f"{META[k][0]} {fmt(v)} (meta {fmt(META[k][1])}–{fmt(META[k][2])})" for k, v in fora)
        add('Look', 'Brilho, cor e detalhe (lookmatch)', VERDE if not fora else AMARELO, det or 'tudo dentro das metas')
        if 'cuts_min' in ag: add('F', 'Cortes por minuto (medidos)', VERDE if ag['cuts_min'] <= 15 else AMARELO, f"{br(ag['cuts_min'])} (máximo 15)")
        if 'moving' in ag: add('F', 'Quadros com câmera em movimento', VERDE if ag['moving'] >= 0.6 else AMARELO, f"{ag['moving'] * 100:.0f}% (meta: 60% ou mais)")
    except Exception as e:
        add('Look', 'Brilho, cor e detalhe (lookmatch)', AMARELO, f'não foi possível medir ({e})')
if '--layout' in args and os.path.exists('tools/qa_layout.mjs'):
    r = run(['node', 'tools/qa_layout.mjs', '6']); out = r.stdout + r.stderr
    m = re.search(r'(\d+) problemas a revisar', out)
    n = int(m.group(1)) if m else (0 if 'nenhum' in out.lower() or r.returncode == 0 else -1)
    if n < 0: add('A', 'Layout (qa_layout)', AMARELO, 'não rodou: ' + (out.strip().splitlines() or ['?'])[-1][:120])
    else: add('A', 'Layout (qa_layout)', VERDE if n == 0 else AMARELO, 'sem apontamentos' if n == 0 else f'{n} apontamento(s): ver a saída do qa_layout e justificar ou corrigir')
    open('out/qa_layout.txt', 'w', encoding='utf-8').write(out)

# ---- folhas visuais ----
os.makedirs('stills/revisao', exist_ok=True)
if P and os.path.exists('tools/frase_sheet.py'):
    run([sys.executable, 'tools/frase_sheet.py', 'mp4', MP4, 'stills/revisao/frase_sheet.jpg'])


def font(sz):
    for f in ('fonts/Poppins-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, sz)
    return ImageFont.load_default()


# teste de celular: 8 momentos no tamanho real de uma tela de celular (~390 px de largura)
tw, th = 390, 693
ts = [T * k / 9 for k in range(1, 9)]
sheet = Image.new('RGB', (4 * tw, 2 * (th + 30)), 'white'); dr = ImageDraw.Draw(sheet)
for k, t in enumerate(ts):
    pth = f'stills/revisao/cel_{k}.jpg'
    run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.2f}', '-i', MP4, '-frames:v', '1', '-vf', f'scale={tw}:{th}', pth])
    if os.path.exists(pth):
        x, y = (k % 4) * tw, (k // 4) * (th + 30); sheet.paste(Image.open(pth), (x, y + 30)); dr.text((x + 8, y + 6), f'{br(t)} s', fill='black', font=font(18))
sheet.save('stills/revisao/celular.jpg', quality=88)

# ---- laudo ----
ordem = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Look', 'Pub']
nomes = {'A': 'Enquadramento e sobreposição', 'B': 'Física e contato', 'C': 'Mãos, braços e poses', 'D': 'Desenho de personagem',
         'E': 'Imagem fora da fala', 'F': 'Encenação e ritmo', 'G': 'Render e técnica', 'H': 'Roteiro e narração', 'I': 'Som',
         'Look': 'Imagem (metas de cor)', 'Pub': 'Publicação (capas e texto)'}
verm = [x for x in itens if x[2] == VERMELHO]; amar = [x for x in itens if x[2] == AMARELO]
L = [f'# Revisão pré-publicação — {TITULO}', '',
     f'Vídeo: `{MP4}` · {br(T)} s', '',
     f'**Parte automática:** {len(itens)} itens · {len(verm)} vermelho(s) · {len(amar)} amarelo(s)', '',
     '| Família | Item | Estado | Detalhe |', '|---|---|---|---|']
for fam in ordem:
    for f2, item, est, det in itens:
        if f2 == fam: L.append(f'| {fam} | {item} | {ICON[est]} | {det} |')
L += ['', '**Folhas para a revisão visual:** `stills/revisao/frase_sheet.jpg` (frase × imagem) e `stills/revisao/celular.jpg` (tamanho de celular).', '',
      '## Revisão visual por família (preencher olhando as folhas)', '',
      '| | Pergunta | Estado | Onde (tempo) e o que corrigir |', '|---|---|---|---|',
      '| A | Algum texto, rosto ou assunto cortado, sobreposto, na borda ou escondido? |  |  |',
      '| B | Tudo apoiado? Algo atravessa móvel, parede ou chão? Objetos segurados sobre a palma? Trajetórias livres? |  |  |',
      '| C | Mãos e poses são as da ação real? Mangas grossas, pulsos alinhados? |  |  |',
      '| D | Cada personagem se lê de longe (papel, gênero, idade, tema) sem copiar ninguém? Rosto livre? |  |  |',
      '| E | Cada frase tem sua ação na tela, no momento da palavra? |  |  |',
      '| F | Cada efeito tem camadas e movimento? A ação é real, e não um objeto solto? |  |  |',
      '| G | Nada aprovado mudou sem pedido? Sem pisca-pisca? |  |  |',
      '| H | A narração tem pontes e pronúncia certa? |  |  |',
      '| I | O som acompanha a imagem, sem chiado, com final grave? |  |  |',
      '| Celular | Títulos, legenda e detalhes se leem no tamanho de celular? |  |  |', '',
      '## Veredito', '',
      ('**Corrigir antes de subir:** ' + '; '.join(f'{i} ({d})' for _, i, _, d in verm)) if verm else
      '**Parte automática sem vermelho.** O veredito final sai depois da revisão visual.']
os.makedirs('out', exist_ok=True)
open('out/revisao.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('\n'.join(L[:8 + len(itens)]))
print(f'\nlaudo: out/revisao.md · folhas: stills/revisao/frase_sheet.jpg, stills/revisao/celular.jpg')
