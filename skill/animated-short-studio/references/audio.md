# Som: trilha, efeitos e mixagem

Tudo sintetizado em código (`audio.py`), sem bancos de som com direitos. Escreve dois arquivos: `work/music.wav` e
`work/sfx.wav` (48 kHz mono). O picture lock vem antes: mudou o tempo da imagem, refaz o som. Os valores (níveis,
rampas, andamento) estão em `padrao-de-qualidade.md`, 1.7; os erros de som são a família I.

## Trilha
- Uma música contínua, com andamento fixo de 96 a 104 BPM (acima de ~110 cansa) e camadas que entram e saem com
  sobreposição, nunca deixando buraco. Escala maior para leveza, menor para drama.
- Toda mudança de volume com rampa ≥ 1,5 s; quedas até ~35% no máximo; a trilha nunca abaixo de −35 dB antes do fade final.
- Na virada principal: a música para ou cai para um drone grave, e volta com rampa longa.
- Espaço para a voz: `mix.py` aplica um corte suave (−4 dB) na faixa da fala na trilha e informa os ataques/s
  (manter abaixo de ~4/s embaixo da narração).

## Efeitos
- Um efeito por ação, **cada repetição diferente**: `from tools.sfx_vary import vary` e `put(sfx, vary(som(), rng), t)`.
- O quadro de cada som segue a **mesma curva da animação** (quando a peça aparece, quando o movimento chega) e começa
  depois da transição (~8 quadros após o corte).
- Nada de whoosh de ruído chiado ("fráá") nem vento contínuo: use swell tonal suave e baixo.
- Final: só um toque grave e macio no "COMENTA AÍ"; trilha e efeitos apagam junto com a imagem.
- Fade ≥ 20 ms em todo som (sem estalos).

## Narração
- Nunca cortada nem acelerada. Trecho que saiu mais alto: `tools/voice_ride.py voice.wav work/voice_ride.wav "t0-t1:-2"`
  (rampas de 0,3 s).
- O atraso de 0,1 s da voz e o preenchimento até o fim do vídeo são feitos pelo `mix.py`. Passe a voz original (ou a
  saída do `voice_ride`), **nunca** uma cópia já atrasada à mão: o atraso dobraria.

## Mixagem e master
- `python3 mix.py voice.wav work/music.wav work/sfx.wav` (ou `work/voice_ride.wav`) → voz atrasada em 0,1 s e
  completada até `N/30` s (lido de `web/story.js`), música exatamente −6 dB (50%) da voz (RMS com gate), efeitos
  ≤ −6 dB com picos ≤ 0,7× o pico da voz. Confira as linhas que ele imprime (e o aviso, se a voz passar do vídeo).
- `finish.sh` aplica um ganho linear para ~−14 LUFS e limitador em −1 dBFS; nada de compressor que mude a proporção.
