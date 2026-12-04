// The teaser's one line, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// It is a pelican on a bicycle; then five sheds that fight over one small power box and go dark; then the board they
// share, whose chip lights them one after another; then the city they grow into; and at last the logo.
//
// World space: x to the right, h up from the ground. map(x, h) puts a point on the screen.
window.TeaserLine = function (canvas, logoSvg, B) {
  const W = 1920, H = 1080, TAU = 2 * Math.PI;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const span = (t, a, d) => clamp((t - a) / d);
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;
  const in2 = (u) => u * u;
  const back = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2);   // a small overshoot
  const hash = (a, b = 0) => { let h = (Math.imul(a + 11, 374761393) + Math.imul(b + 7, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };

  const INK = '#e9f1ff', GLOW = '#2f7dff', WARM = [255, 200, 118];
  const main = canvas.getContext('2d');
  // two layers: the drawing, and the light it gives off, which is blurred over it
  const [c, g] = [0, 1].map(() => Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d'));
  for (const q of [c, g]) q.lineJoin = q.lineCap = 'round';

  // ---------- curves ----------
  const spline = (pts, closed = false, n = 8) => {        // Catmull-Rom through the points
    const P = (i) => (closed ? pts[(i + pts.length) % pts.length] : pts[clamp(i, 0, pts.length - 1)]);
    const r = [];
    for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) {
      const [a, b, d, e] = [P(i - 1), P(i), P(i + 1), P(i + 2)];
      for (let k = 0; k < n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        r.push([0, 1].map((j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u3)));
      }
    }
    r.push(P(closed ? 0 : pts.length - 1));
    return r;
  };
  const cut = (pts, u0, u1) => {                           // the part of a polyline between two fractions of its length
    if (u1 <= u0) return [];
    if (u0 <= 0 && u1 >= 1) return pts;
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const T = L[L.length - 1], a = u0 * T, b = u1 * T, r = [];
    const at = (s, i) => { const d = L[i] - L[i - 1] || 1, u = (s - L[i - 1]) / d; return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; };
    for (let i = 1; i < pts.length; i++) {
      if (L[i] < a || L[i - 1] > b) continue;
      if (!r.length) r.push(L[i - 1] < a ? at(a, i) : pts[i - 1]);
      r.push(L[i] > b ? at(b, i) : pts[i]);
    }
    return r;
  };

  let map = (x, h) => [x, -h];
  let dim = 1;                                             // fades what is drawn next
  const trace = (pts) => { const p = new Path2D(); pts.forEach(([x, h], i) => { const [px, py] = map(x, h); i ? p.lineTo(px, py) : p.moveTo(px, py); }); return p; };
  const stroke = (pts, w, style = INK, alpha = 1, glow = GLOW) => {     // world points
    if (pts.length < 2 || alpha * dim <= 0) return;
    const p = trace(pts);
    c.globalAlpha = alpha * dim; c.lineWidth = w; c.strokeStyle = style; c.stroke(p); c.globalAlpha = 1;
    g.globalAlpha = alpha * dim; g.lineWidth = w * 1.7; g.strokeStyle = glow; g.stroke(p); g.globalAlpha = 1;
  };
  const solid = (pts, from, to) => {                       // a body that hides what is behind it; from, to: where its shade runs
    const p = trace(pts), s = c.createLinearGradient(...map(...from), ...map(...to));
    s.addColorStop(0, '#040b1f'); s.addColorStop(1, '#0c2152');
    c.globalAlpha = dim; c.fillStyle = s; c.fill(p); c.globalAlpha = 1;
    g.globalAlpha = dim; g.fillStyle = '#000'; g.fill(p); g.globalAlpha = 1;
  };
  const spark = (x, h, r, rgb = [235, 243, 255]) => {      // the point of light that leads the line
    const [px, py] = map(x, h), s = c.createRadialGradient(px, py, 0, px, py, r * 3);
    s.addColorStop(0, `rgba(${rgb},1)`); s.addColorStop(0.3, `rgba(${rgb},.95)`); s.addColorStop(0.42, `rgba(${rgb},.3)`); s.addColorStop(1, `rgba(${rgb},0)`);
    c.globalAlpha = g.globalAlpha = dim;
    c.fillStyle = s; c.beginPath(); c.arc(px, py, r * 3, 0, TAU); c.fill();
    g.fillStyle = `rgb(${rgb})`; g.beginPath(); g.arc(px, py, r * 1.6, 0, TAU); g.fill();
    c.globalAlpha = g.globalAlpha = 1;
  };

  // ---------- 1. the pelican on its bicycle ----------
  const K = 1.85, RW = 62 * K, BASE = 282 * K, SPEED = 800, T1 = B(3);
  const bikeX = (t) => (t < T1 ? SPEED * t : SPEED * T1 + 190 * (1 - Math.exp(-(t - T1) * SPEED / 190)));   // it rolls on a little
  // small bumps in the line it rides on; each lands under a wheel near a beat
  const BUMPS = [-330, 190, 640, 1050, 1640, 2020].map((x, i) => [x + BASE, 26 + 14 * hash(i, 3), 62]);
  const ground = (x) => BUMPS.reduce((s, [bx, a, w]) => s + a * Math.exp(-(((x - bx) / w) ** 2)), 0);
  const OVAL = [67, 55];                                   // the front wheel came out a little egg-shaped
  const hop = (t) => { const s = span(t, B(1), 0.56); return 4 * s * (1 - s); };   // one jump, landing just before the second beat
  const ride = (t) => {
    const x = bikeX(t), q = x / RW + 0.4;
    return [x, ground(x) + RW + 64 * hop(t - 0.06), ground(x + BASE) + K * Math.hypot(OVAL[0] * Math.sin(q), OVAL[1] * Math.cos(q)) + 78 * hop(t)];
  };
  const pelican = (t) => {                                 // its strokes at time t, in world space
    const [x0, hr, hf] = ride(t), tilt = Math.atan2(hf - hr, BASE), th = t * TAU * 1.5;
    const lag = (d) => { const [, a, b] = ride(Math.max(0, t - d)); return (a + b - hr - hf) / 2; };
    const body = lag(0.07) * 0.5 + 3 * Math.sin(2 * th), head = lag(0.13) * 0.55;
    const boil = Math.floor(t * 10);
    let k = 0;
    const P = (lx, ly, up = 0) => {                        // the drawing's own units (y down, rear hub at 205, 318)
      k++;
      const X = (lx - 205) * K + (hash(boil, 2 * k) - 0.5) * 3, Y = (318 - ly) * K + up + (hash(boil, 2 * k + 1) - 0.5) * 3;
      return [x0 + X * Math.cos(tilt) - Y * Math.sin(tilt), hr + X * Math.sin(tilt) + Y * Math.cos(tilt)];
    };
    const big = (lx, ly, up) => P(302 + (lx - 302) * 1.14, 214 + (ly - 214) * 1.14, up);   // too much bird for the bicycle
    const b = (lx, ly) => big(lx, ly, body), hd = (lx, ly) => big(lx, ly, body + head);
    const C1 = [205, 318], C2 = [487, 318], BB = [335, 318], S = [300, 226], Hb = [446, 216];
    const wheel = (C, ph, [rx, ry]) => {                   // the rim from the ground all the way round, then up to the hub
      const at = (a, k = 1) => P(C[0] + k * (rx * Math.cos(a) * Math.cos(ph) - ry * Math.sin(a) * Math.sin(ph)), C[1] + k * (rx * Math.cos(a) * Math.sin(ph) + ry * Math.sin(a) * Math.cos(ph)));
      const rim = [...Array(33)].map((_, i) => at(Math.PI / 2 - i / 32 * TAU));
      return [[...rim, P(...C)], [...Array(4)].map((_, i) => [at(i * Math.PI / 4, 0.92), at(i * Math.PI / 4 + Math.PI, 0.92)])];
    };
    const roll = bikeX(t) / RW;
    const [rim1, sp1] = wheel(C1, roll, [62, 62]), [rim2, sp2] = wheel(C2, roll + 0.4, OVAL);
    const leg = (o) => {
      const F = [BB[0] + 29 * Math.cos(th + o), BB[1] + 29 * Math.sin(th + o)], hip = [308, 203];
      const L1 = 68, L2 = 70, dx = F[0] - hip[0], dy = F[1] - hip[1], d = Math.min(Math.hypot(dx, dy), L1 + L2 - 1);
      const q = Math.atan2(dy, dx) - Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
      const knee = [hip[0] + L1 * Math.cos(q), hip[1] + L1 * Math.sin(q)];
      return [[P(...BB), P(...F)], [P(F[0] - 3, F[1] - 5), P(F[0] - 7, F[1] + 5), P(F[0] + 25, F[1] + 4), P(F[0] - 3, F[1] - 5), P(...knee), b(...hip)]];
    };
    const [cr1, leg1] = leg(0), [cr2, leg2] = leg(Math.PI);
    const gape = 10 + 9 * Math.max(0, Math.sin(th * 0.5)) + 26 * span(t, T1 - 0.3, 0.3);   // the beak flaps, and drops open when the line is tugged
    const front = spline([b(392, 176), b(404, 150), hd(414, 112), hd(424, 88), hd(452, 104 + gape), hd(506, 132 + gape), hd(560, 112 + gape * 0.6), hd(596, 92)]);
    const rear = spline([b(392, 176), b(360, 202), b(300, 212), b(240, 190), b(206, 166), b(176, 142), b(208, 138), b(250, 122), b(306, 110), b(350, 112), hd(378, 98), hd(382, 72), hd(384, 46), hd(404, 32), hd(426, 42), hd(440, 58), hd(514, 74), hd(596, 92)]);
    const mouth = spline([hd(424, 72), hd(512, 90), hd(596, 92)]);
    const flap = 1 - 2.5 * Math.max(hop(t - 0.03) ** 0.7 * (0.75 + 0.25 * Math.sin(t * 46)), 0), wg = (x, y) => b(x, 146 + (y - 146) * flap);
    const wing = spline([wg(352, 142), wg(306, 136), wg(254, 152), wg(224, 166), wg(262, 172), wg(250, 182), wg(292, 180), wg(336, 170), wg(352, 142)]);
    return {
      tip: hd(596, 92), eye: hd(409, 54),
      // in the order the line is pulled out, every stroke towards the beak: the wheels, the bicycle, the legs still pedalling, the bird
      parts: [
        [0.00, 0.22, sp1, 0.5], [0.04, 0.22, sp2, 0.5], [0.00, 0.40, [rim1], 1], [0.06, 0.40, [rim2], 1],
        [0.24, 0.16, [[P(...BB), P(...Hb)], cr1, cr2], 1], [0.20, 0.22, [[P(504, 176), P(462, 182), P(...Hb)]], 1],
        [0.38, 0.22, [[P(...C1), P(...S)], [P(...C1), P(...BB), P(...S)]], 1], [0.44, 0.24, [[P(...C2), P(...Hb), P(...S)]], 1], [0.64, 0.06, [[P(272, 217), P(330, 217)]], 1.2],
        [0.66, 0.22, [leg1], 1], [0.72, 0.20, [leg2], 0.8], [0.74, 0.20, [wing], 0.8],
        [0.82, 0.42, [rear], 1.1], [0.88, 0.36, [front], 1.1], [1.04, 0.20, [mouth], 0.9],
      ],
    };
  };

  // ---------- buildings: a thatched shed that grows into a skyscraper ----------
  const H0 = 122, FH = 46;
  const widthAt = (s, f) => { let w = s.tiers[0][1]; for (const [from, v] of s.tiers) if (f >= from) w = lerp(w, v, clamp(f - from)); return w; };
  const roofOf = (s, F) => {                               // the thatch tightens into a flat crown with a mast
    const q = inOut(clamp(F / 4)), w = widthAt(s, F), top = H0 + F * FH;
    return { q, w, top, over: lerp(38, 5, q), drop: lerp(20, 0, q), apex: lerp(132, 26, q) * lerp(1, w / s.tiers[0][1], q), mast: s.mast * inOut(clamp((F - 5) / (s.full - 5))) };
  };
  const tip = (s, F) => { const r = roofOf(s, F); return r.top + r.apex + r.mast; };
  // F: floors on top of the shed; d: how much of the shed is drawn; w: line width; glow: the light in its windows
  const building = (s, F, d, w, glow) => {
    if (d <= 0) return;
    const r = roofOf(s, F), X = s.x, hw = r.w / 2, w0 = s.tiers[0][1] / 2;
    const L = [[X - w0, 0]], R = [[X + w0, 0]];
    s.tiers.forEach(([from], i) => {                       // the setbacks
      if (!i || F <= from) return;
      const h = H0 + from * FH, a = widthAt(s, from - 0.001) / 2, b = widthAt(s, Math.min(F, from + 1)) / 2;
      L.push([X - a, h], [X - b, h]); R.push([X + a, h], [X + b, h]);
    });
    L.push([X - hw, r.top]); R.push([X + hw, r.top]);
    const eL = [X - hw - r.over, r.top - r.drop], eR = [X + hw + r.over, r.top - r.drop], A = [X, r.top + r.apex];
    if (d >= 1) solid([...L, ...R.slice().reverse()], [X, 0], [X, Math.max(r.top, 500)]);
    const D = (a, b) => span(d, a, b - a);
    const lit = (x, h, ww, hh, a, seed) => {
      if (a <= 0) return;
      const p = trace([[x - ww / 2, h], [x + ww / 2, h], [x + ww / 2, h + hh], [x - ww / 2, h + hh]]);
      c.fillStyle = `rgba(${WARM[0]},${WARM[1] - 24 * hash(seed, 5) | 0},${WARM[2] - 34 * hash(seed, 6) | 0},${a})`; c.fill(p);
      g.fillStyle = `rgba(255,150,50,${a * 0.55})`; g.fill(p);
    };
    for (let k = 0; k < F; k++) {                          // the floors and their windows
      const hw2 = widthAt(s, Math.min(F, k + 1)) / 2, h = H0 + k * FH, a = [X - hw2, h], b = [X + hw2, h];
      stroke(cut(k % 2 ? [b, a] : [a, b], 0, out3(clamp((F - k) * 1.5))), w * 0.45, INK, 0.5);
      const on = clamp((F - k - 0.45) * 2.2), ww = hw2 * 2 - 26, n = Math.max(2, Math.round(ww / 46));
      for (let i = 0; i < n; i++) if (hash(s.seed * 97 + k, i) < 0.86) lit(X - ww / 2 + (i + 0.5) * ww / n, h + 11, 20, 24, on * glow * (0.72 + 0.28 * hash(s.seed + k, i + 50)), k * 31 + i);
    }
    if (d >= 1) { lit(X + w0 * 0.46, 42, 58, 46, glow * 0.95, 1); lit(X - w0 * 0.4, 0, 52, 80, glow * 0.6, 2); }   // the shed's own light
    const door = [X - w0 * 0.4 - 26, X - w0 * 0.4 + 26], win = [X + w0 * 0.46 - 29, X + w0 * 0.46 + 29];
    stroke(cut([[door[0], 0], [door[0], 80], [door[1], 80], [door[1], 0]], 0, D(0.6, 0.85)), w * 0.7);
    stroke(cut([[win[0], 42], [win[1], 42], [win[1], 88], [win[0], 88], [win[0], 42]], 0, D(0.75, 1)), w * 0.7);
    stroke(cut(L.slice().reverse(), 0, D(0.45, 0.75)), w); stroke(cut(R.slice().reverse(), 0, D(0.45, 0.75)), w);
    if (d >= 0.55) solid([A, eR, eL], [X, r.top - 60], [X, A[1] + 60]);
    const fringe = [], n = 22, tuft = 13 * (1 - r.q);      // down one side of the roof, along the eave, up the other
    for (let i = 0; i <= n; i++) { const u = i / n, h = lerp(eR[1], eL[1], u); fringe.push([lerp(eR[0], eL[0], u), h - (i % 2 ? tuft * (0.7 + 0.6 * hash(i, 9)) : 0)]); }
    stroke(cut([A, eR, ...fringe, eL, A], 0, D(0, 0.55)), w);
    if (r.q < 1) for (let i = 0; i < 34; i++) {            // straw
      const u = (i + 0.5) / 34, u0 = [0.06, 0.4, 0.68][i % 3] + 0.1 * hash(i, 21), u1 = u0 + (0.2 + 0.1 * hash(i, 22)) * (1 - r.q);
      const at = (v) => [lerp(A[0], lerp(eL[0] + 12, eR[0] - 12, u), v), lerp(A[1], eL[1] + 4, v)];
      stroke(cut([at(u0), at(Math.max(u1, u0 + 0.001))], 0, D(0.5 + 0.25 * (1 - u), 0.7 + 0.25 * (1 - u))), w * 0.5, INK, 0.6 * (1 - r.q));
    }
    if (r.mast > 1) stroke([A, [X, A[1] + r.mast]], w * 0.8);
  };

  // ---------- the five sheds: where they stand, and when things happen to them ----------
  const MID = SPEED * T1 + 1960, SLOT = [-850, -425, 0, 425, 850], Z0 = 0.75, G0 = 775;   // the camera's rest: zoom and ground
  const CITY = SLOT.map((x, i) => {
    const full = [11, 14, 18, 15, 12][i], w = [290, 280, 300, 280, 290][i];
    return { x: MID + x, seed: i + 3, full, mast: [70, 95, 150, 60, 105][i], tiers: [[0, w], [Math.round(full * 0.45), w * 0.8], [Math.round(full * 0.8), w * 0.58]] };
  });
  // on their own: scattered, each tilted its own way [screen x, y, degrees], pulling at one small box
  const LOOSE = [[290, 452, -7], [575, 905, 5], [960, 318, 3], [1362, 888, -5], [1632, 430, 7]];
  const DRAWN = [0.42, 0.28, 0.07, 0.14, 0.21].map((d) => B(4) + 0.1 + d);       // each shed is drawn at the end of its cable
  const DARK = [B(7), B(6.25), B(7.75), B(7.375), B(6.625)];                       // and loses its light, one after another
  const POWER = B(5.5);                                                            // the light reaches the box
  const LANDS = [0, 1, 2, 3, 4].map((i) => B(9) + i * B(0.2));                     // they settle on the board, left to right
  const HIT = B(10);                                                               // the chip wakes
  const FED = [0, 1, 2, 3, 4].map((i) => B(10.5) + i * B(0.25));              // and lights them, one after another
  const settle = (i, t) => inOut(span(t, LANDS[i] - 0.5, 0.5));
  const flick = (t, i) => hash(Math.floor(t * 30 / 2), 70 + i);
  const pull = (i, t) => (t < DARK[i] ? Math.max(0, Math.sin(TAU * (t * 1.6 + i * 0.4))) ** 2 * span(t, POWER, 0.3) : 0);
  const power = (i, t) => {
    if (t >= HIT) return t < FED[i] ? 0 : 1 + 0.5 * (1 - span(t, FED[i], 0.35));
    if (t < POWER || t > DARK[i]) return 0;
    const worry = span(t, POWER + 0.25, 0.5), end = span(t, DARK[i] - 0.28, 0.1);
    return span(t, POWER, 0.12) * lerp(1, flick(t, i) < 0.35 + 0.35 * end ? 0.15 : 0.8, worry);
  };

  // growth: [beat, shed, floors]; a pulse runs along the board from the one that grew to its neighbours
  const GROW = [[12, 2, 3], [12.5, 1, 3], [12.5, 3, 3], [13, 0, 3], [13, 4, 3], [13.5, 3, 4], [14, 2, 5], [14, 4, 4], [14.5, 1, 5], [14.5, 2, 4], [15, 0, 8], [15, 1, 6], [15, 3, 8], [15.5, 2, 6], [15.5, 4, 5]];
  const RUNS = [[12, 2, 1], [12, 2, 3], [12.5, 1, 0], [12.5, 3, 4], [13.5, 3, 2], [13.5, 3, 4], [14, 2, 1], [14.5, 1, 0], [14.5, 2, 3], [15, 1, 2], [15, 3, 4]];
  const floors = (i, t) => GROW.reduce((s, [b, k, n]) => (k === i && t > B(b) ? s + n * back(span(t, B(b), 0.36)) : s), 0);

  // ---------- the board they share ----------
  const BW = 1110, BH = 296, BR = 54, CHIP = [MID, -154], CH = 74;
  const BOARD = (() => {                                   // the outline, from the left end of the top edge all the way round
    const r = [], arc = (x, h, a0) => { for (let i = 0; i <= 8; i++) { const a = a0 - i / 8 * Math.PI / 2; r.push([MID + x + BR * Math.cos(a), h + BR * Math.sin(a)]); } };
    arc(-BW + BR, -BR, Math.PI); arc(BW - BR, -BR, Math.PI / 2); arc(BW - BR, -BH + BR, 0); arc(-BW + BR, -BH + BR, -Math.PI / 2); r.push(r[0]);
    return r;
  })();
  const TRACE = [                                          // from the chip to each shed's place
    [[-CH, -28], [-692, -28], [-850, 130], [-850, 154]], [[-CH, 28], [-323, 28], [-425, 130], [-425, 154]], [[0, CH], [0, 154]],
    [[CH, 28], [323, 28], [425, 130], [425, 154]], [[CH, -28], [692, -28], [850, 130], [850, 154]],
  ].map((l) => l.map(([x, h]) => [MID + x, CHIP[1] + h]));
  const EXTRA = [                                          // and the traces that only make it a circuit board
    [[-CH, -54], [-480, -54], [-524, -98], [-930, -98]], [[-26, -CH], [-26, -100], [-340, -100]], [[26, -CH], [26, -100], [340, -100]], [[CH, -54], [480, -54], [524, -98], [930, -98]],
    [[-620, 44], [-570, 94], [-570, 122]], [[620, 44], [570, 94], [570, 122]], [[-960, 10], [-1000, 50], [-1000, 92]], [[960, 10], [1000, 50], [1000, 92]],
  ].map((l) => l.map(([x, h]) => [MID + x, CHIP[1] + h]));
  const resample = (pts, n) => {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    let j = 1; return [...Array(n)].map((_, k) => { const s = k / (n - 1) * L[L.length - 1]; while (j < L.length - 1 && L[j] < s) j++; const u = (s - L[j - 1]) / (L[j] - L[j - 1] || 1); return [0, 1].map((q) => lerp(pts[j - 1][q], pts[j][q], clamp(u))); });
  };
  const BOLT = resample([[0.12, -0.72], [-0.5, 0.14], [0, 0.14], [-0.12, 0.72], [0.5, -0.14], [0, -0.14], [0.12, -0.72]], 49);
  const CORE = resample([[0.5, -0.5], [-0.5, -0.5], [-0.5, 0.5], [0.5, 0.5], [0.5, -0.5]], 49);

  // ---------- the logo: the outlines in the product's own mark ----------
  const LOGO = { x: 960, y: 500, half: 225 }, EYE = [0.565, -0.38];
  const skyline = (x) => {                                 // the roofs of the finished city, as one line from left to right
    for (const b of CITY) {
      const dx = Math.abs(x - b.x); if (dx > b.tiers[0][1] / 2) continue;
      let h = H0 + b.full * FH;
      for (let i = b.tiers.length - 1; i > 0; i--) if (dx > b.tiers[i][1] / 2) h = H0 + b.tiers[i][0] * FH;
      return h;
    }
    return 0;
  };
  const marks = [];                                        // each point knows the roof it comes from
  for (const p of new DOMParser().parseFromString(logoSvg, 'image/svg+xml').querySelectorAll('path:not([fill="#fefefe"])')) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', p.getAttribute('d'));
    const len = el.getTotalLength(), n = Math.round(len / 5);
    let last = null, pts = [];
    for (let i = 0; i <= n; i++) {
      const q = el.getPointAtLength(i / n * len);
      if (last && Math.hypot(q.x - last.x, q.y - last.y) > 12) { marks.push(pts); pts = []; }   // the path jumps to its next outline
      last = q;
      const x = (q.x - 616) / 477, y = (q.y - 606) / 477, sx = MID + x * 1080;
      pts.push({ p: [LOGO.x + x * LOGO.half, LOGO.y + y * LOGO.half], src: [sx, skyline(sx)], late: 0.16 * Math.abs(x) });
    }
    marks.push(pts);
  }
  const TILE = (() => {                                    // the logo's outline, from the same corner as the board's
    const r = [], a = LOGO.half, q = a * 230 / 477, arc = (x, y, a0) => { for (let i = 0; i <= 8; i++) { const k = a0 + i / 8 * Math.PI / 2; r.push([LOGO.x + x + q * Math.cos(k), LOGO.y + y + q * Math.sin(k)]); } };
    arc(-a + q, -a + q, Math.PI); arc(a - q, -a + q, -Math.PI / 2); arc(a - q, a - q, 0); arc(-a + q, a - q, Math.PI / 2); r.push(r[0]);
    return r;
  })();
  const lights = [...Array(200)].map((_, i) => {           // lights from the windows fly into the lines
    const b = CITY[Math.floor(hash(i, 41) * 5)], m = marks[0], q = m[Math.floor(hash(i, 42) * m.length)];
    return { p: q.p, src: [b.x + (hash(i, 43) - 0.5) * 180, H0 + hash(i, 44) * b.full * FH * 0.8], late: 0.16 * hash(i, 45) };
  });

  // ---------- the camera ----------
  const COLLAPSE = B(16), LAND = B(18);
  const keyed = (keys, t) => {                             // eased from key to key; [time, value]
    let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++;
    if (i === keys.length - 1) return keys[i][1];
    return lerp(keys[i][1], keys[i + 1][1], inOut(span(t, keys[i][0], keys[i + 1][0] - keys[i][0])));
  };
  const ZOOM = [[T1 + 0.05, 1.13], [T1 + 1.25, Z0], [B(12), Z0], [B(15.6), 0.66], [B(16), 0.66], [B(17.6), 0.3]].map(([t, z]) => [t, Math.log(z)]);
  const GROUND = [[T1 + 0.05, 925], [T1 + 1.25, G0], [B(8), G0], [B(9.8), 600], [B(11.6), 600], [B(15.6), 838], [B(16), 838], [B(17.6), 640]];
  const view = (t) => ({ cx: lerp(bikeX(t) + BASE / 2 + 60 - 60 * span(t, 0, T1), MID, inOut(span(t, T1 + 0.1, 1.35))), z: Math.exp(keyed(ZOOM, t)), gy: keyed(GROUND, t) });

  // ---------- one frame ----------
  const stars = [...Array(230)].map((_, i) => [hash(i, 61) * 2300 - 190, hash(i, 62) * 1300 - 110, 0.7 + 1.7 * hash(i, 63) ** 3, 0.3 + 0.6 * hash(i, 64), 0.15 + 0.85 * hash(i, 65)]);
  const sky = (t) => {
    const tt = t < 12 ? t : 12 + 0.5 * (1 - (1 - span(t, 12, 1)) ** 2), v = view(Math.min(tt, COLLAPSE)), s = v.z ** 0.12;
    for (const [x, y, r, a, d] of stars) {
      const px = (((x - v.cx * 0.05 * d - tt * 14 * d) % 2300) + 2300) % 2300 - 190;
      const sx = 960 + (px - 960) * lerp(1, s, d), sy = 540 + (y - 540) * lerp(1, s, d), type = Math.abs(sx - 960) < 740 && sy > 150 && sy < 930;
      main.globalAlpha = a * (type ? 1 - span(t, LAND, 0.4) : 1); main.fillStyle = '#cfe0ff'; main.beginPath();   // none behind the words
      main.arc(sx, sy, r, 0, TAU); main.fill();
    }
    main.globalAlpha = 1;
  };
  const screen = (x, y) => [x, y];                         // for points that are already on the screen

  const draw = (t) => {
    c.clearRect(0, 0, W, H); g.clearRect(0, 0, W, H);
    const v = view(t), world = (x, h) => [960 + (x - v.cx) * v.z, v.gy - h * v.z];
    const u = inOut(span(t, COLLAPSE, LAND - COLLAPSE - 0.1)), fade = 1 - span(u, 0.1, 0.25);
    const lw = lerp(5.4, 4.2, span(t, T1, 1.2)) - 0.8 * span(t, B(12), 2);
    map = world;

    // 1. the pelican; when the line is tugged, the ground and the bird come undone together
    const un = (t - T1 - 0.02) / 0.82, bird = un < 1.3 ? pelican(t) : null;
    const gone = bird && inOut(span(un, 0.25, 1.2)), x0 = v.cx - 1000 / v.z, x1 = v.cx + 1000 / v.z, gx = bird && lerp(x0, MID + 1400, gone);
    if (bird) {
      const gl = []; for (let x = gx; x <= x1; x += 12 / v.z) gl.push([x, ground(x)]);
      stroke(gl, lw);
      for (const [a, d, strokes, w] of bird.parts) { const q = in2(span(un, a, d)) * 0.4 + 0.6 * span(un, a, d); for (const s of strokes) stroke(cut(s, q, 1), lw * w); }
      if (un < 1.22) { const q = inOut(span(un, 1, 0.22)); spark(lerp(bird.eye[0], bird.tip[0], q), lerp(bird.eye[1], bird.tip[1], q), 4.4 + 2.4 * span(t, T1 - 0.3, 0.2), [lerp(235, 255, q), lerp(243, 205, q), lerp(255, 130, q)].map(Math.round)); }
    }

    if (t > T1 && t < COLLAPSE + 0.9) {
      // the one source: first a small box everything pulls at, then the chip of the board
      const become = inOut(span(t, B(8) + 0.1, 0.55)), tug = [0, 0];
      const pose = CITY.map((s, i) => {                    // where each shed is, as a map of its own
        const e = settle(i, t), [sx, sy, deg] = LOOSE[i], p = pull(i, t), dx = sx - 960, dy = sy - 640, n = Math.hypot(dx, dy);
        tug[0] += dx / n * p * 42; tug[1] += dy / n * p * 30;
        const px = sx + dx / n * p * 16, py = sy + dy / n * p * 12 + 3 * Math.sin(t * 2.2 + i * 2), a = -(deg + p * 2.5 * Math.sign(deg)) * Math.PI / 180 * (1 - e);
        const X = lerp(MID + (px - 960) / Z0, s.x, e), Y = lerp((G0 - py) / Z0, 0, e) + 90 * Math.sin(Math.PI * e) * (1 - e), C = Math.cos(a), S = Math.sin(a);
        return (x, h) => world(X + (x - s.x) * C - h * S, Y + (x - s.x) * S + h * C);
      });
      const live = t < HIT ? (t < POWER ? 0 : lerp(0.35, 1, flick(t, 9)) * (1 - 0.85 * span(t, DARK[2] - 0.2, 0.3))) : 1;
      const bx = lerp(MID, CHIP[0], become) + tug[0] / Z0 * (1 - become), bh = lerp((G0 - 640) / Z0, CHIP[1], become) - tug[1] / Z0 * (1 - become), half = lerp(58, CH, become);

      // the board: the line sweeps underneath, left to right, and closes
      const sweep = span(t, B(8) - 0.05, 0.95), sw = 1 - (1 - sweep) ** 2, wake = t < HIT ? 0 : 1 - span(t, HIT, 0.5);
      dim = fade;
      if (sweep >= 1) solid(BOARD, [MID, -BH], [MID, 260]);
      if (t <= COLLAPSE) { const l = cut(BOARD, 0, sw); stroke(l, lw * (1 + 0.5 * wake)); if (sweep > 0 && sweep < 1) spark(...l[l.length - 1], 9); }
      const detail = span(t, B(9) - 0.1, 0.5);
      if (detail > 0) {
        for (const l of EXTRA) { stroke(cut(l, 0, detail), lw * 0.45, '#6ea4ff', 0.55); if (detail >= 1) spark(...l[l.length - 1], 1.6, [126, 170, 255]); }
        for (const [x, h] of [[-BW + 44, -44], [BW - 44, -44], [-BW + 44, -BH + 44], [BW - 44, -BH + 44]]) stroke([...Array(25)].map((_, i) => [MID + x + 15 * Math.cos(i / 24 * TAU * detail), h + 15 * Math.sin(i / 24 * TAU * detail)]), lw * 0.5, '#6ea4ff', 0.7);
      }

      // the cables, pulled tight and slack, that become the traces of the board
      const wires = CITY.map((s, i) => {
        const e = inOut(span(t, LANDS[i] - 0.5, 0.55)), a = world(bx, bh), b = pose[i](s.x + lerp([165, 165, 0, -165, -165][i], 0, e), 0), p = pull(i, t), dead = t > DARK[i] && t < HIT ? span(t, DARK[i], 0.35) : 0;
        const sag = lerp(70, -4, p) + 46 * dead, n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const loose = [...Array(48)].map((_, k) => { const q = k / 47, z = 4 * q * (1 - q), j = p * 5 * Math.sin(q * 26 - t * 60) * z; return [lerp(a[0], b[0], q) - (b[1] - a[1]) / n * j, lerp(a[1], b[1], q) + sag * z + (b[0] - a[0]) / n * j]; });
        if (e <= 0) return loose;
        const fixed = resample(TRACE[i].map((q) => world(...q)), 48);
        return loose.map((q, k) => [lerp(q[0], fixed[k][0], e), lerp(q[1], fixed[k][1], e)]);
      });
      const shoot = (i) => out3(span(t, DRAWN[i] - 0.22, 0.26));
      map = screen;
      wires.forEach((l, i) => {
        const on = power(i, t), e = settle(i, t), hot = t >= FED[i] ? 1 : 0;
        stroke(cut(l, 0, shoot(i)), lw * lerp(0.8, 0.7, e) * (1 + 0.3 * hot), INK, lerp(0.42, 1, clamp(Math.max(on, t < POWER ? 0.9 : 0))), hot || t < POWER || on > 0.3 ? GLOW : '#12306e');
        if (t < HIT && on > 0.2 && t < DARK[i]) { const q = (t * 2.4 + i * 0.37) % 1, z = l[Math.floor(q * 47)]; spark(...z, 3.4, WARM); }   // drops of power, fought over
        if (hot && fade > 0.5) for (let k = 0; k < 2; k++) { const q = ((t - HIT) * 0.8 + k / 2 + i * 0.1) % 1; spark(...l[Math.floor(q * 47)], 2.6, WARM); }   // and then a steady supply for each
        const go = span(t, FED[i] - 0.24, 0.24);           // a pulse from the chip, one shed at a time
        if (go > 0 && go < 1) { stroke(cut(l, Math.max(0, go - 0.45), go), lw * 1.8, '#ffffff', 1, '#ffb45a'); spark(...l[Math.floor(go * 47)], 8, [255, 236, 200]); }
      });
      map = world;

      // the box, or the chip
      const boxIn = span(t, B(4) - 0.12, 0.2);
      if (boxIn > 0) {
        const q = (pts, k = 1) => pts.map(([x, y]) => [bx + x * half * k, bh - y * half * k]);
        const sq = resample([[0, -1], [0.8, -1], [1, -0.8], [1, 0.8], [0.8, 1], [-0.8, 1], [-1, 0.8], [-1, -0.8], [-0.8, -1], [0, -1]], 60);
        solid(q(sq), [bx, bh - half], [bx, bh + 5 * half]);
        for (let i = 0; i < 12 && become > 0.4; i++) {     // pins
          const p = -0.66 + (i % 3) * 0.66, s = Math.floor(i / 3), l = 0.24 * span(become, 0.4, 0.6), [x, y] = [[p, -1], [p, 1], [-1, p], [1, p]][s], [dx, dy] = [[0, -l], [0, l], [-l, 0], [l, 0]][s];
          stroke(q([[x, y], [x + dx, y + dy]]), lw * 0.7);
        }
        stroke(cut(q(sq), 0, boxIn), lw * (1 + 0.4 * wake));
        const heart = BOLT.map(([x, y], i) => [lerp(x, CORE[i][0], become), lerp(y, CORE[i][1], become)]);
        if (live > 0) {
          const p = trace(q(heart)); c.globalAlpha = g.globalAlpha = live * dim; c.fillStyle = `rgb(${WARM})`; c.fill(p); g.fillStyle = 'rgb(255,160,60)'; g.fill(p); c.globalAlpha = g.globalAlpha = 1;
          if (wake > 0) spark(bx, bh, 22 * wake ** 2 + 2, [255, 232, 190]);
        }
        stroke(cut(q(heart), 0, boxIn), lw * 0.6, INK, live > 0 ? 0.9 : 0.8);
      }
      if (wake > 0 && t < HIT + 0.5) { const r = span(t, HIT, 0.5); dim = (1 - r) * 0.8; stroke(BOARD.map(([x, h]) => [MID + (x - MID) * (1 + 0.1 * r), -BH / 2 + (h + BH / 2) * (1 + 0.5 * r)]), 3, '#ffe2ae', 1, '#ffb45a'); dim = fade; }

      // the sheds, and the city they become
      const F = CITY.map((_, i) => floors(i, t));
      CITY.forEach((s, i) => {
        const on = power(i, t), d = span(t, DRAWN[i], 0.5), dark = t > POWER && t < FED[i] ? 1 - clamp(on + (t < DARK[i] ? 0.45 : 0)) : 0;
        map = pose[i]; dim = fade * lerp(1, 0.5, dark);
        const e = settle(i, t);
        if (e < 1) stroke(cut([[s.x - 205, 0], [s.x + 205, 0]], 0.5 - 0.5 * d, 0.5 + 0.5 * d), lw * 0.8, INK, 1 - e);
        building(s, F[i], d, lw, fade * Math.min(1, on));
        const flash = t >= FED[i] ? 1 - span(t, FED[i], 0.4) : 0;
        if (flash > 0) { dim = 1; spark(s.x + s.tiers[0][1] * 0.23, 65, 15 * flash, [255, 226, 176]); }
        map = world; dim = fade;
        const hit = span(t, LANDS[i], 0.28); if (hit > 0 && hit < 1) for (const k of [-1, 1]) stroke([[s.x + k * (160 + 60 * out3(hit)), 8], [s.x + k * (200 + 110 * out3(hit)), 8 + 22 * hit]], lw * 0.7, INK, 1 - hit);
        if (t > B(13)) spark(s.x, tip(s, F[i]), 3.4 * clamp(F[i] - 6));
      });
      for (const [b, from, to] of RUNS) {                  // what one learns runs through the board to its neighbours
        const q = span(t, B(b) + 0.04, B(0.5) - 0.04); if (q <= 0 || q >= 1) continue;
        const l = [[CITY[from].x, 0], [CITY[to].x, 0]], e = inOut(q), p = cut(l, Math.max(0, e - 0.5), e);
        if (p.length > 1) { stroke(p, lw * 2, '#ffffff', 1, '#ffb45a'); spark(...p[p.length - 1], 8, [255, 236, 200]); }
      }
      dim = 1;

      // the thread itself, from the beak to the box, with the last light of the bird running home along it
      const a = (bird || pelican(T1 + 1.08)).tip, z = [MID, (G0 - 640) / Z0 + 58], D = z[0] - a[0];
      const fly = [...Array(91)].map((_, i) => { const s = i / 90; return [a[0] + D * s + 0.25 * D * Math.sin(TAU * s), lerp(a[1], z[1], s) + 170 * (1 - Math.cos(TAU * s))]; });
      const hd = inOut(span(un, 0, 0.66)), tl = inOut(span(un, 1.2, 0.6)), th = cut(fly, tl, hd);
      if (th.length > 1) {
        stroke(th, lw); if (hd < 1) spark(...th[th.length - 1], 9);
        c.setLineDash([2, 70]); c.lineDashOffset = -t * 1500; stroke(th, lw * 1.9, '#ffffff', 1, 'rgba(0,0,0,0)'); c.setLineDash([]);
        if (un >= 1.22) spark(...th[0], 6, WARM);
      }
    }

    // 5. the board and its lit city draw together into the mark
    if (t > COLLAPSE && t < LAND + 0.2) {
      const at = (q) => { const k = inOut(span(t, COLLAPSE + 0.16 + q.late, 0.78)), z = world(q.src[0], q.src[1] * (1 - k) ** 2.5); return [lerp(z[0], q.p[0], k), lerp(z[1], q.p[1], k), k]; };
      const ek = inOut(span(t, COLLAPSE + 0.1, 0.92)), B1 = BOARD.map((q) => world(...q));
      const ms = marks.map((m) => m.map(at)), chip = world(...CHIP);
      map = screen;
      stroke(B1.map((q, i) => [lerp(q[0], TILE[i][0], ek), lerp(q[1], TILE[i][1], ek)]), lerp(lw, 5, u));
      for (const m of ms) stroke(m, lerp(1.8, 3.8, u), INK, span(t, COLLAPSE, 0.2) * lerp(0.7, 1, u));
      for (const q of lights) { map = world; const z = at(q); map = screen; if (z[2] > 0.001 && z[2] < 0.97) spark(z[0], z[1], 3 * (1 - z[2] * 0.6), [255, lerp(205, 236, z[2]) | 0, lerp(130, 255, z[2]) | 0]); }
      spark(lerp(chip[0], LOGO.x + EYE[0] * LOGO.half, ek), lerp(chip[1], LOGO.y + EYE[1] * LOGO.half, ek), lerp(9, 4, ek), [255, 232, 190]);   // the chip's light is the penguin's eye
    }

    main.clearRect(0, 0, W, H);
    sky(t);
    if (bird) {                                            // the faint light of the ground
      const y0 = v.gy, s = main.createLinearGradient(0, y0, 0, y0 + 230), p = new Path2D(), left = world(gx, 0)[0];
      s.addColorStop(0, `rgba(38,104,255,${0.26 * (1 - span(un, 0, 0.35))})`); s.addColorStop(1, 'rgba(38,104,255,0)');
      p.rect(left, y0, W + 50 - left, H); main.fillStyle = s; main.fill(p);
    }
    main.drawImage(c.canvas, 0, 0);
    main.globalCompositeOperation = 'lighter';
    main.filter = 'blur(7px)'; main.globalAlpha = 0.8; main.drawImage(g.canvas, 0, 0);
    main.filter = 'blur(30px)'; main.globalAlpha = 1; main.drawImage(g.canvas, 0, 0);
    main.filter = 'none'; main.globalAlpha = 1; main.globalCompositeOperation = 'source-over';
  };
  return { draw, LAND, T1, POWER, DARK, LANDS, HIT, FED, GROW, COLLAPSE };
};
