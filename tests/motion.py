#!/usr/bin/env python3
"""motion.py <shot> <fps> : how smoothly text moves while the camera moves, for one shot.

tests/motion.mjs sends the shot's camera move on stdin, every frame as two chunks, each a 4-byte big-endian length and
its bytes: the boxes the timeline is moving (JSON), then the frame (lossless PNG); a zero length ends it. This prints
one JSON line. Needs numpy and opencv-python-headless (scripts/setup.sh puts them in .venv/).

Text is tracked in small tiles from each frame to the next (OpenCV ECC, translation only), leaving out tiles over
anything the page is moving apart from the camera. Each step of the camera is fitted as a similarity transform about
the camera's origin (a scale and an offset) through the tiles, when at least MIN_FIT of them agree. Two residuals,
in px, both against a smooth fit
(Savitzky-Golay, 21 frames, cubic) and both measured only in runs of at least RUN steps where enough of the picture
holds still apart from the camera:
  global  the camera's steps against their smooth fit, as the displacement at the corners of the frame (the worst
          step): a whole layer stepping onto whole pixels moves 0 px, then 1 px, where a smooth one moves a steady
          fraction of a pixel each frame
  local   each tile's path off the camera's steps, against its own smooth fit (which keeps a slow real motion of the
          tile out of it), as its 95th percentile; reported for the tile at the 75th percentile, so the few tiles
          where something else moves don't decide it, while a shot whose text is a small part of the picture (images
          resample smoothly at any scale) is still caught: text re-rasterised at every new scale snaps each line onto
          the pixel grid on its own, a sawtooth of up to half a pixel, where a layer the compositor scales stays
          within a few hundredths
"""
import json, struct, sys

import cv2
import numpy as np

name, fps = sys.argv[1], float(sys.argv[2])
TILE, STEP, M = 48, 40, 8              # tile size, grid step, search margin (px)
MAX_TILES = 220
ORIGIN = np.array([960.0, 0.46 * 1080])   # .cam / .push transform-origin: 50% 46% of the 1920x1080 frame
SG_W, SG_P = 21, 3                     # smoothing: a window of 21 frames (0.7 s), cubic
RUN = 20                               # the shortest run of steps measured
MIN_FIT = 12                           # the fewest tiles a step is fitted through: a few tiles close together give
                                       # a scale that is noise, and the frame's corners magnify it
CRIT = (cv2.TERM_CRITERIA_COUNT | cv2.TERM_CRITERIA_EPS, 60, 1e-6)


def frames():
    """(image, boxes of what the timeline is moving) for each frame"""
    rd = sys.stdin.buffer

    def chunk():
        head = rd.read(4)
        n = struct.unpack(">I", head)[0] if len(head) == 4 else 0
        return rd.read(n) if n else None
    while True:
        boxes = chunk()
        png = chunk() if boxes is not None else None
        if png is None:
            return
        img = cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_GRAYSCALE)
        yield img.astype(np.float32), json.loads(boxes)


def masked(tiles, boxes, pad=6):
    """which tiles touch any of the boxes"""
    xy = np.array(tiles)
    hit = np.zeros(len(tiles), bool)
    for x0, y0, x1, y1 in boxes:
        hit |= (xy[:, 0] < x1 + pad) & (xy[:, 0] + TILE > x0 - pad) & (xy[:, 1] < y1 + pad) & (xy[:, 1] + TILE > y0 - pad)
    return hit


def grid(h, w):
    return [(x, y) for y in range(M + 2, h - TILE - M - 2, STEP) for x in range(M + 2, w - TILE - M - 2, STEP)]


def textured(img, tiles):
    """the tiles with text or edges in them in this frame (mean corner strength), strongest first, at most MAX_TILES;
    things appear during a shot, so this is asked again for every frame. Only what lies inside the search margin
    counts: a line that only grazes a tile's edge band, sliding into it as the camera pushes, is tracked poorly there
    (a title near the frame's corner sliding 12 px into a tile read 1.1 px off, while the tiles holding the whole line
    read 0.05)"""
    ii = cv2.integral(cv2.cornerMinEigenVal(img, 5))
    xy = np.array(tiles)
    x0, y0, x1, y1 = xy[:, 0] + M, xy[:, 1] + M, xy[:, 0] + TILE - M, xy[:, 1] + TILE - M
    score = (ii[y1, x1] - ii[y0, x1] - ii[y1, x0] + ii[y0, x0]) / (TILE - 2 * M) ** 2
    idx = np.nonzero(score > 8.0)[0]
    return idx[np.argsort(-score[idx])][:MAX_TILES]


