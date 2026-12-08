#!/usr/bin/env bash
# Render chunk-3 shots one after another (c3_shot.sh each); if post/c3_sNN_post.py exists it runs on the raw frames first.
# usage (from engine3/): bash post/c3_queue.sh s02 s03 ...   log lines go to stdout
cd "$(dirname "$0")/.."
for S in "$@"; do
  if [ -f post/c3_${S}_post.py ]; then bash post/c3_shot.sh $S >/dev/null && python3 post/c3_${S}_post.py out/c3_$S out/c3_${S}p >/dev/null && bash post/c3_shot.sh $S out/c3_${S}p
  else bash post/c3_shot.sh $S; fi || echo "$S FAILED"
done
