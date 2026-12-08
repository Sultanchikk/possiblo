#!/usr/bin/env bash
# Rough cut of the whole film from the chunk previews (lead). Usage: bash tools/assemble_film.sh [out.mp4]
# Order: hook (film/renders/hook_full.mp4, scaled to 720p) + deliver/c2..c8/cN_preview.mp4. Re-encodes to 720p30, AAC 44.1 kHz stereo,
# then normalises the whole film to -16 LUFS. Not committed (size): the output goes to film/renders/, which keeps only hook_full.mp4 in git.
set -e
cd "$(dirname "$0")/.."
OUT=${1:-film/renders/film_rough_720p.mp4}
IN=(film/renders/hook_full.mp4); for c in 2 3 4 5 6 7 8; do IN+=(deliver/c$c/c${c}_preview.mp4); done
ARGS=(); FC=""; i=0
for f in "${IN[@]}"; do
  [ -f "$f" ] || { echo "missing $f"; exit 1; }
  ARGS+=(-i "$f")
  FC+="[$i:v]scale=1280:720:flags=lanczos,fps=30,format=yuv420p,setsar=1[v$i];[$i:a]aresample=44100,aformat=channel_layouts=stereo[a$i];"
  i=$((i+1))
done
for j in $(seq 0 $((i-1))); do FC+="[v$j][a$j]"; done
FC+="concat=n=$i:v=1:a=1[v][a0];[a0]loudnorm=I=-16:TP=-1.5:LRA=11[a]"
ffmpeg -v error -y "${ARGS[@]}" -filter_complex "$FC" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 27 -c:a aac -b:a 160k -movflags +faststart "$OUT"
for f in "${IN[@]}"; do printf '%-34s %s\n' "$f" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")"; done
echo "-> $OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s, $(du -h "$OUT" | cut -f1)"
