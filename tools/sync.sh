#!/bin/bash
# usage: tools/sync.sh <video> <cue-start>...  : voice onset near each subtitle cue start (from the audio alone)
v=$1; shift
for c in "$@"; do
  a=$(python3 -c "print(round($c-1.0,3))")
  on=$(ffmpeg -hide_banner -nostats -ss "$a" -t 2 -i "$v" -vn -af silencedetect=n=${N:--26dB}:d=0.15 -f null - 2>&1 | grep -oE "silence_end: [0-9.]+" | head -1 | cut -d' ' -f2)
  [ -z "$on" ] && on=nan; python3 -c "a=$a;on=float('$on');c=$c;print(f'cue {c:8.3f}  voice onset {a+on:8.3f}  diff {a+on-c:+.3f} s')"
done
