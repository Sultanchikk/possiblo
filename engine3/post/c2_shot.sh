#!/usr/bin/env bash
# c2: render one shot in N parallel slices, then encode deliver/c2/shots/c2_sNN.mp4 (1080p, libx264 crf 18, no sound).
# usage: bash post/c2_shot.sh s01 72 [jobs] [postdir]   (postdir: encode from out/c2_sNNp instead of the raw frames)
set -e; cd "$(dirname "$0")/.."
S=$1; N=$2; J=${3:-2}; export PW_CHROMIUM=${PW_CHROMIUM:-/opt/pw-browsers/chromium-1243/chrome-linux64/chrome}
OUT=out/c2_$S; mkdir -p $OUT
if [ -z "$4" ]; then
  step=$(( (N + J - 1) / J )); pids=()
  for ((a=0; a<N; a+=step)); do b=$(( a + step - 1 )); [ $b -ge $N ] && b=$((N-1)); node run.mjs c2_$S $OUT --frames $a:$b > $OUT/log_$a.txt 2>&1 & pids+=($!); done
  for p in "${pids[@]}"; do wait $p; done
  grep -h "ERROR\|pageerror" $OUT/log_*.txt | head -3 || true
  SRC=$OUT
else SRC=$4; fi
mkdir -p ../deliver/c2/shots
ffmpeg -loglevel error -y -framerate 30 -i $SRC/f_%05d.png -frames:v $N -c:v libx264 -crf 18 -pix_fmt yuv420p -preset slow ../deliver/c2/shots/c2_$S.mp4
ls -la ../deliver/c2/shots/c2_$S.mp4 | awk '{print $5, $9}'
