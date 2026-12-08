#!/bin/bash
# usage: [THEME=light] [MUSIC=A|B|C] scripts/make-lang.sh [zh] [en]
# src/ and assets/ are the one source. Each language gets a project folder
# build/<lang>/ that om renders: a copy of index.html, lang.js, its own timeline.js (scripts/build_audio.py)
# and its own assets/sound.wav (om sound); everything else is linked back to the source and to
# the files scripts/setup.sh restored (build/vendor/, build/fonts/).
# THEME and MUSIC make a variant instead (scripts/variant.sh): build/<lang>-light/, build/<lang>-music-A/ and so on,
# the same page with lang.js also setting window.THEME or window.MUSIC, its timeline.js linked to the language's.
set -e
cd "$(dirname "$0")/.."
. scripts/variant.sh
for f in build/vendor/gsap.min.js build/vendor/om.js build/fonts/Inter-var.woff build/fonts/misans/misans.css; do
  [ -f "$f" ] || { echo "make-lang: $f is missing — run scripts/setup.sh first (see README)" >&2; exit 1; }
done
for lang in "${@:-zh en}"; do
  for l in $lang; do
    d=build/$l$VARIANT
    mkdir -p $d/assets
    cp src/index.html $d/index.html
    echo "window.LANG = '$l';" > $d/lang.js
    if [ -n "$VARIANT" ]; then
      [ "${THEME:-dark}" = dark ] || echo "window.THEME = '$THEME';" >> $d/lang.js
      [ -z "${MUSIC:-}" ] || echo "window.MUSIC = '$MUSIC';" >> $d/lang.js
      ln -sfn ../$l/timeline.js $d/timeline.js
    fi
    ln -sfn ../../src/glyphs.js $d/glyphs.js
    ln -sfn ../vendor $d/vendor
    ln -sfn ../../fonts $d/assets/fonts
    for a in brand market icons; do ln -sfn ../../../assets/$a $d/assets/$a; done
    echo "$d ready"
  done
done
