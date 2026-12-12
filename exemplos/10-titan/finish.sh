#!/bin/bash
set -e
TITLE="$1"; OUT="out/${2:-video}.mp4"
I=$(ffmpeg -hide_banner -i work/mix.wav -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
G=$(python3 -c "print(-14 - ($I))")
echo "integrated $I LUFS -> gain $G dB"
ffmpeg -y -v error -i work/mix.wav -af "volume=${G}dB,alimiter=limit=0.891:level=false:attack=2:release=50" -ar 48000 work/master.wav
ffmpeg -y -v error -framerate 30 -i frames/f%04d.jpg -i work/master.wav -vf "ass=work/subs.ass:fontsdir=/usr/share/fonts/truetype/google-fonts" -c:v libx264 -preset veryfast -crf 17 -pix_fmt yuv420p -movflags +faststart \
  -c:a aac -b:a 192k -ac 2 -shortest -metadata title="$TITLE" "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
ffmpeg -hide_banner -i "$OUT" -vf "freezedetect=n=0.001:d=0.4,blackdetect=d=0.1" -af ebur128 -f null - 2>&1 | grep -E "freeze_(start|duration)|black_start|^\s+I:|Peak:" | tail -12
ffmpeg -y -v error -i "$OUT" -vf "fps=1/3,scale=216:384,tile=8x4" -frames:v 1 out/qa_sheet.jpg
