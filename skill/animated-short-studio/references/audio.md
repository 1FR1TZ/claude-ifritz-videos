# Som: trilha, efeitos e mixagem

Tudo sintetizado em código (`audio.py`), sem bancos de som com direitos. Escreve dois arquivos: `work/music.wav` e
`work/sfx.wav` (48 kHz mono). O picture lock vem antes: mudou o tempo da imagem, refaz o som.

## Trilha
- Uma música contínua, andamento fixo (ex.: 100–110 BPM), camadas que entram e saem com sobreposição (nunca buraco).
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
  (rampas de 0,3 s; também acrescenta a cauda de silêncio).

## Mixagem e master
- `python3 mix.py work/voice_ride.wav work/music.wav work/sfx.wav` → música exatamente −6 dB (50%) da voz (RMS com
  gate), efeitos ≤ −6 dB e picos ≤ 0,7× o pico da voz. Confira a linha que ele imprime.
- `finish.sh` aplica um ganho linear para ~−14 LUFS e limitador em −1 dBFS; nada de compressor que mude a proporção.
