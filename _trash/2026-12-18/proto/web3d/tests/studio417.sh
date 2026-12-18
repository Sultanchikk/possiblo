#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d "${TMPDIR:-/tmp}/possiblo417.XXXXXXXX")
echo "Review frames in $out"
node tests/motion.mjs
node tests/camera.mjs
proof() {
  local scene=$1
  shift
  mkdir -p "$out/$scene"
  node render3d.mjs "$scene" --stills "$out/$scene" "$@"
}
proof expressions417 0 1
proof gait417 1 4
proof cameraCheck 10.38 11.67
proof rushCheck 1.53 9.23 11.17 11.73 12.63
for role in "$@"; do
  [[ $role =~ ^cast_[a-zA-Z0-9_]+$ && -f scenes/$role.js ]] || exit 2
  proof "$role" 0 1 2 3 4 5 6 7 8 9
  mkdir -p "$out/$role/motion"
  node render3d.mjs "$role" --frames "$out/$role/motion" 210 271
done
