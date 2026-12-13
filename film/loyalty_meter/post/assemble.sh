#!/usr/bin/env bash
# Assemble the loyalty_meter film from the mixed chunks without re-encoding (stream copy), then split it into parts
# of at most ~MAXMB megabytes on chunk borders. Output: proto/web3d/out/film/loyalty_meter_full.mp4 and part_N.mp4.
# usage: bash assemble.sh [MAXMB=95]
set -e
MAXMB=${1:-95}
cd /home/user/possiblo/proto/web3d/out
mkdir -p film; rm -f film/*.mp4 film/*.txt
for n in 01 02 03 04 05 06 07 08 09 10 11; do f=lm$n/lm${n}_mix.mp4; [ -f "$f" ] || { echo "missing $f"; exit 1; }; echo "file '$PWD/$f'" >> film/all.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i film/all.txt -c copy -movflags +faststart film/loyalty_meter_full.mp4
echo "full: $(du -m film/loyalty_meter_full.mp4 | cut -f1) MB, $(ffprobe -v error -show_entries format=duration -of csv=p=0 film/loyalty_meter_full.mp4) s"
# parts: greedy groups of whole chunks, each <= MAXMB (a chunk bigger than MAXMB goes alone)
part=1; size=0; : > film/p$part.txt
for n in 01 02 03 04 05 06 07 08 09 10 11; do f=lm$n/lm${n}_mix.mp4; m=$(du -m "$f" | cut -f1)
  if [ $size -gt 0 ] && [ $((size + m)) -gt $MAXMB ]; then part=$((part + 1)); size=0; : > film/p$part.txt; fi
  echo "file '$PWD/$f'" >> film/p$part.txt; size=$((size + m)); done
for i in $(seq 1 $part); do ffmpeg -loglevel error -y -f concat -safe 0 -i film/p$i.txt -c copy -movflags +faststart film/loyalty_meter_part$i.mp4
  echo "part $i: $(du -m film/loyalty_meter_part$i.mp4 | cut -f1) MB, chunks $(grep -o 'lm[0-9]*_mix' film/p$i.txt | tr '\n' ' ')"; done
