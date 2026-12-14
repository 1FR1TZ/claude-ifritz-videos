# Análise quadro a quadro: Ricks Clips (13/12/2026)

Vídeos: "The Job Nobody Wants in Japan" (1.815 quadros, 60,5 s) e "Why Sailors Carried Storm Oil" (1.937 quadros, 64,6 s).
Método: todos os 3.752 quadros medidos por código (corte, movimento de câmera por fluxo óptico, zoom, rotação, brilho,
saturação, contorno) e vistos em 33 folhas com todos os quadros numerados, mais closes em tamanho real nos pontos-chave.

## Descoberta principal: os personagens são 3D com acabamento 2D
- Cabeça = esfera branca (ou de pele) com contorno; rosto (olhos, boca, sobrancelhas, bigode, óculos) é um desenho
  aplicado na frente da esfera. Quando a câmera gira, o rosto escorrega para o lado (vista 3/4) e, de costas, some.
- Corpo = cápsula/feijão com sombreado suave de 2 a 3 tons (por isso parece "cilindro"); detalhes de roupa (botões,
  gravata, avental, crachá) pintados na cápsula.
- Braços e pernas = tubos pretos finos (parecem traço), mãos e pés em bolinha/bota.
- Cabelo, chapéus (chef com listras, tricórnio, bandana) e acessórios = objetos 3D com contorno que giram junto.
- O corpo inclina e dobra (andar curvado, espiar pela porta), a cabeça inclina; vistos de lado, de 3/4 e de costas.
- Boca muda de forma o tempo todo quando o personagem fala (vários formatos por segundo).

## Câmera
- Quase sempre em movimento: só 0,3% dos quadros iguais ao anterior; maior parada = 3 quadros.
- Aproximação contínua em ~55% dos quadros (Japan 57%, Storm 51%), afastamento em ~20%.
- Inclinação (roll) presente em 23% (Japan) a 41% (Storm) dos quadros.
- 16–18 cortes por minuto, mas os planos são longos e cheios de movimento (até 11 s e 17 s sem corte);
  os cortes são quase todos fusões de 5–8 quadros.
- Lente aberta, câmera colada nos objetos, ângulos de cima e de baixo, voo em volta dos personagens.
- Transições "por dentro" de objetos: câmera entra no celular, na janela do prédio, na escotilha, e a próxima cena
  aparece dali.

## Luz e cor
- Japan: claro e limpo (brilho 0,55, saturação 0,37); Storm: escuro e saturado (brilho 0,38, saturação 0,65).
- Noite azul forte com luz quente localizada (lâmpada, janela acesa, feixes de luz), poças de luz no chão.
- Desfoque forte de fundo/primeiro plano nos closes.

## Objetos e efeitos
- Tudo que o personagem segura é 3D (caixa de presente que abre, celular, panela, xícara).
- Líquidos 3D (óleo escorrendo, respingos, anéis na água), mar e ondas 3D enormes, papéis voando do calendário.
- Explosão e fumaça em estilo cartoon (nuvens chapadas com contorno).

## O que muda no nosso motor (v3)
1. Personagens 3D toon: cabeça esfera + rosto desenhado aplicado + corpo cápsula com sombreado + braços/pernas tubo
   + cabelo/chapéu 3D com contorno; inclinação de corpo e cabeça; boca falando.
2. Câmera do Rick: lente 70–85°, colada, aproximação constante, roll frequente, órbita em volta, planos longos.
3. Transições por fusão de 5–8 quadros e voo para dentro de objetos.
4. Objetos de mão em 3D; líquidos e partículas 3D; fumaça/explosão cartoon.
5. Luz: chave quente forte + ambiente azul, feixes de luz, poças de luz, desfoque forte nos closes.
