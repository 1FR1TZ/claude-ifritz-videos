#!/bin/bash
# Cria um projeto novo a partir do último vídeo FINALIZADO (o "motor vivo"): copia tudo menos quadros, prévias,
# saídas, entrega, work e áudios, preserva os links (node_modules, web/assets) e atualiza as ferramentas do kit.
# uso: bash kit/new_from.sh ~/shorts/<ultimo_finalizado> ~/shorts/<slug_novo>
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; SRC="$1"; DST="$2"
[ -d "$SRC/web" ] && [ -n "$DST" ] || { echo "uso: new_from.sh <projeto_finalizado> <projeto_novo>"; exit 1; }
[ -e "$DST" ] && { echo "$DST já existe"; exit 1; }
mkdir -p "$DST"
for f in "$SRC"/* "$SRC"/.[!.]*; do
  [ -e "$f" ] || [ -L "$f" ] || continue
  case "$(basename "$f")" in frames|stills|out|final|work|*.wav|*.mp3|*.log|__pycache__|_orig) continue;; esac
  cp -a "$f" "$DST"/
done
bash "$KIT"/update_tools.sh "$DST"
echo "projeto novo: $DST (troque web/story.js, os cenários de web/world.js, as roupas e cartões de web/cast.js e o audio.py)"