def sg_matrix(n, w=SG_W, p=SG_P):
    """the Savitzky-Golay smoother as an n x n matrix (each row a local cubic fit, shifted inwards at the ends)"""
    w = min(w, n if n % 2 else n - 1)
    p = min(p, w - 1)
    S = np.zeros((n, n))
    for i in range(n):
        lo = min(max(0, i - w // 2), n - w)
        t = np.arange(lo, lo + w) - i
        V = np.vander(t, p + 1, increasing=True)
        S[i, lo:lo + w] = np.linalg.pinv(V)[0]
    return S


it = frames()
first = next(it, None)
if first is None:
    print(json.dumps({"shot": name, "error": "no frames"}))
    sys.exit(0)
prev, prev_boxes = first
tiles = grid(*prev.shape)
C = np.array([(x + TILE / 2, y + TILE / 2) for x, y in tiles], float) - ORIGIN
K = len(tiles)
D, OK, G, GV = [], [], [], []          # per step: tile displacements, which tiles tracked, the global fit, whether it held
last = np.zeros((K, 2))
for cur, boxes in it:
    d = np.zeros((K, 2)); ok = np.zeros(K, bool)
    moving = masked(tiles, prev_boxes + boxes)
    for k in textured(prev, tiles):
        if moving[k]:
            continue
        x, y = tiles[k]
        tpl = prev[y:y + TILE, x:x + TILE]
        src = cur[y - M:y + TILE + M, x - M:x + TILE + M]
        warp = np.array([[1, 0, M + last[k, 0]], [0, 1, M + last[k, 1]]], np.float32)
        try:
            cc, warp = cv2.findTransformECC(tpl, src, warp, cv2.MOTION_TRANSLATION, CRIT, None, 1)
        except cv2.error:
            continue
        dx, dy = warp[0, 2] - M, warp[1, 2] - M
        if cc > 0.985 and abs(dx) < M - 1 and abs(dy) < M - 1:
            d[k] = dx, dy; ok[k] = True; last[k] = dx, dy
    # one step of the camera: [dx dy] = alpha * c + beta * perp(c) + [tx ty], refitted once without outliers
    sel = ok.copy(); sol = np.zeros(4); fitted = False
    for _ in range(2):
        if sel.sum() < MIN_FIT:
            break
        c = C[sel]
        A = np.zeros((2 * len(c), 4)); A[0::2, 0] = c[:, 0]; A[0::2, 1] = -c[:, 1]; A[0::2, 2] = 1
        A[1::2, 0] = c[:, 1]; A[1::2, 1] = c[:, 0]; A[1::2, 3] = 1
        sol = np.linalg.lstsq(A, d[sel].reshape(-1), rcond=None)[0]; fitted = True
        pred = np.stack([sol[0] * C[:, 0] - sol[1] * C[:, 1] + sol[2], sol[1] * C[:, 0] + sol[0] * C[:, 1] + sol[3]], 1)
        r = np.linalg.norm(d - pred, axis=1)
        sel = ok & (r < max(0.4, 3 * np.median(r[ok])))
    D.append(d); OK.append(ok); G.append(sol); GV.append(fitted)
    prev, prev_boxes = cur, boxes

n = len(G)
out = {"shot": name, "frames": n + 1, "tiles": K}
if n < 8 or K < 6:
    out["error"] = "too few frames or tiles to measure"
    print(json.dumps(out)); sys.exit(0)
D, OK, G, GV = np.array(D), np.array(OK), np.array(G), np.array(GV)
# The camera can only be followed where enough of the picture holds still apart from it. The steps where it could be,
# in runs of at least RUN, are measured; the rest (nearly everything on screen moving at once) is left out and counted.
runs, t = [], 0
while t < n:
    u = t
    while u < n and GV[u]:
        u += 1
    if u - t >= RUN:
        runs.append((t, u))
    t = u + 1
out.update({"steps": n, "steps_measured": sum(u - t for t, u in runs)})
if not runs:
    out["skipped"] = "nearly everything on screen moves along with the camera"
    print(json.dumps(out)); sys.exit(0)
corners = np.array([[0, 0], [1920, 0], [0, 930], [1920, 930]], float) - ORIGIN
glob, per, smoother = [], [], {}
sg = lambda m: smoother.setdefault(m, sg_matrix(m))
for t0, t1 in runs:
    g, m = G[t0:t1], t1 - t0
    # the camera's steps over the run against a smooth fit of them, as the displacement they make at the frame's
    # corners: a layer that steps onto whole pixels moves 0 px, then 1 px, where a smooth one moves a steady fraction
    r = g - sg(m) @ g
    glob.append(np.max([np.hypot(r[:, 0] * q[0] - r[:, 1] * q[1] + r[:, 2], r[:, 1] * q[0] + r[:, 0] * q[1] + r[:, 3]) for q in corners], axis=0))
    # each tile against the camera's own steps, over the steps of the run it was tracked in (at least half of them):
    # its path off the camera's, then off its own smooth fit
    pred = np.stack([g[:, 0:1] * C[None, :, 0] - g[:, 1:2] * C[None, :, 1] + g[:, 2:3],
                     g[:, 1:2] * C[None, :, 0] + g[:, 0:1] * C[None, :, 1] + g[:, 3:4]], 2)   # steps x tiles x 2
    e, ok = D[t0:t1] - pred, OK[t0:t1]
    for k in np.nonzero(ok.sum(0) >= max(RUN, 0.5 * m))[0]:
        q = np.concatenate([np.zeros((1, 2)), np.cumsum(e[ok[:, k], k], 0)])
        per.append(np.percentile(np.linalg.norm(q - sg(len(q)) @ q, axis=1), 95))
glob = np.concatenate(glob)
per = np.array(per) if per else np.array([np.nan])
out.update({
    "tiles_kept": int(np.isfinite(per).sum()),
    "global_px": round(float(glob.max()), 3), "global_rms_px": round(float(np.sqrt((glob ** 2).mean())), 3),
    "local_px": round(float(np.percentile(per, 75)), 3), "local_median_px": round(float(np.median(per)), 3),
    "local_p90_px": round(float(np.percentile(per, 90)), 3),
})
print(json.dumps(out))
