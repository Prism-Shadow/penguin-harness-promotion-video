#!/usr/bin/env python3
"""assemble.py <lang>: put each narration line's chosen clip in assets/voice/<lang>/.
A line with "from": "<takes subfolder>" reuses assets/voice/<lang>/takes/<from>/<id>.wav (an earlier recording of the
same words); a line without it is left for scripts/tts.py. Prints which lines still need recording.
The takes folders are working material and are not committed: in a fresh clone, assets/voice/<lang>/ already holds
the chosen clips and "from" only records where each one came from, so nothing is touched unless every take it
names is present."""
import json, os, shutil, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
lang = sys.argv[1]
clips = os.path.join(root, "assets", "voice", lang); os.makedirs(clips, exist_ok=True)
lines = json.load(open(os.path.join(root, f"src/narration-{lang}.json"), encoding="utf-8"))
take = lambda x: os.path.join(clips, "takes", x["from"], x["id"] + ".wav")
missing = [take(x) for x in lines if x.get("from") and not os.path.exists(take(x))]
if missing:
    sys.exit(f"{lang}: {len(missing)} takes are not here (first: {os.path.relpath(missing[0], root)}); the clips are left as they are")
for f in os.listdir(clips):
    if f.endswith(".wav"): os.remove(os.path.join(clips, f))
need = []
for x in lines:
    if x.get("from"):
        shutil.copyfile(take(x), os.path.join(clips, x["id"] + ".wav"))
    else:
        need.append(x["id"])
print(lang, "to record:", ",".join(need) or "none")
