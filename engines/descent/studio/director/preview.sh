#!/usr/bin/env bash
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
python3 studio/director/score.py "$work/score.wav"
ffmpeg -v error -y -i "$1" -i "$work/score.wav" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$2"
