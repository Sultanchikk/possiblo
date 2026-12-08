#!/usr/bin/env bash
# c2: queued renders s30-s48 (waits for the previous queue)
cd "$(dirname "$0")/.."; while pgrep -f "c2_q24.sh" >/dev/null; do sleep 15; done
sh(){ bash post/c2_shot.sh $1 $2 3; }; dof(){ bash post/c2_dofshot.sh $1 $2 $3 2; }
sh s30 54; sh s31 66; sh s32 30; sh s33 69; dof s34 39 5; dof s35 78 4; dof s36 66 5; dof s37 96 4; dof s38 66 5; sh s39 60; dof s40 108 4; sh s41 66
sh s42 60; sh s43 54; dof s44 48 5; sh s45 72; sh s46 66
python3 post/c2_freeze.py out/c2_s46 out/c2_s47p 72 0.5 0.4 1.2 && bash post/c2_shot.sh s47 72 1 out/c2_s47p
mkdir -p out/c2_s48; step=52; for a in 0 52 104; do b=$((a+51)); node run.mjs c2_s48 out/c2_s48 --frames $a:$b > out/c2_s48/log_$a.txt 2>&1 & done; wait
python3 -c "
import cv2,numpy as np
for i in range(126,156): cv2.imwrite('out/c2_s48/f_%05d.png'%i, np.zeros((1080,1920,3),np.uint8))"
bash post/c2_shot.sh s48 156 1 out/c2_s48
