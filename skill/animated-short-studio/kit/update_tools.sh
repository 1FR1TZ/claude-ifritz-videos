#!/bin/bash
# Atualiza as ferramentas genéricas de um projeto copiado de um vídeo anterior, sem tocar no motor do vídeo
# (web/*.js) nem no audio.py dele. Rode logo depois de copiar a pasta do último vídeo finalizado.
# uso: bash kit/update_tools.sh ~/shorts/<slug>
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; DST="$1"
[ -d "$DST/web" ] || { echo "uso: update_tools.sh <pasta do projeto copiado>"; exit 1; }
cp "$KIT"/captions.py "$KIT"/mix.py "$KIT"/timing.py "$KIT"/sheet.py "$KIT"/render.mjs "$KIT"/finish.sh "$DST"/
mkdir -p "$DST"/tools "$DST"/work "$DST"/out "$DST"/stills && cp "$KIT"/tools/*.py "$KIT"/tools/*.mjs "$DST"/tools/
cp "$KIT"/web/elenco.html "$KIT"/web/hands.js "$DST"/web/
grep -q "EXPRESSIONS" "$DST"/web/toonbase.js || echo "aviso: web/toonbase.js do projeto é anterior a 18/12 (sem a mensagem de expressão inexistente); o do kit tem tudo do Rasengan e mais isso"
echo "ferramentas atualizadas em $DST (captions/mix com voz +0,1 s e números automáticos, script_check, frase_sheet, elenco)"
