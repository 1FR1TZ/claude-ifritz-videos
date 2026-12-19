# Como fazemos os vídeos, do começo ao fim

Este documento explica o processo de produção dos nossos vídeos curtos animados (TikTok, Reels, Shorts). Ele
nasceu no canal **@animezorde** (curiosidades de anime e mangá), mas o processo não depende do tema: serve para
qualquer canal de histórias narradas (história, ciência, finanças, curiosidades, esportes, tecnologia).

- Os **valores e regras** (duração, tamanho do roteiro, voz, cores, zonas da tela, som, pastas) ficam num lugar só:
  `docs/02-padrao-de-qualidade.md`. Aqui está o **caminho**.
- O que muda de um canal para outro está marcado como **[ajuste por canal]**.

---

## 1. O formato
- **Vídeo vertical** 1080×1920, 30 quadros por segundo, de 70 a 80 segundos.
- **Animação original:** personagens 2D de cartoon (desenhos em "cartões" com contorno) num mundo 3D colorido, com
  contorno de nanquim, luz que muda com a história e câmera sempre em movimento.
- **Narração** gerada por voz sintética (Google AI Studio) a partir do roteiro.
- **Trilha e efeitos sonoros** gerados em código: sem direitos autorais, sem banco de sons.
- **Legenda** palavra por palavra, **títulos** grandes em poucos momentos e um **"COMENTA AÍ"** no final.
- **Pacote de publicação:** duas capas, legenda do post e hashtags.

Por que esse formato funciona:
- **Monetização:** animação original é aceita pelos programas de monetização (conteúdo próprio, não reupload).
- **Produção em massa:** personagens em cartão e cenários com peças 3D prontas permitem produzir em quantidade sem
  perder qualidade.
- **Melhora contínua:** tudo é gerado por código e regras, então cada vídeo melhora o próximo.

---

## 2. Quem faz o quê

| Você (dono do canal) | O Claude |
|---|---|
| Escolhe a ideia | Propõe 10 ideias, pesquisa e confere os fatos |
| **Aprova o roteiro e a folha de personagens** (travas 1 e 2) | Escreve o roteiro, confere tamanho e pontes, desenha os personagens e a tabela frase × ação |
| Gera a narração no Google AI Studio e envia o áudio | Monta o plano, o mundo, os personagens e a animação |
| **Aprova a cena piloto** (trava 2,5), quando o vídeo tem algo novo | Manda a cena mais difícil pronta, com som e legenda, e três quadros de estilo |
| **Aprova a prévia** (trava 3) | Manda a folha frase × imagem, a prévia por plano e o resultado das checagens |
| Assiste e dá retorno | Faz o som, a legenda, o render completo, a conferência final e a revisão pré-publicação (trava 4) |
| Diz "finalizar" e publica | Gera capas, legenda do post e hashtags, e salva tudo nas pastas |

Cada retorno seu vira uma **regra geral** no padrão de qualidade, dentro de uma das famílias de erro (A a I), com o
teste que pega o erro, para ele não voltar em nenhum vídeo seguinte.

---

## 3. Passo a passo

### Etapa 1: Ideias
O Claude entrega **10 ideias numeradas**. Cada uma traz título, primeira frase (gancho), reviravolta final, 2 ou 3
momentos visuais fortes e se é fato, teoria, opinião ou lenda. Você responde com o número.

Uma ideia boa tem:
- uma história com **causa e efeito** que dá para mostrar;
- um personagem comum, um conflito que cresce e uma **virada** no final;
- uma comparação próxima do público (no Brasil: valores em reais, "o preço de uma coxinha");
- fatos **pesquisados antes**; boato é dito como boato.

**[ajuste por canal]** temas, público e tom (o Animezorde usa linguagem de fã e gírias otaku na medida).

### Etapa 2: Roteiro, personagens e plano (travas 1 e 2)
**Roteiro:** gancho → contexto → escalada → virada → recompensa com "Comenta aí".
- Tem de caber no tamanho do padrão: cerca de 200 palavras para 70 a 80 s.
- Cada parágrafo se liga ao anterior por uma ponte: nenhuma informação "jogada seca".
- O texto vem **pronto para colar na ferramenta de voz**: parágrafos curtos, um por momento da história, separados
  por linha em branco.
