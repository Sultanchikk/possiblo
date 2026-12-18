#!/usr/bin/env bash
# One-time setup on a fresh machine (Linux/Debian-Ubuntu cloud box or macOS). Safe to re-run.
set -e
cd "$(dirname "$0")"
SUDO=""; [ "$(id -u)" != "0" ] && command -v sudo >/dev/null && SUDO="sudo"
if [ "$(uname)" = "Linux" ] && command -v apt-get >/dev/null; then
  $SUDO apt-get update -y
  $SUDO apt-get install -y ffmpeg python3 python3-pip fonts-liberation fonts-dejavu-core curl ca-certificates
  if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 18 ]; then
    curl -fsSL https://deb.nodesource.com/setup_20.x | $SUDO bash - && $SUDO apt-get install -y nodejs
  fi
elif [ "$(uname)" = "Darwin" ]; then
  command -v brew >/dev/null && brew install ffmpeg node python || echo "install ffmpeg, node>=18, python3 manually"
fi
python3 -m pip install --quiet numpy scipy opencv-python-headless certifi pyloudnorm soundfile pyyaml 2>/dev/null || python3 -m pip install --quiet --break-system-packages numpy scipy opencv-python-headless certifi pyloudnorm soundfile pyyaml
python3 -m pip install --quiet faster-whisper 2>/dev/null || python3 -m pip install --quiet --break-system-packages faster-whisper || echo "faster-whisper not installed: tools/voice_check.py will not run"
cd engines/descent
npm ci --silent || npm install --silent
[ -x /opt/pw-browsers/chromium-1243/chrome-linux64/chrome ] || npx playwright install --with-deps chromium 2>/dev/null || npx playwright install chromium
cd ../..
echo "setup OK -> now run: bash tools/smoke.sh"
