#!/usr/bin/env python3
"""diffbox.py a.png b.png : bounding box and pixel count of the differences between two frames (needs ffmpeg)."""
import subprocess, sys
def gray(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True)
    w, h = map(int, subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", p], capture_output=True, text=True).stdout.strip().split(","))
    return w, h, r.stdout
w, h, a = gray(sys.argv[1]); _, _, b = gray(sys.argv[2])
xs, ys, n, mx = [], [], 0, 0
for i in range(0, len(a), 3):
    if a[i:i + 3] != b[i:i + 3]:
        p = i // 3; xs.append(p % w); ys.append(p // w); n += 1
        mx = max(mx, *(abs(a[i + c] - b[i + c]) for c in range(3)))
print("identical" if not n else f"{n} px differ, box x {min(xs)}..{max(xs)} y {min(ys)}..{max(ys)}, largest channel change {mx}/255")
