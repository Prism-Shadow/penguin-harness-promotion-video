#!/bin/bash
# usage: tools/final-checks.sh — the delivery checks on both finished cuts:
# English text, wording, loudness and peaks, voice onsets at the restored lines, mix-vs-voice lag.
cd "$(dirname "$0")/.."
tools/en-check.sh
echo "limit/only in en: $(cat narration-en.json out/penguinharness-promo-en.srt | grep -ciE '\blimit|\bonly\b')   限制 in zh: $(cat narration-zh.json out/penguinharness-promo-zh.srt | grep -c '限制')"
for l in zh en; do
  echo "== $l  $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/penguinharness-promo-$l.mp4) s"
  ffmpeg -hide_banner -nostats -i out/penguinharness-promo-$l.mp4 -vn -af ebur128=peak=true -f null - 2>&1 | grep -A20 Summary | grep -E "I:|LRA:|Peak:" | tr -s ' ' | tr '\n' ' '; echo
  c=$(python3 -c "
import json
s=open('film-$l/timeline.js').read(); d=json.loads(s[s.index('{'):s.rindex('}')+1])
print(' '.join(str(x['start']) for x in d['segments'] if x['id'] in ('s07','s09','s10b','s14','s15','s16','s17','s18','s19','s21')))")
  echo "voice onset vs cue:"; tools/sync.sh audio/$l/voice.wav $c
  echo "final mix vs voice:"; python3 tools/offset.py out/penguinharness-promo-$l.mp4 audio/$l/voice.wav $c
done
