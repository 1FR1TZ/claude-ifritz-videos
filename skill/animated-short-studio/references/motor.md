# O motor (three.js no Chromium sem tela): guia de uso

Cada vídeo é uma página web (`web/index.html`) que desenha **um quadro por chamada** de `window.renderFrame(f)`.
Tudo é função pura do número do quadro, então qualquer quadro pode ser renderizado sozinho (prévias, retomadas).
São 30 quadros por segundo em 1080×1920, a cerca de 0,5 s por quadro (vídeo de 80 s ≈ 20 a 25 min, em segundo plano).
Os valores de imagem, ritmo e zonas ficam em `padrao-de-qualidade.md`; aqui fica só a API.

## Onde está o motor
- **Motor vivo:** o do último vídeo **finalizado**. Projeto novo:
  `bash kit/new_from.sh ~/shorts/<último_finalizado> ~/shorts/<slug>`. O script copia tudo, menos quadros, saídas,
  `work/` e áudios, preserva os links `node_modules` e `web/assets` e roda o `kit/update_tools.sh`, que traz as
  ferramentas atuais (legenda, mixagem, conferências) sem mexer no `web/*.js` do vídeo. Nunca se parte de um vídeo
  arquivado.
- **Kit desta skill** (`kit/`, com `bash kit/setup.sh ~/shorts/<slug>`): a mesma base, sincronizada em 18/12/2026
  (mangas, cabelo comprido, rabo de cavalo, saia, objeto sobre a palma).
- **Sprites de mão, braço e raio-X do usuário:** ficam em `web/sprites/` de cada projeto e não vão para o GitHub.
  Copiar a pasta do último projeto; sem ela, `spr()` devolve `false` e o objeto sobre a palma usa uma mão desenhada
  simples.

## Arquivos
| Arquivo | O que faz | Muda por vídeo? |
|---|---|---|
| `web/engine.js` | Motor v2: renderizador 1080×1920, materiais toon, contorno por distância, sombras, `LOOKS` (luzes medidas), céu em degradê, cartões iluminados pela cena, pós-processamento (tone map, gamma, pretos quentes, vinheta, flash, bloom só em emissivos, desfoque de lente, desfoque de movimento). | não |
| `web/camera.js` | Gramática de câmera: `shotCam` (deslizes, voo com `via`, aproximação contínua `push`, cortes `cut`, tremor `KICKS`), `blinkAt`, `walkCycle`, `gest`. | não |
| `web/toonbase.js` | API de desenho `Pen` e corpo dos personagens (`bodyFront`, `bodySide`, `FACE`, `EXPRESSIONS`), derivada do `toon.ts` do mromidev (MIT). | só para criar pose, roupa ou expressão nova |
| `web/hands.js` | Carrega os sprites de mão e braço (`spr`). | não |
| `web/kit.js` | Carrega modelos GLB (Kenney) com o material do canal: `loadKit`, `place`. | não |
| `web/main.js` | Liga estado → câmera, luz, mundo, atores e grade. | raramente |
| `web/world.js` | Cenários 3D (`updateWorld(set, w, f)`), um por `set`. | **sim** |
| `web/cast.js` | Roupas (`O`), `person()`, `HOLD`, objetos desenhados (cartões), efeitos. | **sim** (acrescentar) |
| `web/story.js` | `N`, `LIGHTS`, `SHOTS`, `state(f)`: o que aparece em cada quadro. | **sim** |
| `web/elenco.html` | Folha de personagens (Trava 2). | não |
| `render.mjs` | Playwright → `frames/fNNNN.jpg` (`RESUME`, `NOHUD`, `TESTSET`, `CAMOVR`, `CHROME`, `SCALE`, `LIGHTOVR`, `NOMB`). | não |

Para renderizar, exporte `CHROME` com o caminho do Chromium do Playwright (ex.:
`/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`).

## story.js
- **`N`:** total de quadros = duração da voz × 30 + 3 (a voz entra 0,1 s depois) + 80 a 90 quadros depois do
  "Comenta aí" (2,5 a 3 s).
- **`SHOTS`:** `[{ a, b, set, light, tod }, ...]`, com quadro inicial e final, cenário e luz. As ferramentas
  (`dissolve.py`, `triptych.py`, `dup_scenes.py`) leem os `a:` daqui.
- **`LIGHTS`:** presets de luz a partir de `LOOKS` (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), ex.:
  `{ ...LOOKS.day, shadowSize: 12 }`. Use `noShadow: true` em cenário grande com sol baixo.
