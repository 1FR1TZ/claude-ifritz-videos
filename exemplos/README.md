# Exemplos: os projetos completos de cada vídeo

Cada pasta é um vídeo pronto, na ordem em que foram feitos. Do primeiro ao último dá para ver o padrão evoluir
(legendas, títulos, ritmo, kits 3D, áudio). O mais recente (`16-sazae-anime-mais-longo`) é o mais completo e serve de base para
os próximos.

| Pasta | Vídeo |
|---|---|
| `01-porygon` | O episódio proibido |
| `02-vazio` | Como funciona o Vazio Roxo |
| `03-trem` | O trem que derrubou a Chihiro |
| `04-rasen` | Como funciona o Rasengan |
| `05-heroi` | Ele ficou super forte com um treino em casa |
| `06-caderno` | O caderno que fez escolas entrarem em pânico |
| `07-goku` | O Goku não nasceu no Japão |
| `08-croc` | O autor de Demon Slayer que ninguém conhece |
| `09-selos` | Como funcionam os selos de mão de Naruto |
| `10-titan` | A Jump recusou Attack on Titan |
| `11-animador` | Quem desenha seu anime ganha quase nada |
| `12-demo-motor-v2` | Demonstração do motor v2 |
| `13-sasuke` | O Sasuke nunca deveria ter existido |
| `14-treino-em-casa` | Ele ficou super forte com um treino em casa (refeito no motor v2: móveis por caixa medida, bonecos de perfil com checagem de anatomia `tools/pose_check.mjs`) |
| `15-pikachu-plano-b` | O Pikachu era o plano B (mascotes originais com as cores da obra em `web/pika.js`, boné bicolor no `toonbase.js`, uniforme escolar, ícones de tipo próprios) |
| `16-sazae-anime-mais-longo` | O anime mais longo do mundo não é One Piece (casa japonesa e quintal novos no `world.js`, TV que muda de época em `web/saz.js`, personagem feminina com `longHair`/`ponytail`/`skirt` no `toonbase.js`) |

Em cada pasta:
- `web/` — `story.js` (planos, câmera, atores), `world.js` (cenários), `cast.js` (roupas e objetos desenhados) + motor;
- `audio.py` (trilha e efeitos), `captions.py` (legenda), `timing.py`, `mix.py`, `render.mjs`, `finish.sh`;
- `work/phrases.json` (tempo de cada frase) e `work/subs.ass` (legenda);
- `previas/` — folhas de quadros e a folha de conferência do vídeo final;
- `entrega/` — capas e texto do post (nos vídeos finalizados).

Não vêm junto (pesados ou gerados de novo): quadros renderizados, `node_modules`, áudios intermediários e o
`vendor/` do three.js (use o do kit: `../skill/animated-short-studio/kit/web/vendor`). Para rodar um exemplo,
copie o kit com `setup.sh` e substitua `web/story.js`, `web/world.js`, `web/cast.js`, `audio.py` e `captions.py`
pelos da pasta. Os primeiros vídeos (`01`–`05`) usam versões antigas do motor e podem precisar de ajustes.
