---
name: animated-short-studio
description: Produz Shorts verticais animados (TikTok, Reels, Shorts) de 60 a 80 s, do tema ao MP4 final com capas, legenda e hashtags, com personagens 2D originais num mundo 3D, narração gerada por TTS, trilha e efeitos sintetizados. Use para qualquer vídeo curto animado narrado de qualquer nicho, para ideias e roteiros desse formato e para o comando "finalizar".
---

# Animated Short Studio

Linha de produção completa de vídeos curtos animados e narrados. Vale para qualquer nicho (animes, história,
ciência, finanças, curiosidades): o nicho muda o roteiro, as roupas dos personagens e os cenários; o processo é o
mesmo. Nasceu na produção do canal @animezorde (TikTok) e foi refinada vídeo a vídeo com o retorno do dono do canal.

O processo inteiro, explicado para pessoas, está em `../../docs/01-como-fazemos-os-videos.md` (no repositório).
Este arquivo é o roteiro de execução para o Claude.

## Referências desta skill (ler quando a etapa pedir)
| Arquivo | Quando ler |
|---|---|
| `references/roteiro.md` | Etapas 1–3: ideias, gancho, estrutura, texto para o TTS |
| `references/motor.md` | Etapas 5–7: API do motor (story.js, world.js, cast.js, kits, câmera, luz, títulos) |
| `references/padrao-de-qualidade.md` | Antes de planejar e antes de entregar: regras de imagem, texto, áudio e a conferência obrigatória (problemas recorrentes com causa e solução) |
| `references/audio.md` | Etapa 8: trilha, efeitos, níveis, mixagem |
| `references/entrega.md` | Etapa 10: capas, legenda do post, hashtags, pastas (OneDrive/Google Drive) |
| `references/aprendizados-de-referencias.md` | Ao planejar ritmo e estrutura: o que tiramos dos canais e repositórios analisados |

## Regras fixas
- Personagens, cenários e histórias sempre **originais**. Em temas sobre obras existentes (anime, filme, jogo),
  os personagens são nossos com **roupas temáticas** que lembram a obra, sem copiar silhueta, cabelo marcante,
  uniforme icônico, símbolos ou objetos-assinatura. Nada de pessoa real e nomeada desenhada como personagem.
- Fatos verificados com busca antes do roteiro; o que for lenda ou boato é dito como tal.
- A voz do usuário (ou do TTS escolhido) nunca é cortada nem acelerada sem pedido; a imagem é que segue a voz.
- Música e efeitos sempre sintetizados em código (sem direitos autorais), música a −6 dB da voz.
- Mantenha o usuário informado com lista de tarefas; mande prévias (folha de quadros e prévia por plano) antes
  do render longo.

## Etapas
1. **Intake.** Tema, nicho e duração (padrão 70–80 s). Se o usuário só tem o tema, vá para ideias.
2. **Ideias.** 10 ideias numeradas (título 5–8 palavras, gancho falado, reviravolta, 2–3 momentos visuais,
   classificação fato/teoria/opinião/lenda). Ver `references/roteiro.md`.
3. **Roteiro.** ~150–165 palavras/min de narração. Entregue o texto **no formato do TTS**: parágrafos curtos, um
   por batida da história, terminando em "Comenta aí" (ou o CTA do canal). Nunca um bloco único.
   Junto: instrução de estilo da voz e plano visual em um parágrafo.
   Em seguida, a **versão expressiva** para o gerador de voz: linhas `Cena:` e `Contexto da amostra:` no topo e
   indicações curtas entre colchetes ([pausa curta], [animado], [respira fundo]...) sem mudar nenhuma palavra
   (ver `references/roteiro.md`). O `script.txt` usado na sincronização é sempre o texto limpo, sem colchetes.
4. **Áudio recebido → tempo.** Copie o kit (`bash kit/setup.sh ~/shorts/<slug>`), coloque a narração como
   `voice.wav` e o texto final em `script.txt`, e rode:
   `python3 timing.py voice.wav script.txt --out work` → `python3 tools/beats.py` (batidas, rascunho do plano,
   média alvo 1,5–2,2 s por batida, 35–50 trocas de imagem no vídeo).
