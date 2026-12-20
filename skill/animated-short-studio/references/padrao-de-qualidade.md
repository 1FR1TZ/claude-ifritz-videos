# Padrão de qualidade dos vídeos animados (Animezorde)

Este é o documento-mestre das regras de produção. Os outros documentos (processo, skill, roteiro, motor, som e
entrega) apontam para cá em vez de repetir valores. Quando um valor mudar, ele muda aqui, e o
`docs/doc_check.py` acusa as cópias que ficarem diferentes.

**Revisão geral em 18/12/2026.** Os 46 grupos de problemas viraram 9 famílias de erro, organizadas pela causa e
não pela aparência. As contradições entre documentos foram resolvidas pelo que o código e os vídeos aprovados
mostram, e a conferência passou a ter travas de aprovação. O índice da Parte 6 mostra para onde foi cada grupo
antigo.

**Ferramentas de prevenção (18/12/2026, noite):** detector de riscos no roteiro, cena piloto, revisão
pré-publicação com semáforo, teste de celular, registro de retrabalho, galeria do "não" e leitura da retenção
(Parte 2 e Parte 5). Peças novas do motor: expressões e reações, corpos por papel, poses de ação de perfil,
animação secundária, biblioteca de efeitos e de sons, quadro de impacto e catálogo de cenários (1.5, 1.7, 1.8 e
Parte 4). As peças visuais novas foram mandadas ao usuário em folhas de aprovação; até a resposta, valem como
"em aprovação".

**Como usar**
- **Antes de cada vídeo:** ler a Parte 1 (valores) e a Parte 2 (travas).
- **Durante a montagem:** a Parte 3 diz como cada família de erro aparece, qual é a causa e qual teste a pega. A
  Parte 4 lista o que o motor ainda não faz.
- **Quando o usuário corrigir algo:** registrar pela Parte 5.

Referência visual aprovada: "O episódio proibido" v3 (10/12/2026), com o ritmo de 12/12 e o motor v2 de 13/12.

---

## Parte 1 — Valores fixos

### 1.1 Formato
| Item | Valor |
|---|---|
| Quadro | 1080×1920, 30 fps, render sem `SCALE`. O 2K foi revertido em 13/12/2026 (2,6× mais lento, sem ganho visível no celular); só com pedido do usuário. |
| Duração | Narração + 2,5 a 3 s depois do "Comenta aí"; alvo de 70 a 80 s. |
| Tamanho do roteiro | **195 a 220 palavras.** A voz Puck fala cerca de 170 palavras/min (medido em 11 narrações: de 163 a 186). |
| Estilo | Personagens 2D em cartões com contorno, num mundo 3D colorido com contorno de nanquim e câmera sempre em movimento. |
| Tempo de render | Cerca de 0,5 s por quadro em 1080 (vídeo de 80 s ≈ 20 a 25 min, em segundo plano). |

### 1.2 Roteiro e narração
- **Estrutura:**
  1. gancho de 0 a 2 s, sem saudação;
  2. contexto em 1 ou 2 frases;
  3. escalada com 2 a 4 momentos;
  4. virada;
  5. recompensa com pergunta e "Comenta aí".

  Exemplos e variações em `roteiro.md`.
- **Pontes entre parágrafos (família H):** nenhuma passagem abrupta. Vale para o gancho → 2º parágrafo, para a
  entrada de uma explicação, de um personagem ou de uma informação nova. Cada parágrafo começa ligado ao anterior
  por uma frase de ponte ou um conectivo. Nenhuma informação é "jogada seca".
- **Escrita:** frases de 8 a 15 palavras; números por extenso no texto da voz. Nome estrangeiro é escrito como se
  fala ("Sáske", "Kamerrameha", "Toriiáma"), com a grafia certa na legenda.
- **Fatos:** verificados antes; lenda e boato são ditos como tal.
- **Texto para o TTS:** parágrafos curtos, um por momento da história, separados por linha em branco, terminando
  em "Comenta aí". Nunca um bloco único.
- **Voz:** Google AI Studio, voz **Puck**, com a instrução de estilo:
  `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final`
- **Gravação:**
  - texto limpo, sem colchetes nem marcações (a narração expressiva foi testada em 13/12 e descartada);
  - exportar sem música;
  - se alguma palavra mudar na gravação, o usuário manda o texto final junto.
- **Voz intocada:** a voz nunca é cortada nem acelerada (só com pedido); a imagem é que segue a voz. Na mixagem, a
  voz entra 0,1 s depois da imagem (`mix.py`), e a legenda acompanha (`captions.py`).

### 1.3 Ritmo, câmera e transições
- **Trocas:** de 35 a 50 trocas de enquadramento por vídeo, uma a cada 1 a 2 s.
  - A maioria é movimento contínuo de câmera, com no máximo 15 cortes secos por minuto.
  - Cada corte tem dissolve de 8 quadros (~0,25 s).
  - Nada fica parado por mais de 2 s.
- **Abertura:** o título de abertura entra junto com a frase forte. Quando o tema permitir, o primeiro quadro já mostra
  o personagem fazendo a ação do gancho.
- **Cenário de explicação:** quando a narração explica um mecanismo, um número ou um bastidor, o vídeo vai para uma
  cena de explicação (raio-X, corte em camadas com rótulos, interior de máquina, gráfico 3D ou a analogia mostrada
  em close) e volta para a cena principal no clímax.
- **Cenários:** cenário novo só quando a história muda de lugar ou de tempo. Dentro do mesmo cenário, varia-se
  distância e ângulo: geral → médio → close no rosto → close no objeto citado → reação. Ângulo baixo ou inclinado
  nos momentos de tensão.
- **Câmera em movimento em cerca de 65% dos quadros:**
  - nas pausas, aproximação contínua (`push` de 0,0015 a 0,0035 por quadro; o padrão do `shotCam` é 0,0025);
  - nas palavras de impacto, ~0,6% por quadro durante ~35 quadros;
  - deslizes de 18 a 40 quadros e inclinação de 4 a 8° nos momentos fortes;
  - movimentos simétricos e suaves, nunca solavancos de 3 quadros; nada de câmera na mão;
  - mudança de lugar como voo contínuo (`via`); corte seco só em salto grande de lugar ou de tempo.
- **Efeitos de câmera:**
  - tremor de 7 quadros, alternando o lado, só em impacto forte;
  - flash branco só na virada principal;
  - quadro de impacto (imagem invertida em duas cores por 2 quadros, `IMPACTOS` no `story.js`) só no golpe que
    acerta, no máximo um por golpe;
  - **fotossensibilidade:** no máximo 3 clarões ou quadros de impacto por segundo, somados (o `revisao.py` confere);
  - elementos entram em ~0,5 s e fundos animados giram devagar;
  - desfoque de movimento automático (obturador 0,35, máximo ~22 px), nunca através de um corte; títulos presos à
    câmera não borram.

### 1.4 Luz, cor e acabamento
- **Luz por atos:**
  - dia na apresentação;
  - pôr do sol quando algo dá errado;
  - noite azul no clímax e na explicação;
  - luz quente na recompensa, se couber.

  A troca de luz acontece na virada, nunca no meio de uma frase.
- **Presets e fundo:** presets `LOOKS` do motor (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), por
  exemplo `{ ...LOOKS.day, shadowSize: 12 }`. Nada de fundo preto vazio: todo plano tem cenário, céu ou parede
  pintada.
- **Metas de imagem (`tools/lookmatch.py`):**
  - brilho médio de 0,36 a 0,54, fora da faixa da legenda;
  - saturação mediana de 0,38 a 0,65;
  - pretos levemente quentes, nunca azul-preto; branco até ~0,9;
  - brilho se ajusta com `gam` (gamma), não com exposição.
- **Cores:** saturadas e variadas (tijolo, creme, ocre, rosa, menta). Peças de kit tingidas com a paleta
  (`color.lerp(cor, 0.55)`), nunca cinza puro.
