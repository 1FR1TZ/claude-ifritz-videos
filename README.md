# Vídeos curtos animados com o Claude — processo, skill e material

Tudo o que usamos para produzir os vídeos animados do canal **@animezorde** (TikTok), organizado para ser reaproveitado
em qualquer canal de vídeos curtos narrados.

**Comece por aqui:** [`docs/01-como-fazemos-os-videos.md`](docs/01-como-fazemos-os-videos.md) — o processo do começo ao fim.

## Pastas
| Pasta | O que tem |
|---|---|
| [`docs/`](docs/) | o processo completo, o padrão de qualidade e o prompt mestre do canal |
| [`skill/animated-short-studio/`](skill/animated-short-studio/) | a skill: instruções (`SKILL.md`), referências e o **kit** (motor 3D, ferramentas de tempo, som, legenda, render, conferência e capas) |
| [`modelos/`](modelos/) | o material enviado: narrações, kits 3D originais, pacote do primeiro vídeo |
| [`exemplos/`](exemplos/) | os 11 projetos de vídeo produzidos, com prévias, capas e texto do post |
| [`referencias/`](referencias/) | análises dos canais e repositórios estudados (só texto e links) |
| [`assets/`](assets/) | kits 3D Kenney (CC0) e fontes Anton e Poppins (OFL) |
| [`skills-gratuitas/`](skills-gratuitas/) | skills de terceiros com licença livre que usamos |
| [`videos-finais/`](videos-finais/) | os 11 MP4 finais dos vídeos |

## Usar a skill
- **No Claude (claude.ai):** compacte a pasta `skill/animated-short-studio` em zip e adicione como skill.
- **No Claude Code:** copie a pasta para `~/.claude/skills/animated-short-studio/`.
- Para um vídeo novo: `bash skill/animated-short-studio/kit/setup.sh ~/shorts/<nome-do-video>`.

Requisitos: Node 22+, Python 3 com `numpy`, `pillow` e `opencv-python`, `ffmpeg`, Playwright com Chromium.

## Licenças
Ver [`LICENCAS.md`](LICENCAS.md). Resumo: nosso código e documentos são do dono do canal; three.js e
claude-animated-shorts são MIT; kits Kenney são CC0; fontes são OFL. Material de terceiros sem licença livre não
está neste repositório.
