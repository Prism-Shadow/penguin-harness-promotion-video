#!/usr/bin/env python3
"""Lay the narration clips on one timeline and write the voice track, the timing file and the subtitles.

usage: build_audio.py --lang en|zh [--tempo 1.0] [--draft]
Reads src/narration-<lang>.json and assets/voice/<lang>/<id>.wav; writes
  build/audio/<lang>/proc/<id>.wav  each clip trimmed of edge silence and played at --tempo (pitch kept)
  build/audio/<lang>/voice.wav      the whole voiceover, 48 kHz stereo, loudness-normalised to -16 LUFS / -1.5 dBTP
  build/<lang>/timeline.js          window.NARRATION = {segments, acts, cues, duration} for the film's timing
  dist/penguinharness-promo-<lang>.srt
Gaps: LEAD before the first line, GAP_SOFT after a line ending in ；, GAP after other lines,
GAP_ACT between acts, TAIL after the last line (the end card's hold); a line's optional "hold" adds that many
seconds to the pause after it, so its picture rests longer. Inside a line, the pause at each
comma, colon or semicolon is lengthened to at least BEAT where the voice ran the clauses together.
--draft lays the picture out before the voice exists: every line's length is estimated from its text (DRAFT_RATE,
fitted to the v7 recordings) and only build/<lang>/timeline.js is written, marked "draft": true; no clip is read.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[1:]
TEMPO = float(args[args.index("--tempo") + 1]) if "--tempo" in args else 1.0
LANG = args[args.index("--lang") + 1] if "--lang" in args else "en"
DRAFT = "--draft" in args
A = os.path.join(ROOT, "build", "audio", LANG)
MARKS = "，、：；,;:"
LEAD, GAP_SOFT, GAP, GAP_ACT, TAIL = 0.4, 0.35, 0.4, 0.9, 3.5
BEAT = 0.2          # the shortest pause left at a comma inside a line; shorter ones are lengthened to this
SR = 48000
# --draft: seconds per unit of text (a CJK character 1, a Latin letter, digit or space 0.55) and per clause mark,
# a least-squares fit to the trimmed v7 clips (tide: mean error 0.46 s a line; stella: 0.49 s)
DRAFT_RATE = {"zh": (0.1656, 0.176), "en": (0.1159, 0.0)}

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, check=True)

def dur(path):
    return float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).stdout)

segs = json.load(open(os.path.join(ROOT, f"src/narration-{LANG}.json"), encoding="utf-8"))
os.makedirs(os.path.join(A, "proc"), exist_ok=True)
os.makedirs(os.path.join(ROOT, f"build/{LANG}"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)

def comma_beats(path, text):
    """Lengthen the pause at each clause mark inside a line to at least BEAT seconds, in place."""
    import array, wave
    w = wave.open(path); n = w.getnframes(); pcm = array.array("h", w.readframes(n)); w.close()
    hop = SR // 100                                   # 10 ms frames
    rms = [(sum(x * x for x in pcm[i:i + hop:4]) / max(1, len(pcm[i:i + hop:4]))) ** 0.5 for i in range(0, len(pcm), hop)]
    quiet = max(rms) * 0.06                           # about 24 dB under the loudest frame
    marks, acc, total = [], 0.0, 0.0
    weights = [0.55 if re.match(r"[A-Za-z0-9 ']", c) else (0 if c in "，、：；。？！,.;:?!" else 1) for c in text]
    total = sum(weights)
    for c, wgt in zip(text, weights):
        acc += wgt
        if c in MARKS and acc < total - 1:
            marks.append(acc / total * len(rms))
    inserts = []
    for m in marks:
        lo, hi = int(max(0, m - 45)), int(min(len(rms), m + 45))
        best, i = None, lo
        while i < hi:                                 # the longest quiet run near where the mark should be
            if rms[i] < quiet:
                j = i
                while j < hi and rms[j] < quiet: j += 1
                if j - i >= 4 and (best is None or j - i > best[1] - best[0]): best = (i, j)
                i = j
            else:
                i += 1
        if best is None: continue
        have = (best[1] - best[0]) / 100
        if have < BEAT:
            inserts.append(((best[0] + best[1]) // 2 * hop, BEAT - have))
    if not inserts: return []
    out = array.array("h"); last = 0
    for at, d in sorted(inserts):
        out.extend(pcm[last:at]); out.extend(array.array("h", bytes(2 * int(d * SR)))); last = at
    out.extend(pcm[last:])
    w = wave.open(path, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(out.tobytes()); w.close()
    return [round(d, 2) for _, d in sorted(inserts)]

def draft_len(text):
    unit, mark = DRAFT_RATE[LANG]
    u = sum(0.55 if re.match(r"[A-Za-z0-9 ']", c) else (0 if c in "，、：；。？！,.;:?!—" else 1) for c in text)
    return round(u * unit + sum(c in MARKS for c in text) * mark, 3)

# 1. trim edge silence, change tempo, resample
trim = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse"
for s in segs:
    if DRAFT:
        s["beats"], s["len"] = [], draft_len(s["tts"]) / TEMPO
        continue
    src = os.path.join(ROOT, "assets", "voice", LANG, s["id"] + ".wav")
    dst = os.path.join(A, "proc", s["id"] + ".wav")
    af = f"{trim},atempo={TEMPO},aresample={SR}" if TEMPO != 1.0 else f"{trim},aresample={SR}"
    run(["ffmpeg", "-v", "error", "-y", "-i", src, "-af", af, "-ac", "1", "-c:a", "pcm_s16le", dst])
    s["beats"] = comma_beats(dst, s["tts"])
    s["len"] = dur(dst)

# 2. place them
t = LEAD
for i, s in enumerate(segs):
    s["start"] = round(t, 3)
    s["end"] = round(t + s["len"], 3)
    nxt = segs[i + 1] if i + 1 < len(segs) else None
    if nxt is None:
        t = s["end"] + TAIL
    elif nxt["act"] != s["act"]:
        t = s["end"] + GAP_ACT
    else:
        t = s["end"] + (GAP_SOFT if s["sub"].rstrip().endswith("；") else GAP)
    t += s.get("hold", 0)
total = round(t, 3)

# 3. one voice track: clips and silences through the concat demuxer (sample-exact for PCM)
def voice_track():
    tmp = os.path.join(A, "tmp"); os.makedirs(tmp, exist_ok=True)
    lst, cursor, k = [], 0.0, [0]
    def silence(d):
        k[0] += 1
        p = os.path.join(tmp, f"sil{k[0]}.wav")
        run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", f"anullsrc=r={SR}:cl=mono", "-t", f"{d:.4f}", "-c:a", "pcm_s16le", p])
        return p
    for s in segs:
        if s["start"] - cursor > 0.0005:
            lst.append(silence(s["start"] - cursor))
        lst.append(os.path.join(A, "proc", s["id"] + ".wav"))
        cursor = s["start"] + s["len"]
    lst.append(silence(total - cursor))
    with open(os.path.join(tmp, "list.txt"), "w") as f:
        f.writelines(f"file '{p}'\n" for p in lst)
    raw = os.path.join(tmp, "voice-raw.wav")
    run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(tmp, "list.txt"), "-c:a", "pcm_s16le", raw])
    # two-pass loudness normalisation
    m = run(["ffmpeg", "-hide_banner", "-i", raw, "-af", "loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"]).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    ln = (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
          f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
    run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", f"{ln},aresample={SR}", "-ac", "2", "-c:a", "pcm_s16le", os.path.join(A, "voice.wav")])
if not DRAFT:
    voice_track()

# 4. subtitle cues: split each line at its clause breaks (and at any "|" written into "sub") into cues of
#    at most ~MAXC characters; a cue boundary sits at the pause in the clip nearest to where the
#    characters say it should be (the spoken rate is close to even within one clip). Where that misses, the
#    line's "cuts" gives the second, counted from the start of the line, at which each later cue begins.
MAXC = 22 if LANG == "zh" else 31
def width(txt):
    return sum(0.55 if re.match(r"[A-Za-z0-9 .=+,'’:;!?-]", c) else 1 for c in txt)
def split(text):
    cues = []
    for chunk in text.split("|"):
        parts = re.findall(r"[^，；：、—]+(?:——|[，；：、])?", chunk) if LANG == "zh" else [x + " " for x in re.split(r"(?<=[,;:])\s+", chunk.strip()) if x]
        cur = ""
        for p in parts:
            if cur and width(cur + p) > MAXC:
                cues.append(cur); cur = p
            else:
                cur += p
        if cur: cues.append(cur)
    merged = []
    for c in cues:                      # a cue of a word or two joins the next one
        if merged and width(clean(merged[-1])) < 4:
            merged[-1] += c
        else:
            merged.append(c)
    return merged
def clean(c):
    c = c.strip()
    c = re.sub(r"[，；：、。,;:.]$", "", c)      # trailing clause marks are dropped on screen
    c = re.sub(r"^——|——$", "", c).strip()
    return c
def pauses(path):
    out = run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "silencedetect=n=-38dB:d=0.09", "-f", "null", "-"]).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return [(a + b) / 2 for a, b in zip(st, en)]
cues = []
for s in segs:
    pieces = split(s["sub"])
    alnum = lambda x: re.sub(r"[\W_]", "", x)
    assert alnum("".join(pieces)) == alnum(s["sub"].replace("|", "")), f"{s['id']}: subtitle split lost text"
    total_w = sum(width(p) for p in pieces)
    gaps = [] if DRAFT else pauses(os.path.join(A, "proc", s["id"] + ".wav"))
    cuts = [] if DRAFT else s.get("cuts", [])        # measured on a recording, so meaningless for an estimate
    acc, bounds = 0.0, [0.0]
    for p in pieces[:-1] if not cuts else []:
        acc += width(p) / total_w * s["len"]
        near = min(gaps, key=lambda g: abs(g - acc), default=None)
        bounds.append(near if near is not None and abs(near - acc) < 0.7 and near > bounds[-1] + 0.4 else acc)
    bounds += cuts
    bounds.append(s["len"])
    assert len(bounds) == len(pieces) + 1, f"{s['id']}: one cut per cue after the first"
    for p, a, b in zip(pieces, bounds, bounds[1:]):
        cues.append({"start": round(s["start"] + a, 3), "end": round(s["start"] + b, 3), "text": clean(p.replace("|", "")), "seg": s["id"]})
# hold each cue into the gap that follows (up to 0.3 s) so lines don't flicker off between clauses
for a, b in zip(cues, cues[1:]):
    a["end"] = round(min(b["start"] - 0.04, a["end"] + 0.3), 3) if b["start"] > a["end"] else a["end"]

def ts(x):
    h, r = divmod(x, 3600); m, s_ = divmod(r, 60)
    return f"{int(h):02d}:{int(m):02d}:{int(s_):02d},{int(round((s_ - int(s_)) * 1000)):03d}"
if not DRAFT:                                     # a draft has no subtitles to deliver
    with open(os.path.join(ROOT, f"dist/penguinharness-promo-{LANG}.srt"), "w", encoding="utf-8") as f:
        for i, c in enumerate(cues, 1):
            f.write(f"{i}\n{ts(c['start'])} --> {ts(c['end'])}\n{c['text']}\n\n")

acts = {}
for s in segs:
    a = acts.setdefault(s["act"], {"act": s["act"], "start": s["start"], "end": s["end"]})
    a["end"] = s["end"]
data = {"tempo": TEMPO, "duration": total, **({"draft": True} if DRAFT else {}),
        "segments": [{k: s[k] for k in ("id", "act", "start", "end", "sub")} for s in segs],
        "acts": list(acts.values()), "cues": cues}
with open(os.path.join(ROOT, f"build/{LANG}/timeline.js"), "w", encoding="utf-8") as f:
    f.write("// Generated by scripts/build_audio.py: when each narration line is spoken. Do not edit by hand.\n")
    f.write("window.NARRATION = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")
for s in segs:
    if s["beats"]: print(f"{s['id']}: comma beats lengthened by {s['beats']} s")
for a in acts.values():
    print(f"act {a['act']}: {a['start']:7.2f} – {a['end']:7.2f}  ({a['end'] - a['start']:.1f} s)")
print(f"total {total:.2f} s, {len(cues)} subtitle cues, tempo {TEMPO}" + (", DRAFT: lengths estimated from the text" if DRAFT else ""))