- **Brilho (bloom):** no motor v2 só afeta o que é emissivo (`glow()` no mundo, `glow: true` no cartão), com
  intensidade padrão de 0,5.
  - Marcar como emissivo só fonte de luz real: fogo, magia, explosão, lâmpada, sol, lua, tela.
  - Papel, parede e roupa, nunca.
- **Desfoque de fundo:** sutil, em cerca de um terço do vídeo (planos médios e fechados), com `st.dof = true`.
  - Mistura máxima de ~55% (`dofAmt` 0,55); o fundo continua reconhecível.
  - Títulos e personagem sempre nítidos.
  - Não aumentar sem pedido.
- **Primeiro plano:** em cerca de 20% das cenas (medido no canal de referência), um objeto do cenário passa perto
  da câmera numa borda, sem cobrir rosto, título ou legenda.
- **Contorno e névoa:**
  - contorno do mundo quase preto, com ~5 px perto e ~3 px longe, também nas dobras a partir de ~35°; personagens
    não recebem o contorno do mundo;
  - névoa na cor do horizonte.
- **Em teste desde 12/12, ainda sem ser regra:** "um destaque por plano" (personagem nítido, fundo um pouco mais
  apagado, até 3 cores fortes).

### 1.5 Personagens
- **Originais, com roupas temáticas da obra:**
  - pode: cor parecida e arquétipo de cabelo quando o usuário pedir;
  - não pode: silhueta, cabelo marcante, uniforme icônico, símbolo, logo ou objeto-assinatura (bandana com
    símbolo de vila, letra no peito, casco de tartaruga, cabelo espetado de protagonista);
  - acessório icônico só pela cor, sem logo.
- **Pessoa real nomeada** (autor, editor, dublador) nunca é desenhada: aparece em placa de nome ou em texto.
- **Corpo base:**
  - cabeça com proporção 0,94 (largura/altura) e 3,5 cabeças de altura;
  - **braços de manga grossa** (`sleeve: true`, `cuff`) em todo personagem de corpo inteiro; o braço fino de traço
    foi abandonado em 18/12.
- **O corpo se adapta ao papel (família D):**

  | Papel | Sinais visíveis |
  |---|---|
  | Feminina | dois sinais: cabelo comprido ou rabo de cavalo + saia com blusa |
  | Estudante | uniforme escolar japonês |
  | Criança | `build: 'kid'` |
  | Lutador | `build: 'fighter'` (ombros, tronco em V, pernas e braços grossos) + quimono `gi: { gola, faixa, inner }` (gola cruzada, faixa com nó), nunca `belt` |
  | Idoso | `build: 'elder'` + barba e sobrancelhas brancas (`beard`, `beardLen`, `browCol`), com a boca livre |
- **Rosto livre:** barba, cabelo e acessórios não cobrem olhos nem boca.
- **Vida:**
  - piscada a cada 0,5 a 2,3 s, no formato de 4 quadros: meio, fechado, fechado, meio (`blinkAt(f, seed)`);
  - caminhada com passo de 9 a 12 quadros e balanço de 3 a 7%;
  - gestos com preparo e exagero, chegando de 0 a 3 quadros antes da palavra;
  - **animação secundária** (`web/anim.js`): preparação e exagero no golpe (`golpeT`), achatar e esticar no
    impacto (`achata` → campo `stretch` do cartão, base no chão), roupa, saia e rabo de cavalo balançando depois
    do movimento (`balanco` → opção `vento` do corpo), entrada com exagero (`entra`) e tremor do ator atingido
    (`tremor`).
- **Expressões que existem:**
  - `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`,
    `relief_open`, `dazed`, `pained`, `lick`, e desde 18/12 `proud` (orgulho), `angry` (raiva), `sad` (tristeza),
    `determined` (decidido), `cry` (choro) e `scared` (medo);
  - qualquer outro nome para o render com uma mensagem de erro.
- **Reações de anime sobre o rosto** (`react`, uma ou uma lista): `gota` (gota de suor), `veia` (marca de
  raiva), `brilho` (olhos brilhando), `lagrimas`, `rubor` e `sombra` (desânimo). Combinar com a expressão
  (`cry` + `lagrimas`, `angry` + `veia`, `nervous` + `gota`).
- **Poses de ação de perfil** (`web/acao.js`, `exFig(tipo, t, opções)`): `carga` (mãos em concha ao lado do
  quadril), `disparo` (as duas mãos empurrando para a frente), `soco`, `chute`, `defesa`, `salto`, `corrida` e
  as de exercício. Valem para qualquer roupa de `O` (com saia, cabelo comprido e barba de perfil), `lado: -1`
  espelha, e `energia: { s, forca, cor }` desenha a energia do golpe entre as mãos, dentro do próprio cartão.

### 1.6 Textos na tela
**Mapa de zonas** (de cima para baixo, no quadro 1080×1920):

| Faixa | Uso |
|---|---|
| 0–12% | livre (barra do TikTok) |
| 12–25% | títulos; nenhum outro texto ou rosto |
| 25–66% | assunto, rostos e efeitos grandes; rosto nunca abaixo de 66% |
| ~44% | "COMENTA AÍ" no final, com o rosto entre 52% e 64% |
| 68–75% | legenda; daqui para baixo, só corpo, chão e cenário |
| bordas laterais | nada importante a menos de 5% da borda |

**Títulos**
- **Quantidade:** o de abertura, mais 2 ou 3 no meio (nas palavras ou números mais fortes), mais o "COMENTA AÍ". O
  resto fica com a legenda.
- **Estilo:**
  - Anton, caixa alta, amarelo #ffd43b com contorno escuro, todos do mesmo tamanho e centralizados;
  - presos à câmera (`face: true`), a ~17% do topo; no motor, são cartões a 1 m da câmera com escala proporcional a
    tan(fov/2);
  - a fonte encolhe sozinha acima de ~87% da largura;
  - o cartão de texto tem altura de pelo menos 1,6× a fonte (para caber os acentos).
- **Dois títulos juntos:** a segunda linha fica logo abaixo da primeira.
- **Exceções:** o número do gancho pode ser maior. Texto que faz parte do cenário (relógio, placar, placa) pode ter
  outra cor, com uma palavra por placa e dentro da largura visível.
- **Palavra gigante em camada** (opcional nos títulos do meio): a palavra fica dentro do cenário, entre o fundo e
  o personagem. O personagem cobre de 10 a 25% das letras, nunca um dígito ou letra que mude o sentido. É a única
  palavra grande do plano.
- **"COMENTA AÍ":**
  - cerca de 1,75× o tamanho dos títulos, a ~44% do topo, com pulso leve;
  - o que estava na tela sai quando ele entra;
  - a imagem segue animada por 2,5 a 3 s e só então escurece.

**Legenda**
- Sempre presente, com 1 a 2 palavras por vez.
- Poppins Bold branca com contorno escuro, ~70% do tamanho antigo; cada bloco entra com um "pop" leve; sem destaque
  amarelo (`HIGHLIGHT = False`).
- Números em algarismos (685, 1997, 220 MILHÕES). O `captions.py` converte sozinho a partir de 10; a lista `NUM`
  serve só para exceções (dinheiro, aproximação).
- Nomes compostos não se partem ("VAZIO ROXO", "DEMON SLAYER").

### 1.7 Som
- **Origem:** tudo sintetizado em código (`audio.py`), sem banco de sons nem direitos autorais. A biblioteca
  `tools/sons.py` tem os sons prontos (amostra: `python3 tools/sons.py` → `out/sons_amostra.wav`):
  - golpe em três camadas (`impacto3`: estalo + corpo + cauda), ar cortado (`golpe_ar`), passo e pouso;
  - um som para cada efeito do `fx.js`: `carga`, `disparo`, `explosao_som`, `relampago_som`, `poeira_som`,
    `fogo_som`, `fumaca_som`, `aura_som`, `brilho_som`, `onda_som`, `velocidade_som`;
  - subida tonal (`swell`) que termina no quadro do impacto;
  - trilha por gênero (`tema`: `shonen`, `misterio`, `comedia`, `drama`, `japones`), contínua e com stems.
