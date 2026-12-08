#!/usr/bin/env bash
# c2: re-render after the user's notes: pendant-lamp light disc on the wall (night kitchen), Kirito's arms fused to his sides
# (kid bind pose), Dad really typing (s31), hush hands over the mouth (s44).
cd "$(dirname "$0")/.."
sh(){ bash post/c2_shot.sh $1 $2 3; }; dof(){ bash post/c2_dofshot.sh $1 $2 $3 2; }
sh s31 66; sh s33 69; dof s44 48 5; dof s34 39 5; dof s36 66 5; dof s38 66 5; dof s35 78 4; dof s37 96 4; sh s39 60; dof s40 108 4
sh s32 30; sh s41 66; sh s42 60; sh s43 54; sh s45 72; sh s46 66
python3 post/c2_freeze.py out/c2_s46 out/c2_s47p 72 0.5 0.4 1.2 && bash post/c2_shot.sh s47 72 1 out/c2_s47p
dof s02 66 6; dof s03 48 8
echo QNIGHT_DONE
