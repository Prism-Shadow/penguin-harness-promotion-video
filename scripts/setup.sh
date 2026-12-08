#!/bin/bash
# usage: PENGUIN_HARNESS_DIR=<a penguin-harness clone> scripts/setup.sh
#
# Puts the files this repository does not carry where the film expects them, then checks every one of them
# against scripts/assets.sha256, so a fresh clone renders from the same bytes as the published cuts:
#   build/vendor/               GSAP and the om runtime, from the pinned huashu-motion submodule
#   build/fonts/Inter-var.woff  Inter (SIL OFL 1.1), from the same submodule
#   build/fonts/misans/         MiSans Regular/Medium slices and the MiSans licence, read from a PenguinHarness
#                               clone at $MISANS_REV; Xiaomi's licence does not let us redistribute them here
#   .venv/                      numpy and OpenCV for the motion check (tests/motion.py), at pinned versions
# Safe to run again; it only writes what is missing or different.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh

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
mkdir -p build/vendor build/fonts
cp "$HM/templates/blank/vendor/gsap.min.js" "$HM/templates/blank/vendor/GSAP-LICENSE.txt" "$HM/templates/blank/vendor/GSAP-LICENSE.html" build/vendor/
cp "$HM/runtime/om.js" build/vendor/om.js
cp "$HM/fonts/Inter-var.woff" build/fonts/Inter-var.woff

# 4. MiSans from a PenguinHarness clone, unless the right files are already in place
misans_ok() { grep ' build/fonts/misans/' scripts/assets.sha256 | sha256sum --quiet -c - >/dev/null 2>&1; }
if ! misans_ok; then
  ph=${PENGUIN_HARNESS_DIR:-}
  [ -n "$ph" ] || fail "MiSans is not in build/fonts/misans/. Clone https://github.com/Prism-Shadow/penguin-harness and run
       PENGUIN_HARNESS_DIR=<that clone> scripts/setup.sh"
  git -C "$ph" cat-file -e "$MISANS_REV^{commit}" 2>/dev/null \
    || fail "$ph does not have commit $MISANS_REV: git -C $ph fetch origin"
  src=packages/ui/src/fonts
  rm -rf build/fonts/misans && mkdir -p build/fonts/misans
  for f in $(git -C "$ph" ls-tree --name-only "$MISANS_REV" "$src/misans/" | grep -E '/misans-[^/]+\.woff2$'); do
    git -C "$ph" show "$MISANS_REV:$f" > "build/fonts/misans/$(basename "$f")"
  done
  git -C "$ph" show "$MISANS_REV:$src/LICENSES/misans.txt" > build/fonts/misans/LICENSE-misans.txt
  # renamed so that a MiSans installed on the render machine can never stand in for these slices
  git -C "$ph" show "$MISANS_REV:$src/misans/misans.css" \
    | sed 's/font-family: "MiSans";/font-family: "PH MiSans";/' > build/fonts/misans/misans.css
fi

# 5. every restored file must match what the published cuts were rendered with
if ! sha256sum --quiet -c scripts/assets.sha256; then
  fail "the files above differ from scripts/assets.sha256"
fi

# 6. the motion check's Python packages, in a virtualenv of their own
PY_PKGS="numpy==2.5.5 opencv-python-headless==5.1.0.95"
if ! .venv/bin/python -c 'import cv2, numpy' 2>/dev/null; then
  python3 -m venv .venv || fail "python3 -m venv failed (on Debian and Ubuntu: apt install python3-venv)"
  .venv/bin/pip install --quiet $PY_PKGS || fail "could not install $PY_PKGS into .venv/"
fi
echo "setup: ok — huashu-motion $HM_REV, $(grep -c . scripts/assets.sha256) files verified, browser $OM_CHROME"