- **Trilha:**
  - uma música contínua, com andamento fixo de 96 a 104 BPM (acima de ~110 cansa) e poucas notas por compasso;
  - camadas que se sobrepõem, nunca deixando buraco;
  - escala maior para leveza, menor para drama.
- **Níveis (`mix.py` e `finish.sh`):**
  - música a −6 dB da voz (RMS com gate);
  - efeitos a −6 dB ou abaixo, com pico de até 0,7× o pico da voz;
  - volume final de ~−14 LUFS, com limitador em −1 dBFS;
  - nenhum compressor que mude essa proporção.
- **Espaço para a voz:**
  - corte suave (−4 dB) na faixa da fala, dentro da trilha;
  - até ~4 ataques por segundo de trilha sob a narração.
- **Rampas:**
  - toda mudança de volume da trilha tem rampa de pelo menos 1,5 s, inclusive a volta depois de uma pausa;
  - quedas até ~35%, no máximo;
  - a trilha nunca fica abaixo de −35 dB antes do fade final;
  - fade de pelo menos 20 ms em todo som.
- **Virada principal:** a trilha para ou cai para um drone grave e volta com rampa longa.
- **Efeitos:**
  - um por ação, e cada repetição sai diferente (`tools/sfx_vary.py`);
  - o quadro de cada som segue a curva da animação e começa depois da transição (~8 quadros);
  - o som de impacto cai no quadro em que o movimento chega;
  - **celular:** o alto-falante quase não toca abaixo de ~200 Hz. O peso do golpe vem do estalo e dos médios
    (corpo saturado), não só do grave; o `impacto3` já é feito assim.
- **Sem ruído chiado:** nada de whoosh chiado ("fráá") nem vento ou multidão de ruído contínuo. Usar um swell
  tonal suave e baixo, ou nada.
- **Final:** só um toque grave no "COMENTA AÍ"; trilha e efeitos apagam junto com a imagem.
- **Trecho de voz mais alto:** ajuste suave só de volume (`tools/voice_ride.py`, rampas de 0,3 s), nunca de tempo.

### 1.8 Cenários, kits e licenças
- **Reaproveitar antes de construir:** antes de criar um cenário, olhar o catálogo dos cenários aprovados
  (`python3 tools/catalogo_cenarios.py` → `~/shorts/_catalogo/cenarios.jpg` e `cenarios.md`, com o projeto, a
  luz e o quadro de cada um) e copiar o código do `world.js` indicado. Reaproveita-se o código, não a cena: o
  enquadramento muda (`dup_scenes.py` confere). O catálogo usa quadros finais e fica fora do GitHub.
- **Kits Kenney (CC0):** ficam no repositório (`assets/kenney/`) e em `~/shorts/assets/` (ligados como
  `web/assets`). São carregados com `await` antes do primeiro quadro, senão a superfície sai preta.

  | Kit | Uso e ajustes |
  |---|---|
  | Nature (`kenney-nature`) | árvores (inclusive palmeiras), pedras, plantas e cercas. São as únicas árvores permitidas: planos recortados ficam ruins no nosso estilo. |
  | Retro Fantasy (`kenney-retro`) | muralhas, casas, barris; textura com `bright` 1,25 |
  | City Commercial (`kenney-city`) | prédios em escala 5 a 7, com `{ nearest: true, bright: 1.05 }` (paleta "colormap") |
  | Castle (`kenney-castle`) | torres, portões, bandeiras; colormap; algumas peças correm no eixo z |
  | Furniture (`kenney-furn`) | móveis em escala ~2,2, com a origem no canto |
  | Food | comida e louça |
- **Encaixe dos modelos:**
  - todo modelo é posicionado pela caixa medida (`fit`) e conferido com `node tools/bbox.mjs`;
  - estrutura gigante é um bloco grande com textura do kit, e as peças entram só no acabamento (ameias, torres,
    portões);
  - peça de kit que fica perto da câmera por muito tempo (ameia, grade) é refeita com caixas, senão o contorno
    treme.
- **Natureza:** chão com margem de grama sob as árvores, nada plantado na água; objetos grandes longe e pequenos
  perto.
- **Biblioteca do usuário:**
  - inclui a biblioteca 2D v2 (`~/shorts/assets/biblioteca-2d/`: personagens, expressões e objetos) e os sprites de
    mão, braço e raio-X (`web/sprites/` de cada projeto);
  - serve para objetos, adesivos, reações rápidas, figurantes e closes de mão (`sprites.js`: `loadSprites` +
    `sprite(nome, { h })`);
  - as figuras de personagem têm ~1030 px de altura: boas em plano médio, ruins em close de corpo inteiro;
  - o garoto protagonista e o rival da biblioteca ainda lembram uma obra famosa pela roupa: usar como garotos
    genéricos ou como referência de cor, nunca os dois juntos em close como "os personagens da obra";
  - o personagem principal continua desenhado em código;
  - **nada disso vai para o GitHub** sem autorização (`.gitignore`).
- **Licenças:** código ou modelo de terceiros só com MIT, CC0, OFL ou equivalente, porque o canal é monetizado.
  Ler a licença antes de usar (ex.: OpenPose foi descartado por ser só para pesquisa não comercial).

### 1.9 Publicação ("finalizar")
- **Antes do "finalizar":** a revisão pré-publicação (Trava 4, Parte 2) sem nenhum vermelho.
- **Capas** em 1080×1920, com duas opções:
  - fundo renderizado à parte (`NOHUD=1` e `CAMOVR`), com o assunto na metade de baixo e o topo livre;
  - **principal** = a mais chamativa: etiqueta vermelha + título curto (até 5 palavras) em Anton branco com contorno
    e sombra, com a palavra de impacto amarela, maior e levemente inclinada (`tools/cover_lib.py`);
  - **alternativa** = outro ângulo do tema.
- **Texto do post** numa linha, com 3 a 6 hashtags amplas e de nicho, mais 2 opções extras de capa. Modelo:
  `Capa: O EPISÓDIO QUE FOI BANIDO · Legenda: 685 crianças no hospital por causa de um único episódio de anime. Você já conhecia essa história? 👇 · Hashtags: #anime #pokemon #porygon #otaku #curiosidadesanime`
- **Pastas:**

  | Pasta | Arquivo | OneDrive | Google Drive |
  |---|---|---|---|
  | `Vídeos` | `<Título>.mp4` (só a versão final) | sim | não |
  | `Áudios` | `Áudio - <Título>.wav` (a narração enviada, na extensão original) | sim | sim |
  | `Capas` | `Capa principal - <Título>.png` e `Capa alternativa - <Título>.png` | sim | sim |
  | `Hashtags e Títulos` | `Hashtags e Títulos - <Título>.txt` | sim | sim |

  - OneDrive: `C:\Users\Luiz Felipe\OneDrive\Animezorde`, quando o computador estiver conectado; se não estiver, o
    usuário sobe por conta própria.
  - Google Drive: `ANIMEZORDE › Vídeos Animados`.
  - `<Título>` exatamente como o usuário escreve, com acentos.
  - Antes de salvar, listar a pasta: não duplicar nem sobrescrever sem pedir.
  - No Google Drive, o limite é ~7 MB por arquivo, e os arquivos devem estar no diretório de trabalho (não em
    `/tmp`). O conector não troca o conteúdo de um arquivo: cria-se o novo e manda-se o antigo para a lixeira.
- **Também no "finalizar":**
  - repositório GitHub: `exemplos/NN-slug` e `videos-finais/NN - Título.mp4`, só conteúdo livre;
  - biblioteca de cenas: `python3 tools/dup_scenes.py add <slug>`;
  - regras novas neste documento (Parte 5);
  - pacote da skill.
- **Fim:** terminar com um resumo curto do que foi salvo e onde.
- **Depois de publicado** (2 a 3 dias): se o usuário mandar a curva de retenção, `python3 tools/retencao.py
  "0:100,3:78,…"` mostra a queda no gancho e as quatro maiores quedas com o plano e a frase de cada uma
  (`out/retencao.md`, `stills/retencao.jpg`). A causa vira regra pela Parte 5.