- Uma ferramenta confere o tamanho, os números e cada junção entre parágrafos antes de o roteiro chegar a você, e
  marca em cada frase os riscos conhecidos (mãos, impacto, efeito, explicação, cenário, nome, verbo de ação).

**Junto com o roteiro, você recebe:**
- **a folha de personagens:** cada personagem do vídeo com as expressões, as reações e a pose principal (o golpe,
  a ação), e a prancha das poses de luta quando houver. Erro de personagem se corrige aqui, antes de qualquer cena;
- **a tabela frase × ação:** o que aparece na tela em cada frase.

### Etapa 3: Narração
No Google AI Studio:
- voz e instrução de estilo do padrão de qualidade (voz **Puck**, ritmo médio) **[ajuste por canal]**;
- texto limpo, sem marcações;
- exportar sem música e enviar o arquivo. Se mudou alguma palavra, enviar também o texto final.

A voz nunca é cortada nem acelerada: **a imagem é que segue a voz**.

### Etapa 4: Tempo, plano e montagem
- O Claude alinha cada frase do roteiro às pausas reais da voz e divide a narração em **batidas** (uma ideia na
  tela, de 1,5 a 2,5 s).
- O plano tem 35 a 50 trocas de imagem, quase todas como movimento de câmera.
- Cada frase tem a sua ação na tela, e a ação dita na fala ("explode", "junta as mãos") acontece no momento da
  palavra.
- **Cenários:** caixas, texturas pintadas e kits 3D gratuitos da **Kenney** (natureza, castelo, cidade, móveis,
  comida).
- **Personagens:** originais, desenhados em código, com **roupas temáticas** do assunto **[ajuste por canal]**. Nunca
  cópia de personagem conhecido nem rosto de pessoa real.
- **Luz por atos:** dia na apresentação, pôr do sol quando algo dá errado, noite azul no clímax e na explicação.
- **Explicação:** quando o roteiro explica um mecanismo, o vídeo vai para um cenário de explicação (raio-X, corte
  em camadas, gráfico ou a analogia em close).
- **Peças prontas primeiro:** cenários já aprovados (catálogo), poses de ação, efeitos (energia, raio, explosão,
  poeira, impacto, aura, linhas de velocidade…) e sons de golpe vêm das bibliotecas do kit.
- **Cena piloto (trava 2,5):** quando o vídeo tem pose, efeito ou modelo novo, a cena mais difícil chega pronta,
  com som e legenda, antes de montar o resto.

### Etapa 5: Prévia e conferência (trava 3)
Antes do render completo, o Claude manda:
1. **folha frase × imagem:** um quadro no meio de cada frase, com o texto embaixo;
2. **prévia por plano:** início, meio e fim de cada cena;
3. o resultado das **conferências automáticas**:
   - layout (texto cortado, sobreposto, sobre rosto, assunto na borda ou flutuando);
   - cenas repetidas de vídeos anteriores;
   - brilho e cor;
   - a revisão pelas 9 famílias de erro.

Você aprova ou pede ajuste. Corrigir aqui custa um quadro; depois do render, custa o vídeo inteiro.

### Etapa 6: Som, render e acabamento
- **Trilha:** contínua, com mudanças de volume suaves e parada na virada.
- **Efeitos:** no tempo exato da animação, e cada repetição sai um pouco diferente.
- **Níveis:** música a 50% da voz; volume final de ~−14 LUFS.
- **Legenda** palavra por palavra, com números em algarismos (convertidos sozinhos).
- **Render:** completo em cerca de 20 a 25 minutos, em segundo plano. Depois vêm a transição suave em cada corte, a
  junção de imagem, som e legenda e a conferência final (sem quadro congelado ou preto, volume certo, nova folha
  frase × imagem do vídeo pronto).
- **Revisão pré-publicação (trava 4):** uma ferramenta confere duração, final, volume, legenda, imagem, clarões
  por segundo e planos, e monta uma folha do vídeo do tamanho de um celular. Nada com sinal vermelho segue.
- O MP4 é enviado para você assistir, com os avisos amarelos que sobraram.

