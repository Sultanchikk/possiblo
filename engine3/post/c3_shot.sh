#!/usr/bin/env bash
# Render one chunk-3 shot in full, then a 4-frame contact sheet and the delivery mp4 (1080p, libx264 crf 18, no sound).
# usage (from engine3/): bash post/c3_shot.sh s01 [post_dir]   -> out/c3_s01/, ../deliver/c3/sheet_s01.jpg, ../deliver/c3/shots/c3_s01.mp4
# If post_dir is given (e.g. out/c3_s05p, made by a post script), the sheet and mp4 are made from it instead of the raw frames.
set -e; cd "$(dirname "$0")/.."; S=$1; export PW_CHROMIUM=${PW_CHROMIUM:-/opt/pw-browsers/chromium}
N=$(node -e "import('./post/c3_frames.mjs').then(m=>console.log(m.FRAMES['$S']))")
if [ -z "$2" ]; then rm -rf out/c3_$S; node run.mjs c3_$S out/c3_$S --frames 0:$((N-1)) | tail -1; SRC=out/c3_$S; else SRC=$2; fi
mkdir -p ../deliver/c3/shots
python3 ../tools/sheet.py $SRC ../deliver/c3/sheet_$S.jpg 4 4 >/dev/null
ffmpeg -v error -y -framerate 30 -i $SRC/f_%05d.png -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p ../deliver/c3/shots/c3_$S.mp4
echo "$S: $N frames -> deliver/c3/shots/c3_$S.mp4 ($(du -h ../deliver/c3/shots/c3_$S.mp4 | cut -f1))"
