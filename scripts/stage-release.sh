#!/bin/bash
# usage: scripts/stage-release.sh <vN> [en] [zh]   (default: both)
# Links this round's renders under their release names into dist/release/<vN>/ and prints the gh command that
# publishes them, with docs/releases/<vN>.md, the English notes, as the release notes. Their first lines link to the
# Chinese twin docs/releases/<vN>.zh.md on GitHub, so both have to exist. Run it after scripts/render.sh, on the
# commit the version is tagged on.
set -euo pipefail
cd "$(dirname "$0")/.."
v=${1:?usage: scripts/stage-release.sh <vN> [en] [zh]}; shift
langs=${*:-en zh}
for f in "docs/releases/$v.md" "docs/releases/$v.zh.md"; do
  [ -f "$f" ] || { echo "$f is missing: write the round's notes first" >&2; exit 1; }
done
d=dist/release/$v; rm -rf "$d"; mkdir -p "$d"
for l in $langs; do
  for s in .mp4 -720p.mp4 .srt; do
    src=dist/penguinharness-promo-$l$s
    [ -f "$src" ] || { echo "$src is missing: run scripts/render.sh $l" >&2; exit 1; }
    ln -f "$src" "$d/penguinharness-promo-$l-$v${s}"
  done
done
ls -l "$d"
echo
echo "gh release create $v --target \$(git rev-parse HEAD) --title \"$v — <title>\" --notes-file docs/releases/$v.md $d/*"
