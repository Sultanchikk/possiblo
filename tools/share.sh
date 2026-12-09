#!/usr/bin/env bash
# Put a video where the user can watch it on the phone: an asset of the GitHub release "previews" of this (private) repo.
# usage: bash tools/share.sh <file.mp4> [more files]   -> prints a link per file. Re-uploading the same name replaces it.
set -e
cd "$(dirname "$0")/.."
gh release view previews >/dev/null 2>&1 || gh release create previews --title "Previews" --notes "Test renders and animatics to watch on the phone. Not a release." --prerelease >/dev/null
for f in "$@"; do
  gh release upload previews "$f" --clobber >/dev/null
  echo "$(basename "$f"): $(gh release view previews --json url -q .url | sed 's#/tag/#/download/#')/$(basename "$f")"
done
