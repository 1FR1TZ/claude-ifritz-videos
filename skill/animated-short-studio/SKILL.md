---
name: animated-short-studio
description: Produz Shorts verticais animados (TikTok, Reels, Shorts) de 70 a 80 s, do tema ao MP4 final com capas, legenda e hashtags, com personagens 2D originais num mundo 3D, narração gerada por TTS, trilha e efeitos sintetizados. Use para qualquer vídeo curto animado narrado de qualquer nicho, para ideias e roteiros desse formato e para o comando "finalizar".
---

# Animated Short Studio

Linha de produção de vídeos curtos animados e narrados, para qualquer nicho (animes, história, ciência, finanças,
curiosidades). O nicho muda o roteiro, as roupas e os cenários; o processo é o mesmo. A skill nasceu no canal
@animezorde (TikTok) e foi refinada vídeo a vídeo com o retorno do dono do canal.

- O processo explicado para pessoas está em `../../docs/01-como-fazemos-os-videos.md`.
- Este arquivo é o roteiro de execução.
- **Todos os valores** (duração, tamanho do roteiro, níveis, cores, zonas) ficam em
  `references/padrao-de-qualidade.md`. Não copie valores para outros lugares: aponte para lá.

## Referências (ler quando a etapa pedir)
| Arquivo | Quando ler |
|---|---|
| `references/padrao-de-qualidade.md` | **Antes de começar** (Parte 1 e Parte 2) e a cada trava. É o mapa dos erros recorrentes (famílias A a I) e das limitações do motor. |
| `references/roteiro.md` | Etapas 1 a 3: ideias, gancho, pontes, texto para o TTS |
| `references/motor.md` | Etapas 4 a 7: API do motor, opções de roupa e pose, cartões, câmera, regravação |
| `references/audio.md` | Etapa 8: trilha, efeitos e mixagem |
| `references/entrega.md` | Etapa 10: capas, texto do post, pastas, GitHub |
| `references/aprendizados-de-referencias.md` | Ao planejar ritmo e estrutura: o que veio dos canais e repositórios estudados |

## Regras fixas
- **Originalidade:** personagens, cenários e histórias são originais. Em temas de obras existentes, os personagens
  são nossos com roupas temáticas, sem copiar silhueta, cabelo marcante, uniforme icônico, símbolo ou
  objeto-assinatura. Pessoa real e nomeada nunca é desenhada.
- **Fatos e voz:** fatos verificados antes do roteiro; lenda é dita como lenda. A voz nunca é cortada nem acelerada
  sem pedido: a imagem segue a voz.
- **Som:** música e efeitos sintetizados em código.
- **Travas:** nenhuma etapa cara começa sem a trava anterior aprovada pelo usuário (Parte 2 do padrão). **Nunca
  fazer o render completo sem a Trava 3 aprovada**, e nunca mandar um vídeo sem a revisão pré-publicação (Trava 4)
  sem vermelho.
- **Peças prontas antes de peças novas:** poses de ação (`web/acao.js`), efeitos (`web/fx.js`), animação
  secundária (`web/anim.js`), sons (`tools/sons.py`) e cenários aprovados (`tools/catalogo_cenarios.py`). O que
  faltar é criado na biblioteca e na folha de aprovação, não solto no vídeo.
- **Acompanhamento:** manter o usuário informado com lista de tarefas.

## Etapas
1. **Pedido.** Tema, nicho e duração (padrão de 70 a 80 s). Se o usuário só tem o tema, vá para as ideias.
2. **Ideias.** Exatamente 10, numeradas. Cada uma com:
   - título de 5 a 8 palavras;
   - gancho falado;
   - reviravolta;
   - 2 ou 3 momentos visuais;
   - classificação (fato, teoria, opinião, lenda).

   Ver `references/roteiro.md`.