- **`state(f)`** devolve `{ set, light, world, actors, grade, cam, center, dof, cut }`:
  - **Câmera:** `st.cam = shotCam(CAM, Math.max(f, CAM[0].f), KICKS)`, com
    `CAM = [{ f, pos, look, fov, roll, dur, via, cut, push }]`. O `push` padrão (0,0015 a 0,0035) mantém a
    aproximação contínua; `push: 0` só se algo na cena se mexe. O `push` é proporcional à distância até o `look`:
    olhe para um ponto a menos de ~10 m, senão a câmera "anda" metros durante o plano.
  - **Atores:**
    - `P(id, roupa, x, y, z, opções, f)` = personagem;
    - `C(id, cartão, x, y, z, escala, extra)` = objeto desenhado;
    - `pop(f, a)` = entrada com overshoot (14 quadros).
  - **Cartão em tela cheia:** posicionado a 1,5 m ao longo da linha de visão, com escala pelo `tan(fov/2)` (ver
    `FULL` nos projetos recentes). Útil para close de mãos e explicações.
  - **Títulos (HUD):** `H(texto, faixa, t0, cor)`, presos à câmera a 1 m, com escala por `tan(fov/2)`; a faixa `'c'`
    é o "COMENTA AÍ". Para a palavra gigante em camada, use um cartão de texto no mundo, entre o fundo e o
    personagem.
  - **Grade:** `st.dof = true` liga o desfoque sutil de fundo. `st.grade = { sat, vig, gam, expo, bloom, tint,
    tintAmt, flash, fade, impact, impactCol }` (padrões: sat 1,12 × 1,12, vig 0,22, bloom 0,5 só em emissivos).
  - **Clarão e quadro de impacto:** `FLASHES = [quadros]` (clarão branco de 5 quadros) e `IMPACTOS = [quadros]`
    (imagem invertida em duas cores por 2 quadros, cor da tinta em `impactCol`). No máximo 3 por segundo somados.
  - **Efeitos de tela inteira:** `TELA = [{ f0, f1, card: (f) => velocidade(f / 30, { tipo: 'radial' }) }]` põe um
    cartão 1080×1920 entre a câmera e a cena, cobrindo o quadro (linhas de velocidade e de concentração).
  - **Achatar e esticar:** campo `stretch: [sx, sy]` em qualquer ator (a base fica no chão); valores de
    `achata(f, f0)` do `anim.js`.
- **Personagem sentado:** `SEAT`. **Objeto na mão:** `hold: 'pencil' | 'folder' | 'mag' | 'sheet0' …`, desenhado
  dentro do cartão do personagem, nunca como cartão solto.

## Personagens: opções de `person(roupa, opções)` e de `O`
**Opções de pose (`person`)**
- `expr`: só as que existem em `EXPRESSIONS`:
  - `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`,
    `relief_open`, `dazed`, `pained`, `lick`, `proud` (orgulho), `angry` (raiva), `sad` (tristeza),
    `determined` (decidido), `cry` (choro), `scared` (medo);
  - qualquer outro nome para o render com a lista das que existem.
- `react`: reação de anime sobre o rosto, uma ou uma lista: `gota`, `veia`, `brilho`, `lagrimas`, `rubor`,
  `sombra` (ex.: `{ expr: 'cry', react: 'lagrimas' }`).
- `vento`: −1 a 1, balanço da barra do casaco, da saia e do rabo de cavalo (use `balanco(f, f0)` do `anim.js`
  depois de um movimento).
- `mode`: `stand`, `stroll` (com `phase: walkCycle(f, f0).phase`), `march`, `push`, `sit`, `swing`, `fall`.
- **Braços:**
  - `prop: [a, b]` levanta braço ou mão;
  - `oneHand` usa uma mão (com `hold` segura o objeto);
  - `wave`, `pointCam` (evitar: família C), `armsUp`, `hug`, `seal`, `tap`.
- **Rosto e piscada:** `look` (direção do olhar), `blink: blinkAt(f, seed)`.
- **Objeto na mão:** `hold: '<nome>'` (mapa `HOLD` em `cast.js`). `HOLD.x.palm = true` apoia o objeto **sobre a
  palma aberta** (bola, esfera, balão), nunca com a mão dentro dele.
- **Golpe de duas mãos:** de frente ainda não existe (Parte 4 do padrão); de perfil, use `exFig` (abaixo).

