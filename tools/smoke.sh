#!/usr/bin/env bash
# Smoke test of the animation engine (engines/descent/studio): build the template scene, render one still, check it is not blank.
set -e
cd "$(dirname "$0")/../engines/descent"
[ -d node_modules ] || { echo "node_modules missing: run bash setup.sh"; exit 1; }
out=$(mktemp -d)
node studio/render.cjs _template --stills "$out" 0.5 "$@"
python3 - "$out/_template_0.50.png" <<'P'
import sys, subprocess, statistics
try:
 import cv2
except ImportError:
 pixels=subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-f','rawvideo','-pix_fmt','rgb24','-'])
 assert len(pixels)==1920*1080*3
 sd=statistics.pstdev(pixels)
else:
 im=cv2.imread(sys.argv[1])
 assert im is not None and im.shape[:2]==(1080,1920)
 sd=float(im.std())
print(f'frame 1920x1080, std {sd:.1f}')
sys.exit(0 if sd > 5 else 1)
P
echo "smoke OK"
