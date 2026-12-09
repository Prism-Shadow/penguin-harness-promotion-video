#!/bin/bash
# usage: [TEASER=manage|tune|customise] [THEME=dark] [MUSIC=<score>] scripts/teaser.sh [--build] [en] [zh]   (default: all three, both languages)
# The three teasers (18 s in Chinese, 19 s in English), from src/teaser/ and the voice lines in assets/voice/teaser/: for each teaser and
# language it builds build/teaser-<teaser>-<lang>/, scores it, renders the picture and mixes
# dist/penguinharness-teaser-<teaser>-<lang>.mp4. TEASER names one teaser (or several, space-separated).
# By default it is the light theme with the score src/teaser/music/A.abc. THEME=dark renders the dark theme, and MUSIC
# plays another score from src/teaser/music/. Either adds a tag to the build and the film:
# build/teaser-manage-zh-dark/, dist/penguinharness-teaser-manage-zh-dark.mp4.
# --build stops before the render, for stills (FILM=build/teaser-manage-zh scripts/stills.sh …) or the studio; lines
# not yet recorded are timed from their estimated length ("est" in src/teaser/narration.json).
# Needs scripts/setup.sh to have run once.
set -euo pipefail
cd "$(dirname "$0")/.."
. scripts/env.sh
# the length of each film, in whole frames: the English lines run about a second longer than the Chinese
dur_of() { case $1 in en) echo 19 ;; *) echo 18 ;; esac; }
# the gain that brings a file to a loudness (LUFS)
gain_to() { ffmpeg -hide_banner -nostats -i "$2" -af ebur128 -f null - 2>&1 | awk -v to="$1" '/I:/ {i = $2} END {print to - i}'; }
build=; [ "${1:-}" = --build ] && { build=1; shift; }
theme=${THEME:-light} music=${MUSIC:-A}
case $theme in dark | light) ;; *) echo "THEME is light or dark, not $theme" >&2; exit 1 ;; esac
[ -f src/teaser/music/$music.abc ] || { echo "no score src/teaser/music/$music.abc" >&2; exit 1; }
tag=; [ "$theme" = light ] || tag=-$theme; [ "$music" = A ] || tag+=-music-$music
for teaser in ${TEASER:-manage tune customise}; do
case $teaser in manage | tune | customise) ;; *) echo "TEASER is manage, tune or customise, not $teaser" >&2; exit 1 ;; esac
for lang in ${*:-en zh}; do
  d=build/teaser-$teaser-$lang$tag a=build/audio/teaser-$teaser-$lang$tag
  DUR=$(dur_of $lang)
  mkdir -p $d/assets $a dist
  cp src/teaser/index.html src/teaser/*.js src/glyphs.js $d/
  sed -i "s/data-duration=\"18\"/data-duration=\"$DUR\"/" $d/index.html
  echo "window.LANG = '$lang'; window.THEME = '$theme'; window.MUSIC = '$music'; window.TEASER = '$teaser'; window.DUR = $DUR;" > $d/lang.js
  # this teaser's lines: the hook, its question (q) and answer (a), the name. Each recorded clip is trimmed of its
  # silence first; its length then times the picture (lines.js), else the line's estimate does
  ids="$lang-hook $lang-$teaser-q $lang-$teaser-a $lang-name"
  trim=silenceremove=start_periods=1:start_threshold=-45dB
  for id in $ids; do
    rm -f $a/$id.wav
    [ -f assets/voice/teaser/$id.wav ] || continue
    ffmpeg -nostdin -v error -y -i assets/voice/teaser/$id.wav -af "$trim:start_silence=0.03,areverse,$trim:start_silence=0.06,areverse" -ar 48000 -c:a pcm_s16le $a/$id.wav
  done
  python3 - $lang $teaser $a > $d/lines.js <<'EOF'
import json, os, sys, wave
lang, teaser, a = sys.argv[1:]
keys = {f"{lang}-hook": "hook", f"{lang}-{teaser}-q": "q", f"{lang}-{teaser}-a": "a", f"{lang}-name": "name"}
out = {}
for s in json.load(open("src/teaser/narration.json", encoding="utf-8")):
    if s["id"] in keys:
        p = f"{a}/{s['id']}.wav"
        dur = (lambda w: w.getnframes() / w.getframerate())(wave.open(p)) if os.path.exists(p) else s["est"]
        out[keys[s["id"]]] = {"at": s["at"], "dur": round(dur, 3), "marks": s["marks"]}
assert len(out) == 4, f"narration.json lacks lines for {lang} {teaser}"
print("window.LINES = " + json.dumps(out) + ";")
EOF
  # the score takes the place of the om-score block's placeholder
  python3 -c 'import re, sys; p, abc = sys.argv[1], open(sys.argv[2]).read(); h = open(p).read()
h, n = re.subn(r"(<script type=\"text/vnd.abc\" id=\"om-score\">\n).*?(</script>)", lambda m: m[1] + abc + m[2], h, count=1, flags=re.S)
assert n == 1, "no om-score block"; open(p, "w").write(h)' $d/index.html src/teaser/music/$music.abc
  ln -sfn ../vendor $d/vendor
  ln -sfn ../../fonts $d/assets/fonts
  ln -sfn ../../../assets/brand $d/assets/brand
  "$OM" sound $d
  [ -z "$build" ] || continue
  for id in $ids; do [ -f $a/$id.wav ] || { echo "$id is not recorded (assets/voice/teaser/$id.wav)" >&2; exit 1; }; done
  rm -rf $d/out
  "$OM" render $d
  # the score and the effects as two stems, each at om's -14 LUFS (the mix below sets their levels): the page plays the
  # score alone with window.STEM = 'music', and om plays the effects alone with --music off
  s=$d-stems; rm -rf $s; mkdir -p $s/assets
  cp $d/index.html $d/*.js $s/; cp $d/assets/sound.wav $s/assets/
  ln -sfn ../vendor $s/vendor; ln -sfn ../../fonts $s/assets/fonts; ln -sfn ../../../assets/brand $s/assets/brand
  { cat $d/lang.js; echo "window.STEM = 'music';"; } > $s/lang.js
  "$OM" sound $s --fresh > /dev/null; cp $s/assets/sound.wav $a/music.wav
  cp $d/lang.js $s/lang.js
  "$OM" sound $s --music off --fresh > /dev/null; cp $s/assets/sound.wav $a/fx.wav
  # the voice lines, each at its time
  n=0 clips=() graph= pads=
  while read -r id at; do
    clips+=(-i $a/$id.wav)
    graph+="[$n:a]volume=$(gain_to -15 $a/$id.wav)dB,alimiter=limit=0.8:level=0,adelay=$at:all=1[v$n];" pads+="[v$n]" n=$((n + 1))
  done < <(python3 -c 'import json, sys; ids = sys.argv[1].split(); [print(s["id"], round(s["at"] * 1000)) for s in json.load(open("src/teaser/narration.json")) if s["id"] in ids]' "$ids")
  ffmpeg -v error -y "${clips[@]}" -filter_complex "$graph${pads}amix=inputs=$n:normalize=0,apad=whole_dur=$((DUR + 2))[v]" -map "[v]" -c:a pcm_s16le $a/voice.wav
  # L, 0 to 1: 1 while a line plays, from just before its first word to just after its last, with gaps under 0.45 s
  # bridged, so the music stays down through a whole line and between close lines instead of rising between words
  L=$(python3 - "$ids" $a <<'EOF'
import json, sys, wave
ids, a = sys.argv[1].split(), sys.argv[2]
spans = []
for s in json.load(open("src/teaser/narration.json")):
    if s["id"] in ids:
        w = wave.open(f"{a}/{s['id']}.wav"); spans.append([s["at"] - 0.04, s["at"] + w.getnframes() / w.getframerate() + 0.06])
m = []
for x, y in sorted(spans):
    if m and x - m[-1][1] < 0.45: m[-1][1] = max(m[-1][1], y)
    else: m.append([x, y])
print("min(1," + "+".join(f"clip(min((t-{x - 0.05:.3f})/0.05,({y + 0.15:.3f}-t)/0.15),0,1)" for x, y in m) + ")")
EOF
)
  # The music is a bed: at music_db in the gaps, and while a line plays duck_db lower still, with 1–4 kHz (where the voice
  # is understood) carved out. Under the name, which the score's hit lands on, it goes name_db lower again, so the
  # name too stands 25 dB above it. The effects sit below the voice, fx_duck_db lower while it speaks. Then the mix at -16 LUFS.
  music_db=-15 duck_db=-11 name_db=-6 carve_db=-9 fx_db=-15 fx_duck_db=-9
  # N, 0 to 1: 1 while the name is said
  N=$(python3 - $lang-name $a <<'EOF'
import json, sys, wave
id, a = sys.argv[1:]
at = next(s["at"] for s in json.load(open("src/teaser/narration.json")) if s["id"] == id)
w = wave.open(f"{a}/{id}.wav"); y = at + w.getnframes() / w.getframerate()
print(f"clip(min((t-{at - 0.1:.3f})/0.1,({y + 0.15:.3f}-t)/0.15),0,1)")
EOF
)
  ffmpeg -v error -y -i $a/voice.wav -i $a/music.wav -i $a/fx.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:$DUR[v];\
     [1:a]aformat=sample_rates=48000:channel_layouts=stereo,asetnsamples=n=240:p=0,volume=${music_db}dB,asplit=2[dry][wet];\
     [wet]equalizer=f=1400:t=o:w=1:g=$carve_db,equalizer=f=2800:t=o:w=1:g=$carve_db[carved];\
     [dry]volume='1-$L':eval=frame[m1];\
     [carved]volume='$L*pow(10,$duck_db/20)*(1-(1-pow(10,$name_db/20))*$N)':eval=frame[m2];\
     [m1][m2]amix=inputs=2:normalize=0,atrim=0:$DUR,asplit=2[m][mbed];\
     [2:a]aformat=sample_rates=48000:channel_layouts=stereo,asetnsamples=n=240:p=0,volume='pow(10,$fx_db/20)*(1-(1-pow(10,$fx_duck_db/20))*$L)':eval=frame,atrim=0:$DUR,asplit=2[f][fbed];\
     [v][m][f]amix=inputs=3:normalize=0,afade=t=out:st=$(awk -v d=$DUR "BEGIN { print d - 0.3 }"):d=0.3[mix]" \
    -map "[mix]" -c:a pcm_s16le $a/mix-raw.wav -map "[mbed]" -c:a pcm_s16le $a/music-bed.wav -map "[fbed]" -c:a pcm_s16le $a/fx-bed.wav
  ffmpeg -v error -y -i $a/mix-raw.wav -af "volume=$(gain_to -16 $a/mix-raw.wav)dB,alimiter=limit=0.8:level=0" -c:a pcm_s16le $a/mix.wav
  out=dist/penguinharness-teaser-$teaser-$lang$tag.mp4
  ffmpeg -v error -y -i $d/out/*.mp4 -i $a/mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -t $DUR \
    -movflags +faststart -metadata title="PenguinHarness" $out
  echo "$out  $(ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,pix_fmt,r_frame_rate,nb_frames -of compact=p=0:nk=1 $out | tr '\n' ' ')"
done
done