5. **Plano de cenas** (`work/PLAN.md`): uma linha por plano com quadros, fala, cenário, luz, câmera,
   personagens, efeito, som e título. Use as regras de ritmo (troca a cada 1–2 s, quase sempre outro ângulo no
   mesmo cenário), luz por atos (dia → pôr do sol na queda → noite azul no clímax/explicação), um cenário de
   explicação quando houver mecanismo, 2–3 títulos no meio (palavra gigante em camada), o "COMENTA AÍ" no fim.
   As trocas de imagem são, na maioria, **movimentos contínuos de câmera** (`camera.js`: deslizes, voos, aproximação
   constante), com no máximo ~15 cortes secos por minuto. Luzes a partir de `LOOKS` (motor v2), nunca fundo preto vazio.
6. **Mundo, elenco e história** em `web/world.js`, `web/cast.js`, `web/story.js` (ver `references/motor.md`).
   Kits 3D da Kenney (CC0) via `kit.js`. Elementos desenhados (páginas, telas, gráficos) caprichados, nunca
   boneco de palito.
7. **Conferência antes do render:**
   - folha de quadros: `node render.mjs stills/a "<quadros>"` → `python3 sheet.py stills/a stills/sheet_a.jpg`;
   - prévia por plano: `python3 tools/triptych.py frames` → render dessa lista em `stills/trip` →
     `python3 tools/triptych.py sheet`;
   - layout: `node tools/qa_layout.mjs 6` (texto cortado, sobreposto, sobre rosto, borda, flutuando);
   - cenas repetidas: render rápido dos planos e `python3 tools/dup_scenes.py check`;
   - visual: `python3 tools/lookmatch.py stills/a --every 1` (brilho, saturação, detalhe dentro das metas).
   Mande as folhas ao usuário com um resumo de uma linha por plano e só então faça o render completo.
7b. **Rodadas de melhoria (antes do render completo, 2 a 3 rodadas; método da style-short, MIT).** Em cada rodada:
   1. renderize os quadros de conferência (folha + prévia por plano) no tamanho final (1080×1920): valores
      ajustados em prévias pequenas saem errados no tamanho real;
   2. meça com `python3 tools/lookmatch.py stills/a --every 1` e olhe o perfil por trecho (uma abertura escura
      some na média);
   3. escolha **a maior diferença** (número fora da meta ou defeito visto na folha) e corrija só ela;
   4. registre em `work/RODADAS.md`: rodada, diferença, correção, números antes e depois, e o que foi tentado e
      não funcionou (para não tentar de novo);
   5. pare quando todas as metas estiverem dentro ou quando a maior diferença restante não puder ser resolvida em
      código (diga qual é ao usuário).
   Regras: meça o nosso com a mesma régua das metas; brilho se ajusta com `gam` (gamma), não com exposição; depois
   de qualquer mudança de imagem, meça a cor de novo; nunca mude voz, música ou roteiro só porque um número pediu.
8. **Som.** `audio.py` (trilha + efeitos com `tools/sfx_vary.py`, sons calculados pela curva da animação, depois
   da transição) → se preciso `tools/voice_ride.py` → `python3 mix.py work/voice_ride.wav work/music.wav work/sfx.wav`
   (confere −6 dB e ataques/s da trilha) → `python3 captions.py` (legenda palavra por palavra).
9. **Render e acabamento.** `node render.mjs frames "0-<N-1>"` (1080×1920) em segundo plano (com `RESUME=1` se cair);
   **depois que terminar**: `python3 tools/dissolve.py` → `bash finish.sh "<Título>" "<Título>"` →
   olhar `out/qa_sheet.jpg` (sem quadro congelado ou preto, ~−14 LUFS). Entregue o MP4 com SendUserFile.
   Depois de aprovado: `python3 tools/dup_scenes.py add <slug>` (biblioteca de cenas para os próximos vídeos).
10. **"finalizar".** Duas capas (principal: etiqueta vermelha + palavra de impacto amarela, ≤ 5 palavras; fundo
    renderizado com `NOHUD=1` e `CAMOVR`, via `tools/cover_lib.py`), txt com Capa · Legenda · Hashtags e
    salvamento nas pastas do canal. Ver `references/entrega.md`.

## Retorno do usuário
Cada correção pedida vira regra **geral** (problema, causa, solução) no padrão de qualidade, nunca uma nota
presa ao vídeo. Antes de entregar o próximo vídeo, confira a lista inteira.
