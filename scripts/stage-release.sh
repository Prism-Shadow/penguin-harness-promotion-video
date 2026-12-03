#!/bin/bash
# usage: tools/stage-release.sh <vN> [zh] [en]   (default: both)
# Links this round's renders under their release names into out/release/<vN>/ and prints the gh command that
# publishes them, with versions/<vN>/NOTES.md as the release notes. Run it after tools/render.sh, on the commit
# the version is tagged on.
set -euo pipefail
cd "$(dirname "$0")/.."
v=${1:?usage: tools/stage-release.sh <vN> [zh] [en]}; shift
langs=${*:-zh en}
[ -f "versions/$v/NOTES.md" ] || { echo "versions/$v/NOTES.md is missing: write the round's notes first" >&2; exit 1; }
d=out/release/$v; rm -rf "$d"; mkdir -p "$d"
for l in $langs; do
  for s in .mp4 -720p.mp4 .srt; do
    src=out/penguinharness-promo-$l$s
    [ -f "$src" ] || { echo "$src is missing: run tools/render.sh $l" >&2; exit 1; }
    ln -f "$src" "$d/penguinharness-promo-$l-$v${s}"
  done
done
ls -l "$d"
echo
echo "gh release create $v --target \$(git rev-parse HEAD) --title \"$v — <title>\" --notes-file versions/$v/NOTES.md $d/*"
