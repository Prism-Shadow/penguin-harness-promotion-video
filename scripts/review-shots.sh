#!/bin/bash
# usage: scripts/review-shots.sh <tag> <lang> "<still times>" [<background t0>]
# Stills of the changed shots from dist/penguinharness-promo-<lang>.mp4 into build/review/<tag>-<lang>/, and, given a time, a
# 2x2 sheet of four frames 0.5 s apart from it that shows whether the background moves.
set -e
cd "$(dirname "$0")/.."
tag=$1; l=$2; d=build/review/$tag-$l; mkdir -p $d
for t in $3; do ffmpeg -v error -y -ss $t -i dist/penguinharness-promo-$l.mp4 -frames:v 1 -q:v 2 $d/still-$t.jpg; done
if [ -n "${4:-}" ]; then
  i=0; for k in 0 0.5 1.0 1.5; do t=$(python3 -c "print($4+$k)"); ffmpeg -v error -y -ss $t -i dist/penguinharness-promo-$l.mp4 -frames:v 1 -vf scale=960:-1 $d/bg-$i.png; i=$((i+1)); done
  ffmpeg -v error -y -i $d/bg-0.png -i $d/bg-1.png -i $d/bg-2.png -i $d/bg-3.png -filter_complex "[0][1]hstack[a];[2][3]hstack[b];[a][b]vstack" $d/bg-motion.png
  rm $d/bg-[0-3].png
fi
ls $d
