#!/usr/bin/env bash
# Render one scene as a video in N parallel parts, then join them (use in the cloud: software GL is slow per frame).
#   bash render_par.sh <scene> out.mp4 [jobs=nproc] [f0=0] [f1=whole DUR]
set -e
cd "$(dirname "$0")"
SCENE=$1; OUT=$2; JOBS=${3:-$(nproc 2>/dev/null || sysctl -n hw.ncpu)}; F0=${4:-0}; F1=${5:-}
if [ -z "$F1" ]; then F1=$(node -e "const s=require('fs').readFileSync('scenes/$SCENE.js','utf8')+require('fs').readFileSync('core/engine.js','utf8');const tl=s.match(/LM_TL\['(\d+)'\]\.dur/);if(tl){const T=require('fs').readFileSync('scenes/data/lm_tl.js','utf8');const D=JSON.parse(T.slice(T.indexOf('{'),T.lastIndexOf('}')+1));console.log(Math.round(D[tl[1]].dur*30))}else{const m=s.match(/DUR = ([0-9.]+)/);console.log(Math.round(parseFloat(m[1])*30))}"); fi
TMP=$(mktemp -d); PIDS=(); N=$((F1 - F0)); STEP=$(( (N + JOBS - 1) / JOBS ))
for ((i = 0; i < JOBS; i++)); do a=$((F0 + i * STEP)); b=$((a + STEP)); [ $b -gt $F1 ] && b=$F1; [ $a -ge $b ] && break
  node render3d.mjs "$SCENE" "$TMP/p$(printf %02d $i).mp4" $a $b > "$TMP/log$i.txt" 2>&1 & PIDS+=($!); done
FAIL=0; for p in "${PIDS[@]}"; do wait $p || FAIL=1; done
[ $FAIL = 1 ] && { grep -h -A3 "Error\|error" "$TMP"/log*.txt | grep -v "GL Driver" | head -20; echo "a render job failed, see $TMP"; exit 1; }
grep -h "pageerror" "$TMP"/log*.txt && { echo "page errors, see $TMP"; exit 1; } || true
ls "$TMP"/p*.mp4 | sed "s/^/file '/; s/$/'/" > "$TMP/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$TMP/list.txt" -c copy "$OUT"
echo "done -> $OUT ($N frames, $JOBS jobs)"
