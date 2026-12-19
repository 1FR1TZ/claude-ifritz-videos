# Entrega: comando "finalizar"

Quando o usuário disser **finalizar**, faça tudo abaixo na ordem. As regras de capa, texto do post, pastas e nomes
estão em `padrao-de-qualidade.md`, 1.9 (fonte única); aqui fica só o como fazer.

## 0. Revisão pré-publicação (antes de tudo)
`python3 tools/revisao.py "out/<Título>.mp4" --entrega final`: sem nenhum vermelho (duração, segurada final,
volume, legenda, imagem, clarões por segundo, capas, txt e nomes de arquivo). Os amarelos que sobrarem vão no
resumo final.

## 1. Capas (duas opções, 1080×1920)
1. Fundo sem títulos e com o assunto na metade de baixo:
   `NOHUD=1 CAMOVR='{"pos":[...],"look":[...],"fov":44}' node render.mjs final/bg1 "<quadro>"`.
2. Texto: `tools/cover_lib.py`, com
   `cover(fundo, saída, [("TEXTO", "white"), ("IMPACTO", "impact")], "ETIQUETA")`.
   - **Principal:** a mais chamativa (etiqueta vermelha, ex.: "VOCÊ SABIA?", "HISTÓRIA REAL", "BASTIDORES").
   - **Alternativa:** outro ângulo do tema.
   - Um carimbo ("RECUSADO", "PROIBIDO") pode entrar quando o tema pede.
3. Olhe as duas antes de salvar.

## 2. Texto do post (`Hashtags e Títulos - <Título>.txt`)
```
Capa: SEU ANIME PAGA CENTAVOS · Legenda: A indústria do anime faturou mais de US$ 28 bilhões… e quem desenha ganha o preço de uma coxinha por folha. Você sabia? 👇 · Hashtags: #anime #animação #otaku #curiosidadesanime #bastidoresanime #animezorde

Outras opções de capa:
- 1 DESENHO = 1 COXINHA
- QUEM DESENHA FICA SEM NADA
```

## 3. Pastas (OneDrive e Google Drive)
- **Antes de salvar:** listar cada pasta de destino. Não duplicar e nunca sobrescrever sem conferir (no computador
  do usuário, use a data de modificação esperada).
- **OneDrive** (computador do usuário):
  - mande cada arquivo com SendUserFile para obter o `file_uuid`;
  - grave com `device_commit_files` nas subpastas de `C:\Users\Luiz Felipe\OneDrive\Animezorde`;
  - se o computador não estiver conectado, avise: o usuário sobe por conta própria.
- **Google Drive** (`ANIMEZORDE › Vídeos Animados`), tudo menos o vídeo:
  - binários com `create_file`, usando `base64Content: sha256:<hash>:<caminho>` e
    `disableConversionToGoogleType: true`, a partir do diretório de trabalho (não de `/tmp`);
  - o `.txt` com `textContent`;
  - limite de ~7 MB por arquivo;
  - o conector não troca o conteúdo de um arquivo: para substituir, crie o novo e mande o antigo para a lixeira.

## 4. Repositório GitHub (público: só conteúdo livre)
- **`exemplos/NN-slug/`:**
  - entra: `web/*.js` do vídeo, `audio.py`, roteiro, `work/` leve e `entrega/` (capas e txt);
  - **sem** `web/sprites/` e sem a biblioteca 2D do usuário (o `.gitignore` bloqueia).
- **`videos-finais/NN - Título.mp4`.**
- Commit com mensagem clara e push.

## 5. Biblioteca de cenas
`python3 tools/dup_scenes.py add <slug>`: guarda os planos do vídeo para a checagem de cenas repetidas dos
próximos.

## 6. Padrão de qualidade e skill
- **Regras novas:** cada correção pedida neste vídeo vira regra geral na família certa
  (`docs/02-padrao-de-qualidade.md`, Parte 5).
- **Retrabalho:** uma linha por pedido de correção do vídeo em `docs/registro-de-retrabalho.md` e
  `python3 docs/retrabalho.py`; erro visual novo ganha um caso na `docs/galeria-do-nao/` (sem material do
  usuário).
- **Sincronizar:**
  - `bash docs/sync.sh` copia o padrão para a skill e roda o `doc_check.py`, que tem de sair limpo;
  - atualizar o documento do Project `claude/padrao-de-qualidade-videos.md` com o mesmo conteúdo.
- **Kit:** levar para `skill/animated-short-studio/kit/` as melhorias genéricas do motor feitas no vídeo (opção de
  roupa, pose, expressão em `toonbase.js`; `HOLD`/`person` em `cast.js`; poses em `acao.js`; efeitos em `fx.js`;
  sons em `tools/sons.py`; ferramentas). Não levar roupas nem cartões do vídeo, nem `web/sprites/`. Testar com
  `bash kit/setup.sh /tmp/teste` e um render de 2 quadros.
- **Catálogo de cenários:** `python3 tools/catalogo_cenarios.py` depois de finalizar (fica em
  `~/shorts/_catalogo/`, fora do GitHub).
- **Pacote da skill:** `skill/animated-short-studio` vai num zip, `animated-short-studio.skill`, enviado ao usuário.

## 7. Resumo
Terminar com um resumo curto do que foi salvo e onde (OneDrive, Google Drive, GitHub), com o que ficou pendente.

## 8. Depois de publicado
Se o usuário mandar a curva de retenção (2 a 3 dias depois): `python3 tools/retencao.py "0:100,3:78,…"` (ou um
CSV) → `out/retencao.md` e `stills/retencao.jpg`, com a queda no gancho e as quatro maiores quedas (plano e frase
de cada uma). A causa de cada queda vira regra pela Parte 5 do padrão.
