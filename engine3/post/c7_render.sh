#!/usr/bin/env bash
# c7: full render of shots + encode to deliver/c7/shots/c7_sNN.mp4 (1080p, libx264 crf 18, no sound).
# usage: bash post/c7_render.sh 01 02 05 ...   (run from engine3/)
set -e; export PW_CHROMIUM=${PW_CHROMIUM:-/opt/pw-browsers/chromium}
mkdir -p ../deliver/c7/shots
for n in "$@"; do
  N=$(node -e "import('node:fs').then(fs=>{const s=fs.readFileSync('scenes/c7_s$n.js','utf8');const m=s.match(/const N = (\d+)/);console.log(m?m[1]:'')})")
  [ -z "$N" ] && { echo "no N in c7_s$n"; exit 1; }
  rm -rf out/c7/s$n; node run.mjs c7_s$n out/c7/s$n --frames 0:$((N-1)) > out/c7/s$n.log 2>&1
  ffmpeg -y -loglevel error -framerate 30 -i out/c7/s$n/f_%05d.png -c:v libx264 -crf 18 -pix_fmt yuv420p -preset medium ../deliver/c7/shots/c7_s$n.mp4
  echo "s$n done: $N frames, $(tail -1 out/c7/s$n.log)"
done
