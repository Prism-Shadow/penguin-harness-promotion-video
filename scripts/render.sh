#!/bin/bash
# usage: [THEME=light] [MUSIC=A|B|C] scripts/render.sh [zh] [en]   (default: both)
# The whole cut for each language from what is in the repository: build it (scripts/build.sh), render the picture
# and mix: dist/penguinharness-promo-<lang>.mp4, -<lang>-720p.mp4 and .srt.
# THEME and MUSIC render a variant (scripts/variant.sh): dist/penguinharness-promo-<lang>-light.mp4 and so on.
# Needs scripts/setup.sh to have run once. No TTS key: the voice clips in assets/voice/<lang>/ are the source.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
. scripts/variant.sh
langs=${*:-zh en}
scripts/build.sh $langs
for l in $langs; do "$OM" render build/$l$VARIANT; scripts/finalize.sh $l; done
