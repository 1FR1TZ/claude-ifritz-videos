#!/bin/bash
# Atualiza as ferramentas genéricas de um projeto copiado de um vídeo anterior, sem tocar no motor do vídeo
# (web/*.js) nem no audio.py dele. Rode logo depois de copiar a pasta do último vídeo finalizado.
# uso: bash kit/update_tools.sh ~/shorts/<slug>
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; DST="$1"
[ -d "$DST/web" ] || { echo "uso: update_tools.sh <pasta do projeto copiado>"; exit 1; }

cp "$KIT"/captions.py "$KIT"/mix.py "$KIT"/timing.py "$KIT"/sheet.py "$KIT"/render.mjs "$KIT"/finish.sh "$DST"/
mkdir -p "$DST"/tools "$DST"/work "$DST"/out "$DST"/stills && cp "$KIT"/tools/*.py "$KIT"/tools/*.mjs "$KIT"/tools/*.sh "$DST"/tools/
# páginas de conferência e módulos que só existem no kit (poses de ação, animação secundária, efeitos)
cp "$KIT"/web/elenco.html "$KIT"/web/hands.js "$KIT"/web/cardcheck.html "$KIT"/web/acoes.html "$KIT"/web/efeitos.html \
   "$KIT"/web/demo_golpe.html "$KIT"/web/acao.js "$KIT"/web/anim.js "$KIT"/web/fx.js "$DST"/web/
# motor genérico: o kit é a versão mais nova (as melhorias de cada vídeo voltam para o kit no "finalizar", e as
# correções de anatomia de 18/12 só existem nele). A versão do projeto fica guardada em web/_antes/ se for diferente.
mkdir -p "$DST"/web/_antes; trocados=""
for f in toonbase.js engine.js main.js camera.js kit.js; do
  if [ -f "$DST/web/$f" ] && ! cmp -s "$KIT/web/$f" "$DST/web/$f"; then cp "$DST/web/$f" "$DST/web/_antes/$f"; trocados="$trocados $f"; fi
  cp "$KIT/web/$f" "$DST"/web/
done
rmdir "$DST"/web/_antes 2>/dev/null || echo "motor atualizado pelo kit:$trocados (versões antigas em web/_antes/: confira se havia algo do vídeo que ainda não voltou para o kit)"
echo "ferramentas atualizadas em $DST (captions/mix, script_check, revisao, piloto, retencao, sons, pose_check com cotovelos, elenco, acoes, efeitos)"
