#!/bin/bash
# usage: scripts/render.sh [zh] [en]   (default: both)
# The whole cut for each language from what is in the repository: build it (scripts/build.sh), render the picture
# and mix: dist/penguinharness-promo-<lang>.mp4, -<lang>-720p.mp4 and .srt.
# Needs scripts/setup.sh to have run once. No TTS key: the voice clips in assets/voice/<lang>/ are the source.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
langs=${*:-zh en}
scripts/build.sh $langs
for l in $langs; do "$OM" render build/$l; scripts/finalize.sh $l; done
