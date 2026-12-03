#!/bin/bash
# usage: tests/final-checks.sh — the delivery checks on both finished cuts:
# English text, wording, loudness and peaks, voice onsets at the restored lines, mix-vs-voice lag.
cd "$(dirname "$0")/.."
tests/en-check.sh
echo "limit/only in en: $(cat src/narration-en.json dist/penguinharness-promo-en.srt | grep -ciE '\blimit|\bonly\b')   限制 in zh: $(cat src/narration-zh.json dist/penguinharness-promo-zh.srt | grep -c '限制')"
for l in zh en; do
  echo "== $l  $(ffprobe -v error -show_entries format=duration -of csv=p=0 dist/penguinharness-promo-$l.mp4) s"
  ffmpeg -hide_banner -nostats -i dist/penguinharness-promo-$l.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|LRA:|Peak:" | tr -s ' ' | tr '\n' ' '; echo
  c=$(python3 -c "
import json
s=open('build/$l/timeline.js').read(); d=json.loads(s[s.index('{'):s.rindex('}')+1])
print(' '.join(str(x['start']) for x in d['segments'] if x['id'] in ('s07','s09','s10b','s14','s15','s16','s17','s18','s19','s21')))")
  echo "voice onset vs cue:"; tests/sync.sh build/audio/$l/voice.wav $c
  echo "final mix vs voice:"; python3 tests/offset.py dist/penguinharness-promo-$l.mp4 build/audio/$l/voice.wav $c
done
