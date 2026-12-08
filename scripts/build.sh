#!/bin/bash
# usage: [THEME=light] [MUSIC=A|B|C] scripts/build.sh [zh] [en]   (default: both)
# Everything before the picture, from what is in the repository: lay out the voice (build/audio/<lang>/voice.wav,
# build/<lang>/timeline.js, dist/penguinharness-promo-<lang>.srt), build the language's project folder and score it.
# build/<lang>/ can then be rendered (scripts/render.sh), taken stills of, or opened in the studio (scripts/om studio).
# THEME and MUSIC build a variant's folder, build/<lang>-light/ or build/<lang>-music-A/ (scripts/variant.sh), instead.
# Needs scripts/setup.sh to have run once. No TTS key: the voice clips in assets/voice/<lang>/ are the source.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
. scripts/variant.sh
langs=${*:-zh en}
for l in $langs; do python3 scripts/build_audio.py --lang $l; done
scripts/make-lang.sh $langs
for l in $langs; do "$OM" sound build/$l$VARIANT; done
