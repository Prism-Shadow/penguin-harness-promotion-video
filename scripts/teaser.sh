#!/bin/bash
# usage: [THEME=dark] [MUSIC=v8|B|C] scripts/teaser.sh [--build] [zh] [en]   (default: both)
# The 15-second teaser, from src/teaser/ and the voice lines in assets/voice/teaser/:
# builds build/teaser-<lang>/, scores it, renders the picture and mixes dist/penguinharness-teaser-<lang>.mp4.
# By default it is the light theme with the score src/teaser/music/A.abc. THEME=dark renders the dark theme, and MUSIC
# plays another score from src/teaser/music/ (v8, the orchestral score the teaser had until v9; B; C). Either adds a
# tag to the build and the film: build/teaser-zh-dark-music-v8/, dist/penguinharness-teaser-zh-dark-music-v8.mp4.
# --build stops before the render, for stills (FILM=build/teaser-zh scripts/stills.sh …) or the studio.
# Needs scripts/setup.sh to have run once.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
# the gain that brings a file to a loudness (LUFS)
gain_to() { ffmpeg -hide_banner -nostats -i "$2" -af ebur128 -f null - 2>&1 | awk -v to="$1" '/I:/ {i = $2} END {print to - i}'; }
build=; [ "${1:-}" = --build ] && { build=1; shift; }
theme=${THEME:-light} music=${MUSIC:-A}
case $theme in dark | light) ;; *) echo "THEME is light or dark, not $theme" >&2; exit 1 ;; esac
[ -f src/teaser/music/$music.abc ] || { echo "no score src/teaser/music/$music.abc" >&2; exit 1; }
tag=; [ "$theme" = light ] || tag=-$theme; [ "$music" = A ] || tag+=-music-$music
for lang in ${*:-zh en}; do
  d=build/teaser-$lang$tag a=build/audio/teaser-$lang$tag
  mkdir -p $d/assets $a dist
  cp src/teaser/index.html src/teaser/scene.js $d/
  echo "window.LANG = '$lang'; window.THEME = '$theme'; window.MUSIC = '$music';" > $d/lang.js
  # the score takes the place of the om-score block's placeholder
  python3 -c 'import re, sys; p, abc = sys.argv[1], open(sys.argv[2]).read(); h = open(p).read()
h, n = re.subn(r"(<script type=\"text/vnd.abc\" id=\"om-score\">\n).*?(</script>)", lambda m: m[1] + abc + m[2], h, count=1, flags=re.S)
assert n == 1, "no om-score block"; open(p, "w").write(h)' $d/index.html src/teaser/music/$music.abc
  ln -sfn ../vendor $d/vendor
  ln -sfn ../../fonts $d/assets/fonts
  ln -sfn ../../../assets/brand $d/assets/brand
  "$OM" sound $d
  [ -z "$build" ] || continue
  rm -rf $d/out
  "$OM" render $d
  # the voice lines, each at its time, then the music ducked under them (both run on past the end: the compressor drops its last second), then the mix at -16 LUFS.
  # The duck's threshold is low enough that the quiet syllables duck the music too, so it stays down across a whole line
  # (at 0.015 the bed between them was enough for "一堆" in zh line 1 to read back as "一对")
  trim=silenceremove=start_periods=1:start_threshold=-45dB
  n=0 clips=() graph= pads=
  while read -r id at; do
    ffmpeg -nostdin -v error -y -i assets/voice/teaser/$id.wav -af "$trim:start_silence=0.03,areverse,$trim:start_silence=0.06,areverse" -ar 48000 -c:a pcm_s16le $a/$id.wav
    clips+=(-i $a/$id.wav)
    graph+="[$n:a]volume=$(gain_to -15 $a/$id.wav)dB,alimiter=limit=0.8:level=0,adelay=$at:all=1[v$n];" pads+="[v$n]" n=$((n + 1))
  done < <(python3 -c 'import json, sys; [print(s["id"], round(s["at"] * 1000)) for s in json.load(open("src/teaser/narration.json")) if s["id"].startswith(sys.argv[1])]' $lang)
  ffmpeg -v error -y "${clips[@]}" -filter_complex "$graph${pads}amix=inputs=$n:normalize=0,apad=whole_dur=17[v]" -map "[v]" -c:a pcm_s16le $a/voice.wav
  ffmpeg -v error -y -i $a/voice.wav -i $d/assets/sound.wav -filter_complex \
    "[0:a]asetnsamples=n=4800:p=1,aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][key];\
     [1:a]apad=pad_dur=2,asetnsamples=n=4800:p=1,aformat=sample_rates=48000:channel_layouts=stereo[m];\
     [m][key]sidechaincompress=threshold=0.003:ratio=4:attack=20:release=110[md];\
     [v][md]amix=inputs=2:duration=first:normalize=0,atrim=0:15[mix]" -map "[mix]" -c:a pcm_s16le $a/mix-raw.wav
  ffmpeg -v error -y -i $a/mix-raw.wav -af "volume=$(gain_to -16 $a/mix-raw.wav)dB,alimiter=limit=0.8:level=0" -c:a pcm_s16le $a/mix.wav
  out=dist/penguinharness-teaser-$lang$tag.mp4
  ffmpeg -v error -y -i $d/out/*.mp4 -i $a/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -t 15 \
    -movflags +faststart -metadata title="PenguinHarness" $out
  echo "$out  $(ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_frames -of compact=p=0:nk=1 $out | tr '\n' ' ')"
done
