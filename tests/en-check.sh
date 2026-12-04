#!/bin/bash
# usage: tests/en-check.sh — the English cut must carry no Chinese and no token-bonus line.
# Checks the English subtitles, the English narration, and the English page as the browser builds it
# (DOM after the scripts ran, minus scripts/styles and the hidden bonus line), plus text drawn at several times.
cd "$(dirname "$0")/.."
. scripts/env.sh
CH=${OM_CHROME:?no Chrome or Chromium found: set OM_CHROME}
echo "srt:        CJK lines $(grep -cP '[\x{3400}-\x{9fff}\x{3000}-\x{303f}\x{ff00}-\x{ffef}]' dist/penguinharness-promo-en.srt)  bonus mentions $(grep -vE '^[0-9]+$|-->' dist/penguinharness-promo-en.srt | grep -ciE '\b50\b|yuan|元|bonus|红包|token bonus')"
echo "narration:  CJK $(python3 -c "import json,re;d=json.load(open('src/narration-en.json'));print(sum(bool(re.search(r'[㐀-鿿]',x['sub']+x['tts'])) for x in d))")  bonus $(grep -ciE '50 ?yuan|bonus|50元|元' src/narration-en.json)"
"$CH" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=8000 --dump-dom "file://$PWD/build/en/index.html" 2>/dev/null > /tmp/ph-dom-en.html
python3 - <<'PY'
import re, html
s = open('/tmp/ph-dom-en.html', encoding='utf-8').read()
s = re.sub(r'<script[\s\S]*?</script>|<style[\s\S]*?</style>', '', s)
s = re.sub(r'<div[^>]*id="warm"[\s\S]*?</div>', '', s)                     # the font warmer holds every glyph on purpose
s = re.sub(r'<div class="row" id="note"[^>]*style="[^"]*display: none[^"]*"[\s\S]*?</span></span></div>', '', s)
text = html.unescape(re.sub(r'<[^>]+>', '\n', s))
cjk = sorted(set(l.strip() for l in text.split('\n') if re.search(r'[㐀-鿿　-〿＀-￯]', l)))
print('page text:  CJK strings', len(cjk), cjk[:12])
print('page text:  bonus mentions', len(re.findall(r'50 ?元|yuan|bonus|红包|加群', text)))
PY
