#!/bin/bash
# usage: [FILM=build/en] scripts/stills.sh <tag> <t1,t2,...> [width]
# Renders stills of a language folder (default build/zh, built by scripts/make-lang.sh) at those times into build/review/<tag>/ as JPGs (default 1280 wide).
set -e
cd "$(dirname "$0")/.."
. scripts/env.sh
tag=$1; times=$2; w=${3:-1280}
mkdir -p build/review/$tag
$OM still ${FILM:-build/zh} --at "$times" >/dev/null
for f in ${FILM:-build/zh}/index-*s.png; do
  b=$(basename "$f" .png); t=${b#index-}
  ffmpeg -v error -y -i "$f" -vf scale=$w:-1 -q:v 3 "build/review/$tag/$t.jpg"
  rm "$f"
done
ls build/review/$tag
