#!/usr/bin/env bash
# c5: render a whole shot, encode deliver/c5/shots/c5_sNN.mp4 (1080p, crf 18, no sound) and a contact sheet.
# bash post/c5_shot.sh 10 [post_script.py]   (frames are taken from post/c5_timeline.py)
set -e; cd "$(dirname "$0")/.."; N=$(printf %02d $1)
F=$(python3 -c "import sys; sys.path.insert(0,'post'); import c5_timeline as T; t,_=T.timeline(); print(t[$1-1]['frames'])")
rm -rf out/c5_s$N && node run.mjs c5_s$N out/c5_s$N --frames 0:$((F-1)) | tail -1
SRC=out/c5_s$N; if [ -n "$2" ]; then python3 post/$2 out/c5_s$N out/c5_s${N}p; SRC=out/c5_s${N}p; fi
mkdir -p ../deliver/c5/shots
ffmpeg -y -v error -framerate 30 -i $SRC/f_%05d.png -c:v libx264 -crf 18 -pix_fmt yuv420p ../deliver/c5/shots/c5_s$N.mp4
python3 ../tools/sheet.py $SRC ../deliver/c5/sheet_s$N.jpg 4 4 >/dev/null
echo "done c5_s$N ($F frames)"