---

## Parte 2 — Travas de aprovação e conferência

Nenhuma etapa cara começa sem a anterior aprovada. Os vídeos renderizados sem prévia aprovada acabaram recusados
por completo; cada trava existe para o erro aparecer enquanto corrigir ainda custa pouco.

| Trava | Quando | O que vai para o usuário | Como gerar |
|---|---|---|---|
| **1. Roteiro** | antes da gravação | texto da voz no formato do TTS + instrução de estilo | `python3 tools/script_check.py roteiro.txt` limpo (tamanho, algarismos, frases longas e pontes conferidas uma a uma) e os **riscos por frase** lidos |
| **2. Personagens e plano** | junto com a Trava 1: o usuário confere enquanto grava | folha de personagens (expressões e pose-chave de cada um) + prancha das poses de ação + tabela frase × ação | `node tools/cardshot.mjs "elenco.html?mod=…&k=…&expr=…&pose=…" stills/elenco.png`, `acoes.html?k=…&p=carga:1,disparo:1&fx=1` e `script_check.py --plano work/FRASES.md` preenchida |
| **2,5. Cena piloto** | depois do áudio, quando o vídeo tiver pose, efeito ou modelo novo | a cena mais difícil completa, com som e legenda (~3 a 6 s) + 3 quadros de estilo | `bash tools/piloto.sh <início_s> <fim_s>` → `out/piloto.mp4`; `bash tools/piloto.sh estilo q1,q2,q3` → `stills/estilo.jpg` |
| **3. Prévia** | depois do áudio (e da piloto), antes do render completo | folha frase × imagem + prévia por plano + resumo das checagens | `tools/frase_sheet.py`, `tools/triptych.py`, `qa_layout.mjs`, `dup_scenes.py`, `lookmatch.py` |
| **4. Revisão pré-publicação** | com o MP4 pronto, antes de mandar e antes do "finalizar" | `out/revisao.md` (semáforo por família + veredito) + teste de celular | `python3 tools/revisao.py "out/<Título>.mp4" --layout` (no "finalizar", `--entrega final` confere capas e txt) |

**O que entra na Trava 1:** o `script_check.py` marca, frase por frase, os riscos conhecidos: mãos e poses (C),
física e impacto (B, F), efeito (F), número ou explicação (A, F), cenário ou objeto (B), nome próprio (D) e verbo
de ação (E). A coluna "Riscos" do `work/FRASES.md` diz o que planejar com cuidado.

**O que entra na Trava 2:**
- **Personagens:** a pose-chave é a ação real da história (o golpe com as duas mãos, a pose de luta, o objeto
  segurado). Se o motor não tiver a pose ou a roupa, ela é criada antes (Parte 4).
- **Plano:** a tabela tem uma linha por frase e a ação visível de cada uma (família E).

**O que entra na Trava 2,5:** a cena que concentra os riscos novos sai pronta (render final, som e legenda) antes
do resto do vídeo, junto com 3 quadros de estilo de cenas diferentes. Se não for aprovada, corrige-se só ela.

**O que entra na Trava 4:** o `revisao.py` confere sozinho a duração, a segurada depois do "Comenta aí", o tamanho
do roteiro, volume e pico, quadro congelado ou preto, mixagem atualizada, ataques da trilha, legenda (números,
palavras por bloco e atraso), planos e títulos, `push: 0`, as metas de imagem, clarões por segundo e, no
"finalizar", capas, txt e nomes de arquivo. Depois é preciso olhar `stills/revisao/frase_sheet.jpg` e
`stills/revisao/celular.jpg` (8 quadros na largura de um celular, 390 px) e responder às perguntas por família e à
do celular no próprio `out/revisao.md`. Vermelho = corrigir antes de mandar; amarelo = mandar com o aviso.

**Conferência antes da Trava 3** (tudo corrigido ou justificado antes de mandar):
1. `node tools/qa_layout.mjs 3`: CORTE, TEXTO, TEXTxPERS, BORDA, LADO (família A) e FLUTUA (família B).
2. Folha frase × imagem: um quadro no meio de cada frase, com o texto embaixo (família E).
3. Prévia por plano: início, meio e fim de cada plano (famílias A e B).
4. Cenas repetidas: `python3 tools/dup_scenes.py check` contra os vídeos já entregues.
5. Imagem: `python3 tools/lookmatch.py stills/frases --every 1`. Fora da meta, corrigir a maior diferença e anotar
   em `work/RODADAS.md` (antes, depois e o que não funcionou).
6. Modelos e poses: `node tools/bbox.mjs` quando houver móveis, e `node tools/pose_check.mjs` sempre que houver
   personagem com pose (o `web/cardcheck.html` roda as poses do `acao.js` e os corpos de perfil e de frente).
7. Efeitos principais olhados em tamanho grande (família F).
8. **Revisão por família:** responder às 9 perguntas abaixo olhando as folhas (a do celular é da Trava 4).

**Revisão por família** (antes da Trava 3 e de novo antes da entrega)

| | Pergunta |
|---|---|
| A | Algum texto, rosto ou assunto cortado, sobreposto, na borda ou escondido em algum momento do plano? |
| B | Tudo está apoiado? Algo atravessa móvel, parede ou chão? Os objetos segurados estão sobre a palma? As trajetórias passam por caminho livre? |
| C | As mãos e as poses são as da ação real (duas mãos quando o golpe usa duas)? Cotovelos dobrando para trás e joelhos para a frente, sem membro encolhendo? Mangas grossas, pulsos alinhados? |
| D | Cada personagem se lê de longe (papel, gênero, idade, tema) sem copiar ninguém? O rosto está livre? |
| E | Cada frase tem sua ação na tela, no momento da palavra? As frases que relembram mostram cada item? |
| F | Cada efeito tem camadas e movimento? A ação é real, e não um objeto solto? |
| G | Render com `DONE` e N quadros? Sem pisca-pisca nem quadro congelado? Nada aprovado mudou sem pedido? |
| H | Roteiro com pontes, dentro de 195 a 220 palavras e pronúncia escrita como se fala? |
| I | Música a −6 dB, rampas longas, efeitos no quadro certo e final grave? |
| Celular | Na folha do celular, título, legenda, rosto e a ação principal se leem sem ampliar? (só na Trava 4) |

**Entrega**
- Render completo (`node render.mjs frames "0-<N-1>"`) só depois da Trava 3 aprovada.
- Esperar `DONE` e N quadros, depois `python3 tools/dissolve.py` e `bash finish.sh`.
- Conferir `out/qa_sheet.jpg` e a folha frase × imagem do MP4 (`tools/frase_sheet.py mp4 …`): sem quadro congelado
  nem preto, volume em ~−14 LUFS.
- Trava 4: `python3 tools/revisao.py "out/<Título>.mp4" --layout` sem vermelho e as perguntas respondidas.
- Só então mandar o vídeo, com os amarelos que sobraram ditos em uma linha.

---

## Parte 3 — Mapa de erros recorrentes (famílias A a I)

Exemplos em imagem do que não fazer, por família: `docs/galeria-do-nao/`. Quantas vezes cada família já gerou
retrabalho: `python3 docs/retrabalho.py` (na revisão de 18/12: H 9, C 8, E 4, F 3, D 3, B 3).

Cada família tem: **como aparece**, **causa raiz**, **regras** e **teste que pega**. Os números entre parênteses
são os grupos antigos (Parte 6).

### A. Enquadramento e sobreposição (antigos 1, 2, 3, 6, 19, 20, 28, 33)
**Como aparece**
- Texto cortado ou colado na borda; texto sobre texto, sobre rosto ou sobre o assunto.
- Assunto cortado, na borda ou escondido atrás de objeto; pedaços de grupos aparecendo na borda.
- "?", "!", balões e suor fora da cabeça; conteúdo torto dentro de balões; cartão explicativo solto no meio da
  cena.

**Causa raiz:** elementos posicionados por número, um de cada vez, sem medir o que a câmera vê no início, no meio
e no fim do plano.