3. **Roteiro → Trava 1 e Trava 2.**
   - **Crie o projeto primeiro** (a folha de personagens e a tabela frase × ação moram nele):
     `bash kit/new_from.sh ~/shorts/<último_finalizado> ~/shorts/<slug>`. Esse script copia o motor vivo (inclusive
     `web/sprites/` e os links `node_modules` e `web/assets`), sem quadros, saídas e áudios, e atualiza as
     ferramentas do kit. Sem projeto anterior, use `bash kit/setup.sh ~/shorts/<slug>`.
   - Escreva o texto da voz no formato do TTS: parágrafos curtos, cada um ligado ao anterior por uma ponte,
     terminando em "Comenta aí".
   - Salve em `roteiro.txt` e rode `python3 tools/script_check.py roteiro.txt --plano work/FRASES.md`. Corrija até
     ficar dentro do tamanho, sem algarismos e com todas as junções lidas. Leia os **riscos por frase** (mãos,
     impacto, efeito, explicação, cenário, nome, verbo de ação): são os pontos a planejar com cuidado.
   - Mande ao usuário:
     - o texto, com a instrução de estilo da voz;
     - a folha de personagens: defina as roupas em `web/cast.js` e rode
       `node tools/cardshot.mjs "elenco.html?mod=<cartões do vídeo>.js&k=<chaves>&expr=<expressões>&pose=<poses-chave>" stills/elenco.png`
       (reações: `pose=[{"react":"gota","expr":"nervous"}]`);
     - se houver luta ou golpe, a prancha das poses de perfil:
       `node tools/cardshot.mjs "acoes.html?k=<chaves>&p=carga:1,disparo:1,soco:1&fx=1" stills/acoes.png`;
     - **anatomia antes de mandar qualquer folha com pose:** `node tools/pose_check.mjs` sem apontamentos e a
       pergunta "onde está a ponta de cada cotovelo e de cada joelho?" olhando a folha (cotovelo sempre para trás,
       joelho para a frente; família C);
     - um resumo da tabela frase × ação (`work/FRASES.md` preenchida).
   - O usuário grava enquanto confere.
   - Se o vídeo precisa de uma pose, roupa ou expressão que o motor não tem (Parte 4 do padrão), crie agora, antes das
     cenas.
4. **Áudio recebido → tempo.**
   - Coloque a narração como `voice.wav` e o texto final em `script.txt` (o próprio texto da voz serve) e rode:
     `python3 timing.py voice.wav script.txt --out work` → `python3 tools/beats.py`.
   - Confira os inícios de frase pelas pausas reais (família E).
5. **Plano de cenas** (`work/PLAN.md`), a partir de `work/FRASES.md`:
   - antes de criar cenário, olhar o catálogo dos aprovados (`python3 tools/catalogo_cenarios.py` →
     `~/shorts/_catalogo/cenarios.jpg`) e copiar o código do `world.js` indicado;
   - uma linha por plano, com quadros, frase, ação visível, cenário, luz, câmera, personagens, efeito, som e título;
   - cada frase tem sua ação, e verbo de ação cai no quadro da palavra;
   - regras de ritmo, luz, títulos e zonas na Parte 1 do padrão.
6. **Mundo, elenco e história** em `web/world.js`, `web/cast.js` e `web/story.js` (ver `references/motor.md`).
   - `export const N` = duração da voz × 30 + 3 (atraso da voz) + 80 a 90 quadros depois do "Comenta aí".
   - Use só opções e expressões que existem (`motor.md`); uma expressão inexistente para o render com erro.
   - Golpes e efeitos: `exFig` com `energia` e `golpeT` (modelo completo em `web/demo_golpe.html`), efeitos do
     `fx.js` com `noPonto`, quadro de impacto em `IMPACTOS` e linhas de velocidade em `TELA` (no máximo 3
     clarões ou impactos por segundo).
   - **Trava 2,5 (cena piloto)**, se o vídeo tiver pose, efeito ou modelo novo: monte primeiro a cena mais difícil,
     gere `bash tools/piloto.sh <início_s> <fim_s>` (vídeo com som e legenda) e `bash tools/piloto.sh estilo
     q1,q2,q3` (quadros de estilo) e mande antes de montar o resto.
