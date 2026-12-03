#!/usr/bin/env python3
"""usage: tools/offset.py <video> <voice.wav> <t>...
For each time t, cross-correlates the 10 ms loudness envelope of the final mix against the
voice track over [t-1, t+5] and prints the lag of best fit (positive = mix audio is late)."""
import array, subprocess, sys

RATE, HOP, WIN, LAG = 8000, 80, 6.0, 40  # 10 ms hop, +-0.4 s search


def env(path, t0):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(max(t0, 0)), "-t", str(WIN), "-i", path,
                          "-vn", "-ac", "1", "-ar", str(RATE), "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    a = array.array("h", raw)
    e = [sum(abs(x) for x in a[i:i + HOP]) / HOP for i in range(0, len(a) - HOP, HOP)]
    m = sum(e) / len(e)
    return [x - m for x in e]


video, voice = sys.argv[1], sys.argv[2]
for t in map(float, sys.argv[3:]):
    a, b = env(video, t - 1), env(voice, t - 1)
    n = min(len(a), len(b)) - 2 * LAG
    best = max(range(-LAG, LAG + 1),
               key=lambda k: sum(a[LAG + i + k] * b[LAG + i] for i in range(n)))
    print(f"t {t:8.3f}  mix-vs-voice lag {best * HOP / RATE * 1000:+5.0f} ms")
