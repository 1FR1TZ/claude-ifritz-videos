# Padrão de qualidade dos vídeos animados (Animezorde)

Referência aprovada: "O episódio proibido" v3 (10/12/2026). Atualizado em 11/12/2026: problemas recorrentes generalizados, com causa e solução. Atualizado em 13/12/2026: visual calibrado pelo canal de referência (seção "Visual v2"). Atualizado em 12/12/2026: ritmo visual, cenário de explicação, luz por atos, legenda menor e títulos no meio do vídeo (aprovados a partir da análise dos Shorts mais vistos do canal Ricks Clips). Atualizado em 14/12/2026: correções dos vídeos do Sasuke e do treino em casa generalizadas nos grupos 14 a 26 (causa e solução). Atualizado em 17/12/2026: grupos 27 a 30 (vídeo do Pikachu) e 31 a 33 (vídeo do Sazae-san).

## Formato
- Vertical 1080x1920, 30 fps, duração igual à da narração (alvo de 70 a 80 s).
- Narração gerada no Google AI Studio, usada sem cortes nem mudança de velocidade (só se o usuário pedir).
- Estilo: personagens 2D de cartoon (cartões com contorno) num mundo 3D colorido com contorno de nanquim e câmera sempre em movimento.

## Narração no Google AI Studio (padrão)
- Voz: **Puck**.
- Instrução de estilo base: `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final` (em 18/12/2026 o "ritmo acelerado" deixou a narração rápida demais para a imagem; ver grupo 41).
- Colar o roteiro exatamente como entregue, com números por extenso; exportar sem música. Se mudar alguma palavra na gravação, enviar o texto final junto (é ele que sincroniza cenas e legendas).

- **Narração expressiva (colchetes/tags):** testada em 13/12/2026 no Google AI Studio e descartada pelo usuário (ficou ruim). Padrão continua: roteiro limpo + instrução de estilo base, voz Puck.

## Imagem
- Ver "Ritmo e narrativa visual" abaixo: a imagem muda a cada 1–2 s; nada parado por mais de 2 s.
- Personagens e criaturas sempre originais, com roupas temáticas da série.
- Elementos da obra são desenhos nossos.
- Efeitos de luz lentos e suaves.
- Cenas que soariam violentas ou estranhas viram piada visual.
- Ver "Problemas recorrentes" e "Mapa de zonas".

## Ritmo e narrativa visual (aprovado em 12/12/2026)
- **Mais trocas de imagem:** de 35 a 50 mudanças de enquadramento por vídeo (uma a cada 1–2 s), **quase todas como movimento contínuo de câmera** (deslizar, aproximar, voar para o outro lado), com no máximo ~15 cortes secos por minuto. A maioria é barata: outro ângulo ou outra distância de câmera dentro do mesmo cenário, close de rosto na reação, close bem de perto no objeto-chave (o detalhe de que a fala trata), ângulo baixo ou inclinado nos momentos de tensão. Cenários novos só quando a história muda de lugar ou de tempo. O número de quadros não muda, então o render não fica mais demorado. Os cortes continuam com a transição suave de ~0,25 s (12b).
- **Abertura:** continua com o título. Quando o tema permitir, o primeiro quadro já mostra o personagem fazendo a ação estranha da frase de gancho, junto com a frase forte.
- **Cenário de explicação:** quando a narração explica um mecanismo, número ou bastidor, o vídeo vai para uma cena de "explicação": corte em raio-X, corte em camadas com rótulos, interior de máquina, gráfico em 3D ou a analogia mostrada literalmente em close. Depois volta para a cena principal no clímax.
- **Luz marcando os atos:** dia claro na apresentação; pôr do sol quente quando o personagem ou a situação entra em queda; noite azul no clímax e na explicação; volta à luz quente na recompensa final, se couber. A troca de luz acompanha a virada do roteiro, não acontece no meio de uma frase.
- **Palavra gigante em camada:** os 2 ou 3 títulos do meio do vídeo podem virar uma palavra enorme dentro do cenário 3D, entre o fundo e o personagem, com o personagem cobrindo 10–25% das letras (nunca um dígito ou letra que mude o sentido). É a única palavra grande do plano.
- **Um destaque por plano (em teste):** personagem principal nítido e colorido; fundo levemente mais apagado (menos saturação e contraste); no máximo 3 cores fortes por plano. Testar no próximo vídeo antes de virar regra.
- **Batidas automáticas:** depois do `timing.py`, um script divide a narração em batidas (pausa > 0,25 s, pontuação forte ou ~2,7 s de fala) e gera o rascunho do plano com a troca de imagem na primeira palavra de cada batida e 2 a 4 acontecimentos por frase. O texto entregue para o Google AI Studio já sai com um parágrafo por batida, para as pausas da voz caírem nos cortes.
- **Prévia por plano:** antes do render completo, uma prancha com início, meio e fim de cada plano (além da folha de quadros), para ver se a entrada, a permanência e a saída contam a ideia.
- **Cenas repetidas:** antes do render, comparar os quadros do vídeo novo com os vídeos já entregues; cenário + ângulo muito parecidos com outro vídeo são trocados (originalidade na produção em massa).
- **Mantidos como antes (decisão do usuário):** estrutura do roteiro do prompt mestre, final com "COMENTA AÍ" e narração no ritmo atual do Puck.

## Visual v2 (aprovado em 13/12/2026)
Metas medidas no canal de referência (estudo do repositório Animated-23D-Xavier, MIT) e implementadas no motor v2
(`engine.js`, `camera.js`, `main.js` do kit). Conferir sempre com `python3 tools/lookmatch.py frames` antes de entregar.

