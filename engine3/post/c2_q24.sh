#!/usr/bin/env bash
# c2: queued renders s20, s22, s24-s29
cd "$(dirname "$0")/.."
bash post/c2_dofshot.sh s20 96 5 2; bash post/c2_dofshot.sh s22 132 5 2; bash post/c2_dofshot.sh s24 108 5 2; bash post/c2_shot.sh s25 72 3
bash post/c2_shot.sh s26 48 3; bash post/c2_shot.sh s27 108 3; bash post/c2_dofshot.sh s28 72 6 2; bash post/c2_dofshot.sh s29 66 5 2
