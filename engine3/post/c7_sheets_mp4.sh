#!/bin/bash
# c7: contact sheets per scene from the shot mp4s (first, middle, last frame of every shot). usage: bash engine3/post/c7_sheets_mp4.sh A 1 16
set -e; S=$1; A=$2; B=$3; T=$(mktemp -d); cd "$(dirname "$0")/../.."
for n in $(seq $A $B); do f=deliver/c7/shots/c7_s$(printf %02d $n).mp4; [ -f $f ] || continue
  nf=$(ffprobe -v 0 -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $f)
  for k in 0 $((nf/2)) $((nf-1)); do ffmpeg -v 0 -y -i $f -vf "select=eq(n\,$k)" -vframes 1 $T/s$(printf %02d $n)_f_$(printf %05d $k).png; done; done
python3 engine3/post/c7_sheet.py $T deliver/c7/sheet_$S.jpg 3 >/dev/null; rm -rf $T; echo deliver/c7/sheet_$S.jpg