**Regras**
- **Enquadrar pela conta:** a meia-largura visível é d·tan(fov/2)·0,5625, em que d é a distância até a câmera.
  Afastar a câmera até o assunto caber com 5% de margem. Em close pode cortar o corpo, nunca a cabeça.
- **Zonas:** seguir o mapa de zonas (1.6), com um texto por vez em cada faixa. Se colidir, move-se o elemento do
  cenário, nunca o título.
- **Linha da câmera:**
  - o assunto fica pelo menos 0,3 m à frente de qualquer objeto na linha da câmera;
  - nada passa na frente de rosto ou de texto sendo lido;
  - conferir para que lado cada objeto está virado.
- **Dentro do cartão:** partes que saem do corpo (capa, rabo, arma, efeito) cabem dentro do cartão.
- **Grupos:** grupos ao lado do foco aparecem inteiros ou ficam fora do quadro, e a câmera vai até eles.
- **Sinais na cabeça:**
  - "?" e "!" centrados logo acima do topo da cabeça medido;
  - balão de pensamento logo acima da cabeça, abaixo da faixa dos títulos, com o símbolo no centro da nuvem;
  - suor e estrelas encostados na cabeça.
- **Balões e cartões:** conteúdo centralizado na área útil, com pelo menos 10% de margem.
- **Explicação** (conta, lista): numa superfície livre (parede, quadro, mesa vazia), centralizada, e a câmera vai
  até ela.
- **Texto do cenário:** sempre feito como cartão, para a checagem automática enxergar. Texto pequeno extra só entra se
  não tocar em nada.
- **Ícones e listas:** em área livre, nunca em volta do corpo do personagem.

**Teste:** `node tools/qa_layout.mjs 3` e a prévia por plano (início, meio e fim, não só o meio).

### B. Física e contato com o cenário (antigos 4, 4b, 4c, 5, 14, 15, 18, 36, 40)
**Como aparece**
- Personagem ou objeto flutuando; deitado afundando no chão.
- Objeto segurado que descola da mão, ou com a mão por dentro dele.
- Cartão cortando móvel; câmera atravessando objeto; modelo 3D atravessando parede ou parado no ar.
- Projétil passando por trás do morro ou explodindo escondido.

**Causa raiz:** o cartão 2D e os modelos não "sabem" onde estão o chão, o móvel e o caminho; a posição é chutada
para caber no enquadramento.

**Regras**
- **Apoio:** todo personagem e objeto tem apoio visível (chão, mesa, mão, pedestal) ou é claramente um efeito.
  Para enquadrar, move-se a câmera, nunca o objeto.
- **Objeto na mão:**
  - é desenhado dentro do cartão do personagem (`hold`), nunca como cartão solto;
  - fica apoiado sobre a palma, com a mão por baixo e aberta para cima (`HOLD.x.palm = true`), nunca com a mão
    dentro dele.
- **Deitado:** o cartão sobe meia altura de corpo (≈ 0,12 a 0,2 m) e a sombra continua no chão.
- **Sentado:** cartão na frente do assento, com os pés no chão. Se o móvel atrapalhar, usar uma pose em pé.
- **Cartão e 3D:**
  - folga de 0,15 m entre cartão e superfície 3D;
  - adereço preso a um objeto 3D faz parte do próprio objeto;
  - câmera a pelo menos 1,5 m de qualquer objeto durante todo o movimento.
- **Modelos 3D:**
  - posicionados pela caixa medida (`fit(nome, cx, y, cz, escala, giro)`);
  - objeto sobre uma superfície usa a altura medida dela (tampo, assento, a pista de 8 cm da estrada da Kenney); se a
    caixa inteira engana (gaveta, encosto), medir só os vértices da parte de cima;
  - adereço montado com caixas é uma peça organizada (base no chão, partes alinhadas), longe de outros móveis e fora
    do tapete;
  - gigantes ficam com os pés no piso medido e sombra no chão.
- **Trajetória grande** (arremesso, voo, queda):
  - passa por um corredor livre (rua, céu, área aberta);
  - ou bate visivelmente num obstáculo, ou explode inteira à vista (câmera alta sobre as árvores, se preciso);
  - o atingido reage no lugar alguns quadros antes de sair.

**Teste:** `node tools/bbox.mjs`, o aviso FLUTUA do `qa_layout` e a prévia por plano nos planos com contato.

### C. Mãos, braços e poses (antigos 16, 22, 35, 37, 38, 39, 45)
**Como aparece**
- Golpe de duas mãos feito com uma; braço fino que parece fio; mão de close feia ou desalinhada com a manga.
- Joelho ou cotovelo invertido (o caso mais recente: cotovelos dobrando para a frente na carga do golpe e no braço
  de perfil andando); braço que encolhe no meio do movimento; cabeça afundada no tronco.
- Braços cruzados e confusos numa ação a dois; apontar para a câmera; gestos forçados.

**Causa raiz:** uma pose pronta reaproveitada no lugar da pose real da ação; juntas posicionadas à mão ou com o
lado da dobra escolhido pose a pose (sem regra fixa); conferência de anatomia que não via todas as poses.

**Regras**
- **Pose real:** a pose é a da fala e da obra (mãos juntas ao lado do corpo, empurrar para a frente, as duas mãos).
  Se o motor não tiver a pose, ela é criada antes de montar as cenas (Parte 4); nunca se troca por uma pose
  parecida.
- **Comparação lado a lado:** quando o usuário mandar uma referência, a folha leva a referência ao lado da nossa
  pose, e cada parte (pernas, tronco, mãos, cabeça) é conferida antes de mandar; mudar valores sem comparar não
  conta como correção.
- **Mão de golpe:** mão em concha simples (`concha`); a mão em garra com dedos foi recusada em 20/12.
- **Uma mão em primeiro plano:** de perfil, só a mão da frente aparece e é animada; a de trás fica atrás do corpo
  (desenhada antes do tronco). Duas mãos sobrepostas no mesmo lugar parecem uma mão só, estranha (20/12).
- **Referência antes da pose:** pose de golpe ou gesto conhecido começa pela descrição da referência real em
  palavras (onde as mãos começam, por onde passam, onde terminam, para onde o corpo gira), conferida em imagem da
  obra ou em descrição confiável, e essa descrição vai junto da prancha na Trava 2. Ex.: no golpe de energia de
  duas mãos, as mãos se juntam em concha **ao lado** do quadril, não atrás (corrigido em 19/12).
- **Golpe de duas mãos:** de perfil, `exFig('carga' | 'disparo', t, { energia })` (`acao.js`). A energia é
  desenhada dentro do cartão do personagem, presa às mãos (`maosDe` dá o ponto para encostar o raio). O `t` do
  disparo vem de `golpeT` (preparação antes, exagero depois). De frente, o corpo inteiro ainda segura com uma mão:
  usar o perfil ou o close das mãos.
- **Anatomia das juntas (regra fixa, vale para todo personagem novo, pose nova e animação):**
  - **cotovelo dobra sempre para trás:** o antebraço fecha para a frente do braço. De perfil (personagem virado para
    +x), a ponta do cotovelo fica atrás e embaixo da linha ombro–mão: braço para a frente, cotovelo para baixo; mãos
    na cintura atrás, cotovelo para trás; braço para cima, cotovelo para a frente. No `ik(...)`, braço usa `1` e
    perna usa `-1`;
  - **joelho dobra para a frente;**
  - **de frente,** o cotovelo aponta para fora (ou para baixo, com a mão na altura do ombro), nunca para o meio do
    corpo;
  - **nunca esticar além do reto:** cotovelo e joelho não dobram ao contrário nem no balanço da caminhada;
  - **comprimento fixo:** braço e perna animam girando os ossos, não arrastando cotovelo e mão; nenhum membro
    encolhe ou estica no meio do movimento;
  - deitado de costas com a cabeça para +x é um corpo espelhado: as duas regras de perfil se invertem.
- **Braços:** de manga grossa (`sleeve`, `cuff`) em todo personagem de corpo inteiro.
- **Close de mão:** usar os sprites de mão do usuário (palma arredondada, quatro dedos com comprimentos reais,
  polegar ao lado, contorno grosso), com o pulso no centro do punho da manga.
