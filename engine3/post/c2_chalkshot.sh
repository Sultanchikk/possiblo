#!/usr/bin/env bash
# c2: render a shot, draw its chalk (post/c2_chalk.py), encode. usage: bash post/c2_chalkshot.sh s11 120 [jobs]
set -e; cd "$(dirname "$0")/.."; S=$1; N=$2; J=${3:-2}; export PW_CHROMIUM=${PW_CHROMIUM:-/opt/pw-browsers/chromium-1243/chrome-linux64/chrome}
mkdir -p out/c2_$S; step=$(( (N + J - 1) / J )); pids=()
for ((a=0; a<N; a+=step)); do b=$(( a + step - 1 )); [ $b -ge $N ] && b=$((N-1)); node run.mjs c2_$S out/c2_$S --frames $a:$b > out/c2_$S/log_$a.txt 2>&1 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done
python3 post/c2_chalk.py $S out/c2_$S out/c2_${S}p
bash post/c2_shot.sh $S $N 1 out/c2_${S}p
