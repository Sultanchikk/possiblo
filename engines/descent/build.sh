#!/bin/sh
set -eu
cd "$(dirname "$0")"
npm test
npm run build
python3 package.py
python3 sound.py
npm run render
sh encode.sh