- **Juntas:**
  - comprimento fixo e cálculo de junta (`ik`): joelho para a frente, braço oposto à perna;
  - cabeça a uma distância de pescoço do tronco;
  - braço perto da cabeça (mãos atrás da nuca) funde com o pescoço: evitar;
  - cabelo como uma "touca" que segue o crânio;
  - preferir poses em pé para reações; deitado só quando a fala exigir.
- **Ação a dois:** close das mãos com rótulos curtos ("GIRA", "SEGURA").
- **Explicar:** o personagem fica ao lado de um quadro e aponta com uma vareta, e o carimbo ou o destaque cai no
  quadro; nunca aponta para a lente.
- **Gestos com o público:** acenar, levantar a mão, sorrir olhando a câmera. Bronca é cara séria, punho balançando,
  balão de grito curto e marca de raiva.

**Teste:**
- `node tools/pose_check.mjs` em **toda** pose e corpo novos, antes da folha de aprovação: roda as poses de perfil
  (`acao.js`), o corpo de perfil andando e o corpo de frente em todas as poses de braço, e aponta cotovelo dobrando
  para a frente, cotovelo de frente apontando para dentro, joelho para trás, membro esticando ou encolhendo,
  cabeça afundada, pé fora do chão ou atravessando, mão dentro da cabeça e braço da frente cruzando o rosto.
  Todo boneco novo registra as juntas (`EXJ` no `acao.js`, `JOINTS` no `toonbase.js`) e entra no
  `web/cardcheck.html`; se alguma pose não registrar juntas, a conferência **falha** (conferência vazia não passa
  como "OK", como aconteceu em 18/12).
- Prancha de poses de ação (`web/acoes.html` + `tools/cardshot.mjs`) e a pose-chave na folha de personagens
  (Trava 2), olhadas com as perguntas: "onde está a ponta de cada cotovelo e de cada joelho?" e "as mãos começam,
  passam e terminam onde a referência mostra?" antes de mandar.
- Exemplo do erro: `docs/galeria-do-nao/06-cotovelo-invertido.jpg`.

### D. Desenho de personagem (antigos 11, 21, 27, 30, 31, 46)
**Como aparece**
- Lutador com corpo de feijão e alças cruzadas; mulher que parece homem; estudante sem uniforme.
- Versões do mesmo personagem que não se distinguem.
- Criatura genérica que não lembra a obra, ou próxima demais dela.
- Barba ou acessório cobrindo o rosto.

**Causa raiz:** um boneco base para todos os papéis e nenhuma folha de personagens aprovada antes da montagem.

**Regras**
- **Cada papel tem sinais visíveis de longe:**
  - **feminina:** cabelo comprido ou rabo de cavalo (`longHair`, `ponytail`, `hairTie`) + saia com blusa (`skirt`,
    pernas com `legCol`). O vestido inteiriço (`dress`) vira um saco e não serve.
  - **estudante:** uniforme escolar japonês preto, com botões dourados nos meninos e lenço vermelho nas meninas.
    Os outros figurantes usam roupas variadas.
  - **lutador:** `build: 'fighter'` (ombros, tronco em V, pernas e braços grossos) e quimono com gola cruzada e
    faixa com nó (`gi: { gola, faixa, inner }`; só a faixa: `sash`). Atenção: `belt` desenha **alças cruzadas**
    de soldado, não faixa.
  - **idoso:** `build: 'elder'`, barba (`beard`, `beardLen`) e sobrancelhas (`browCol`) sem cobrir boca nem
    olhos.
  - **criança:** `build: 'kid'`.
- **Versões do mesmo personagem:** cada uma muda algo visível de longe (cabelo comprido ou curto, idade, roupa), e o
  detalhe citado na fala aparece com clareza.
- **Semelhança:** cores fiéis à obra e forma nossa. Personagem temático pode ter cabelo de arquétipo e cores
  próximas da obra quando o usuário pedir, sem símbolo nem acessório-assinatura.
- **Roupa coerente com o papel:** cada roupa diz quem é o personagem.
- **Roupa a partir de foto de referência:** copia corte e cores. Em roupa escura, os detalhes (botões, faixas) usam
  cor clara.
- **Criatura ou mascote:**
  - a base do desenho coincide com a base do cartão, e o apoio faz parte do corpo;
  - é conferida sozinha numa prancha: no chão, numa mesa e num degrau.

**Teste:** folha de personagens (`web/elenco.html`) aprovada pelo usuário na Trava 2, com as expressões e as
reações (`react`) que o roteiro pede.

### E. Imagem fora da fala (antigos 12 — legenda fora do tempo, 25 — regravação, 41, 42, 44)
**Como aparece**
- Frase inteira com personagem parado ou com imagem genérica.
- Ação citada ("explode", "apaga", "junta") que não acontece na palavra.
- Legenda ou efeito fora do tempo; corte no meio da frase.
- Vídeo que termina junto com o "Comenta aí".

**Causa raiz:** plano montado por cenário e por estimativa, não frase por frase pelas pausas reais da voz.

**Regras**
- **Antes do código:** preencher a tabela frase × ação (`work/FRASES.md`).
  - Nenhuma frase fica sem ação própria.
  - Verbo de ação na fala = a ação acontecendo na tela no quadro da palavra.
  - Frase que relembra várias coisas mostra um flash de cada uma.
- **Tempo:**
  - o início de cada frase vem das pausas reais (`timing.py`, conferido pelos silêncios);
  - a troca de cena cai no começo da frase e o efeito, na palavra;
  - a voz entra 0,1 s depois, com a legenda deslocada igual (automático em `mix.py` e `captions.py`).
- **Narração regravada:** não refazer o plano.
  1. Rodar `timing.py` na voz nova e mapear frase por frase (tempos antigo → novo; ver "Regravação" em `motor.md`).
  2. Fazer história, efeitos e cortes lerem o tempo por essa tabela.
  3. Recalcular o dissolve; o `mix.py` completa a voz até o fim do vídeo.
- **Final:** 2,5 a 3 s depois do "Comenta aí", com a imagem animada e a trilha seguindo.

**Teste:** `tools/frase_sheet.py` (Trava 3 e conferência final), lendo frase por frase.

### F. Encenação fraca (antigos 8, 8b, 8c, 8d, 9, 10, 12b, 34, 43)
**Como aparece**
- Efeito de forma geométrica parada; efeito "incompleto" cortado ao meio.
- Objeto-chave tosco ou voando de cena em cena; desenho interno de boneco de palito.
- Personagem em ação genérica; ideia mostrada como objeto solto; dinheiro em moedinhas.
- Detalhe que se lê errado; setas tortas; ritmo frenético.

**Causa raiz:** mostrar um objeto ou uma forma no lugar da ação real, sem camadas nem reação.

**Regras**
- **Biblioteca de efeitos** (`web/fx.js`, folha `web/efeitos.html`): energia, raio, relâmpago, fogo, fumaça,
  explosão, poeira, estrela de impacto, onda de choque, aura, brilhos e linhas de velocidade (radial ou reta, na
  tela inteira por `TELA` no `story.js`). Efeito novo entra na biblioteca e na folha, não solto no vídeo.
  `noPonto(cartão, ANCORA.x, ponto, escala, câmera)` encosta o efeito no lugar certo; `glow: true` só nos que
  emitem luz.
- **Efeito:**
  - camadas (borda escura, meio, brilho claro), movimento próprio a cada quadro, partículas, brilho em volta e
    reação do cenário (luz, cor, tremor leve);
  - se sai do personagem, vai na diagonal, deixa o rosto livre e tem 0,3 m de folga;
  - aura é brilho suave, nunca forma sólida;
  - criatura de efeito tem volume, sombreado e detalhes na cabeça.
- **Falha:** mostrada em movimento (o efeito se forma, treme e se desfaz), nunca pela metade. Para "nunca
  terminado", a peça aparece inteira e o que faltou fica apagado em volta.
