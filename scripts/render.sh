#!/bin/bash
# usage: tools/render.sh [zh] [en]   (default: both)
# The whole cut for each language from what is in the repository: lay out the voice (audio/<lang>/voice.wav,
# film-<lang>/timeline.js, out/penguinharness-promo-<lang>.srt), build the language's project folder, score it,
# render the picture and mix: out/penguinharness-promo-<lang>.mp4 and -<lang>-720p.mp4.
# Needs tools/setup.sh to have run once. No TTS key: the voice clips in audio/<lang>/clips are the source.
set -euo pipefail
cd "$(dirname "$0")/.."
. tools/env.sh
langs=${*:-zh en}
for l in $langs; do python3 tools/build_audio.py --lang $l; done
tools/make-lang.sh $langs
for l in $langs; do "$OM" sound film-$l; "$OM" render film-$l; tools/finalize.sh $l; done
