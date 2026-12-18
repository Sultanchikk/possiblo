#!/bin/bash
set -euo pipefail
node "$(dirname "$0")/export.cjs" --video | ffmpeg -loglevel error -y -f image2pipe -framerate 60 -vcodec mjpeg -i - -c:v libx264 -crf 15 -pix_fmt yuv420p -movflags +faststart 417-Turn.mp4
