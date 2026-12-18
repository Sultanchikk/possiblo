#!/usr/bin/env bash
# Smoke test of the animation engine (engines/descent/studio): build the template scene, render one still, check it is not blank.
set -e
cd "$(dirname "$0")/../engines/descent"
[ -d node_modules ] || { echo "node_modules missing: run bash setup.sh"; exit 1; }
out=$(mktemp -d)
node studio/render.cjs _template --stills "$out" 0.5 "$@"
python3 - "$out/_template_0.50.png" <<'P'
import sys, cv2
im = cv2.imread(sys.argv[1]); assert im is not None, "no frame rendered"
sd = float(im.std()); print(f"frame {im.shape[1]}x{im.shape[0]}, std {sd:.1f}")
sys.exit(0 if sd > 5 else 1)
P
echo "smoke OK"
