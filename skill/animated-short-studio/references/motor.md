# O motor (three.js no Chromium sem tela) — guia de uso

Cada vídeo é uma página web (`web/index.html`) que desenha **um quadro por chamada** de `window.renderFrame(f)`.
Tudo é função pura do número do quadro, então qualquer quadro pode ser renderizado sozinho (prévias, retomadas).
30 qps, 1080×1920.

## Arquivos
| Arquivo | O que faz | Muda por vídeo? |
|---|---|---|
| `web/engine.js` | renderizador, materiais toon, contorno (ink), sombras, luzes, cartões, pós (cor, vinheta, flash, bloom, DOF) | não |
| `web/toonbase.js` | API de desenho `Pen` e corpo base dos personagens (derivado do `toon.ts` do mromidev, MIT) | não |
| `web/kit.js` | carrega modelos GLB (Kenney) com o material do canal: `loadKit`, `place` | não |
| `web/main.js` | liga estado → câmera, luz, mundo, atores, grade | raramente |
| `web/world.js` | os cenários 3D (`updateWorld(set, w, f)`), um por `set` | **sim** |
| `web/cast.js` | roupas (`O`), `person()`, objetos desenhados (cartões), efeitos | **sim** (acrescentar) |
| `web/story.js` | `N`, `LIGHTS`, `SHOTS`, `state(f)`: o que aparece em cada quadro | **sim** |
| `render.mjs` | Playwright → `frames/fNNNN.jpg` (`RESUME`, `NOHUD`, `TESTSET`, `CAMOVR`, `CHROME`) | não |

## story.js
- `export const N` = total de quadros = round(duração da voz × 30) + ~60 de cauda.
- `SHOTS = [{ a, b, set, light }, ...]`: planos com quadro inicial/final, cenário e luz. As ferramentas
  (`dissolve.py`, `triptych.py`, `dup_scenes.py`) leem os `a:` daqui.
- `LIGHTS`: presets de luz (céu, chão, sol, azimute/elevação, neblina, `noShadow` para cenários grandes com sol baixo).
  Use a luz para marcar os atos: dia → pôr do sol na queda → noite azul no clímax/explicação.
- `state(f)` devolve `{ set, light, world, actors, grade, cam, center, dof }`:
  - **câmera** por chaves `[quadro, pos, look, fov, roll, ease]` com `camKeys` (smootherstep por padrão, `eo` para revelações).
    Nada parado por mais de 4 quadros: toda pausa tem deriva leve.
  - **atores**: `P(id, roupa, x, y, z, opções, f)` = personagem; `C(id, cartão, x, y, z, escala, extra)` = objeto desenhado;
    `T(...)` = texto no mundo. `pop(f, a)` = entrada com overshoot (14 quadros).
  - **títulos (HUD)**: `H(texto, faixa, t0, cor)` — presos à câmera, faixa fixa no topo; faixa `'c'` = "COMENTA AÍ" grande.
    Padrão atual: só 2–3 títulos no meio do vídeo; para a palavra gigante em camada, use `T(...)` no mundo,
    entre o fundo e o personagem, e posicione o personagem cobrindo 10–25% das letras.
  - `st.dof = true` liga o desfoque sutil de fundo (planos médios/fechados); `st.cy` centra a sombra;
    `FLASHES`/`KICKS` = flash branco e tremor (só na virada principal).
- Personagem sentado: `SEAT` (cartão desce para as mãos alcançarem a mesa); objeto na mão: `hold: 'pencil' | 'folder' | 'mag' | 'sheet0'...`
  (desenhado dentro do cartão do personagem, nunca um cartão solto).

## cast.js
- `O`: guarda-roupa (`{ shirt, pants, hair, cap, cape, ... }`). Roupas temáticas da obra/tema, sem cópia de traje icônico.
- `person(roupa, { expr, look, prop, hold, blink, mode })`: expressões usadas nos vídeos: `neutral`, `smile`, `grin`,
  `laugh`, `proud`, `stern`, `shock`, `nervous`, `pained`, `dazed`, `whistle`; `prop: [a, b]` levanta braços/mão;
  `hold` põe um objeto na mão (mapa `HOLD` em cast.js). Opções completas: `bodyFront` em `toonbase.js`.
- Peças de roupa disponíveis em `bodyFront`: `hat`, `jacket`, `sash`, `dress`, `suit`, `tie`, `belt`, `boots`, `hair`,
  `hairSides`, `band`, `circlet`, `mask`, `haori`, `moustache`, `tail`, `sword`, `build` (porte físico), entre outras.
- Cartões: `({ key, dw, dh, res, draw: (pen, ctx) => ... })`. A `key` precisa mudar só quando o desenho muda
  (arredonde o tempo: `Math.round(t * 24)`), senão o canvas é redesenhado a cada quadro.
- Desenho com `Pen`: `p.ol` (espessura do contorno), `p.poly`, `p.ell`, `p.line`, `p.rect`. Contorno escuro `INK`.

## world.js e kits 3D
- `tbox(w, h, d, cor/textura)`, `add(...)` e texturas pintadas em canvas para chão, paredes, madeira, pedra.
- Kits Kenney (CC0) com `const K = await loadKit([...nomes], './assets/kenney-<kit>/', opt)` e
  `place(grupo, K, nome, x, y, z, escala, rotY)`.
  - Nature: árvores, pedras, plantas, cercas. Retro Fantasy: muralhas, casas, barris (textura, `bright` 1,25).
  - City (commercial, suburban, roads): prédios, casas, ruas, postes — `{ nearest: true, bright: 1.05 }` (colormap).
  - Castle: torres, portões, bandeiras (colormap). Furniture: mesa, cadeira, estante (escala ~2,2; origem no canto).
  - Food: comida e louça. Todos com `await` antes do primeiro quadro (senão sai preto).
- Estruturas gigantes = um bloco grande com textura + peças do kit só no acabamento.
- Peças de kit perto da câmera por muito tempo podem tremer o contorno: refazer como caixas.

## Atalhos de render
- `node render.mjs stills/a "0,120,240"` — quadros soltos; `TESTSET=<set>` força um cenário;
  `NOHUD=1` tira títulos (fundo de capa); `CAMOVR='{"pos":[...],"look":[...],"fov":40}'` força a câmera.
- Velocidade típica em CPU (SwiftShader): 3–10 s por quadro. Um vídeo de 75 s ≈ 2–4 h de render:
  rode em segundo plano e acompanhe o log.