7. **Conferência → Trava 3** (tudo corrigido ou justificado antes de mandar):
   - frase × imagem: `python3 tools/frase_sheet.py frames` → `node render.mjs stills/frases "<lista>"` →
     `python3 tools/frase_sheet.py sheet`;
   - prévia por plano: `python3 tools/triptych.py frames` → `node render.mjs stills/trip "<lista>"` →
     `python3 tools/triptych.py sheet`;
   - layout: `node tools/qa_layout.mjs 3`;
   - cenas repetidas: render rápido dos planos (50% e 85%) e `python3 tools/dup_scenes.py check`;
   - imagem: `python3 tools/lookmatch.py stills/frases --every 1` (fora da meta: corrigir a maior diferença e anotar
     em `work/RODADAS.md`);
   - móveis: `node tools/bbox.mjs`; poses: `node tools/pose_check.mjs` sempre que houver personagem com pose (cotovelo para trás, joelho para a frente);
   - revisão por família (as 9 perguntas da Parte 2 do padrão).

   Mande a folha frase × imagem e a prévia por plano, com uma linha por plano e o resultado das checagens. **Espere
   a aprovação.**
8. **Som.**
   - `audio.py`: trilha e efeitos, com `tools/sfx_vary.py`; sons pela curva da animação, depois da transição.
   - Se preciso, `tools/voice_ride.py`.
   - `python3 mix.py voice.wav work/music.wav work/sfx.wav`: aplica o atraso de 0,1 s na voz, completa até o fim do
     vídeo e confere −6 dB e ataques/s. Passe a voz original, nunca uma cópia já atrasada.
   - `python3 captions.py`: legenda com o mesmo atraso e números em algarismos automáticos.
9. **Render e acabamento.**
   - `node render.mjs frames "0-<N-1>"` em segundo plano (1080×1920; `RESUME=1` se cair).
   - **Só depois de `DONE` com N quadros:** `python3 tools/dissolve.py` → `bash finish.sh "<Título>" "<Título>"`.
   - Confira `out/qa_sheet.jpg` e `python3 tools/frase_sheet.py mp4 "out/<Título>.mp4"`: sem quadro congelado nem
     preto, ~−14 LUFS.
   - **Trava 4 (revisão pré-publicação):** `python3 tools/revisao.py "out/<Título>.mp4" --layout`. Corrija todo
     vermelho, olhe `stills/revisao/frase_sheet.jpg` e `stills/revisao/celular.jpg`, responda às perguntas por
     família e à do celular em `out/revisao.md`.
   - Entregue o MP4 com SendUserFile, com os amarelos que sobraram em uma linha.
10. **"finalizar".** Capas, texto do post, pastas, GitHub, biblioteca de cenas, padrão de qualidade atualizado e
    pacote da skill. Antes de salvar, `python3 tools/revisao.py "out/<Título>.mp4" --entrega final` (capas, txt,
    nomes). Ver `references/entrega.md`.
11. **Depois de publicado.** Se o usuário mandar a curva de retenção:
    `python3 tools/retencao.py "0:100,3:78,…"` → `out/retencao.md` e `stills/retencao.jpg` (queda no gancho e as
    quatro maiores quedas, com plano e frase). A causa de cada queda vira regra pela Parte 5.

## Retorno do usuário
Cada correção vira regra **geral** no padrão de qualidade, pela Parte 5:
1. escolher a família pela causa;
2. escrever a regra e o teste que pega o erro;
3. anotar o pedido em `docs/registro-de-retrabalho.md` (e, se for visual, um caso na `docs/galeria-do-nao/`);
4. rodar `bash docs/sync.sh`.

Antes do próximo vídeo, confira as famílias que o vídeo vai tocar.
