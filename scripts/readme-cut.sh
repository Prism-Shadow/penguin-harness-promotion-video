#!/bin/bash
# usage: [SIZE=9500000] [WIDTH=1280] scripts/readme-cut.sh en|zh [film.mp4]
# The README cut: the finished film re-encoded to fit under GitHub's 10 MB limit for a video dragged into a comment,
# which is what lets a README play it inline. From dist/penguinharness-promo-$lang.mp4 (or the film given, such as a
# release's full-resolution asset) it writes dist/penguinharness-promo-$lang-readme.mp4: H.264 in two passes at the
# video bitrate that brings the file to SIZE bytes (default 9.5 MB, decimal), WIDTH pixels wide (default 1280, 720p),
# 30 fps, AAC 64 kbps, faststart. The picture is the film's as it is, subtitles included. It stops if the result is
# not under SIZE.
set -euo pipefail
cd "$(dirname "$0")/.."
lang=${1:?usage: scripts/readme-cut.sh en|zh [film.mp4]}
src=${2:-dist/penguinharness-promo-$lang.mp4}
size=${SIZE:-9500000} width=${WIDTH:-1280} abr=64
[ -f "$src" ] || { echo "$src is missing: run scripts/render.sh $lang, or name the film" >&2; exit 1; }
out=dist/penguinharness-promo-$lang-readme.mp4
mkdir -p dist build/readme-cut
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
# the video's share of the budget, in kbps: the whole budget over the length, less the audio, less 3% for the
# container and the encoder's overshoot
vbr=$(awk -v s="$size" -v d="$dur" -v a="$abr" 'BEGIN { printf "%d", (s * 8 / d / 1000 - a) * 0.97 }')
echo "$src  ${dur}s  -> video ${vbr} kbps, audio ${abr} kbps, ${width} wide"
log=build/readme-cut/$lang
x264=(-c:v libx264 -preset slow -b:v ${vbr}k -maxrate $((vbr * 2))k -bufsize $((vbr * 4))k -pix_fmt yuv420p
  -vf "scale=$width:-2:flags=lanczos,fps=30" -passlogfile "$log")
ffmpeg -nostdin -v error -y -i "$src" -map 0:v:0 "${x264[@]}" -pass 1 -an -f mp4 /dev/null
ffmpeg -nostdin -v error -y -i "$src" -map 0:v:0 -map 0:a:0 "${x264[@]}" -pass 2 \
  -c:a aac -b:a ${abr}k -ar 48000 -ac 2 -movflags +faststart -metadata title="PenguinHarness" "$out"
rm -f "$log"-*.log "$log"-*.log.mbtree
bytes=$(stat -c %s "$out" 2>/dev/null || stat -f %z "$out")
echo "$out  $bytes bytes  $(ffprobe -v error -show_entries format=duration:stream=codec_name,width,height -of compact=p=0:nk=1 "$out" | tr '\n' ' ')"
[ "$bytes" -lt "$size" ] || { echo "$out is $bytes bytes, not under $size: lower SIZE or WIDTH and run it again" >&2; exit 1; }
