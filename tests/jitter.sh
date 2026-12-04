#!/bin/bash
# usage: tests/jitter.sh <zh|en> [frames]
# For each passage where something should be at rest (tests/jitter-<lang>.txt: name t0 x y w h [frames]), renders consecutive
# exact frames as lossless PNGs straight from the composition and hashes the crop holding the resting elements:
# 1 distinct hash = pixel-identical. The deliberate star twinkle is switched off for the check (window.NO_TWINKLE).
set -e
cd "$(dirname "$0")/.."
. scripts/env.sh
lang=$1; N=${2:-30}; F=build/$lang-still
rm -rf $F && cp -a build/$lang $F && rm -rf $F/out $F/.om && echo "window.LANG = '$lang'; window.NO_TWINKLE = true; window.FREEZE_BG = true;" > $F/lang.js
# ONLY=name1,name2 re-checks just those passages and keeps the other results
[ -z "$ONLY" ] && rm -rf build/review/jitter-$lang; mkdir -p build/review/jitter-$lang
while read -r name t0 x y w h k; do
  n=${k:-$N}   # a passage that rests for less than a second names its own frame count
  [ -z "$name" ] && continue
  [ -n "$ONLY" ] && [[ ",$ONLY," != *",$name,"* ]] && continue
  rm -f build/review/jitter-$lang/$name.md5
  times=$(python3 -c "print(','.join(f'{(round($t0*30)+i)/30:.4f}' for i in range($n)))")
  $OM still $F --at "$times" >/dev/null
  for f in $(ls $F/index-*s.png | sort -t- -k2 -g); do ffmpeg -v error -i "$f" -vf "crop=$w:$h:$x:$y" -f md5 - 2>/dev/null >> build/review/jitter-$lang/$name.md5; rm "$f"; done
  echo "$name  t=$t0..+$n frames  crop ${w}x${h}+${x}+${y}  distinct=$(sort -u build/review/jitter-$lang/$name.md5 | wc -l)/$(wc -l < build/review/jitter-$lang/$name.md5)"
done < tests/jitter-$lang.txt
rm -rf $F
