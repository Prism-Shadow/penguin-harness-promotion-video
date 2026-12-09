#!/bin/bash
# usage: [THEME=dark] [MUSIC=B|C] scripts/finalize.sh en|zh [render.mp4]
# Mixes the voiceover over the film's music (ducked under the voice), normalises the mix to -16 LUFS / -1.5 dBTP,
# and writes dist/penguinharness-promo-$lang.mp4 (1080p, H.264 + AAC, yuv420p, faststart) and a 720p preview.
# For a variant (scripts/variant.sh) the music is its folder's and the files are named after it; MUSIC=B over the
# cut's picture is  MUSIC=B scripts/finalize.sh zh build/zh/out/<render>.mp4  (dist/penguinharness-promo-zh-music-B.mp4).
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/variant.sh
lang=${1:-en}; v=$VARIANT; render=${2:-$(ls -t build/$lang$v/out/*.mp4 | head -1)}
mkdir -p dist build/audio/$lang/tmp
echo "picture  $render"
# 1. voice over a ducked bed: the score and the effects come in 15 dB down and dip further while a line is spoken,
#    so each line stands about 28 dB (median; at least about 20 dB) above them.
#    Both inputs are cut into fixed 100 ms frames first, which makes this step give the same mix on every run
#    (with FFmpeg 7.1 it varied slightly from run to run without them).
ffmpeg -v error -y -i build/audio/$lang/voice.wav -i build/$lang$v/assets/sound.wav -filter_complex \
  "[0:a]asetnsamples=n=4800:p=1,aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][key];\
   [1:a]asetnsamples=n=4800:p=1,aformat=sample_rates=48000:channel_layouts=stereo,volume=-15dB[m];\
   [m][key]sidechaincompress=threshold=0.015:ratio=6:attack=25:release=450:makeup=1[md];\
   [v][md]amix=inputs=2:duration=first:normalize=0[mix]" -map "[mix]" -c:a pcm_s16le build/audio/$lang/tmp/mix-raw$v.wav
# 2. two-pass loudness normalisation of the mix
m=$(ffmpeg -hide_banner -nostats -i build/audio/$lang/tmp/mix-raw$v.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
get() { echo "$m" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i build/audio/$lang/tmp/mix-raw$v.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true,aresample=48000" -c:a pcm_s16le build/audio/$lang/mix$v.wav
# 3. mux: the rendered picture as it is (re-encoded only if it is not H.264 yuv420p), the mix as AAC
vfmt=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name,pix_fmt -of csv=p=0 "$render")
if [ "$vfmt" = "h264,yuv420p" ]; then vopt=(-c:v copy); else vopt=(-c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p); fi
ffmpeg -v error -y -i "$render" -i build/audio/$lang/mix$v.wav -map 0:v:0 -map 1:a:0 "${vopt[@]}" -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart -shortest -metadata title="PenguinHarness" dist/penguinharness-promo-$lang$v.mp4
ffmpeg -v error -y -i dist/penguinharness-promo-$lang$v.mp4 -vf "scale=1280:720:flags=lanczos" -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart dist/penguinharness-promo-$lang$v-720p.mp4
for f in dist/penguinharness-promo-$lang$v.mp4 dist/penguinharness-promo-$lang$v-720p.mp4; do
  echo "$f  $(ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,pix_fmt,r_frame_rate -of compact=p=0:nk=1 "$f" | tr '\n' ' ')"
done