**Cor e luz**
- Brilho médio (fora da faixa da legenda) entre 0,36 e 0,54; saturação mediana 0,38–0,65; pretos levemente quentes, nunca azul-preto; branco até ~0,9.
- Presets de luz medidos em `LOOKS` (engine.js): `day` (céu #5e93d9 → horizonte #b8d0ec), `golden` (sol baixo de contraluz, horizonte pêssego, sombras violeta, nunca marrom), `night` (azul vivo, não quase preto), `interiorWarm`, `interiorNight`. Use `{ ...LOOKS.day, shadowSize: 12 }` nos LIGHTS da história.
- Nada de fundo preto vazio ("palco" escuro): todo plano tem cenário de verdade, com céu ou parede pintada.
- Cenários com cores saturadas e variadas (tijolo, creme, ocre, rosa, menta); prédios do kit tingidos com paleta (`color.lerp(cor, 0.55)`), nunca cinza puro.

**Personagens**
- Os cartões de personagem recebem a luz da cena: tom da luz, sombra suave do lado oposto ao sol e borda dourada no pôr do sol (automático para cartões de pessoa; `lit: false` desliga; `glow: true` faz o cartão brilhar e gerar bloom).
- Proporção já no padrão medido: cabeça levemente mais larga que alta (0,94), 3,5 cabeças de altura, corpo de feijão, pernas e braços finos de traço.
- Piscadas a cada 0,5–2,3 s com formato de 4 quadros (meio, fechado, fechado, meio): `blinkAt(f, seed)` de camera.js.
- Caminhada: passo de 9–12 quadros, balanço de 3–7% da altura, pé de apoio parado no chão (`walkCycle`). Gestos com preparo e exagero (`gest`), caindo 0–3 quadros antes da palavra.

**Contorno e profundidade**
- Contorno do cenário quase preto, ~5 px perto e ~3 px longe (em 1080), também nas dobras a partir de ~35°. Personagens nunca recebem o contorno do mundo.
- Desfoque de fundo em ~1/3 do vídeo (planos médios e fechados), no formato de lente real: cresce atrás do assunto e satura; objetos bem à frente do assunto também desfocam (primeiro plano em ~20% das cenas). Títulos e o plano do personagem ficam sempre nítidos.
- Névoa = cor do horizonte; brilho (bloom) só em lâmpada, lua, sol, fogo e telas (`glow()` no mundo, `glow: true` em cartões).

**Câmera**
- Quase sempre em movimento (~65% dos quadros): nas pausas, aproximação lenta e contínua (0,15–0,35% por quadro); nas palavras de impacto, ~0,6%/quadro por ~35 quadros.
- Movimentos simétricos e suaves de 18–40 quadros (`glide`), nunca solavancos de 3 quadros; inclinação de 4–8° nos momentos fortes.
- Troca de lugar de preferência como um voo contínuo (`via` em `shotCam`); corte seco só em salto grande de lugar ou tempo.
- Impacto: tremor de 7 quadros que troca de lado a cada quadro (`KICKS`). Nada de câmera na mão.
- Desfoque de movimento automático nos movimentos rápidos (obturador 0,35, máximo ~22 px); títulos presos à câmera nunca borram; nada de borrão através de um corte.

**Formato final**
- Render em 1080×1920 (`node render.mjs frames "0-N"`, sem `SCALE`). O 2K (`SCALE=1.3333`) e o antisserrilhado de 4 amostras foram revertidos em 13/12/2026: deixavam o render ~2,6× mais lento sem diferença visível no celular (o contorno já esconde o serrilhado). Só usar 2K se o usuário pedir.

## Títulos na tela (padrão obrigatório)
- **Quantidade:** além do título de abertura e do "COMENTA AÍ", só 2 ou 3 títulos no meio do vídeo, nos números ou palavras mais fortes. O resto fica por conta da legenda.
- Fonte Anton, caixa alta, **amarelo #ffd43b** com contorno escuro, todos do mesmo tamanho; a fonte diminui sozinha se o texto for largo demais.
- **Centralizados e presos à câmera** (não ao cenário), sempre na mesma altura (cerca de 17% do topo); uma segunda linha logo abaixo quando houver dois títulos juntos.
- Nunca cortados nem por cima de outro texto, rosto ou assunto; se colidir, move-se o elemento do cenário, não o título.
- Exceções: o número do gancho de abertura pode ser maior; texto que faz parte da cena (relógio, placar) pode ter outra cor, mas fica na mesma faixa.
- **"COMENTA AÍ" final:** cerca de 1,75x o tamanho dos títulos, no centro da tela (cerca de 44% do topo), acima do personagem, com pulso leve; o que estava na tela sai quando ele entra.
- Implementação: cartões de texto a 1 m da câmera ao longo do eixo de visão, com escala proporcional a tan(fov/2). Os títulos copiam a rotação da câmera (`face: true`); se só girassem no eixo vertical, ficariam achatados e menores quando a câmera olha para cima ou para baixo.

## Acabamento visual (padrão do motor)
- **Brilho (bloom) desligado por padrão:** ligado em todo o vídeo, deixa papel, telas e paredes claras com um brilho estranho e muda o visual aprovado dos vídeos anteriores. Liga só na cena que pede (fogo, magia, explosão) com `g.bloom = 0.35`; a compressão de realces só vale junto com o bloom.
- **Desfoque de fundo:** em cerca de um terço do vídeo (planos médios e fechados de personagem), o fundo fica levemente desfocado e o foco no personagem; planos abertos e de cenário ficam nítidos. Em cada cena, ativar com `st.dof = true` (foco automático na distância do ponto que a câmera olha). O desfoque tem que ser **sutil**: o fundo continua legível (dá para reconhecer lojas, placas, objetos), só perde um pouco de nitidez. Desfoque forte embaça a imagem e parece erro. Padrão do motor: mistura máxima de 50%, desfoque pequeno e transição longa com a distância; não aumentar sem pedido do usuário.
- **Primeiro plano:** em cerca de um terço das cenas, um objeto do cenário passa perto da câmera numa borda do quadro (galho, lanterna, quina de móvel), para dar profundidade, sem cobrir rosto, título ou legenda.
- O motor atualizado fica no projeto mais recente; todo vídeo novo copia o motor de lá (cópias em `claude/engine.js` e `claude/main.js` neste projeto).
- **Objetos 3D prontos (Kenney Nature Kit, CC0):** árvores, pedras, plantas, flores, troncos, cogumelos, barracas, cercas e pontes de verdade nos cenários, no lugar de formas simples. Carregados por `kit.js` (`loadKit` + `place`), com as cores convertidas para a paleta do canal e o mesmo sombreado e contorno do resto do mundo. Arquivos em `~/shorts/assets/kenney-nature/` (link `web/assets`); se a pasta sumir do espaço de trabalho, pedir ao usuário o `kenney_nature-kit.zip` de novo. Cópia do carregador em `claude/kit.js`.
- **Kenney Retro Fantasy Kit (CC0):** muralhas, torres, ameias, casas de madeira e pedra, telhados, barris, caixotes, docas. Peças com textura (pedra, tábuas, telhado) em `~/shorts/assets/kenney-retro/`; o `kit.js` mantém a textura com filtro suave e clareia um pouco (padrão 1,25) para não ficar escuro no sombreado do canal. Bom para vilas medievais, castelos e cidades muradas.
- Estruturas gigantes (muralha enorme, prédio colossal) não se montam empilhando peças modulares: o empilhado parece um prédio comum. Fazer um bloco grande com a textura do kit e usar as peças só no acabamento (ameias no topo, torres, portões).
- Árvores e plantas feitas de planos com recorte de textura ficam ruins no nosso estilo; usar as árvores 3D do Nature Kit em qualquer cenário.
- Texturas e modelos carregados de fora precisam terminar de carregar antes do primeiro quadro (carregamento com `await`); senão a superfície sai preta no render.
- **Kenney City Kit Commercial (CC0):** prédios comerciais e arranha-céus em `~/shorts/assets/kenney-city/` para qualquer rua ou cidade; escala ~5–7.
- **Kenney Furniture Kit (CC0):** mesa, cadeiras, estantes, livros, plantas, abajur, lixeira, tapete etc. em `~/shorts/assets/kenney-furn/` (os .glb ficam na pasta "GLTF format" do zip). Peças pequenas: escala ~2,2 para tamanho real; a origem fica num canto, então compensar a posição.
- **Kenney Castle Kit (CC0):** torres, muralhas, portões, bandeiras, máquinas de cerco em `~/shorts/assets/kenney-castle/`. Cores em tom areia; em escala gigante as peças ficam lisas demais, então usar como acabamento (bandeiras, portões, torres menores). Algumas peças correm no eixo z: conferir a orientação antes de enfileirar.
- **Biblioteca 2D v2 (gerada pelo usuário em 13/12/2026, substitui as anteriores):** em `~/shorts/assets/biblioteca-2d/` com `personagens/` (mangaká concentrado/frustrado/feliz, editor sério/apontando, garoto rival, garoto protagonista; ~1030 px de altura: bons em plano médio, evitar close de corpo inteiro), `expressoes/` (cabeça do mangaká: choque, riso, raiva, nervoso com suor, orgulho, tristeza) e `objetos/` (lâmpada, rascunhos amassados, carimbo RECUSADO, prancheta, lápis e borracha, revista genérica, troféu, yin-yang, balão de pensamento, setas vermelha/verde, explosão). Recortadas e sem halo. Entram pelo `sprites.js` (`loadSprites('./assets/biblioteca-2d/objetos/', [...])` + `sprite(nome, { h })`). Usar para objetos, adesivos, reações rápidas e figurantes; personagem principal que pisca, anda e fala continua desenhado em código, usando estas figuras como modelo de roupa e cor. Na v2 o protagonista tem cabelo loiro ondulado e o rival cabelo castanho, o que os afasta do Naruto e do Sasuke; a jaqueta laranja e a gola alta azul continuam lembrando, então evitar que os dois apareçam juntos em close como "os personagens da obra": usar como garotos genéricos ou como referência de cor.
- Kits com textura de paleta (City e Castle usam um "colormap"): carregar com `{ nearest: true, bright: 1.05 }`; filtro suave mistura as cores vizinhas da paleta.
- Cenários com natureza (lago, floresta, vila, campo) sempre usam o kit: chão com margem de grama sob as árvores (nada "plantado" na água), objetos grandes longe da câmera e pequenos perto.

## Mapa de zonas da tela (vale para todo vídeo)
Medido de cima para baixo, no quadro 1080x1920:
- **0–12%:** livre (barra do TikTok).
- **12–25%:** faixa dos títulos. Nenhum outro texto ou rosto aqui.
- **25–66%:** assunto principal, rostos e efeitos grandes. Um rosto nunca passa dos 66%, senão a legenda cobre a boca.
- **~44%:** "COMENTA AÍ" no final; nesse momento o rosto do personagem fica abaixo dele (entre 52% e 64%).
- **68–75%:** legendas palavra por palavra. Daqui para baixo, só corpo, chão e cenário.
- **Bordas laterais:** nada importante a menos de 5% da borda.
A câmera é sempre ajustada para respeitar essas zonas.

## Problemas recorrentes: causa e solução
Regras gerais. Cada item diz **o problema**, **por que ele acontece** e **como evitar**.

### 1. Texto cortado, colado na borda ou largo demais
- **Causa:** texto posicionado no cenário 3D muda de tamanho e lugar com a câmera; o quadro vertical é estreito; cartões de texto baixos cortam acentos; frases longas passam da largura.
- **Solução:** títulos presos à câmera, na faixa fixa de títulos; fonte que diminui sozinha quando o texto passa de ~87% da largura; cartões de texto com altura ≥ 1,6x a fonte; placas e textos do cenário sempre dentro da largura visível (meia-largura = d·tan(fov/2)·0,5625).

### 2. Texto sobre texto, sobre rosto ou sobre o assunto
- **Causa:** elementos posicionados um a um, sem reservar espaço na tela; títulos, placas, balões, legendas e personagens disputando a mesma faixa.
- **Solução:** seguir o mapa de zonas (abaixo); um texto por vez em cada faixa (um sai antes do outro entrar); elementos do cenário se movem para liberar o título, nunca o contrário; todo texto do cenário é feito como cartão, para a checagem automática enxergar; texto pequeno extra só entra se não tocar em nada.

### 3. Algo na frente do assunto, ou o assunto escondido
- **Causa:** profundidade escolhida sem olhar a linha de visão da câmera; objetos com orientação errada; trajetórias que cruzam o espaço do assunto ou do texto.
- **Solução:** assunto pelo menos 0,3 m à frente de qualquer objeto na direção da câmera; conferir para que lado cada objeto está virado; nada passa na frente de rosto ou de texto que está sendo lido; ícones e listas ficam em área livre, nunca em volta do corpo do personagem.

### 4. Elementos flutuando ou sem apoio
- **Causa:** a altura do objeto é ajustada à mão para caber no enquadramento.
- **Solução:** todo personagem e objeto tem apoio visível (chão, mesa, mão, pedestal) ou é claramente um efeito; para enquadrar, move-se a câmera, nunca o objeto.

### 4b. Objeto na mão que flutua ou atravessa móveis
- **Causa:** o objeto segurado (pasta, revista, folha) é um cartão separado posicionado perto da mão; com o balanço do personagem, a câmera e a perspectiva, ele descola da mão ou entra na mesa.
- **Solução:** objeto segurado é desenhado dentro do próprio cartão do personagem, preso no ponto da mão (`hold: 'folder' | 'mag' | 'sketch0'...`), e o personagem fica atrás da mesa com folga; nunca usar cartão solto para algo que está na mão.

### 4c. Personagem deitado afundando no chão
- **Causa:** o cartão gira em torno dos pés; deitado, metade do corpo fica abaixo do piso.
- **Solução:** ao deitar, subir o personagem na altura de meio corpo (≈ 0,12–0,2 m na escala usada) e manter a sombra no chão.

### 5. Elementos 2D atravessando 3D, ou câmera dentro de objetos
- **Causa:** personagens e adereços são planos que giram para a câmera e cortam o que está perto; o caminho da câmera passa por geometria.
- **Solução:** folga de 0,15 m entre cartão e superfície 3D; adereços presos a objetos 3D fazem parte do próprio objeto; câmera a 1,5 m ou mais de qualquer objeto durante todo o movimento.

### 6. Partes cortadas e assunto na borda
- **Causa:** o desenho passa da área do cartão; o assunto fica perto da borda do quadro.
- **Solução:** partes que saem do corpo (rabo, capa, armas, efeitos) cabem dentro do cartão; o assunto principal aparece inteiro, com 5% de margem; se não couber, afastar a câmera.
- **Pedaços soltos na borda:** grupos ao lado do foco da cena (multidão, adereços) não podem aparecer como cabeças ou cantos cortados na borda enquanto a câmera mostra outra coisa; posicionar o grupo fora do quadro e levar a câmera até ele, ou mostrar o grupo inteiro.

### 7. Pisca-pisca e tremor
- **Causa:** duas superfícies no mesmo plano alternam a cada quadro; luzes rápidas viram estrobo; tremor de câmera em cena calma parece defeito.
- **Solução:** nenhuma superfície coplanar (folga ≥ 0,02 m); mudanças de luz lentas e suaves; tremor só em impacto forte.
- **Sombras serrilhadas e piscando em cenários grandes com sol baixo (muralhas, casas, topo de muro):** o mapa de sombras não tem resolução para áreas enormes e gera listras que mudam a cada quadro. Nesses cenários, desligar a sombra do sol (`noShadow: true` na luz) e deixar só a sombra suave sob os personagens; em cenas pequenas a sombra continua.

- **Contornos tremulando em peças de kit vistas de perto:** alguns modelos prontos (ameias, grades) têm faces sobrepostas por dentro; o contorno preto calculado sobre elas muda a cada quadro e parece uma sombra tremendo. Peças que ficam perto da câmera por muito tempo (parapeito atrás do personagem) são refeitas com caixas simples; o kit fica para o fundo. Conferir com a diferença entre dois quadros seguidos: só o que se move de propósito pode aparecer.

### 8. Efeitos fracos ou "feios"
- **Causa:** efeito feito com uma forma geométrica simples (círculo, faixa, triângulos), parado e sem interação com a cena.
- **Solução:** todo efeito tem camadas (borda escura, meio, brilho claro), movimento próprio a cada quadro, partículas (faíscas, gotas, poeira), brilho em volta e reação do cenário (luz, cor, tremor leve); efeitos de criaturas têm volume, sombreado e detalhes na cabeça; efeitos que saem do personagem vão na diagonal e deixam o rosto livre, com folga de 0,3 m de qualquer personagem; aura é brilho suave, nunca forma sólida.

### 8b. Objeto-chave mal desenhado ou repetitivo
- **Causa:** o objeto que representa a obra (página de mangá, revista, carta) feito às pressas com traço tosco, e usado voando de um lado para o outro em várias cenas.
- **Solução:** o objeto central do vídeo recebe desenho caprichado (página com quadros, retícula, onomatopeia, personagem nosso bem resolvido) e aparece parado, firme na cena; movimento só quando conta algo (entrar na banca, sair da pasta), e no máximo uma vez.

### 8c. Ação genérica ou desenhos internos pobres
- **Causa:** reaproveitar uma pose pronta que não combina com o assunto (personagem digitando quando o tema é desenhar) e desenhos dentro de folhas, telas e quadros feitos com boneco de palito.
- **Solução:** o personagem faz a ação real do tema (animador com lápis na mesa de luz, cozinheiro mexendo a panela...). Tudo que aparece "desenhado" dentro da cena (página, tela de TV, quadro) usa personagem do nosso traço, com cor, fundo, linhas de movimento e detalhes; nunca boneco de palito. Tela que é o gancho ocupa boa parte do quadro, inteira, com animação rica antes de pausar.

### 8d. Dinheiro sem impacto
- **Causa:** moedinhas pequenas para representar valores grandes.
- **Solução:** valores grandes viram gráfico de crescimento (um lado disparando, outro parado) e sacos de dinheiro com cifrão; moedas só para "pingar" o pouco que sobra.

### 9. Cenas literais ou sem vida
- **Causa:** a ideia é mostrada como objeto solto (mãos soltas, ícone parado) em vez de uma ação.
- **Solução:** sempre que possível, o personagem faz a ação, com expressão e reação (suor, olhos fechados, susto), e os objetos respondem (acendem, se mexem, voam); ideias abstratas viram metáfora visual ou piada.

### 10. Detalhes que se leem errado
- **Causa:** detalhes pequenos desenhados sem conferência no tamanho real; objetos do mundo real que se movem de forma impossível.
- **Solução:** sem adereços ambíguos (mão vazia é melhor que objeto que não se lê); roupas coerentes com o papel do personagem; cada quadro de tirinha legível sozinho; objetos reais se movem como na vida real; elementos girando em conjunto são posicionados pelo ponto de giro (ex.: cruzamentos centralizados); texto no chão virado para a câmera; uma palavra só por placa.

### 11. Semelhança com personagens protegidos
- **Causa:** pedido de semelhança direta com personagens ou objetos famosos.
- **Solução:** cor parecida pode; silhueta, cabelo marcante, uniforme icônico, símbolos e objetos-assinatura não; elementos da obra (armas, flores, símbolos, revistas, prêmios) sempre desenhados por nós.

### 12. Áudio
- **Trilha com cortes ou buracos.** Causa: uma camada termina antes da próxima começar (silêncio curto a cada compasso), troca de faixa no meio, cortes sem fade. Solução: uma música contínua em andamento fixo, com camadas que se sobrepõem; fade ≥ 20 ms em todo som; a trilha nunca fica abaixo de −35 dB antes do fade final.
- **Transições bruscas.** Causa: volume da música mudando em menos de 1 s, batidas secas nas viradas, whooshes altos. Solução: toda mudança de volume da trilha com rampa ≥ 1,5 s (inclusive a volta depois de uma pausa, que costuma ficar curta demais); quedas até ~35% no máximo; viradas com som suave (drone) em vez de pancada. Nada de whoosh de ruído chiado ("fráá") nas transições: o usuário acha estranho; usar um swell suave e tonal (notas quentes com um sopro abafado), baixo. O mesmo vale para vento e ambiente de ruído contínuo (vento no alto do muro, multidão): ou bem baixo e abafado, ou nenhum.
- **Trechos da narração mais altos que o resto.** Causa: a própria gravação varia e o limitador achata. Solução: ajuste suave só de volume no trecho, com curva de entrada e saída (~0,3 s), nunca degrau liga/desliga, sem mexer no tempo.
- **Efeito sonoro adiantado em relação à animação.** Causa: sons espaçados por igual enquanto a animação acelera ou desacelera (curva suave), sons marcados no primeiro quadro do plano sem contar a transição de entrada, e som de impacto antes do movimento chegar ao ponto. Solução: calcular o quadro de cada som pela mesma curva da animação (um som quando cada peça aparece), começar depois da transição (~8 quadros) e pôr o impacto no quadro em que o movimento chega.
- **Final esquisito.** Causa: som agudo (sino) no "COMENTA AÍ" e música apagando num tempo diferente da imagem. Solução: no final só um toque grave e suave, e trilha e efeitos apagam junto com o fade da imagem.
- **Legenda ou imagem fora do tempo da fala.** Causa: o alinhamento automático erra em trechos rápidos ou com várias frases num só bloco de voz. Solução: conferir esses trechos pelas pausas reais da voz e mover legendas, textos e efeitos sonoros junto.
- **Início acelerado.** Só se o usuário pedir: desacelerar o trecho e reajustar imagem e legendas.
- **Trilha acelerada demais.** Causa: andamento alto (acima de ~110 BPM) somado a uma narração já rápida deixa o vídeo cansativo. Solução: trilha por volta de 96 BPM, com poucas notas por compasso; acelerar só se o tema pedir e o usuário aprovar.

### 12b. Ritmo acelerado demais na imagem
- **Causa:** cortes secos a cada 3–4 s, flash branco em quase todo corte, tremores de câmera, elementos que surgem rápido demais, fundo de raios girando rápido e movimentos de câmera curtos e fortes.
- **Solução:** transição suave de cerca de 0,25 s nos cortes (dissolve); flash só na virada principal; tremor só em impacto forte; elementos entram em ~0,5 s; fundos animados giram devagar; movimentos de câmera longos e suaves.

### 13. Capas
- **Causa:** o quadro tirado do vídeo tem títulos do vídeo ou o assunto na parte de cima, onde entra o texto da capa.
- **Solução:** fundo da capa renderizado à parte, sem títulos do vídeo e com a câmera reposicionada para o assunto ficar na metade de baixo (`NOHUD=1` e `CAMOVR` no render); a principal é sempre a mais chamativa (etiqueta vermelha + palavra de impacto em amarelo).

### 14. Objeto 3D atravessando parede, móvel ou chão, ou flutuando
- **Causa:** modelos prontos (Kenney e outros) têm a origem num canto ou num ponto qualquer, não no centro nem na base; a posição é chutada pelo número e não pelo tamanho real; objetos colocados sobre móveis, pistas ou calçadas sem medir a altura da superfície (tampo, assento, asfalto).
- **Solução:** posicionar todo modelo pela caixa medida (`fit(nome, cx, y, cz, escala, giro)` no world.js: centraliza pela caixa e apoia a base na altura pedida) e conferir com `node tools/bbox.mjs`, que lista a caixa de cada peça: nada passa da parede, nada se sobrepõe, nada fica no ar. Objeto sobre superfície usa a altura medida dela (tampo da mesa, assento, pista de 8 cm da estrada da Kenney); se a caixa inteira engana (gaveta, encosto), medir só os vértices da parte de cima. Adereços montados com caixas são uma peça organizada (base no chão, partes alinhadas), longe de outros móveis e fora do tapete.

### 15. Personagem 2D dentro de móvel ou sem apoio na pose
- **Causa:** o cartão do personagem é um plano; quando ele senta, deita ou fica ao lado de um móvel, o plano corta o móvel. Personagens gigantes (monstros, robôs) colocados sem medir o piso ficam acima do chão.
- **Solução:** sentado = cartão na frente do assento, com os pés no chão; nunca dentro do sofá ou da cadeira. Se o móvel continuar atrapalhando, trocar a cena por uma pose em pé (mais robusta). Gigantes têm os pés no nível medido do piso e sombra no chão. Objeto que o personagem usa (lâmpada de ideia, revista, pasta) é desenhado no próprio cartão, preso na mão, perto do rosto.

### 16. Anatomia quebrada em poses de ação (perfil, exercício, corrida, luta, deitado)
- **Causa:** juntas posicionadas à mão, quadro a quadro; cabeça encostada ou afundada no tronco; braços e pernas mudando de tamanho ao longo do ciclo; joelho ou cotovelo dobrando para o lado errado (direção do cálculo de junta trocada); braço e perna do mesmo lado indo juntos; poses deitadas com partes soltas; cabelo desenhado como forma fixa que não acompanha a cabeça.
- **Solução:** braços e pernas com comprimento fixo e junta calculada (`ik`), com regras de direção: joelho para a frente, cotovelo da corrida com o antebraço para a frente, braço oposto à perna. Cabeça em cima do tronco, com a distância do pescoço. Cabelo como uma "touca" que segue o crânio. Antes do render, rodar `node tools/pose_check.mjs` (aponta cabeça afundada, membro esticando ou encolhendo, junta invertida, pé fora do chão ou atravessando, mão dentro da cabeça) e olhar a prancha de poses (`web/cardtest.html` + `tools/cardshot.mjs`). Todo boneco novo registra as juntas em `EXJ` para entrar na checagem. Preferir poses em pé para reações; deitado só quando a fala exigir. Braço perto da cabeça (mãos atrás da nuca) funde com o pescoço: usar outra posição de braço.

### 17. Correção que estraga o que já estava aprovado (regressão)
- **Causa:** ao corrigir um item, outros que não foram citados são mexidos junto (geometria compartilhada, ajuste de câmera, regra automática "consertando" algo aprovado); pedido de "mudar a cor" tratado como troca de peça; refazer do zero o que o usuário pediu para manter.
- **Solução:** mudar só o que foi pedido. Depois de cada correção, olhar de novo as cenas já aprovadas que usam o mesmo código (folha de quadros de antes e depois). "Só a cor" muda só a cor; estrutura, peças e detalhes (faixas, botões, casaco) continuam. Quando uma checagem automática pedir mudança em algo aprovado, afrouxar a checagem, não o desenho. Quando o usuário pedir "como estava na versão X", copiar a geometria e a câmera daquela versão (guardar sempre o código das versões entregues).

### 18. Movimento grande atravessando o cenário (arremessos, voos, quedas)
- **Causa:** trajetória calculada sem olhar o que está no caminho; o objeto voa para dentro de prédios, paredes ou do chão.
- **Solução:** a trajetória passa por um corredor livre (rua até o horizonte, céu aberto); a câmera vira para acompanhar e o objeto some ao longe (com um brilho, se couber). O personagem atingido reage no lugar por alguns quadros antes de sair (o impacto precisa ser visto).

### 19. Sinais e efeitos desalinhados do personagem ("?", "!", balões, suor, estrelas)
- **Causa:** posição chutada; o desenho do personagem não fica exatamente no centro do cartão; altura diferente a cada cena; sinal saindo da tela.
- **Solução:** "?" e "!" centrados logo acima da cabeça (topo da cabeça medido na imagem, com a mesma correção de centro em todo o vídeo); balão de pensamento com o símbolo no centro da nuvem principal, logo acima da cabeça, fora da faixa de títulos; suor e estrelas encostados na cabeça; nada cortado na borda.

### 20. Assunto cortado no enquadramento em poses largas ou em movimento
- **Causa:** a câmera é ajustada para o personagem em pé; poses deitadas, abdominais, flexões e personagens entrando de lado são mais largas; câmeras que deslizam mostram cortes só no início ou no fim do plano.
- **Solução:** medir a largura da pose e afastar a câmera até caber (meia-largura visível = d·tan(fov/2)·0,5625); olhar início, meio e fim de cada plano (prévia por plano), não só o meio; o `qa_layout.mjs` aponta `LADO` e `BORDA`. Em close, pode cortar o corpo, nunca a cabeça.

### 21. Elementos da história que não se leem
- **Causa:** versões de um desenho que mudam detalhes pequenos demais; etiquetas e textos sobrando; objetos temáticos reduzidos a texto; roupa temática igual demais ou diferente demais do pedido.
- **Solução:** cada versão muda algo visível de longe (cabelo comprido x curto, idade, roupa) e o detalhe citado na fala aparece com clareza; etiqueta só quando conta algo; objeto temático com detalhes do tema (ninja: kunai, fumaça, selo); quadro de cavalete é cartão plano à frente do suporte; pilhas de livros em 3D, crescendo uma peça por vez dentro do tampo. Personagem temático pode ter cabelo de arquétipo e cores próximas da obra quando o usuário pedir (ninguém é nomeado), mas sem símbolo ou acessório-assinatura. Roupa a partir de foto de referência copia corte e cores. Em roupa escura, detalhes (botões, faixas) usam cor clara para aparecer.

### 22. Gestos e interações que soam estranhos
- **Causa:** gestos genéricos ou forçados (dedo apontado para a lente, insistência mostrada com objeto solto).
- **Solução:** interação com o espectador com gestos naturais (acenar, mão levantada, sorriso olhando a câmera); bronca com cara séria, punho balançando, balão de grito curto e marca de raiva, abaixo da faixa de títulos.

### 23. Etapas de acabamento rodando sobre quadros errados
- **Causa:** a transição (dissolve) e a montagem rodaram antes do render terminar (espera por tempo, não pelo fim do processo); em re-render parcial, a transição usou os backups antigos (`frames/_orig`) e trouxe de volta a imagem velha.
- **Solução:** esperar a linha `DONE` do render e conferir que o número de quadros é N antes de `dissolve.py` e `finish.sh`. Em re-render parcial, apagar os backups `_orig` dos quadros re-renderizados antes do dissolve.

### 24. Mudança grande de estilo ou de tecnologia sem amostra aprovada
- **Causa:** apostar numa troca grande (personagem 3D, narração expressiva, 2K, kit novo) direto no vídeo, ou usar código de terceiros sem ver a licença.
- **Solução:** testar num trecho de ~10 s, comparar com a referência e só adotar depois da aprovação; se não aprovar, voltar ao padrão sem mexer no resto. Antes de usar código ou modelo de terceiros, ler a licença: o canal é monetizado, então só serve MIT, CC0 ou equivalente (ex.: OpenPose descartado por ser só para pesquisa não comercial).

### 25. Narração: pronúncia errada e regravação
- **Causa:** o TTS lê nomes estrangeiros pela grafia ("saSSUKE"); narração regravada depois do vídeo pronto muda o tempo de tudo.
- **Solução:** no texto para o TTS, escrever o nome como se fala ("Sáske"), mantendo a grafia certa na legenda. Regravação: não refazer o plano; rodar `timing.py` na voz nova, montar `work/remap.json` (início e fim de cada frase nas duas vozes) e fazer a história e os efeitos lerem o tempo por essa tabela (`toPlan`, `fr()`); recalcular os cortes do dissolve e completar a voz com silêncio até a duração do vídeo antes da mixagem.

### 26. Abertura e trechos que o usuário pede para manter
- **Causa:** a regra geral (ex.: "nada de fundo escuro", "abertura com título") é aplicada por cima de uma decisão do usuário.
- **Solução:** pedido explícito do usuário vale mais que a regra geral: refazer igual ao aprovado (mesma composição, câmera e texto) e anotar a exceção.

### 27. Mascote, criatura ou objeto que imita algo conhecido sem copiar
- **Causa:** o roteiro cita um personagem pelo nome, mas o desenho genérico não lembra a obra (o público não liga a cena à fala), ou o desenho fica perto demais do original.
- **Solução:** cores fiéis à obra, forma própria (silhueta, rosto e acessórios nossos); acessório icônico só com as cores e sem logo/símbolo. A base do desenho coincide com a base do cartão e o apoio faz parte do corpo (sem pezinhos soltos colados embaixo); conferir a criatura sozinha numa prancha antes do render, em pé no chão, numa mesa e num degrau.

### 28. Texto e figuras desalinhados dentro de balões e cartões
- **Causa:** o conteúdo do cartão (título, figuras) é posicionado pelo canto, sem considerar a forma irregular do balão; o balão é posicionado pela base no cenário sem olhar o quadro.
- **Solução:** dentro do cartão, título e figuras centralizados na área útil do balão, com pelo menos 10% de margem da borda; no cenário, o balão fica centralizado no quadro, logo acima de quem pensa e abaixo da faixa dos títulos (até ~25% do topo); conferir o cartão isolado numa prancha.

### 29. Quadro parado no fim de um movimento de câmera
- **Causa:** a câmera termina um deslize longo sem aproximação lenta depois (push 0) numa cena sem personagem se mexendo; o verificador acusa quadro congelado.
- **Solução:** todo movimento de câmera termina com aproximação lenta (push 0,0015–0,003) até o fim do plano; cenas só com objetos precisam de algum movimento próprio (brilho, partícula, balanço).

### 30. Estudantes sem uniforme escolar
- **Causa:** crianças e jovens em cena de escola desenhados com roupa genérica (camisa branca), que não lembra o colégio dos animes.
- **Solução:** só quando os figurantes forem estudantes: uniforme escolar japonês preto (botões dourados nos meninos, lenço vermelho nas meninas). Os outros figurantes seguem com roupas variadas, como antes.

### 31. Personagem feminina que parece homem
- **Causa:** o boneco base (corpo de feijão, cabelo curto, calça) é igual para todo mundo; sem sinais claros, a personagem feminina parece masculina.
- **Solução:** personagem feminina com pelo menos dois sinais visíveis de longe: cabelo comprido ou rabo de cavalo (`longHair`, `ponytail`, `hairTie`) e saia com blusa (`skirt`, pernas no tom da pele com `legCol`). Conferir numa prancha de personagens antes do render; o vestido inteiriço (`dress`) vira um saco e não serve.

### 32. Cartão que não mostra o estado novo (carimbo, texto, troca de imagem)
- **Causa:** o motor reaproveita o desenho de um cartão quando a chave é a mesma; arredondar o progresso (ex.: `Math.round(t * 12)`) faz o quadro quase final e o final terem a mesma chave, e o estado novo (carimbo, número) nunca é desenhado.
- **Solução:** a chave do cartão inclui todo estado que muda o desenho (ex.: `+ (t >= 1 ? 's' : '')`); conferir o último quadro de cada animação de cartão.

### 33. Elemento explicativo flutuando por cima de outros objetos
- **Causa:** cartões de explicação (contas, listas, "3 historinhas") colocados soltos no meio da cena, cruzando torres, móveis e TVs.
- **Solução:** colocar a explicação numa superfície livre (parede, quadro, mesa vazia), centralizada, e levar a câmera até ela; nada atrás ou na frente do cartão no enquadramento.

### 34. Efeito "incompleto" desenhado pela metade
- **Causa:** para mostrar que uma técnica ou objeto não ficou pronto, a imagem foi cortada ao meio (meia esfera, meio objeto), o que parece erro de render.
- **Solução:** mostrar a falha em movimento: o efeito se forma, treme e se desfaz (faíscas, fumaça, perde o brilho). Para "nunca terminado", mostrar a peça inteira com o que faltou apagado ao redor.

### 35. Mão de close feia ou desalinhada com o braço
- **Causa:** mão desenhada à mão livre com dedos de formato errado; pulso fora do centro do punho da manga.
- **Solução:** usar o traço dos modelos de mão do canal (palma arredondada, quatro dedos com comprimentos reais, polegar ao lado, contorno grosso) e encaixar o pulso exatamente no centro do punho; conferir a junção em close antes do render.

### 36. Objeto "segurado" com a mão por dentro
- **Causa:** o objeto foi desenhado centrado no ponto da mão, então a mão aparece dentro do balão, da bola ou da esfera.
- **Solução:** a mão fica por baixo, aberta e virada para cima, e o objeto apoiado em cima dela (a base do objeto toca a palma).

### 37. Ação a dois explicada com braços longos e confusos
- **Causa:** dois personagens de corpo inteiro tentando segurar a mesma coisa; os braços cruzam e não se entende quem faz o quê.
- **Solução:** cortar para um close das mãos com a ação dividida (ex.: uma mão gira por baixo, duas mãos seguram pelos lados) e rótulos curtos na tela ("GIRA", "SEGURA").

### 38. Braço fino de traço em personagem de corpo inteiro
- **Causa:** braço desenhado como linha fina; cruza o corpo e parece um fio.
- **Solução:** braço de manga grossa na cor da roupa, punho de outra cor e mão redonda (como no modelo de braços do canal), nos dois braços (`sleeve: true` e `cuff` na roupa do personagem).

### 39. Personagem que "explica" apontando para a câmera
- **Causa:** pose de apontar para frente, que fica estranha e não mostra o assunto.
- **Solução:** o personagem fica ao lado de um quadro com o assunto desenhado e aponta com uma vareta; o carimbo ou o destaque cai no quadro.

### 40. Projétil que contorna ou atravessa o cenário
- **Causa:** objeto arremessado com trajetória que passa por trás de morro ou árvore, ou explosão escondida atrás do relevo.
- **Solução:** escolher um caminho livre: ou o objeto bate visivelmente num obstáculo, ou vai para uma área aberta à frente do relevo e explode ali, com a explosão inteira à vista (câmera alta sobre as árvores).

### 41. Narração acelerada e imagem fora do tempo
- **Causa:** voz gerada em ritmo acelerado e eventos posicionados por estimativa dentro das frases.
- **Solução:** instrução de voz com "ritmo médio e bem claro, sem pressa"; marcar o início de cada frase pelas pausas reais do áudio e posicionar cada troca de cena no início da frase e cada efeito na palavra; voz 0,1 s depois da imagem. Se o áudio for trocado, realinhar frase por frase (não esticar tudo igual).

### 42. Final que corta logo depois do "Comenta aí"
- **Causa:** o vídeo termina junto com a última palavra; o público não tem tempo de pensar na resposta.
- **Solução:** segurar 2,5–3 s depois do "Comenta aí", com a imagem final animada e a trilha seguindo, e só então escurecer.

### 43. Setas de explicação fora do centro e com cores misturadas
- **Causa:** setas de giro desenhadas acima do ponto da ação e cada uma de uma cor sem significado.
- **Solução:** centralizar as setas no ponto onde a ação acontece (ex.: no centro da palma, onde a esfera se forma) e usar a cor do efeito em tons da mesma família.

## Conferência (obrigatória antes de cada entrega)
1. **Checagem automática de layout:** `node qa_layout.mjs 3` dentro do projeto (script em `~/shorts/qa_layout.mjs`; cópia em `claude/qa_layout.mjs`). Aponta `CORTE` (texto saindo do quadro), `TEXTO` (textos sobrepostos), `TEXTxPERS` (texto sobre personagem), `BORDA` (assunto cortado na borda) e `FLUTUA` (personagem sem apoio). Tudo é corrigido ou justificado antes do render final.
2. **Folha de quadros** a cada 1,5 s (e a cada 0,5 s nos movimentos rápidos de câmera), conferindo os grupos 3, 5, 8, 9 e 10 e o mapa de zonas.
3. **Efeitos em tamanho grande:** cada efeito principal é olhado de perto; se parecer forma geométrica, refazer antes do render.
4. **Pisca-pisca:** diferença entre quadros consecutivos nas cenas paradas (pico isolado = superfícies coplanares).
5. **Áudio:** trilha sem buracos (nunca abaixo de −35 dB antes do fade), mudanças de volume com rampa ≥ 1 s, música a −6 dB da voz, volume final em torno de −14 LUFS.
6. **Arquivo final:** sem quadros congelados ou pretos; render terminado (`DONE`, N quadros) antes do dissolve e da montagem (grupo 23).
6b. **Modelos e poses:** `node tools/bbox.mjs` (grupo 14) e `node tools/pose_check.mjs` (grupo 16).
6c. **Regressão:** depois de cada correção, folha de quadros das cenas já aprovadas que usam o mesmo código (grupo 17).
6d. **Formato de entrega:** render em 1080×1920, sem `SCALE` (ver Formato final); se algum render sair em 2K por engano, reduzir para 1080×1920 no acabamento. Arquivo final sem quadro congelado (grupo 29).
7. **Rodadas de melhoria (2 a 3, antes do render completo):** medir com `tools/lookmatch.py` no tamanho final, corrigir só a maior diferença, registrar em `work/RODADAS.md` (antes/depois e o que não funcionou) e repetir até as metas fecharem ou a diferença restante não ter solução em código.
8. **Revisão independente:** antes de entregar, um agente separado (que não fez o vídeo) recebe a folha de quadros e este documento e aponta o que fere as regras; os pontos válidos são corrigidos antes da entrega.

## Legendas
- Sempre presentes, de 1 a 2 palavras por vez, em fonte Poppins Bold branca com contorno escuro, **menores e mais discretas** que no padrão anterior (cerca de 70% do tamanho antigo), para não competir com a imagem.
- Cada bloco entra com um leve "pop"; sem destaque amarelo na palavra (legenda toda branca).
- Números aparecem em algarismos (685, 1997, 220 MILHÕES); nomes não se partem ("VAZIO ROXO", "DEMON SLAYER").
- Posição um pouco abaixo do meio da tela, longe dos botões do TikTok.

## Áudio
- Trilha sintetizada (sem direitos autorais) em 50% do volume da voz (−6 dB); efeitos nesse nível ou abaixo.
- **Espaço para a voz:** a trilha passa por um corte suave nas frequências da fala (cerca de 300 Hz a 3,4 kHz) e evita mais de ~4 ataques por segundo, para a narração ficar clara sem mudar o nível de −6 dB.
- **Efeitos variados:** cada repetição do mesmo efeito sai um pouco diferente (tom, duração, timbre), nunca o mesmo som copiado.
- Transições de trilha com fade cruzado de cerca de 1 s; nada começa ou termina seco.
- Efeitos com entrada e saída suaves, sem estalos; as batidas fortes ficam contidas.
- A trilha some aos poucos no final; o volume final fica em torno de −14 LUFS.

## Pacote de publicação
1. **Capa** em duas opções (principal + alternativa), 1080x1920:
   - Fundo: um quadro forte do próprio vídeo, com o topo livre para o texto (sem título do vídeo aparecendo no fundo).
   - Padrão da principal: etiqueta vermelha (ex.: "HISTÓRIA REAL", "MISTÉRIO REAL") + título curto com a palavra de impacto em amarelo, bem maior e levemente inclinada.
   - Título em Anton, caixa alta, branco com contorno escuro grosso e sombra; até 5 palavras.
2. **Capa, legenda e hashtags** numa linha, neste modelo:
   `Capa: O EPISÓDIO QUE FOI BANIDO · Legenda: 685 crianças no hospital por causa de um único episódio de anime. Você já conhecia essa história? 👇 · Hashtags: #anime #pokemon #porygon #otaku #curiosidadesanime`
   - Mais duas opções curtas de capa para teste.

## Comando "finalizar" e pastas
Quando o usuário disser **finalizar**, gerar capas, legenda e hashtags e salvar:

- **OneDrive** (`C:\Users\Luiz Felipe\OneDrive\Animezorde`): **tudo**, quando o computador estiver conectado. Se não estiver, o usuário sobe por conta própria.
- **Google Drive** (`ANIMEZORDE › Vídeos Animados`): **tudo menos o vídeo**.

| Pasta | Arquivo |
|---|---|
| `Vídeos` (só OneDrive) | `<Título>.mp4` (só a versão final) |
| `Áudios` | `Áudio - <Título>.wav` (a narração que o usuário enviou, na extensão original) |
| `Capas` | `Capa principal - <Título>.png` e `Capa alternativa - <Título>.png` |
| `Hashtags e Títulos` | `Hashtags e Títulos - <Título>.txt` (linha Capa · Legenda · Hashtags + opções extras de capa) |

- `<Título>` = título do vídeo como o usuário escreve, com acentos (ex.: `O Goku não nasceu no Japão`).
- Google Drive: o conector aceita no máximo cerca de 7 MB por arquivo e não aceita referências de arquivos em /tmp (usar o diretório de trabalho).
- Antes de salvar, listar as pastas: se o arquivo já existir, não duplicar; nunca sobrescrever sem pedir.
- Terminar com um resumo curto do que foi salvo e onde.
