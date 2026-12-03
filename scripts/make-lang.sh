#!/bin/bash
# usage: tools/make-lang.sh [zh] [en]
# film/ is the one source (index.html, glyphs.js, assets/, vendor/). Each language gets a project folder
# film-<lang>/ that om renders: a copy of index.html, lang.js, its own timeline.js (tools/build_audio.py)
# and its own assets/sound.wav (om sound); everything else is linked back to film/.
set -e
cd "$(dirname "$0")/.."
for f in film/vendor/gsap.min.js film/vendor/om.js film/assets/fonts/Inter-var.woff film/assets/fonts/misans/misans.css; do
  [ -f "$f" ] || { echo "make-lang: $f is missing — run tools/setup.sh first (see README)" >&2; exit 1; }
done
for lang in "${@:-zh en}"; do
  for l in $lang; do
    d=film-$l
    mkdir -p $d/assets
    cp film/index.html $d/index.html
    echo "window.LANG = '$l';" > $d/lang.js
    ln -sfn ../film/glyphs.js $d/glyphs.js
    ln -sfn ../film/vendor $d/vendor
    for a in brand fonts market icons; do ln -sfn ../../film/assets/$a $d/assets/$a; done
    echo "$d ready"
  done
done
