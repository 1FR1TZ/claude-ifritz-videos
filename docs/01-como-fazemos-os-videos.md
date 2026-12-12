# Como fazemos os vídeos, do começo ao fim

Este documento explica o processo completo de produção dos nossos vídeos curtos animados (TikTok, Reels, Shorts).
Ele nasceu no canal **@animezorde** (curiosidades de anime e mangá), mas o processo não depende do tema: serve para
qualquer canal de histórias narradas — história, ciência, finanças, curiosidades, esportes, tecnologia, true crime leve.

O que muda de um canal para outro está marcado como **[ajuste por canal]**.

---

## 1. O formato

- **Vídeo vertical** 1080×1920, 30 quadros por segundo, de **60 a 80 segundos** (no Animezorde, 70–80 s).
- **Animação original**: personagens 2D de cartoon (desenhos em "cartões" com contorno escuro) dentro de um mundo 3D
  colorido, com contorno de nanquim, luz que muda com a história e câmera sempre em movimento.
- **Narração** gerada por voz sintética (Google AI Studio) a partir do roteiro.
- **Trilha e efeitos sonoros** gerados em código: sem direitos autorais, sem banco de sons.
- **Legenda** palavra por palavra, **títulos** grandes em poucos momentos e um **"COMENTA AÍ"** no final.
- **Pacote de publicação**: duas capas, legenda do post e hashtags.

Por que esse formato funciona:
- Animação original é aceita pelos programas de monetização (conteúdo próprio, não reupload).
- Personagens em cartão e cenários com peças 3D prontas permitem **produção em massa** sem perder qualidade.
- Tudo é gerado por código e regras: cada vídeo melhora o próximo.

---

## 2. Quem faz o quê

| Você (dono do canal) | O Claude |
|---|---|
| Escolhe o tema e a ideia | Propõe 10 ideias, pesquisa e confere os fatos |
| Aprova o roteiro | Escreve o roteiro e o texto pronto para a voz |
| Gera a narração no Google AI Studio e envia o áudio | Monta o plano de cenas, o mundo, os personagens e a animação |
| Aprova as prévias e dá retorno | Faz o som, a legenda, o render e a conferência de qualidade |
| Diz "finalizar" e publica | Gera capas, legenda do post e hashtags, e salva tudo nas pastas |

Cada retorno seu vira uma **regra geral** no padrão de qualidade (problema → causa → solução), para o erro não voltar
em nenhum vídeo seguinte.

---

## 3. Passo a passo

### Etapa 1 — Ideias
O Claude entrega **10 ideias numeradas**. Cada uma tem título, primeira frase (gancho), reviravolta final,
2 ou 3 momentos visuais fortes e se é fato, teoria, opinião ou lenda. Você responde com o número.

O que torna uma ideia boa:
- uma história com **causa e efeito** que dá para mostrar;
- um personagem comum, um conflito que cresce e uma **virada** no final;
- uma comparação próxima do público (no Brasil: valores em reais, "o preço de uma coxinha"), não números abstratos;
- fatos **pesquisados antes**; boato é dito como boato.

**[ajuste por canal]** temas, público e tom (o Animezorde usa linguagem de fã e gírias otaku na medida).

### Etapa 2 — Roteiro
Estrutura:
1. **Gancho (0–2 s)** — afirmação forte, paradoxo ou pergunta. Sem "oi, pessoal".
2. **Contexto** em 1–2 frases.
3. **Escalada**: 2–4 momentos, cada um mais interessante.
4. **Virada**: "Mas o que ninguém percebeu…".
5. **Recompensa** + pergunta para comentários + "Comenta aí".

Tamanho: ~150–165 palavras por minuto (75 s ≈ 190–200 palavras). Frases curtas, números por extenso.

O texto vem **pronto para colar na ferramenta de voz**: parágrafos curtos, um por momento da história, separados
por linha em branco. Nunca um bloco único (as pausas entre parágrafos viram respiros na voz).

