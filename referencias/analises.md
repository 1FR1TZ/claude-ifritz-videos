# O que aprendemos com as referências analisadas

Usamos referências só como estudo de técnica. Nada de cena, personagem ou história copiada.

## 1. Canal Ricks Clips (YouTube, 240 mil inscritos) — 5 Shorts mais vistos (dez/2026)
Vídeos analisados (quadro a cada 1,5 s + narração com tempos):
| Vídeo | Views | Duração |
|---|---|---|
| The Ancient Jar That Warned an Empire | 36 mi | 65 s |
| Why Perfect Railroads Don't Work | 33 mi | 65 s |
| The Job Nobody Wants in Japan | 19 mi | 61 s |
| Why Sailors Carried Storm Oil | 17 mi | 65 s |
| Your Brain's Secret Idea Zone | 16 mi | 39 s |

Padrões medidos:
- **Gancho**: ação absurda já acontecendo no 1º quadro, sem título ("Ele colocou uma bola de bronze na boca de um dragão…").
- **Estrutura**: ação estranha → todos zombam → zombaria maior → "You see…" (mecanismo + analogia do dia a dia) →
  reviravolta em que quem zombou se dá mal; piada de retorno.
- **Cenário de explicação**: raio-X, corte em camadas com rótulos, interior da máquina, analogia filmada em close.
- **Ritmo**: a imagem muda a cada 0,5–1,5 s, quase sempre outro ângulo no mesmo cenário; closes de objeto; ângulos
  baixos e inclinados na tensão.
- **Luz por atos**: dia → pôr do sol na queda → azul-noite no clímax.
- **Legenda**: 1–2 palavras, branca com contorno, pequena; nenhum outro texto.
- **Final**: corta na última palavra, sem CTA (o vídeo "volta" ao começo e puxa replay).
- **Narração**: ~190–215 palavras/min, falas de personagens no meio, segunda pessoa ("Imagine que…"); lendas sinalizadas.

Adotado no nosso padrão (12/12/2026): 35–50 trocas de imagem, cenário de explicação, luz por atos, legenda menor,
só 2–3 títulos no meio. Mantidos: título na abertura, estrutura do prompt mestre, "COMENTA AÍ" no final, ritmo de voz atual.

## 2. Repositório paullabs/edit-labs-ai (plugin de edição vertical)
Sem licença declarada: **não copiamos código**, só ideias reescritas por nós.
Adotado:
- **Palavra gigante em camada** entre o fundo e o sujeito (o sujeito cobre 10–25% das letras).
- **Um destaque por plano** (em teste): sujeito nítido e colorido; resto mais apagado; ≤ 3 cores fortes.
- **Batidas automáticas** (`tools/beats.py`): quebra em pausa > 0,25 s, pontuação forte ou ~2,7 s de fala.
- **Prévia por plano** (`tools/triptych.py`): início, meio e fim de cada plano antes do render.
- **Cenas repetidas** (`tools/dup_scenes.py`): biblioteca de cenas dos vídeos já entregues.
- **Efeitos variados** (`tools/sfx_vary.py`) e **trilha com espaço para a voz** (corte suave na faixa da fala em `mix.py`).
Não adotado: teste do gancho sem som, transição com zoom, níveis de trilha −18 dB (mantivemos −6 dB).

## 3. mromidev/claude-animated-shorts (MIT)
Base do estilo dos personagens (cartões 2D com contorno num mundo 3D) e da API `Pen` (`toon.ts` → nosso `toonbase.js`).
Cópia completa com licença em `skills-gratuitas/claude-animated-shorts/` no repositório.

## 4. Kenney (CC0)
Kits 3D Nature, Retro Fantasy, Castle, City (commercial, suburban, roads), Furniture e Food. Ver `assets/kenney/`.
