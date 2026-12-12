# Entrega: comando "finalizar"

Quando o usuário disser **finalizar**:

## 1. Capas (1080×1920, duas opções)
- Fundo renderizado à parte, sem títulos do vídeo e com o assunto na metade de baixo:
  `NOHUD=1 CAMOVR='{"pos":[...],"look":[...],"fov":44}' node render.mjs final/bg "<quadro>"`.
- `tools/cover_lib.py`: `cover(fundo, saída, [("TEXTO", "white"), ("IMPACTO", "impact")], "ETIQUETA")`.
- **Principal** (sempre a mais chamativa): etiqueta vermelha ("HISTÓRIA REAL", "BASTIDORES", "MISTÉRIO REAL") +
  título curto em Anton com a palavra de impacto amarela, maior e levemente inclinada; até 5 palavras.
  Um carimbo ("RECUSADO", "PROIBIDO") pode entrar quando o tema pede.
- **Alternativa**: outro ângulo do mesmo tema (número forte, comparação).

## 2. Texto do post (`Hashtags e Títulos - <Título>.txt`)
```
Capa: SEU ANIME PAGA CENTAVOS · Legenda: A indústria do anime faturou mais de US$ 28 bilhões… e quem desenha ganha o preço de uma coxinha por folha. Você sabia? 👇 · Hashtags: #anime #animação #otaku #curiosidadesanime #bastidoresanime #animezorde

Outras opções de capa:
- 1 DESENHO = 1 COXINHA
- QUEM DESENHA FICA SEM NADA
```
3 a 6 hashtags, misturando amplas e de nicho.

## 3. Pastas
| Pasta | Arquivo | OneDrive | Google Drive |
|---|---|---|---|
| `Vídeos` | `<Título>.mp4` (só a final) | sim | não |
| `Áudios` | `Áudio - <Título>.wav` (a narração enviada) | sim | sim |
| `Capas` | `Capa principal - <Título>.png`, `Capa alternativa - <Título>.png` | sim | sim |
| `Hashtags e Títulos` | `Hashtags e Títulos - <Título>.txt` | sim | sim |

- `<Título>` exatamente como o usuário escreve, com acentos.
- Antes de salvar, listar a pasta: não duplicar e nunca sobrescrever sem conferir (no computador do usuário,
  use a data de modificação esperada).
- Google Drive: o conector não troca o conteúdo de um arquivo; para substituir, crie o novo e mande o antigo para a lixeira.
  Limite prático ~7 MB por arquivo; referências de arquivo a partir do diretório de trabalho (não de /tmp).
- Terminar com um resumo curto do que foi salvo e onde.
- Adapte nomes de pastas ao canal; a estrutura (vídeo só no armazenamento local, o resto também na nuvem) vale para qualquer canal.
