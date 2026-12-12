#!/bin/bash
# Uso: bash finish.sh "Titulo"  -> ganho linear até ~-14 LUFS, limitador -1 dBFS, H.264 CRF 17 + AAC, QA
set -e
T="${1:-Como funciona o Vazio Roxo}"
I=$(ffmpeg -hide_banner -i mix.wav -af ebur128 -f null - 2>&1 | grep -A1 "Integrated loudness" | grep "I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-14-($I))")
mkdir -p out
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mix.wav -af "volume=${G}dB,alimiter=limit=0.891:level=false,aresample=48000" \
  -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -metadata title="$T" "out/$T.mp4"
ffmpeg -hide_banner -nostats -i "out/$T.mp4" -vf "freezedetect=n=0.001:d=0.4,blackdetect=d=0.1" -af ebur128 -f null - 2>&1 | grep -E "freeze_start|black_start|^    I:" || true