### Etapa 7: "finalizar"
Quando você diz **finalizar**:
- **duas capas:** a principal é sempre a mais chamativa, com etiqueta vermelha e palavra de impacto em amarelo;
- **texto do post** numa linha, `Capa · Legenda · Hashtags`, mais opções extras de capa;
- **salvamento:** o OneDrive recebe tudo; o Google Drive recebe tudo menos o vídeo **[ajuste por canal]**;
- repositório, biblioteca de cenas e padrão de qualidade atualizados com as regras novas;
- cada pedido de correção anotado no registro de retrabalho, para a próxima melhoria atacar o erro que mais custa.

Depois de publicado, se você mandar a curva de retenção do TikTok, o Claude aponta em que frase e plano o público
saiu e transforma a causa em regra.

---

## 4. Mapa de erros (resumo)
O documento completo está em `docs/02-padrao-de-qualidade.md`. Os erros se agrupam em 9 famílias pela causa:

| Família | Causa | Como evitamos |
|---|---|---|
| A. Enquadramento e sobreposição | posição chutada, sem medir o quadro | conta da largura visível, mapa de zonas, checagem automática de layout |
| B. Física e contato | o cartão 2D não "sabe" onde está o chão | apoio visível, objeto desenhado na mão, caixas medidas, trajetória livre |
| C. Mãos, braços e poses | pose pronta no lugar da pose real | pose da ação real, mangas grossas, checagem de anatomia |
| D. Desenho de personagem | um boneco base para todos os papéis | folha de personagens aprovada antes das cenas |
| E. Imagem fora da fala | plano por cenário, não por frase | tabela frase × ação e folha frase × imagem |
| F. Encenação fraca | objeto no lugar da ação, efeito sem camadas | efeitos em camadas, ação real, objeto-chave caprichado |
| G. Render e processo | atalhos e detalhes técnicos | esperar o render, mexer só no pedido, amostra antes de mudança grande |
| H. Roteiro e narração | lista de fatos e velocidade de voz errada | pontes entre parágrafos, 195 a 220 palavras, pronúncia escrita |
| I. Som | camadas sem sobreposição, rampas curtas | trilha contínua, rampas longas, efeitos pela curva da animação |

---

## 5. Como adaptar para outro canal
1. Troque o **prompt mestre** (público, tom, tipos de vídeo); o do Animezorde está em
   `docs/03-prompt-mestre-animezorde.md`.
2. Escolha a **voz** e a instrução de estilo da narração e meça a velocidade real dela (palavras por minuto) para
   ajustar o tamanho do roteiro.
3. Defina o **guarda-roupa** dos personagens (época, profissão, tema) e os **cenários** mais usados.
4. Ajuste a **trilha** (andamento e escala: menor para drama, maior para leveza).
5. Ajuste as **capas** (etiquetas e cores) e as **pastas** de entrega.

Todo o resto (travas, tempo, batidas, ritmo, conferências, som, render, entrega) fica igual.

## 6. Tempo típico por vídeo
| Etapa | Tempo |
|---|---|
| Ideias + roteiro + folha de personagens | 20 a 40 min |
| Narração (você) | 5 min |
| Plano, mundo e animação | 1 a 2 h de trabalho do Claude |
| Prévia (trava 3) e ajustes | 15 a 40 min |
| Render | 20 a 25 min (em segundo plano) |
| Som, acabamento e entrega | 20 a 30 min |

## 7. Onde está cada coisa neste repositório
| Pasta | Conteúdo |
|---|---|
| `docs/` | este documento, o padrão de qualidade, o prompt mestre, o registro de retrabalho (`registro-de-retrabalho.md`, `retrabalho.py`), a galeria do "não" e as ferramentas de sincronia (`sync.sh`, `doc_check.py`) |
| `skill/animated-short-studio/` | a skill (instruções e kit com motor e ferramentas) |
| `modelos/` | narrações enviadas, roteiros e textos de post usados como modelo |
| `exemplos/` | o projeto completo de cada vídeo produzido, com capas e prévias |
| `referencias/` | análises dos canais e repositórios estudados |
| `assets/` | kits 3D Kenney (CC0) e fontes (OFL) |
| `skills-gratuitas/` | skills de terceiros com licença livre que usamos |
| `videos-finais/` | os MP4 finais |

A biblioteca do usuário (sprites de mão e braço, biblioteca 2D) **não** fica no repositório.
