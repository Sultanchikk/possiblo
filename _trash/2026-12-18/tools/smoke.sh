#!/usr/bin/env bash
# Render frame 0 of hook shot 1 and compare with the known-good frame (proves engine + software GL + fonts work here).
set -e
[ -f "$(dirname "$0")/../env.sh" ] && source "$(dirname "$0")/../env.sh"   # offline bundle paths
cd "$(dirname "$0")/../engine3"
rm -rf out/_smoke && node run.mjs hook_s01 out/_smoke --frames 0:0 | tail -2
python3 - <<'PY'
import cv2, numpy as np
a = cv2.imread('out/_smoke/f_00000.png').astype(float); b = cv2.imread('../tools/smoke_ref_s01_f0.png').astype(float)
d = np.abs(a - b).mean(); print(f'mean difference vs reference frame: {d:.2f} (0-255)')
print('SMOKE OK' if d < 6 else 'SMOKE DIFFERS: open out/_smoke/f_00000.png and tools/smoke_ref_s01_f0.png and compare')
PY
