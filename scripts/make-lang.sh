#!/bin/bash
# usage: scripts/make-lang.sh [zh] [en]
# src/ and assets/ are the one source. Each language gets a project folder
# build/<lang>/ that om renders: a copy of index.html, lang.js, its own timeline.js (scripts/build_audio.py)
# and its own assets/sound.wav (om sound); everything else is linked back to the source and to
# the files scripts/setup.sh restored (build/vendor/, build/fonts/).
set -e
cd "$(dirname "$0")/.."
for f in build/vendor/gsap.min.js build/vendor/om.js build/fonts/Inter-var.woff build/fonts/misans/misans.css; do
  [ -f "$f" ] || { echo "make-lang: $f is missing — run scripts/setup.sh first (see README)" >&2; exit 1; }
done
for lang in "${@:-zh en}"; do
  for l in $lang; do
    d=build/$l
    mkdir -p $d/assets
    cp src/index.html $d/index.html
    echo "window.LANG = '$l';" > $d/lang.js
    ln -sfn ../../src/glyphs.js $d/glyphs.js
    ln -sfn ../vendor $d/vendor
    ln -sfn ../../fonts $d/assets/fonts
    for a in brand market icons; do ln -sfn ../../../assets/$a $d/assets/$a; done
    echo "$d ready"
  done
done
