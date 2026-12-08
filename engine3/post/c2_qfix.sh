#!/usr/bin/env bash
# c2: re-render after the fixes (real tribe asset, adult shoulders/hands, Mom's face, badge cords, s21 frame, s45 shadows, s46 eye ECU) + the unrendered s46-s48
cd "$(dirname "$0")/.."
sh(){ bash post/c2_shot.sh $1 $2 3; }; dof(){ bash post/c2_dofshot.sh $1 $2 $3 2; }
bash post/c2_footshot.sh s05 54 "--bezel" 2; bash post/c2_footshot.sh s06 96 "" 2; sh s07 60; sh s08 63
bash post/c2_footshot.sh s12 63 "--zoom 1:2.2 --zc 0.38:0.33 --card ESTIMATED_AGE_280 --cardfrom 12" 2
sh s45 72; sh s46 66; python3 post/c2_freeze.py out/c2_s46 out/c2_s47p 72 0.5 0.4 1.2 && bash post/c2_shot.sh s47 72 1 out/c2_s47p
mkdir -p out/c2_s48; for a in 0 52 104; do b=$((a+51)); node run.mjs c2_s48 out/c2_s48 --frames $a:$b > out/c2_s48/log_$a.txt 2>&1 & done; wait
python3 -c "
import cv2,numpy as np
for i in range(126,156): cv2.imwrite('out/c2_s48/f_%05d.png'%i, np.zeros((1080,1920,3),np.uint8))"
bash post/c2_shot.sh s48 156 1 out/c2_s48
dof s02 66 6; dof s03 48 8; dof s04 48 6
sh s16 78; sh s17 42; dof s18 66 7; sh s19 84; dof s20 96 5; sh s21 96; dof s22 132 5; sh s23 84; dof s24 108 5; sh s25 72; sh s26 48; sh s27 108; dof s28 72 6; dof s29 66 5
sh s31 66; sh s33 69; dof s35 78 4; dof s37 96 4; sh s39 60; dof s40 108 4; sh s42 60
echo QFIX_DONE