- **Objeto central do vídeo:** desenho caprichado e firme na cena; movimento só quando conta algo, no máximo uma
  vez.
- **Ação real:** o personagem faz a ação real do tema, com expressão e reação, e os objetos respondem (acendem, se
  mexem, voam). Ideia abstrata vira metáfora visual ou piada. Cena que soaria violenta ou estranha também vira piada
  visual.
- **Objeto temático:** com detalhes do tema (ninja: kunai, fumaça, selo). Etiqueta só quando conta algo.
- **Desenho dentro da cena** (página, tela, quadro): no traço do canal, com cor, fundo e detalhes, nunca boneco de
  palito. Tela que é o gancho ocupa boa parte do quadro, inteira, com animação rica antes de pausar.
- **Dinheiro:** valores grandes viram gráfico de crescimento e saco com cifrão; moedas só para o pouco que sobra.
- **Leitura:**
  - todo detalhe é legível no tamanho real; mão vazia é melhor que objeto ambíguo;
  - cada quadro de tirinha se lê sozinho;
  - objetos reais se movem como na vida real;
  - elementos que giram juntos são posicionados pelo ponto de giro;
  - texto no chão fica virado para a câmera;
  - quadro de cavalete é cartão plano à frente do suporte; pilha de livros é 3D e cresce uma peça por vez dentro do
    tampo.
- **Setas de explicação:** centradas no ponto da ação, em tons da cor do efeito.
- **Golpe completo** (modelo em `web/demo_golpe.html`): carga com a energia crescendo → preparação → disparo com
  exagero → estrela de impacto e linhas de concentração no quadro do disparo → raio saindo da mão → achatar e
  esticar no impacto; o som segue as mesmas marcas (`carga`, `swell`, `impacto3`, `disparo`).
- **Ritmo:** seguir 1.3 (dissolve, flash e tremor só onde a regra manda, entradas de ~0,5 s).

**Teste:** cada efeito principal olhado em tamanho grande na Trava 3. Se parecer forma geométrica, refazer.

### G. Render, técnica e processo (antigos 7, 17, 23, 24, 26, 29, 32)
**Como aparece**
- Pisca-pisca de superfícies, sombras serrilhadas, contorno tremendo; quadro congelado.
- Cartão que não mostra o estado novo; dissolve feito sobre quadros velhos.
- Correção que estraga o que já estava aprovado; troca grande de estilo direto no vídeo.
- Regra geral atropelando um pedido do usuário; render quebrado por uma opção que não existe.

**Causa raiz:** atalhos no processo (rodar antes de terminar, mexer além do pedido, apostar sem amostra) e
detalhes técnicos do motor.

**Regras**
- **Superfícies e sombras:**
  - nenhuma superfície coplanar (folga ≥ 0,02 m); luzes mudam devagar;
  - em cenário grande com sol baixo, `noShadow: true`;
  - peça de kit com faces sobrepostas perto da câmera é refeita com caixas.
- **Quadro congelado:** todo plano termina em aproximação lenta. Nunca usar `push: 0` numa cena parada; cena só com
  objetos precisa de movimento próprio.
- **Chave do cartão:** inclui todo estado que muda o desenho. Arredondar o progresso (`Math.round(t * 12)`) faz o
  quadro quase final e o final terem a mesma chave, e o estado novo (carimbo, número) nunca aparece; acrescentar o
  estado à chave (ex.: `+ (t >= 1 ? 's' : '')`). Conferir o último quadro de cada animação de cartão.
- **Ordem do acabamento:** esperar `DONE` e N quadros antes de `dissolve.py` e `finish.sh`. Em re-render parcial,
  apagar antes os `frames/_orig` dos quadros refeitos.
- **Corrigir só o que foi pedido:**
  - "só a cor" muda só a cor;
  - depois da correção, folha de quadros das cenas aprovadas que usam o mesmo código;
  - se uma checagem automática pedir mudança em algo aprovado, afrouxa-se a checagem, não o desenho;
  - guardar o código das versões entregues; quando o usuário pedir "como estava na versão X", copiar a geometria e a
    câmera daquela versão.
- **Pedido do usuário:** vale mais que a regra geral. Refazer igual ao aprovado e anotar a exceção.
- **Mudança grande** (personagem 3D, narração expressiva, 2K, kit novo): amostra de ~10 s aprovada antes. Se não
  for aprovada, voltar ao padrão sem mexer no resto.
- **Motor:** usar só opções que existem (Parte 4 e `motor.md`).
- **Ponto de partida:** o motor de partida é o do último vídeo finalizado, nunca o de um vídeo arquivado
  (`bash kit/new_from.sh`, que também atualiza as ferramentas do projeto copiado).
- **Kit atualizado:** no "finalizar", as melhorias genéricas do motor feitas no vídeo (opção de roupa, pose,
  expressão, ferramenta) voltam para o kit da skill. Um kit atrasado fez as regras pedirem opções que ele não
  tinha (mangas, saia), e ferramentas copiadas de vídeo em vídeo levaram uma lista de números desatualizada para
  quatro vídeos.

**Teste:** diferença entre quadros seguidos nas cenas paradas (um pico isolado indica superfície coplanar),
`finish.sh` (congelado ou preto) e o log do render com `DONE N`.

### H. Roteiro e narração (pontes, tamanho, pronúncia; antigos 25 e 41)
**Como aparece**
- Passagem seca entre parágrafos: gancho → 2º parágrafo, entrada de explicação ou de personagem.
- Informação "jogada" sem preparo.
- Roteiro longo que passa de 80 s.
- Nome estrangeiro lido pela grafia; voz rápida demais para a imagem.

**Causa raiz:** roteiro escrito como lista de fatos e medido com uma velocidade de voz errada (150 palavras/min,
quando a voz real fala cerca de 170).

**Regras**
- **Pontes:** cada parágrafo começa ligado ao anterior.
  - Formas de ligar: consequência, pergunta, "e foi aí que", "só que", "por isso", "pra entender isso".
  - Personagem novo entra apresentado pela relação com o que já foi dito.
  - Explicação entra anunciada.
- **Tamanho:** de 195 a 220 palavras para 70 a 80 s. Acima de 220, cortar antes de mandar.
- **Pronúncia:** nome estrangeiro escrito como se fala no texto da voz, com a grafia certa na legenda.
- **Voz:** instrução e texto limpo como em 1.2.

**Teste:** `python3 tools/script_check.py roteiro.txt` mostra palavras, duração estimada, algarismos, frases longas,
final em "Comenta aí" e cada junção entre parágrafos. Ler as junções uma a uma.

### I. Som (antigo 12)
**Como aparece**
- Trilha com buracos ou cortes; volume mudando de repente.
- Whoosh chiado; trecho de voz mais alto.
- Efeito antes da animação; sino agudo no final; trilha rápida demais.

**Causa raiz:** camadas sem sobreposição, rampas curtas e sons marcados em espaçamento fixo em vez da curva da
animação.

**Regras:** as de 1.7. Som de ação sai da biblioteca `tools/sons.py`, com o mesmo nome do efeito; som novo entra
na biblioteca e na amostra.

**Teste:** a linha impressa pelo `mix.py` (−6 dB e ataques/s), o `finish.sh` (~−14 LUFS), o `revisao.py` (mix
atualizado, ataques da trilha) e ouvir as transições e o final.

---

## Parte 4 — Limitações conhecidas do motor (e o que fazer)

| O que falta ou engana | Consequência | O que fazer |
|---|---|---|
| Golpe de duas mãos **de frente** (corpo inteiro com `bodyFront`) | o `hold` segura com uma mão só | de perfil já existe (`acao.js`: `carga`, `disparo`); de frente, usar o close das mãos até a pose frontal ser criada e aprovada |
| `exFig` é desenho de perfil | visto de frente ou de cima, o cartão fica achatado | câmera de lado (até ~30° fora do perfil); para frente, `person()` |
| `belt` desenha alças cruzadas (bandoleira de soldado) | parece arreio em vez de faixa | `gi` (quimono com gola) ou `sash` (só a faixa) |
| Vestido inteiriço (`dress`) | vira um saco | saia com blusa (`skirt`) |
| Sprites de mão, braço e raio-X ficam fora do GitHub | em projeto novo sem `web/sprites/`, a mão sob o objeto vira um desenho simples | copiar `web/sprites/` do último projeto; se o espaço de trabalho tiver sido limpo, pedir o zip de novo ao usuário |
| Destruição animada de construções | o prédio some de um quadro para o outro | montar a construção em peças agrupadas, animar a queda (progresso 0..1) com poeira e manter os destroços à vista |