### Etapa 3 — Narração
No Google AI Studio (geração de fala):
- voz **Puck** **[ajuste por canal]**;
- instrução de estilo: *"Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo acelerado mas claro,
  pausas curtas no fim das frases, suspense na parte final"* (troque "fãs de anime" pelo público do canal);
- exporta sem música e envia o arquivo. Se mudou alguma palavra, envia também o texto final.

A voz nunca é cortada nem acelerada: **a imagem é que segue a voz**.

### Etapa 4 — Tempo e batidas
O Claude cria a pasta do vídeo a partir do kit e:
- alinha cada frase do roteiro às pausas da voz (`timing.py`);
- divide a narração em **batidas** — uma ideia na tela, de 1,5 a 2,5 s cada (`tools/beats.py`);
- gera um rascunho de plano com **35 a 50 trocas de imagem** no vídeo.

### Etapa 5 — Plano de cenas
Uma tabela com cada plano: quadros, fala, cenário, luz, câmera, personagens, efeito, som e título.
Regras de ritmo e narrativa:
- **A imagem muda a cada 1–2 s**, quase sempre com outro ângulo dentro do mesmo cenário (geral → médio → close no
  rosto → close no objeto → reação). Cenário novo só quando a história muda de lugar ou de tempo.
- **Luz marcando os atos**: dia na apresentação, pôr do sol quando algo dá errado, noite azul no clímax e na explicação.
- **Cenário de explicação**: quando o roteiro explica um mecanismo, o vídeo vai para um raio-X, um corte em camadas,
  um gráfico 3D ou a analogia mostrada em close.
- **Títulos**: o de abertura e só mais 2–3 no meio, nas palavras ou números mais fortes — de preferência como uma
  palavra gigante dentro do cenário, entre o fundo e o personagem.
- **Final**: "COMENTA AÍ" grande no centro, com o personagem abaixo.

### Etapa 6 — Mundo, personagens e animação
- **Cenários** montados com caixas, texturas pintadas e kits 3D gratuitos da **Kenney** (natureza, castelo, cidade,
  móveis, comida…), todos com o mesmo sombreado e contorno.
- **Personagens originais** desenhados em código, com **roupas temáticas** do assunto (num vídeo de Dragon Ball,
  personagens nossos com roupas que lembram a série; num canal de história, roupas da época) **[ajuste por canal]**.
  Nunca cópia de personagem conhecido nem rosto de pessoa real.
- **Objetos desenhados** (páginas, telas, gráficos, dinheiro) caprichados — nunca boneco de palito; dinheiro grande
  vira gráfico e saco com cifrão.
- Câmera sempre deslizando; personagens piscam e respiram; nada parado por mais de alguns quadros.
- Desfoque de fundo **sutil** nos planos fechados; brilho (bloom) só em fogo, magia ou explosão.

### Etapa 7 — Prévias e conferência (antes do render completo)
O Claude envia:
1. **Folha de quadros** (um quadro a cada 1,5 s);
2. **Prévia por plano** (início, meio e fim de cada cena).

E roda as conferências automáticas:
- **layout**: texto cortado, texto sobre texto, texto sobre rosto, personagem na borda ou flutuando;
- **cenas repetidas**: compara com os vídeos já entregues, para nenhum vídeo parecer cópia de outro;
- **mapa de zonas** da tela: topo livre (interface do app), faixa dos títulos, faixa do assunto, faixa da legenda.

Você aprova ou pede ajuste aqui — corrigir agora custa um quadro; depois, o vídeo inteiro.

### Etapa 8 — Som
- **Trilha** contínua, sem buracos, mudanças de volume suaves (≥ 1,5 s), parada dramática na virada.
- **Efeitos** no tempo exato da animação, cada repetição um pouco diferente; nada de "whoosh" chiado nem vento.
- **Níveis**: música a 50% da voz (−6 dB), efeitos no mesmo nível ou abaixo; a trilha perde um pouco das frequências
  da fala para a voz ficar clara; volume final ~−14 LUFS.