**Peças de roupa (`O.<nome> = { … }`)**
| Opção | O que desenha |
|---|---|
| `jacket`, `pants`, `boots`, `skin` | cores do tronco, das pernas, dos pés e da pele (`SKINS[0..3]`) |
| `build` | porte: `adult`, `stout`, `kid`, `fighter` (ombros, tronco em V, pernas e braços grossos), `elder` (mais baixo e magro) |
| `sleeve: true`, `cuff` | **braço de manga grossa** na cor do `jacket`, com punho colorido e mão redonda (padrão para corpo inteiro) |
| `armCol`, `legCol` | cor do braço fino e das pernas (`legCol` no tom da pele para pernas de fora com saia) |
| `hat` | `hair` (cabelo), `cap`, `shako`, `shako_tall`, `tophat`, `bonnet` ou nada |
| `hair`, `hairCut`, `hairSides`, `longSides` | cor e corte do cabelo, laterais |
| `longHair`, `ponytail` (±1 = lado), `hairTie`, `buns` | cabelo comprido, rabo de cavalo com prendedor, coques |
| `spikes` | cabelo espetado nosso (cuidado com protagonista famoso: família D) |
| `cap`, `capFront`, `capBrim` | boné e suas cores |
| `band`, `circlet`, `mask`, `glasses`, `moustache`, `noBrows` | faixa na testa (com placa nossa), tiara, máscara, óculos, bigode, sem sobrancelha |
| `belt` | **alças cruzadas** (bandoleira de soldado), não faixa de cintura |
| `sash` | **faixa horizontal na cintura**, com ponta (quimono, uniforme) |
| `gi: { gola, faixa, inner }` | quimono: gola cruzada (cor `gola`), camiseta por baixo (`inner`) e faixa com nó (`faixa`), sem botões |
| `beard`, `beardLen` | barba (cor) em volta do queixo, abaixo da boca; `beardLen` 0,4 a 1,2 |
| `browCol` | cor das sobrancelhas (branca no idoso) |
| `buttons`, `noButtons` | botões do tronco e sua cor |
| `suit`, `shirt`, `tie` | terno com camisa e gravata |
| `tee`, `scarf` | camiseta, cachecol |
| `skirt` | saia com pregas (com blusa no `jacket`) |
| `dress` | vestido inteiriço: vira um saco, não usar |
| `haori: { base, kind, accent, hem }` | casaco longo aberto |
| `tail`, `sword`, `rifle`, `monkey`, `demon`, `snout`, `pigEars` | rabo, espada, rifle e traços de criatura |

**Folha de personagens (Trava 2)**

```
node tools/cardshot.mjs 'elenco.html?mod=rz.js&k=heroi,rival&expr=neutral,grin,stern,shock&pose=[{"prop":[0,0.9]}]' stills/elenco.png
```
`mod` carrega os módulos do vídeo que acrescentam roupas ao `O` fora do `cast.js` (ex.: `rz.js`).

## Poses de ação de perfil (`web/acao.js`)
- `exFig(tipo, t, { roupa, expr, blink, lado, shake, energia })` → cartão de 1000×1000 (carga e disparo: 1300 de
  largura, base no meio do personagem). Tipos: `carga`, `disparo`, `soco`, `chute`, `defesa`, `salto`, `corrida`,
  `flexao`, `abdominal`, `agachamento`, `deitado`. Vale para qualquer roupa de `O` (saia, cabelo comprido, rabo de
  cavalo, barba e quimono aparecem de perfil).
- `t`: 0 a 1 ao longo da ação. No disparo, valores abaixo de 0 são a preparação e acima de 1 o exagero: passe
  `golpeT(f, quadro_do_disparo, duração)` do `anim.js`.
- `lado: -1` espelha. `energia: { s: f / 30, forca, cor }` desenha a energia entre as mãos (na carga, com as
  partículas entrando).
- `maosDe(tipo, t, opções)` → ponto entre as mãos, em unidades do cartão (para encostar o raio com `noPonto`).
- Salto: o desenho fica dentro do cartão; a altura do pulo é o `y` do ator (`altura × sin(π·t)`).
- **Anatomia ao criar ou mudar uma pose:** `ik(ombro, mão, l1, l2, 1)` nos braços (a ponta do cotovelo fica atrás e
  embaixo da linha ombro–mão) e `ik(quadril, pé, l1, l2, -1)` nas pernas (joelho para a frente). Pose nova registra
  as juntas (`EXJ` no `acao.js`, `JOINTS` no `toonbase.js`), entra no `web/cardcheck.html` e passa no
  `node tools/pose_check.mjs` antes de ir para a folha. Membro anima girando os ossos, nunca arrastando cotovelo e
  mão (o braço encolhe no meio).
- Prancha: `node tools/cardshot.mjs "acoes.html?k=lutador,moca&p=carga:1,disparo:-0.12,disparo:1,chute:1&fx=1" stills/acoes.png`.
  Anatomia: `node tools/pose_check.mjs` (lê `web/cardcheck.html`).

## Animação secundária (`web/anim.js`)
| Função | Devolve | Uso |
|---|---|---|
| `golpeT(f, a, dur, prep, recuo, exagero)` | progresso com preparação (negativo antes de `a`) e exagero (passa de 1) | `t` das poses de golpe |
| `achata(f, f0, forca)` | `[sx, sy]` que achata no impacto e assenta com mola | campo `stretch` do ator |
| `balanco(f, f0, forca)` | −1 a 1, oscilação que some | opção `vento` do corpo |
| `tremor(f, f0, dur, amp)` | `[dx, dy]` em metros | ator atingido (não a câmera) |
| `entra(f, a, dur)` | escala 0 → 1 com exagero | entrada de objeto ou título |

