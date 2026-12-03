#!/usr/bin/env python3
"""Measure how a clip joins two words: is there a pause between them, or are they read as one phrase?

usage: joins.py <clip.wav> <left> <right> [--model large-v3]
e.g.   joins.py assets/voice/zh/s09.wav 模型 Token

Needs faster-whisper (pip install faster-whisper; not needed for anything else here). It transcribes the clip with
word timings and prints, for the join between <left> and <right> (matched case-insensitively in the transcript):
  word gap   the start of the first word holding <right> minus the end of the last word holding <left>
  quiet      the longest run of 10 ms frames more than 30 dB under the clip's loudest frame, between the
             middle of <left>'s last word and the middle of <right>'s first word
and the same two numbers for every other join in the clip, split into joins with no punctuation between the words
(the voice should run these together) and joins at punctuation (where it should pause), for comparison.
A voiceless consonant at the start of <right> (the T of Token) has a short closure of its own, so a quiet run of a few
tens of milliseconds is speech, not a pause; compare against the unpunctuated joins.
"""
import array, re, statistics, subprocess, sys, wave

args = sys.argv[1:]
model_name = args[args.index("--model") + 1] if "--model" in args else "large-v3"
path, left, right = args[0], args[1].lower(), args[2].lower()

import numpy as np                          # noqa: E402  (optional dependencies, imported after the usage check)
from faster_whisper import WhisperModel   # noqa: E402

# decoded by FFmpeg to 16 kHz mono floats, so the recogniser's own decoder (PyAV) is not needed
pcm16k = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
model = WhisperModel(model_name, device="cpu", compute_type="int8")
segs, info = model.transcribe(np.frombuffer(pcm16k, dtype=np.float32), word_timestamps=True, beam_size=5, vad_filter=False)
words = [w for s in segs for w in s.words]
text = "".join(w.word for w in words)

w = wave.open(path); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
pcm = array.array("h", w.readframes(n)); w.close()
if ch > 1: pcm = pcm[::ch]
hop = sr // 100
rms = [(sum(x * x for x in pcm[i:i + hop]) / max(1, len(pcm[i:i + hop]))) ** 0.5 for i in range(0, len(pcm), hop)]
quiet_at = max(rms) * 10 ** (-30 / 20)

def quiet_run(t0, t1):
    a, b, best, run = int(t0 * 100), int(t1 * 100), 0, 0
    for v in rms[max(0, a):min(len(rms), b)]:
        run = run + 1 if v < quiet_at else 0
        best = max(best, run)
    return best * 10

def join(i):
    a, b = words[i], words[i + 1]
    return round((b.start - a.end) * 1000), quiet_run((a.start + a.end) / 2, (b.start + b.end) / 2)

PUNCT = re.compile(r"[，。、；：？！,.;:?!]")
norm = lambda x: re.sub(r"[\s，。、；：？！,.;:?!“”\"']", "", x).lower()
flat, owner = "", []                       # the transcript without spaces or marks, and the word each character came from
for k, wd in enumerate(words):
    flat += norm(wd.word); owner += [k] * len(norm(wd.word))
pos = flat.find(left + right)
target = None
if pos >= 0:
    wl, wr = owner[pos + len(left) - 1], owner[pos + len(left)]
    target = (wl, wr)
inner, marked = [], []
for i in range(len(words) - 1):
    if target and i == target[0]: continue
    (marked if PUNCT.search(words[i].word) else inner).append(join(i))

print(f"clip       {path}")
print(f"heard      {text.strip()}")
if target is None:
    sys.exit(f"join       '{left}' + '{right}' not found in the transcript")
wl, wr = target
if wl == wr:
    print(f"join       inside one recognised word: {words[wl].word.strip()} [{words[wl].start:.2f}–{words[wl].end:.2f}]")
else:
    a, b = words[wl], words[wr]
    print(f"join       {a.word.strip()} [{a.start:.2f}–{a.end:.2f}] + {b.word.strip()} [{b.start:.2f}–{b.end:.2f}]")
    print(f"word gap   {round((b.start - a.end) * 1000)} ms    quiet {quiet_run((a.start + a.end) / 2, (b.start + b.end) / 2)} ms    "
          f"{a.word.strip()} lasts {round((a.end - a.start) * 1000)} ms (median word {statistics.median(round((x.end - x.start) * 1000) for x in words):.0f} ms)")
fmt = lambda xs, k: f"median {statistics.median(x[k] for x in xs):.0f} ms, max {max(x[k] for x in xs)} ms" if xs else "none"
print(f"other joins without punctuation ({len(inner)}): word gap {fmt(inner, 0)}; quiet {fmt(inner, 1)}")
print(f"joins at punctuation ({len(marked)}):            word gap {fmt(marked, 0)}; quiet {fmt(marked, 1)}")
