#!/usr/bin/env python3
"""Record extra takes of chosen segments and keep the one the recogniser hears closest to the script.

usage: takes.py <narration.json> <clipdir> <ids,comma,separated> [--takes 3] [--voice tide]
Takes land in <clipdir>/../takes/<id>-<n>.wav; the winner is copied over <clipdir>/<id>.wav.
The current clip competes as take 0. Reads TOKENDANCE_API_KEY from the environment.
"""
import difflib, json, os, re, shutil, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
src, clipdir, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(",")
args = sys.argv[4:]
n = int(args[args.index("--takes") + 1]) if "--takes" in args else 3
voice = args[args.index("--voice") + 1] if "--voice" in args else "tide"
segs = {s["id"]: s for s in json.load(open(src, encoding="utf-8"))}
takedir = os.path.join(os.path.dirname(os.path.abspath(clipdir)), "takes")
os.makedirs(takedir, exist_ok=True)
norm = lambda t: re.sub(r"[\s，。、；：？！,.;:?!“”\"'·]", "", t).lower().replace("点ooo", ".ooo").replace("五十", "50").replace("二零二七", "2027")

def hear(path):
    out = subprocess.run([sys.executable, os.path.join(here, "asr.py"), path], capture_output=True, text=True, check=True).stdout
    return out.split("\t")[1]

for sid in ids:
    want = norm(segs[sid]["tts"])
    cands = [os.path.join(clipdir, f"{sid}.wav")]
    for k in range(1, n + 1):
        d = os.path.join(takedir, f"tmp-{sid}-{k}")
        subprocess.run([sys.executable, os.path.join(here, "tts.py"), src, d, "--voice", voice, "--only", sid, "--force"], check=True, capture_output=True)
        dst = os.path.join(takedir, f"{sid}-{k}.wav")
        os.replace(os.path.join(d, f"{sid}.wav"), dst); os.rmdir(d)
        cands.append(dst)
    scored = []
    for c in cands:
        heard = hear(c)
        scored.append((difflib.SequenceMatcher(None, want, norm(heard)).ratio(), c, heard))
    scored.sort(key=lambda x: -x[0])
    for s, c, h in scored:
        print(f"{sid}  {s:.3f}  {os.path.basename(c)}  {h}")
    if scored[0][1] != cands[0]:
        shutil.copyfile(cands[0], os.path.join(takedir, f"{sid}-0.wav"))  # keep the replaced take
        shutil.copyfile(scored[0][1], cands[0])
    print(f"{sid}  kept {os.path.basename(scored[0][1])}")