## Efeitos (`web/fx.js`)
- Contínuos, com `s` em segundos (`f / 30`): `energia(s, forca, { cor, suga })`, `raio(s, comprimento, { cor,
  some })`, `relampago(s, { cor, de, ate })`, `fogo(s, forca, { cores })`, `fumaca(s, forca, { cor })`, `aura(s,
  { cor, forca })` (atrás do personagem, mesma posição e escala), `brilhos(s, { cor, n })`, `velocidade(s, { tipo:
  'radial' | 'reto', cor, forca, centro, dir })` (tela inteira, por `TELA`).
- De uma vez, com `pr` de 0 a 1: `explosao(pr)` (~30 quadros), `poeira(pr)`, `impacto(pr, { cor, semente })`
  (~12 quadros), `onda(pr)`.
- Posição: `noPonto(cartao, ANCORA.<efeito>, [x, y, z], escala, posição_da_câmera)` devolve `{ x, y, z, scale }`
  para o ponto-âncora do efeito cair no ponto do mundo. Ex.: `A.push({ id: 'ex', ...explosao(p), ...noPonto(c,
  ANCORA.explosao, [0, 0, -3], 1.2, cam.pos), glow: true })`.
- `glow: true` só nos que emitem luz (energia, raio, relâmpago, fogo, explosão, aura, brilhos).
- Folha: `node tools/cardshot.mjs "efeitos.html" stills/efeitos.png` (`e=` escolhe, `cor=` testa outra cor).
- Golpe completo como modelo: `web/demo_golpe.html` (carga, preparação, disparo, impacto, raio, linhas de
  concentração e achatar/esticar).

## cast.js: cartões
- Formato: `({ key, dw, dh, res, draw: (pen, ctx) => ... })`.
- **A `key` muda quando, e só quando, o desenho muda.** Inclua todo estado visível e arredonde o tempo
  (`Math.round(t * 24)`), senão o canvas é redesenhado a cada quadro ou o estado final não aparece (família G).
- Desenho com `Pen`: `p.ol` (espessura do contorno), `p.poly`, `p.ell`, `p.line`, `p.stroke`, `p.band`, `p.rect`.
  Contorno escuro `INK`.
- Cartões de pessoa recebem a luz da cena sozinhos: `lit: false` desliga e `glow: true` faz brilhar (bloom).
- **Efeitos já feitos:** a biblioteca `web/fx.js` (acima) e os da Parte 4 do padrão (`exemplos/17-…/web/rz.js`).

## world.js e kits 3D
- `tbox(w, h, d, cor/textura)`, `add(...)` e texturas pintadas em canvas para chão, paredes, madeira e pedra.
- Kits Kenney (CC0): `const K = await loadKit([...nomes], './assets/kenney-<kit>/', opt)` e
  `place(grupo, K, nome, x, y, z, escala, rotY)`; `fit(nome, cx, y, cz, escala, giro)` posiciona pela caixa medida.
  Nomes, escalas e ajustes de cada kit estão no padrão (1.8).
- Cenário por `set` em `SETS`, com objetos dinâmicos em `dyn` (céu por hora do dia, peças que aparecem e somem).

## Regravação da narração (sem refazer o plano)
1. Rode `timing.py` na voz nova e alinhe as frases das duas vozes pelos fins de pausa (`silencedetect`).
2. Monte em `story.js` as listas `KO` (inícios de frase na voz antiga, em segundos) e `KN` (os mesmos na voz nova), e
   `toOld(s)`, linear por trechos.
3. Em `state(fNew)`, use `f = 30 * toOld(fNew / 30)` e reescreva os `a`/`b` de `SHOTS` em quadros novos (o dissolve
   lê esses valores).
4. No `audio.py`, use `fr(f) = np.interp(f / FPS, KO, KN)` para mover os efeitos.
5. Recalcule `N`; o `mix.py` completa a voz até o fim.

## Atalhos de render
- `node render.mjs stills/a "0,120,240"`: quadros soltos.
- `TESTSET=<set>` força um cenário.
- `NOHUD=1` tira os títulos (fundo de capa).
- `CAMOVR='{"pos":[...],"look":[...],"fov":40}'` força a câmera.
- `RESUME=1` continua um render interrompido.
- O 2K (`SCALE=1.3333`) só com pedido do usuário.

## Sprites PNG (`web/sprites.js`)
`await loadSprites(pasta, [nomes])` e `A.push({ id, x, y, z, ...sprite(nome, { h: 0.6 }) })`: figuras prontas viram
cartões (adesivos, objetos, figurantes). `lit: true` faz o sprite pegar a luz da cena. Personagens principais
continuam desenhados em código.
