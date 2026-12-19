# Galeria do "não"

Cenas recusadas pelo usuário, com o motivo e a regra que nasceu delas. Antes de cada vídeo, passe os olhos por
aqui: imagem ensina mais rápido que texto. Cada caso aponta a família de erro do padrão de qualidade
(`docs/02-padrao-de-qualidade.md`, Parte 3).

Os quadros são do vídeo arquivado do Kamehameha, re-renderizados **sem** a biblioteca de imagens do usuário (mãos
e braços), que não vai para o GitHub.

## Com imagem
| Caso | Família | O que deu errado | Regra |
|---|---|---|---|
| [01 Golpe numa mão só](01-golpe-numa-mao-so.jpg) | C | A energia saiu da palma de uma mão só; a fala e a obra usam as duas. | A pose é a da ação real; se o motor não tiver, criar e aprovar antes. |
| [02 Lutador de feijão](02-lutador-de-feijao.jpg) | D | Pernas de palito, alças de soldado (`belt`) no lugar de quimono, barba em cone cobrindo a boca. | Corpo e roupa por papel; faixa na cintura = `sash`; rosto livre; folha de personagens aprovada. |
| [03 Castelo some](03-castelo-some.jpg) | E | "O castelo vai junto": o castelo some de um quadro para o outro. | A ação da fala acontece na tela, na palavra; destruição em peças, com queda e poeira. |
| [04 Explosão no canto](04-explosao-no-canto.jpg) | E, F | "Explode o carro": carro pequeno na borda, ainda inteiro na palavra. | A ação principal ocupa o quadro e cai no quadro da palavra. |
| [05 Frase sem ação](05-frase-sem-acao.jpg) | E | "Não gostava de batizar os golpes" com uma folha em branco. | Cada frase tem ação própria na tabela frase × ação. |
| [06 Cotovelo invertido](06-cotovelo-invertido.jpg) | C | Na carga do golpe de duas mãos, os cotovelos dobravam para a frente (o braço de perfil andando também, no balanço para trás). | O cotovelo dobra sempre para trás (de perfil, a ponta fica atrás e embaixo da linha ombro–mão); o joelho, para a frente. `pose_check` confere toda pose. |

## Sem imagem (correções do Rasengan, já resolvidas no vídeo final)
| Caso | Família | O que deu errado | Regra |
|---|---|---|---|
| Esfera pela metade | F | Para mostrar "incompleto", a esfera foi cortada ao meio e parecia erro de render. | Falha em movimento: forma, treme e se desfaz. |
| Mão dentro do objeto | B | A mão aparecia dentro do balão e da esfera. | O objeto fica apoiado sobre a palma aberta (`HOLD.x.palm`). |
| Braço fino de traço | C | O braço parecia um fio cruzando o corpo. | Manga grossa com punho (`sleeve`, `cuff`). |
| Setas de cores misturadas | F | Setas fora do centro da palma, cada uma de uma cor. | Centradas no ponto da ação, em tons da cor do efeito. |
| Arremesso atrás da montanha | B | O projétil contornava o relevo e a explosão ficava escondida. | Caminho livre e explosão inteira à vista. |
| Final cortado | E | O vídeo acabava junto com o "Comenta aí". | Segurar 2,5 a 3 s com a imagem animada. |
| Narração acelerada | H | A voz em "ritmo acelerado" ficou rápida demais para a imagem. | Instrução de voz em ritmo médio. |

## Roteiro (o erro que mais voltou)
Passagens secas entre parágrafos, em três roteiros seguidos: gancho → 2º parágrafo, entrada de uma explicação,
entrada de um personagem ou de uma informação nova sem ponte (família H). O `tools/script_check.py` lista cada
junção para leitura, e o `roteiro.md` tem exemplos de "seco" e "com ponte".

## Como acrescentar um caso
Quando o usuário recusar uma cena:
1. Renderize o quadro sem a pasta `web/sprites/`.
2. Gere a imagem com o mesmo formato: quadro, família, o que deu errado e regra.
3. Acrescente a linha aqui e a regra na família certa do padrão.