**Efeitos já feitos, para reaproveitar** (ponto de partida, não cópia):
- **Biblioteca `web/fx.js`** (18/12, em aprovação): os doze efeitos da família F, com a folha `web/efeitos.html`.
  Os sons correspondentes estão em `tools/sons.py`.
- **Aprovados** (`exemplos/17-…/web/rz.js`):
  - esfera de energia com falha (`drawSphere`);
  - shuriken de vento;
  - mão girando energia (`spinPalm`), selos de mão e close de mãos com rótulos;
  - quadro-negro com vareta (`board`, `stick`);
  - raio-X em tela cheia (`xrayFull`);
  - cúpula de vento (`windDome`).
- **Não aprovados** (vídeo arquivado; em `~/shorts/_arquivo/kame/web/km.js`): raio, bola de energia, fogo e
  fumaça foram refeitos no `fx.js`; carro explodindo, placa de nome, contador de anos e mapa de ilhas servem só
  como rascunho.

---

## Parte 5 — Como registrar um erro novo
1. **Descrever de forma geral:** o erro tem de valer para qualquer vídeo, sem nome de vídeo.
2. **Achar a família pela causa raiz, não pela aparência:** escrever a regra nessa família. Se a causa for nova,
   criar uma família nova (J, K…).
3. **Escrever o teste que pega o erro** (ferramenta ou o que olhar na folha). Regra sem teste tende a voltar.
4. **Valor novo:** se a regra mudar um valor da Parte 1, mudar só lá (cada valor existe num lugar só).
5. **Limite do motor:** se o erro vier de algo que o motor não faz, acrescentar a linha na Parte 4.
6. **Registrar o retrabalho:** uma linha em `docs/registro-de-retrabalho.md` (data, vídeo, pedido, família) e
   `python3 docs/retrabalho.py` para ver qual família mais custa. A família que lidera ganha a próxima
   ferramenta ou checagem.
7. **Galeria do "não":** se o erro se mostra em imagem, acrescentar um caso em `docs/galeria-do-nao/` (quadro
   refeito sem material do usuário, com a família e a regra).
8. **Sincronizar:** rodar `bash docs/sync.sh` (copia este arquivo para a skill e roda o `doc_check.py`) e atualizar
   o documento do Project (`claude/padrao-de-qualidade-videos.md`).

---

## Parte 6 — Índice dos grupos antigos (até 18/12/2026)

| Grupo antigo | Agora |
|---|---|
| 1 Texto cortado · 2 Texto sobre texto/rosto · 3 Algo na frente do assunto · 6 Partes cortadas · 19 Sinais desalinhados · 20 Assunto cortado em pose larga · 28 Conteúdo de balão · 33 Explicação flutuando | A |
| 4 Flutuando · 4b Objeto na mão · 4c Deitado afundando · 5 2D atravessando 3D · 14 Modelo 3D atravessando · 15 Personagem dentro do móvel · 18 Movimento atravessando o cenário · 36 Mão dentro do objeto · 40 Projétil atrás do relevo | B |
| 16 Anatomia em poses de ação · 22 Gestos estranhos · 35 Mão de close · 37 Ação a dois · 38 Braço fino · 39 Apontar para a câmera · 45 Golpe numa mão só | C |
| 11 Semelhança com personagens protegidos · 21 Elementos que não se leem · 27 Mascote que imita · 30 Estudantes sem uniforme · 31 Feminina que parece homem · 46 Corpo de feijão em tema de luta | D |
| 12 (legenda ou imagem fora do tempo) · 25 Pronúncia e regravação · 41 Narração acelerada · 42 Final que corta · 44 Imagem que não mostra a fala | E (pronúncia e ritmo da voz: H) |
| 8 Efeitos fracos · 8b Objeto-chave · 8c Ação genérica · 8d Dinheiro · 9 Cenas literais · 10 Detalhes ambíguos · 12b Ritmo acelerado · 34 Efeito pela metade · 43 Setas | F |
| 7 Pisca-pisca · 17 Regressão · 23 Acabamento sobre quadros errados · 24 Mudança sem amostra · 26 Pedido do usuário · 29 Quadro parado · 32 Cartão sem estado novo | G |
| Transições abruptas no roteiro (antes só na memória do projeto) · tamanho do roteiro | H |
| 12 Áudio (trilha, transições, efeitos, final, andamento) | I |
| 13 Capas | 1.9 |

---

## Histórico
- **10/12/2026:** referência aprovada ("O episódio proibido" v3).
- **11/12:** problemas recorrentes com causa e solução.
- **12/12:** ritmo visual, cenário de explicação, luz por atos, legenda menor e títulos no meio.
- **13/12:** motor v2 (visual medido); 2K revertido; narração expressiva descartada.
- **14/12:** grupos 14 a 26.
- **17/12:** grupos 27 a 33.
- **18/12:** grupos 34 a 46; voz em ritmo médio. Revisão geral:
  - famílias A a I e travas de aprovação;
  - valores únicos (roteiro de 195 a 220 palavras, trilha de 96 a 104 BPM, rampa de 1,5 s, bloom só em emissivos);
  - limitações do motor;
  - números da legenda convertidos sozinhos; voz +0,1 s automática.
- **18/12 (noite):** prevenção e acabamento:
  - Trava 2,5 (cena piloto e quadros de estilo) e Trava 4 (revisão pré-publicação com semáforo e teste de
    celular); detector de riscos por frase; registro de retrabalho; galeria do "não"; leitura da retenção;
  - motor: seis expressões novas, reações de anime, corpos `fighter` e `elder`, quimono `gi`, barba, poses de
    ação de perfil com energia nas mãos, animação secundária, quadro de impacto, efeitos de tela inteira;
  - bibliotecas de efeitos (`fx.js`) e de sons (`sons.py`), demo de golpe completo e catálogo de cenários;
  - checagem nova: braço da frente cruzando o rosto; regra de fotossensibilidade.
- **18/12 (retorno do usuário):** cotovelos invertidos na carga do golpe de duas mãos e no braço de perfil andando
  (balanço para trás). Regra fixa de anatomia das juntas na família C; `pose_check` passou a conferir o cotovelo
  de perfil e de frente, o comprimento dos membros e os corpos do `toonbase.js`, e a falhar quando não vê nenhuma
  junta (uma edição tinha comentado a linha que desenhava as poses e a conferência passava vazia). Braços para cima
  de frente passaram a girar os ossos em vez de encolher.
- **19/12:** na carga do golpe de duas mãos as mãos ficavam atrás do quadril; o golpe real junta as mãos ao lado
  do corpo. Regra nova na família C: descrever a referência real da pose antes de desenhá-la e mandar a descrição
  junto da prancha. Com a figura de referência enviada pelo usuário, a carga passou a ter base larga e baixa
  (coxas quase na horizontal), tronco inclinado para a frente e mãos em concha ao lado do quadril de trás, com as
  palmas uma de frente para a outra; os pés abrem junto com o agachamento.
- **20/12:** a primeira refação "pela referência" só mexeu em números e a pose continuou igual. Refeita olhando a
  figura lado a lado: agachamento largo com os **dois** joelhos dobrados (perna de trás virada para fora), tronco à
  frente e as duas mãos à vista ao lado da cintura, uma sobre a outra. A mão em garra com dedos ficou estranha e
  foi recusada; vale a mão em concha simples. Aprovada a postura. Regra: corrigir pela referência = montar a folha
  com a referência ao lado da nossa pose e conferir parte por parte (pernas, tronco, mãos, cabeça) antes de mandar.