- **Legenda** palavra por palavra, 1–2 palavras por vez, branca com contorno; números em algarismos.

### Etapa 9 — Render e acabamento
- Render quadro a quadro (2 a 4 horas para 75 s, em segundo plano).
- Transição suave (~0,25 s) em cada corte, master de áudio, junção de imagem, som e legenda.
- Conferência final: sem quadro congelado ou preto, volume certo, folha de conferência do vídeo pronto.
- O MP4 é enviado para você assistir.

### Etapa 10 — "finalizar"
Quando você diz **finalizar**:
- **duas capas** (a principal sempre a mais chamativa: etiqueta vermelha + título curto com a palavra de impacto em
  amarelo, até 5 palavras);
- **texto do post** numa linha: `Capa · Legenda · Hashtags`, mais opções extras de capa;
- **salvamento** nas pastas: OneDrive recebe tudo (vídeo, áudio, capas, texto); Google Drive recebe tudo menos o vídeo
  **[ajuste por canal]**.

---

## 4. Padrão de qualidade (resumo)
O documento completo está em `docs/02-padrao-de-qualidade.md`. Os grupos de problemas que mais aparecem:

| Problema | Como evitamos |
|---|---|
| Texto cortado, sobreposto ou sobre rosto | Títulos presos à câmera numa faixa fixa; mapa de zonas; checagem automática |
| Objetos flutuando ou atravessando móveis | Tudo tem apoio; objeto na mão é desenhado dentro do personagem |
| Pisca-pisca e tremor | Sem superfícies coladas; sombra desligada em cenários enormes; luz que muda devagar |
| Efeitos "feios" | Camadas, partículas, brilho e reação do cenário; nada de forma geométrica parada |
| Ritmo cansativo ou brusco | Troca de imagem a cada 1–2 s com transição suave; flash e tremor só na virada principal |
| Áudio com cortes ou chiado | Trilha contínua, rampas longas, sem whoosh de ruído, efeitos pela curva da animação |
| Semelhança com personagens protegidos | Só cores parecidas; silhueta, traje icônico e símbolos são sempre nossos |

---

## 5. Como adaptar para outro canal
1. Troque o **prompt mestre** (público, tom, tipos de vídeo) — o do Animezorde está em `docs/03-prompt-mestre-animezorde.md`.
2. Escolha a **voz** e a instrução de estilo da narração.
3. Defina o **guarda-roupa** dos personagens (época, profissão, tema) e os **cenários** mais usados; os kits Kenney
   cobrem cidade, natureza, castelo, casa e comida.
4. Ajuste a **trilha** (andamento e escala: menor para drama, maior para leveza).
5. Ajuste as **capas** (etiquetas e cores) e as **pastas** de entrega.
Todo o resto — tempo, batidas, ritmo, conferências, som, render, entrega — fica igual.

## 6. Tempo típico por vídeo
| Etapa | Tempo |
|---|---|
| Ideias + roteiro | 10–20 min |
| Narração (você) | 5 min |
| Plano, mundo, personagens | 1–2 h de trabalho do Claude |
| Prévias e ajustes | 15–40 min |
| Render | 2–4 h (em segundo plano) |
| Som, acabamento, entrega | 20–30 min |

## 7. Onde está cada coisa neste repositório
| Pasta | Conteúdo |
|---|---|
| `docs/` | este documento, o padrão de qualidade e o prompt mestre |
| `skill/animated-short-studio/` | a skill (instruções + kit com motor e ferramentas) |
| `modelos/` | narrações enviadas, roteiros e textos de post usados como modelo |
| `exemplos/` | o projeto completo de cada vídeo produzido, com capas e prévias |
| `referencias/` | análises dos canais e repositórios estudados |
| `assets/` | kits 3D Kenney (CC0) e fontes (OFL) |
| `skills-gratuitas/` | skills de terceiros com licença livre que usamos |
| Releases do GitHub | os MP4 finais (arquivos grandes demais para as pastas) |
