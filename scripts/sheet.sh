#!/bin/bash
# usage: sheet.sh <video> <outprefix> <every_seconds> [cols] [width]
set -e
v="$1"; out="$2"; every="$3"; cols="${4:-6}"; w="${5:-384}"
font=${SHEET_FONT:-/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf}   # the time stamps' face
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
n=$(python3 -c "import math;print(math.ceil($dur/$every))")
rows=$(( (n + cols - 1) / cols )); [ $rows -gt 6 ] && rows=6
per=$((cols*rows)); pages=$(( (n + per - 1) / per ))
ffmpeg -v error -y -i "$v" -vf "fps=1/$every,scale=$w:-1,drawtext=fontfile=$font:text='%{pts\:hms}':x=6:y=6:fontsize=18:fontcolor=yellow:box=1:boxcolor=black@0.6,tile=${cols}x${rows}:padding=4:color=white" -frames:v $pages "${out}-%d.png"
ls "${out}"-*.png
