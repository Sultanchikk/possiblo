#!/usr/bin/env bash
# c2: queued renders s16-s23 (waits for any running chalk/shot job first)
cd "$(dirname "$0")/.."; while pgrep -f "c2_chalkshot|c2_shot.sh" >/dev/null; do sleep 15; done
bash post/c2_shot.sh s16 78 3; bash post/c2_shot.sh s17 42 3; bash post/c2_dofshot.sh s18 66 7 2; bash post/c2_shot.sh s19 84 3
bash post/c2_dofshot.sh s20 96 5 2; bash post/c2_shot.sh s21 96 3; bash post/c2_dofshot.sh s22 132 5 2; bash post/c2_shot.sh s23 84 3
