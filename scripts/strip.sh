#!/bin/bash
# usage: scripts/strip.sh <video> <t0> <seconds> <fps> <out.png> [cols] — a tiled strip of frames with timestamps
set -e
v=$1; t0=$2; d=$3; fps=$4; out=$5; cols=${6:-4}
font=${SHEET_FONT:-/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf}   # the time stamps' face
n=$(python3 -c "import math;print(math.ceil($d*$fps))"); rows=$(( (n + cols - 1) / cols ))
ffmpeg -v error -y -ss $t0 -i "$v" -t $d -vf "fps=$fps,scale=480:-1,drawtext=fontfile=$font:text='%{pts\:hms}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=${cols}x${rows}:padding=4:color=white" -frames:v 1 "$out"
