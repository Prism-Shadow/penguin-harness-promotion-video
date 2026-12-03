#!/bin/bash
# usage: PENGUIN_HARNESS_DIR=<a penguin-harness clone> tools/setup.sh
#
# Puts the files this repository does not carry where the film expects them, then checks every one of them
# against tools/assets.sha256, so a fresh clone renders from the same bytes as the published cuts:
#   film/vendor/                      GSAP and the om runtime, from the pinned huashu-motion submodule
#   film/assets/fonts/Inter-var.woff  Inter (SIL OFL 1.1), from the same submodule
#   film/assets/fonts/misans/         MiSans Regular/Medium slices and the MiSans licence, read from a PenguinHarness
#                                     clone at $MISANS_REV; Xiaomi's licence does not let us redistribute them here
# Safe to run again; it only writes what is missing or different.
set -euo pipefail
cd "$(dirname "$0")/.."
. tools/env.sh

HM_REV=f4f38bfe295a3f768753857be9236cc3277c7dad      # huashu-motion v0.6.1
MISANS_REV=1249e00d93fe1639675916d954e60e4466f31a34  # Prism-Shadow/penguin-harness, last change to the MiSans slices
fail() { echo "setup: $*" >&2; exit 1; }

# 1. the programs the pipeline runs
for c in node ffmpeg ffprobe python3 git; do command -v $c >/dev/null || fail "$c is not on PATH"; done
node_major=$(node -p 'process.versions.node.split(".")[0]')
[ "$node_major" -ge 22 ] || fail "Node 22 or newer is needed (found $(node --version))"
[ -n "${OM_CHROME:-}" ] && [ -x "$OM_CHROME" ] || fail "no Chrome or Chromium found: install one, or set OM_CHROME to its executable"

# 2. huashu-motion at the pinned commit
[ -f "$HM/cli/om.js" ] || git submodule update --init third_party/huashu-motion
have=$(git -C "$HM" rev-parse HEAD)
[ "$have" = "$HM_REV" ] || fail "third_party/huashu-motion is at $have, the film is pinned to $HM_REV (git submodule update)"

# 3. vendor/ and Inter from the submodule
mkdir -p film/vendor film/assets/fonts
cp "$HM/templates/blank/vendor/gsap.min.js" "$HM/templates/blank/vendor/GSAP-LICENSE.txt" "$HM/templates/blank/vendor/GSAP-LICENSE.html" film/vendor/
cp "$HM/runtime/om.js" film/vendor/om.js
cp "$HM/fonts/Inter-var.woff" film/assets/fonts/Inter-var.woff

# 4. MiSans from a PenguinHarness clone, unless the right files are already in place
misans_ok() { grep ' film/assets/fonts/misans/' tools/assets.sha256 | sha256sum --quiet -c - >/dev/null 2>&1; }
if ! misans_ok; then
  ph=${PENGUIN_HARNESS_DIR:-}
  [ -n "$ph" ] || fail "MiSans is not in film/assets/fonts/misans/. Clone https://github.com/Prism-Shadow/penguin-harness and run
       PENGUIN_HARNESS_DIR=<that clone> tools/setup.sh"
  git -C "$ph" cat-file -e "$MISANS_REV^{commit}" 2>/dev/null \
    || fail "$ph does not have commit $MISANS_REV: git -C $ph fetch origin"
  src=packages/ui/src/fonts
  rm -rf film/assets/fonts/misans && mkdir -p film/assets/fonts/misans
  for f in $(git -C "$ph" ls-tree --name-only "$MISANS_REV" "$src/misans/" | grep -E '/misans-[^/]+\.woff2$'); do
    git -C "$ph" show "$MISANS_REV:$f" > "film/assets/fonts/misans/$(basename "$f")"
  done
  git -C "$ph" show "$MISANS_REV:$src/LICENSES/misans.txt" > film/assets/fonts/misans/LICENSE-misans.txt
  # renamed so that a MiSans installed on the render machine can never stand in for these slices
  git -C "$ph" show "$MISANS_REV:$src/misans/misans.css" \
    | sed 's/font-family: "MiSans";/font-family: "PH MiSans";/' > film/assets/fonts/misans/misans.css
fi

# 5. every restored file must match what the published cuts were rendered with
if ! sha256sum --quiet -c tools/assets.sha256; then
  fail "the files above differ from tools/assets.sha256"
fi
echo "setup: ok — huashu-motion $HM_REV, $(grep -c . tools/assets.sha256) files verified, browser $OM_CHROME"
