#!/bin/bash
# usage: [FILM=film-en] tools/stills.sh <tag> <t1,t2,...> [width]
# Renders stills of a language folder (default film-zh, built by tools/make-lang.sh) at those times into review/<tag>/ as JPGs (default 1280 wide).
set -e
cd "$(dirname "$0")/.."
. tools/env.sh
tag=$1; times=$2; w=${3:-1280}
mkdir -p review/$tag
$OM still ${FILM:-film-zh} --at "$times" >/dev/null
for f in ${FILM:-film-zh}/index-*s.png; do
  b=$(basename "$f" .png); t=${b#index-}
  ffmpeg -v error -y -i "$f" -vf scale=$w:-1 -q:v 3 "review/$tag/$t.jpg"
  rm "$f"
done
ls review/$tag
