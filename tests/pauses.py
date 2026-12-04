#!/usr/bin/env python3
"""pauses.py [zh|en]: for each narration line, the clause marks in its text and the pauses found in its processed clip
(build/audio/<lang>/proc, written by scripts/build_audio.py)."""
import json, os, re, subprocess, sys
lang = sys.argv[1] if len(sys.argv) > 1 else "zh"
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for s in json.load(open(os.path.join(root, f"src/narration-{lang}.json"), encoding="utf-8")):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", os.path.join(root, "build", "audio", lang, "proc", s["id"] + ".wav"),
                          "-af", "silencedetect=n=-35dB:d=0.06", "-f", "null", "-"], capture_output=True, text=True).stderr
    d = [round(float(x), 2) for x in re.findall(r"silence_duration: ([\d.]+)", out)]
    marks = sum(s["tts"].count(c) for c in "，、：；") - (1 if s["tts"][-1] in "，、：；" else 0)
    print(s["id"], "marks", marks, "pauses", d)
