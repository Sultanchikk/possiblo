#!/usr/bin/env bash
# c2: last re-renders: phoneme lip-sync (s20-s24, s34, s36, s38 were rendered before it), real projected shadows (s43, s45). Waits for the other queues.
cd "$(dirname "$0")/.."; while pgrep -f "c2_qfix.sh|c2_qshark.sh" >/dev/null; do sleep 20; done
sh(){ bash post/c2_shot.sh $1 $2 3; }; dof(){ bash post/c2_dofshot.sh $1 $2 $3 2; }
dof s20 96 5; sh s21 96; dof s22 132 5; sh s23 84; dof s24 108 5; dof s34 39 5; dof s36 66 5; dof s38 66 5; sh s43 54; sh s45 72
echo QLAST_DONE
