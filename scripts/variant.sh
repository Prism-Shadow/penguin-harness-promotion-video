# Sourced by the build scripts (bash): which variant of the cut to make. By default the cut itself: the light theme and
# its written score (src/index.html, the om-score block). THEME=dark builds the dark theme and MUSIC=B|C one of the two
# other candidate scores (src/index.html, "the score"); either, or both, names the project folder build/<lang>$VARIANT
# and the files dist/penguinharness-promo-<lang>$VARIANT*. A variant shares its language's voice and timeline
# (build/audio/<lang>/, build/<lang>/timeline.js).
VARIANT=
case "${THEME:-light}" in light) ;; dark) VARIANT+=-dark ;; *) echo "THEME is light or dark, not '$THEME'" >&2; exit 1 ;; esac
case "${MUSIC:-A}" in A) ;; B|C) VARIANT+=-music-$MUSIC ;; *) echo "MUSIC is A, B or C, not '$MUSIC'" >&2; exit 1 ;; esac
