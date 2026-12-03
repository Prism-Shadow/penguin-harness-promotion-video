#!/bin/bash
# usage: FILM=build/zh scripts/guides.sh <tag> <t1,t2,...>
# Stills with the layout grid drawn over them: 120 px outer margins, the centre lines, the 12-column grid
# (118 px columns, 24 px gutters), the eyebrow/headline lines (84, 124), the content floor (880) and the subtitle line (966).
set -e
cd "$(dirname "$0")/.."
FILM=${FILM:-build/zh} scripts/stills.sh "$1-raw" "$2" 1920 >/dev/null
v=""
for k in $(seq 0 11); do x=$((120 + k * 142)); v="$v,drawbox=x=$x:y=0:w=1:h=1080:color=0x00e5ff@0.35:t=fill,drawbox=x=$((x + 118)):y=0:w=1:h=1080:color=0x00e5ff@0.35:t=fill"; done
f="drawbox=x=120:y=0:w=2:h=1080:color=0xff2bd6@0.9:t=fill,drawbox=x=1798:y=0:w=2:h=1080:color=0xff2bd6@0.9:t=fill,drawbox=x=959:y=0:w=2:h=1080:color=0xffe100@0.9:t=fill,drawbox=x=0:y=539:w=1920:h=2:color=0xffe100@0.7:t=fill"
f="$f,drawbox=x=0:y=84:w=1920:h=1:color=0xff2bd6@0.7:t=fill,drawbox=x=0:y=124:w=1920:h=1:color=0xff2bd6@0.7:t=fill,drawbox=x=0:y=880:w=1920:h=2:color=0xff6a00@0.9:t=fill,drawbox=x=0:y=966:w=1920:h=1:color=0xff6a00@0.6:t=fill$v"
mkdir -p build/review/$1
for p in build/review/$1-raw/*.jpg; do ffmpeg -v error -y -i "$p" -vf "$f,scale=1280:-1" -q:v 3 "build/review/$1/$(basename "$p")"; done
rm -rf build/review/$1-raw
ls build/review/$1
