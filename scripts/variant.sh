# Sourced by the build scripts (bash): which variant of the cut to make. By default the cut itself: the dark theme and
# its score. THEME=light builds the light theme and MUSIC=A|B|C one of the candidate scores (src/index.html, "the
# score"); either, or both, names the project folder build/<lang>$VARIANT and the files dist/penguinharness-promo-<lang>$VARIANT*.
# A variant shares its language's voice and timeline (build/audio/<lang>/, build/<lang>/timeline.js).
VARIANT=
case "${THEME:-dark}" in dark) ;; light) VARIANT+=-light ;; *) echo "THEME is dark or light, not '$THEME'" >&2; exit 1 ;; esac
case "${MUSIC:-}" in '') ;; A|B|C) VARIANT+=-music-$MUSIC ;; *) echo "MUSIC is A, B or C, not '$MUSIC'" >&2; exit 1 ;; esac
