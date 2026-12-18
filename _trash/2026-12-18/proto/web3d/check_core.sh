#!/usr/bin/env bash
# Regression check for core/engine.js changes: re-render the golden stills of every scene in golden/LIST.txt
# and compare them with golden/<scene>_t<t>.jpg (480x270).
#   bash check_core.sh            -> report per still: same / CHANGED (mean difference, 0-255)
#   bash check_core.sh --update   -> accept the new look: overwrite the golden stills (lead only, after the user approved)
set -e
cd "$(dirname "$0")"
TMP=$(mktemp -d); FAIL=0
while read -r SCENE TS <&3; do
  [ -z "$SCENE" ] && continue
  node render3d.mjs "$SCENE" --stills "$TMP/$SCENE" $TS < /dev/null 2>&1 | grep -E "pageerror" && FAIL=1
  for t in $TS; do
    ffmpeg -v error -y -i "$TMP/$SCENE/t_$t.png" -vf scale=480:270 -q:v 3 "$TMP/${SCENE}_t$t.jpg"
    G="golden/${SCENE}_t$t.jpg"
    if [ "$1" = "--update" ] || [ ! -f "$G" ]; then cp "$TMP/${SCENE}_t$t.jpg" "$G"; echo "golden written: $G"; continue; fi
    D=$(ffmpeg -v error -i "$TMP/${SCENE}_t$t.jpg" -i "$G" -lavfi "[0][1]blend=all_mode=difference,format=gray" -f rawvideo - | python3 -c "import sys;b=sys.stdin.buffer.read();print(round(sum(b)/len(b),2))")
    if python3 -c "import sys;sys.exit(0 if $D < 2.5 else 1)"; then echo "same     ${SCENE} t=$t  ($D)"; else echo "CHANGED  ${SCENE} t=$t  ($D)  new: $TMP/${SCENE}_t$t.jpg"; FAIL=1; fi
  done
done 3< golden/LIST.txt   # fd 3: ffmpeg in the loop reads stdin and ate the next lines
[ $FAIL = 0 ] && echo "CORE CHECK OK" || echo "CORE CHECK: changes or errors above (intended? show the user before/after, then --update)"
