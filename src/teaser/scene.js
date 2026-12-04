// The teaser's one scene, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// A company building, cut open: Agent apps pile up in its five departments, wired to each other any old way, and the
// money in the middle runs out through the roof. One base slides under it all: the cables become five clean lines, the
// apps stand in rows, the money piles up again, the apps get better and the building grows, until it draws together into
// the logo.
//
// World space: x to the right from the middle of the building, h up from the ground. map(x, h) puts a point on the screen.
window.TeaserScene = function (canvas, logoSvg, B) {
  const W = 1920, H = 1080, TAU = 2 * Math.PI;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const span = (t, a, d) => clamp((t - a) / d);
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;
  const back = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2);   // a small overshoot
  const hash = (a, b = 0) => { let h = (Math.imul(a + 11, 374761393) + Math.imul(b + 7, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };

  const INK = '#e9f1ff', GLOW = '#2f7dff';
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

  const resample = (pts, n) => {                           // n points at even steps along a polyline
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    let j = 1; return [...Array(n)].map((_, k) => { const s = k / (n - 1) * L[L.length - 1]; while (j < L.length - 1 && L[j] < s) j++; const u = (s - L[j - 1]) / (L[j] - L[j - 1] || 1); return [0, 1].map((q) => lerp(pts[j - 1][q], pts[j][q], clamp(u))); });
  };
  const rgba = (q, a) => `rgba(${q[0] | 0},${q[1] | 0},${q[2] | 0},${a})`;
  const mix = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

  // ---------- when things happen ----------
  const HIT = B(6);                                        // the chip wakes
  const LANDS = [0, 1, 2, 3, 4].map((i) => B(6.5) + i * B(0.2));   // and puts one department after another in order
  const MADE = B(8.5);                                     // the app that was made for one of them
  const SAVE = B(9);                                       // the money stays
  const BETTER = B(12), COLLAPSE = B(16.5), LAND = B(18);

  // ---------- the building: three rooms wide, two floors high; the money is kept in the middle ----------
  const PITCH = 480, RW = 440, RH = 270, FLOOR = 306, HALF = 740, TOP = 616, GOLD = [255, 200, 112];
  const ICONS = {                                          // on a 24 x 24 grid
    finance: 'M4 21h16M6 17v-5M12 17V4M18 17V8',
    support: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5.5A1.5 1.5 0 0 1 4 17.5zM20 14h-3v5h1.5A1.5 1.5 0 0 0 20 17.5zM18.5 19a3 3 0 0 1-3 2.5H13',
    legal: 'M12 3v18M8 21h8M5 6.5h14M5 6.5l-3 7a3.2 3.2 0 0 0 6 0zM19 6.5l-3 7a3.2 3.2 0 0 0 6 0z',
    people: 'M9 11a3.7 3.7 0 1 0 0-7.4 3.7 3.7 0 0 0 0 7.4zM2.5 20.5v-.8A5.2 5.2 0 0 1 7.7 14.5h2.6a5.2 5.2 0 0 1 5.2 5.2v.8M16 4a3.7 3.7 0 0 1 0 6.8M18.5 15a5.2 5.2 0 0 1 3 4.7v.8',
    marketing: 'M3 10v4h3.5L17 19V5L6.5 10zM20 9.5a4 4 0 0 1 0 5M7 14.5l1.5 5.5h3l-1.3-4',
  };
  const DEPT = [                                           // [column, floor], in the order they are put in order
    ['finance', [-1, 0], [64, 224, 190]], ['support', [1, 0], [86, 178, 255]], ['legal', [-1, 1], [168, 140, 255]], ['people', [1, 1], [150, 226, 108]], ['marketing', [0, 1], [255, 130, 188]],
  ].map(([icon, [col, f], rgb], i) => ({ i, icon: new Path2D(ICONS[icon]), x: col * PITCH, h: 20 + f * FLOOR, col, f, rgb, glow: mix(rgb, [20, 60, 255], 0.35) }));
  const RAIL = 24, SLOT = [-138, 0, 138], NEW = DEPT[4];   // the last one gets an app of its own

  // the apps: where each one lies in the mess, and which place it takes in the row
  const HEAP = [[-150, 0, -8], [-44, 0, 6], [62, 0, -13], [162, 0, 9], [-156, 95, 15], [154, 97, -17], [-60, 92, -5], [48, 94, 13], [-168, 184, -10], [170, 186, 8]];
  const aside = (x) => Math.sign(x) * (Math.abs(x) < 100 ? 90 : 175);   // the money's shaft goes up through the middle of the last one
  const apps = DEPT.flatMap((d) => HEAP.map(([x, h, deg], j) => ({
    d, j, x: d.x + (d === NEW ? aside(x) : x + 14 * (hash(d.i, j) - 0.5)), h: d.h + 46 + h, rot: (deg + 14 * (hash(j, d.i + 9) - 0.5)) * (hash(d.i, j + 31) < 0.5 ? -1 : 1) * (d === NEW ? 0.4 : 1) * Math.PI / 180,
    pop: j < 5 ? -9 : 0.1 + (j - 5 + 0.8 * hash(d.i, j + 50)) * 0.55, slot: d === NEW ? [0, 2][j % 2] : j % 3,
  })).filter((a) => !(d === NEW && a.j === 8)).concat(d.f ? [0, 1].map((j) => ({                    // some have to stand on the roof
    d, j: 10 + j, x: d.x + (d === NEW ? [-165, 165] : [-84, 76])[j] + 50 * (hash(d.i, j + 3) - 0.5), h: TOP + 46, rot: 0.16 * (hash(d.i, j + 5) - 0.5), pop: 1.2 + 1.6 * hash(d.i, j + 70), slot: d === NEW ? [0, 2][j] : j,
  })) : []));
  const APP = 46, NEAT = 54;                               // half an app, in the mess and in the row
  const settle = (i, t) => inOut(span(t, LANDS[i] - 0.3, 0.3));

  // ---------- the base they share ----------
  const BW = 830, BH = 250, BR = 46, CHIP = [0, -144], CH = 62;
  const BOARD = (() => {                                   // the outline, from the left end of the top edge all the way round
    const r = [], arc = (x, h, a0) => { for (let i = 0; i <= 8; i++) { const a = a0 - i / 8 * Math.PI / 2; r.push([x + BR * Math.cos(a), h + BR * Math.sin(a)]); } };
    arc(-BW + BR, -BR, Math.PI); arc(BW - BR, -BR, Math.PI / 2); arc(BW - BR, -BH + BR, 0); arc(-BW + BR, -BH + BR, -Math.PI / 2); r.push(r[0]);
    return r;
  })();
  const up = DEPT[2].h + RAIL, flip = (l) => l.map(([x, h]) => [-x, h]);
  const L0 = [[-CH, -132], [-418, -132], [-480, -70], [-480, DEPT[0].h + RAIL]];
  const L1 = [[-CH, -164], [-640, -164], [-720, -84], [-720, up], [-700, up]];
  const LM = [[-CH, -102], [-200, -102], [-240, -62], [-240, up], [-220, up]];
  const TRACE = [L0, flip(L0), L1, flip(L1), LM, flip(LM)];       // one line for each department; the one in the middle comes up on both sides of the money
  const N = 160, LINE = TRACE.map((l) => resample(l, N));
  const CORE = [[0.5, -0.5], [-0.5, -0.5], [-0.5, 0.5], [0.5, 0.5], [0.5, -0.5]];

  // the cables of the mess, from app to app through one of two knots; the first six become the lines, the others let go
  const CABLE = [[0, 2, 2, 1, -1], [1, 1, 3, 2, 1], [2, 3, 4, 0, -1], [3, 0, 4, 3, 1], [4, 1, 0, 3, -1], [4, 2, 1, 0, 1], [2, 0, 0, 0, -1], [3, 3, 1, 3, 1], [0, 1, 3, 1, 0], [1, 2, 2, 2, 0]].map(([a, i, b, j, side], k) => {
    const [p, q] = [[a, i], [b, j]].map(([d, n]) => apps.find((x) => x.d.i === d && x.j === n)).map((x) => [x.x, x.h + 40]);
    const knot = (s, n) => [...Array(n)].map((_, e) => { const w = k * 1.7 + e * (1.5 + 1.1 * hash(k, 90)) * (k % 2 ? 1 : -1), R = 46 + 88 * hash(k, e + 80); return [s * 240 + R * 1.1 * Math.cos(w), 318 + R * Math.sin(w)]; });
    const way = side ? knot(side, 5) : [...knot(p[0] < 0 ? -1 : 1, 3), ...knot(p[0] < 0 ? 1 : -1, 3)];
    return { pts: resample(spline([p, ...way, q], false, 14), N), rgb: DEPT[a].rgb, glow: DEPT[a].glow, in: k < 8 ? -1 : 0.5 + (k - 8) * 0.7, k };
  });

  // ---------- the money: one pile; coins leave it one by one, up one shaft and out through the roof, until it is kept ----------
  const STACK = [4, 6, 8, 6, 4], COIN = 26, SHAFT = 38, THICK = 22;
  const PILE = STACK.flatMap((n, i) => [...Array(n)].map((_, j) => [i, (j + 0.5) / n + Math.abs(i - 2) / 1000])).sort((a, b) => a[1] - b[1]).map((p) => p[0]);   // which column each coin lies on, from the bottom of the pile
  const PAID = [...[...Array(25)].map((_, k) => B((k - 8) / 4)), 2.68, 2.88, 3.11, 3.35];   // when each coin leaves: evenly, then fewer, then none
  const LAST = PAID[PAID.length - 1], rise = (e, t) => 176 - 38 * e + 600 * (t - e);        // how high the coin that left at e is
  const low = (t) => { const n = PILE.length - PAID.filter((e) => e > 0 && e <= t).length; return STACK.map((_, i) => PILE.slice(0, n).filter((c) => c === i).length); };
  const BACK = STACK.map((_, i) => SAVE + B(i / 2));       // when each column is full again
  const DROP = [B(9.5), B(11)];                           // and the little it costs now

  // ---------- getting better: [beat, department, place in the row] ----------
  const BEST = [[12, 0, 1], [12.25, 0, 0], [12.5, 0, 2], [13, 1, 1], [13, 2, 1], [13.15, 1, 0], [13.15, 2, 0], [13.3, 1, 2], [13.3, 2, 2], [13.5, 3, 1], [13.5, 4, 1], [13.65, 3, 0], [13.65, 4, 0], [13.8, 3, 2], [13.8, 4, 2]];
  const PULSE = [[12.5, 0, 1], [12.5, 0, 2], [13, 1, 3], [13, 2, 4]];                                     // what one learns runs through the base to the others
  const NF = 170, MORE = [3, 3, 2, 1].map((n, k) => ({ n, at: B(13.5 + 0.5 * k), half: [260, 500, 740][n - 1] }));   // the floors that are added
  const when = (i, s) => B(BEST.find((b) => b[1] === i && b[2] === s)[0]);

  const outline = (grown) => {                             // round the building, from the bottom left over the roof
    const L = [[-HALF, 0]]; let h = TOP, w = HALF;
    MORE.forEach((m, k) => { if (grown[k] <= 0) return; if (m.half < w) { L.push([-w, h], [-m.half, h]); w = m.half; } h += NF * grown[k]; });
    L.push([-w, h]);
    return [...L, ...L.map(([x, y]) => [-x, y]).reverse()];
  };

  // ---------- the logo: the outlines in the product's own mark ----------
  const LOGO = { x: 960, y: 500, half: 225 }, EYE = [0.565, -0.38];
  const marks = [];
  for (const p of new DOMParser().parseFromString(logoSvg, 'image/svg+xml').querySelectorAll('path:not([fill="#fefefe"])')) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'path'); el.setAttribute('d', p.getAttribute('d'));
    const len = el.getTotalLength(), n = Math.round(len / 5);
    let last = null, pts = [];
    for (let i = 0; i <= n; i++) {
      const q = el.getPointAtLength(i / n * len);
      if (last && Math.hypot(q.x - last.x, q.y - last.y) > 12) { marks.push(pts); pts = []; }   // the path jumps to its next outline
      last = q;
      pts.push([LOGO.x + (q.x - 616) / 477 * LOGO.half, LOGO.y + (q.y - 606) / 477 * LOGO.half]);
    }
    marks.push(pts);
  }
  marks.sort((a, b) => b.length - a.length);
  const BIRD = marks.shift(), WALLS = (() => {             // the bird's outline, and the points of the building's that it comes from
    const n = BIRD.length, o = outline([1, 1, 1, 1]), ring = resample([...o, o[0]], n);
    const unit = (l) => { const m = [0, 1].map((j) => [Math.min(...l.map((q) => q[j])), Math.max(...l.map((q) => q[j]))]); return l.map((q) => q.map((v, j) => (v - m[j][0]) / (m[j][1] - m[j][0]))); };
    const a = unit(BIRD), b = unit(ring).map(([x, y]) => [x, 1 - y]);
    let best = [1e9];
    for (const dir of [1, -1]) for (let k = 0; k < n; k += 3) { let e = 0; for (let i = 0; i < n; i += 4) { const q = b[((dir * i + k) % n + n) % n]; e += (q[0] - a[i][0]) ** 2 + (q[1] - a[i][1]) ** 2; } if (e < best[0]) best = [e, dir, k]; }
    return BIRD.map((_, i) => ring[((best[1] * i + best[2]) % n + n) % n]);
  })();
  const TILE = (() => {                                    // the logo's outline, from the same corner as the base's
    const r = [], a = LOGO.half, q = a * 230 / 477, arc = (x, y, a0) => { for (let i = 0; i <= 8; i++) { const k = a0 + i / 8 * Math.PI / 2; r.push([LOGO.x + x + q * Math.cos(k), LOGO.y + y + q * Math.sin(k)]); } };
    arc(-a + q, -a + q, Math.PI); arc(a - q, -a + q, -Math.PI / 2); arc(a - q, a - q, 0); arc(-a + q, a - q, Math.PI / 2); r.push(r[0]);
    return r;
  })();
  const lights = [...Array(160)].map((_, i) => {           // the apps' lights fly into the lines
    const h = hash(i, 44) * (TOP + NF * 4), w = h < TOP + 2 * NF ? 700 : h < TOP + 3 * NF ? 460 : 220;
    return { p: BIRD[Math.floor(hash(i, 42) * BIRD.length)], src: [(hash(i, 43) * 2 - 1) * w, h], late: 0.12 * hash(i, 45), rgb: DEPT[i % 5].rgb };
  });

  // ---------- the camera ----------
  const view = (t) => {
    const go = (a, d) => inOut(span(t, a, d)), roof = MORE.reduce((h, m) => h + NF * go(m.at - 0.5, 0.85), 130 * go(B(15.5) - 0.5, 0.85));
    const z = 950 / (TOP + BH + 70 + roof);                // it draws back as the building grows
    const shots = [[1, 1.17 - 0.012 * t, 930 - 5 * t], [go(B(4.7), B(1.4)), z, 1080 - 60 - BH * z], [go(B(8.7), B(1.5)) - go(B(11), B(1.5)), 1.62 + 0.02 * (t - B(9)), 566], [go(COLLAPSE, LAND - COLLAPSE - 0.1), 0.34, 660]];
    return shots.reduce((v, [w, sz, gy]) => ({ z: Math.exp(lerp(Math.log(v.z), Math.log(sz), w)), gy: lerp(v.gy, gy, w) }), { z: 1, gy: 0 });
  };

  // ---------- things that are drawn at a place, a size and an angle ----------
  const sprite = (x, h, r, rot, fn) => {                   // fn(context, is it the light?) in units of r, y down
    const [px, py] = map(x, h), [qx, qy] = map(x + r, h), s = Math.hypot(qx - px, qy - py) || 1e-6, C = s * Math.cos(rot), S = s * Math.sin(rot);
    for (const q of [c, g]) { q.save(); q.setTransform(C, S, -S, C, px, py); q.globalAlpha = dim; fn(q, q === g, s); q.restore(); }
  };
  const box = (q, r, k) => { q.beginPath(); q.roundRect(-r, -r, 2 * r, 2 * r, k * r); };
  const dot = (q, x, y, r) => { q.beginPath(); q.arc(x, y, r, 0, TAU); q.fill(); };
  const poly = (q, pts) => { q.beginPath(); pts.forEach(([x, y], i) => (i ? q.lineTo(x, y) : q.moveTo(x, y))); q.stroke(); };
  const NAVY = '#08153a';
  // an Agent app: a small face. lv 0: an outline; 1: a better one. mood 0: lost in the mess; 1: at work
  const app = (x, h, r, rot, d, { lv = 0, mood = 0, k = 0, t = 0, flash = 0, w = 4, icon = 0 }) => sprite(x, h, r, rot, (q, light, s) => {
    const line = w / s;
    if (lv > 0) {                                          // an antenna with a light on it
      q.strokeStyle = light ? rgba(d.glow, 1) : rgba(d.rgb, 1); q.lineWidth = line * 1.1; poly(q, [[0, -1], [0, -1 - 0.3 * lv]]);
      q.fillStyle = light ? rgba(GOLD, 1) : '#fff3d6'; dot(q, 0, -1 - 0.36 * lv, 0.13 * lv);
    }
    box(q, 1, 0.52);
    q.fillStyle = light ? '#000' : NAVY; q.fill();
    if (lv > 0) { q.fillStyle = light ? rgba(d.glow, 0.2 * lv) : rgba(d.rgb, lv); q.fill(); }
    q.lineWidth = line * (light ? 1.6 : 1); q.strokeStyle = light ? rgba(d.glow, 0.9) : rgba(mix(d.rgb, [255, 255, 255], 0.3 + 0.4 * lv), 1); q.stroke();
    if (flash > 0) { q.fillStyle = `rgba(255,255,255,${flash * (light ? 0.25 : 0.85)})`; q.fill(); }
    if (light) return;
    const ink = lv > 0.5 ? NAVY : '#f2f6ff';
    q.strokeStyle = q.fillStyle = ink; q.lineWidth = Math.max(line * 0.9, 0.085);
    if (icon) { q.scale(1 / 15, 1 / 15); q.translate(-12, -12); q.lineWidth = 2.1; q.stroke(d.icon); return; }
    if (mood > 0.5) {                                      // two calm eyes and a smile
      const blink = Math.sin(t * 2.3 + k * 1.7) > 0.985 ? 0.25 : 1;
      for (const e of [-0.38, 0.38]) { q.save(); q.translate(e, -0.12); q.scale(1, blink); dot(q, 0, 0, 0.15); q.restore(); }
      q.beginPath(); q.arc(0, 0.12, 0.34, 0.16 * Math.PI, 0.84 * Math.PI); q.stroke();
      return;
    }
    const kind = k % 4, n = Math.floor(t * 2.5 + k * 0.37), lx = (hash(n, k) - 0.5) * 0.2, ly = (hash(n, k + 9) - 0.5) * 0.16;
    if (kind === 1) for (const e of [-0.4, 0.4]) { poly(q, [[e - 0.15, -0.3], [e + 0.15, 0]]); poly(q, [[e + 0.15, -0.3], [e - 0.15, 0]]); }
    else [-0.4, 0.4].forEach((e, i) => { q.fillStyle = ink; dot(q, e, -0.14, kind === 2 && i ? 0.3 : 0.22); q.fillStyle = NAVY; dot(q, e + lx, -0.14 + ly, 0.1); });
    q.fillStyle = ink;
    if (kind === 2) dot(q, 0, 0.46, 0.14);
    else if (kind === 3) poly(q, [[-0.34, 0.48], [-0.17, 0.38], [0, 0.48], [0.17, 0.38], [0.34, 0.48]]);
    else poly(q, [[-0.26, 0.46], [0.26, 0.46]]);
  });
  const coin = (h) => sprite(0, h, COIN, 0, (q, light) => {
    q.fillStyle = light ? 'rgba(255,150,40,.75)' : rgba(GOLD, 1); dot(q, 0, 0, 1);
    if (!light) { q.strokeStyle = '#9a5b12'; q.lineWidth = 0.12; q.beginPath(); q.arc(0, 0, 0.66, 0, TAU); q.stroke(); }
  });
  const rect = (x, h, w, hh) => [[x - w / 2, h], [x + w / 2, h], [x + w / 2, h + hh], [x - w / 2, h + hh], [x - w / 2, h]];
  const fill = (pts, rgb, a, glow = 0) => { const p = trace(pts); c.globalAlpha = g.globalAlpha = dim; c.fillStyle = rgba(rgb, a); c.fill(p); if (glow) { g.fillStyle = rgba(rgb, glow); g.fill(p); } c.globalAlpha = g.globalAlpha = 1; };

  // ---------- one frame ----------
  const stars = [...Array(230)].map((_, i) => [hash(i, 61) * 2300 - 190, hash(i, 62) * 1300 - 110, 0.7 + 1.7 * hash(i, 63) ** 3, 0.3 + 0.6 * hash(i, 64), 0.15 + 0.85 * hash(i, 65)]);
  const sky = (t) => {
    const tt = t < 12 ? t : 12 + 0.5 * (1 - (1 - span(t, 12, 1)) ** 2), s = view(Math.min(tt, COLLAPSE)).z ** 0.12;
    for (const [x, y, r, a, d] of stars) {
      const px = (((x - tt * 14 * d) % 2300) + 2300) % 2300 - 190;
      const sx = 960 + (px - 960) * lerp(1, s, d), sy = 540 + (y - 540) * lerp(1, s, d), type = Math.abs(sx - 960) < 740 && sy > 150 && sy < 930;
      main.globalAlpha = a * (type ? 1 - span(t, LAND, 0.4) : 1); main.fillStyle = '#cfe0ff'; main.beginPath();   // none behind the words
      main.arc(sx, sy, r, 0, TAU); main.fill();
    }
    main.globalAlpha = 1;
  };
  const screen = (x, y) => [x, y];                         // for points that are already on the screen

  const building = (t, lw) => {
    const grown = MORE.map((m) => back(span(t, m.at, 0.36)));
    const shape = outline(grown), h = shape[shape.length / 2][1];
    solid(shape, [0, 0], [0, 1400]);
    const bright = inOut(span(t, BETTER, 2.6));            // it lights up as its apps get better
    for (const d of DEPT) {
      const fed = t >= LANDS[d.i], on = fed ? 1 + 1.2 * (1 - span(t, LANDS[d.i], 0.4)) + 0.9 * bright : hash(Math.floor(t * 5 + d.i * 0.4), d.i + 70) < 0.34 ? 0.3 : 1.3;   // the lights flicker, until there is power for all
      const r = rect(d.x, d.h, RW, RH);
      fill(r, d.rgb, 0.13 * on, 0.04 * on); stroke(r, lw * 0.6, rgba(mix(d.rgb, [233, 241, 255], 0.35), 1), 0.45 + 0.25 * Math.min(1, on), rgba(d.glow, 0.5));
    }
    const v = rect(0, 20, RW, RH); fill(v, GOLD, 0.06, 0.02); stroke(v, lw * 0.6, '#ffdca0', 0.65, 'rgba(255,150,50,.4)');
    let y = TOP;
    MORE.forEach((m, k) => {                               // the new floors, full of apps
      const p = grown[k]; if (p <= 0) return;
      for (let n = 0; n < m.n; n++) {
        const x = (n - (m.n - 1) / 2) * PITCH, d = DEPT[(k * 2 + n) % 5], r = rect(x, y + 2, RW, (NF - 34) * p);
        fill(r, d.rgb, 0.26, 0.09); stroke(r, lw * 0.6, rgba(mix(d.rgb, [233, 241, 255], 0.35), 1), 0.7, rgba(d.glow, 0.5));
        SLOT.forEach((sx, j) => { const q = back(span(t, m.at + 0.08 + 0.04 * (n + j), 0.26)); if (q > 0) app(x + sx, y + 2 + 46 * p, 42 * q, 0, d, { lv: 1, mood: 1, k: n * 3 + j + k, t, w: lw * 0.6 }); });
      }
      y += NF * p;
    });
    const mast = 60 * back(span(t, LAST + 1.1, 0.3)) + 110 * back(span(t, B(15.5), 0.36)), hut = rect(0, h, 190, 46);   // on the roof: the lift's hut and an aerial
    solid(hut, [0, h - 100], [0, h + 300]); stroke(hut, lw * 0.8);
    if (mast > 0) { stroke([[0, h + 46], [0, h + 46 + mast]], lw * 0.7); spark(0, h + 46 + mast, 4.5, [255, 232, 190]); }
    stroke(shape, lw);
  };

  const draw = (t) => {
    c.clearRect(0, 0, W, H); g.clearRect(0, 0, W, H);
    const v = view(t), world = (x, h) => [960 + x * v.z, v.gy - h * v.z];
    const u = inOut(span(t, COLLAPSE, LAND - COLLAPSE - 0.1)), fade = 1 - span(u, 0.08, 0.3);
    const lw = 5 * v.z ** 0.35;
    map = world;

    if (t < COLLAPSE + 0.8) {
      dim = fade;
      const sweep = span(t, B(4.9), B(1.1)), sw = 1 - (1 - sweep) ** 1.8, wake = t < HIT ? 0 : 1 - span(t, HIT, 0.55);

      // the street, until the base takes its place
      const street = 1 - span(t, B(4.9), B(0.8));
      if (street > 0) stroke([[-1000, 0], [1000, 0]], lw * 0.7, INK, 0.5 * street);

      // the base: one line sweeps in underneath, left to right, and closes
      if (sweep > 0) {
        const l = cut(BOARD, 0, sw);
        dim = fade * span(sweep, 0.45, 0.4); solid(BOARD, [0, -BH], [0, 200]); dim = fade;
        const detail = span(t, HIT - 0.1, 0.5);
        for (const [x, h] of [[-BW + 40, -40], [BW - 40, -40], [-BW + 40, -BH + 40], [BW - 40, -BH + 40]]) stroke([...Array(25)].map((_, i) => [x + 12 * Math.cos(i / 24 * TAU * detail), h + 12 * Math.sin(i / 24 * TAU * detail)]), lw * 0.5, '#6ea4ff', 0.7 * (detail > 0));
        if (t <= COLLAPSE) stroke(l, lw * (1 + 0.5 * wake));
        if (sweep < 1) spark(...l[l.length - 1], 9);
      }

      for (const e of DROP) if (t > e) coin(lerp(30, -110, span(t, e, 1)));   // now and then one coin drops to the chip
      building(t, lw);

      // the clean lines, and the rail each department's apps stand on
      const tidy = (i) => inOut(span(t, HIT + 0.02 + 0.05 * i, 0.5));
      for (const d of DEPT) {
        const q = span(t, LANDS[d.i] - 0.12, 0.25); if (q <= 0) continue;
        const mid = d.f ? (d.col ? d.x + d.col * 220 : null) : d.x, l = [[d.x - 220, d.h + RAIL], [d.x + 220, d.h + RAIL]];
        const a = mid === null ? null : (mid - l[0][0]) / 440;
        if (a === null) { stroke(cut(l, 0, q / 2), lw * 0.9, rgba(d.rgb, 1), 1, rgba(d.glow, 1)); stroke(cut(l, 1 - q / 2, 1), lw * 0.9, rgba(d.rgb, 1), 1, rgba(d.glow, 1)); }
        else stroke(cut(l, a * (1 - q), a + (1 - a) * q), lw * 0.9, rgba(d.rgb, 1), 1, rgba(d.glow, 1));
      }

      // the apps
      const still = (a) => a.j < 3 && !(a.d === NEW && a.j === 2);
      for (const a of apps) {
        const e = settle(a.d.i, t), p = back(span(t, a.pop, 0.28)); if (p <= 0 || (e >= 1 && !still(a))) continue;
        const busy = 1 - e, hop = Math.max(0, Math.sin(t * (4 + 2 * hash(a.j, 2)) + a.j * 1.9 + a.d.i)) ** 6 * 12 * busy;
        const x = lerp(a.x, a.d.x + SLOT[a.slot], e), h = lerp(a.h, a.d.h + RAIL + NEAT + 3, e) + hop + 60 * Math.sin(Math.PI * e) * (1 - e);
        const at = e >= 1 ? when(a.d.i, a.slot) : 99, lv = t < at ? 0 : back(span(t, at, 0.3)), jump = 14 * Math.sin(Math.PI * span(t, at, 0.3));
        app(x, h + jump, lerp(APP, NEAT, e) * p * (1 + 0.06 * Math.min(1, lv)), (a.rot + 0.07 * Math.sin(t * 7 + a.j * 2.1 + a.d.i)) * busy, a.d, { lv: Math.min(lv, 1.1), mood: e > 0.5 ? 1 : 0, k: a.j + a.d.i * 3, t, flash: t >= at ? 0.75 * (1 - span(t, at, 0.18)) : 0, w: lw * 0.75 });
        const r = span(t, at, 0.6);                        // better: two arrowheads rise above it
        if (r > 0 && r < 1 && a.slot !== 1) for (const n of [0, 1]) { const y = h + 92 + 46 * out3(r) + n * 24; stroke([[x - 26, y - 22], [x, y], [x + 26, y - 22]], lw * 1.3, '#ffffff', 1 - r ** 2, rgba(a.d.glow, 1)); }
      }

      // one place is left; an app is made for it, from the department's own sign
      const slot = [NEW.x, NEW.h + RAIL + NEAT + 3], open = span(t, LANDS[4] - 0.1, 0.2);
      if (open > 0 && t < MADE) { dim = fade * open; sprite(...slot, NEAT, 0, (q, light, s) => { box(q, 0.96, 0.52); q.fillStyle = light ? '#000' : '#1c1440'; q.fill(); if (light) return; q.setLineDash([0.28, 0.22]); q.lineWidth = lw * 0.7 / s; q.strokeStyle = rgba(NEW.rgb, 0.95); q.stroke(); }); dim = fade; }

      // the cables of the mess, which become the lines
      for (const k of CABLE) {
        const i = k.k, e = tidy(i), shoot = out3(span(t, k.in, 0.4)); if (shoot <= 0) continue;
        const wob = k.pts.map(([x, h], n) => [x + 7 * Math.sin(t * 2.4 + n * 0.12 + i * 2), h + 7 * Math.cos(t * 2 + n * 0.1 + i)]);
        if (i > 5) { const q = span(t, HIT + 0.03 * (i - 6), 0.3); if (q < 1) stroke(cut(wob, q * 0.5, shoot * (1 - q * 0.5)), lw * 1.1, rgba(k.rgb, 1), 0.95, rgba(k.glow, 0.22)); continue; }
        const d = DEPT[Math.min(i, 4)];
        const l = e >= 1 ? TRACE[i] : wob.map((q, n) => [lerp(q[0], LINE[i][n][0], e), lerp(q[1], LINE[i][n][1], e)]);
        const rgb = mix(k.rgb, d.rgb, e);
        stroke(l, lw * lerp(1.1, 0.95, e), rgba(rgb, 1), 0.95, rgba(mix(k.glow, d.glow, e), lerp(0.22, 1, e)));
        const fly = span(t, LANDS[d.i] - 0.3, 0.3);        // the first pulse from the chip
        if (fly > 0 && fly < 1) { stroke(cut(LINE[i], Math.max(0, fly - 0.4), fly), lw * 1.8, '#ffffff', 1, rgba(d.glow, 1)); spark(...LINE[i][Math.floor(fly * (N - 1))], 7); }
      }

      // the money: the shaft closes behind the last coin
      const pile = low(t), end = Math.max(290, rise(LAST, t) - 50), lid = TOP + 46;
      if (end < lid) {
        const pipe = [[-SHAFT, end], [SHAFT, end], [SHAFT, lid], [-SHAFT, lid]];
        solid(pipe, [0, 0], [0, 1400]); fill(pipe, GOLD, 0.1); for (const k of [-1, 1]) stroke([[k * SHAFT, end], [k * SHAFT, lid]], lw * 0.6, '#ffdca0', 0.9, 'rgba(255,150,50,.4)');
      }
      for (const q of [c, g]) { q.save(); q.beginPath(); q.rect(0, 0, W, world(0, 24 + pile[2] * THICK)[1]); q.clip(); }   // they come up from behind the middle column
      for (const e of PAID) if (t > e && rise(e, t) < 1000) coin(rise(e, t));
      for (const q of [c, g]) q.restore();
      STACK.forEach((n, i) => {                            // column after column, it fills up again
        for (let j = 0; j < n; j++) {
          const a = j < pile[i] ? 1 : span(t, BACK[i] + 0.04 * (j - pile[i]), 0.14); if (a <= 0) continue;
          const x = (i - 2) * 72, y = 33 + j * THICK + 40 * (1 - out3(a)), k = COIN - 9;
          dim = fade * a; stroke([[x - k, y], [x + k, y]], 18 * v.z, rgba(GOLD, 1), 1, 'rgba(255,140,40,.12)');
        }
      });
      dim = fade;

      for (const [b, from, to] of PULSE) {
        const q = span(t, B(b), B(0.5)); if (q <= 0 || q >= 1) continue;
        const l = [...LINE[from].slice().reverse(), ...LINE[to]], e = inOut(q), p = cut(l, Math.max(0, e - 0.3), e);
        if (p.length > 1) { stroke(p, lw * 1.9, '#ffffff', 1, '#ffb45a'); spark(...p[p.length - 1], 8, [255, 236, 200]); }
      }

      for (const m of MORE) {                              // every new floor is fed from the chip
        const q = span(t, m.at - 0.1, 0.4); if (q <= 0 || q >= 1) continue;
        LINE.forEach((l, i) => { const p = cut(l, Math.max(0, q - 0.35), q), d = DEPT[Math.min(i, 4)]; if (p.length > 1) { stroke(p, lw * 1.9, '#ffffff', 1, rgba(d.glow, 1)); spark(...p[p.length - 1], 8); } });
      }

      // the departments' signs
      for (const d of DEPT) {
        const at = [d === NEW ? -129 * (1 - settle(4, t)) : d.x, d.h + 220], beat = t >= LANDS[d.i] ? 0.2 * (1 - span(t, LANDS[d.i], 0.3)) : 0;
        sprite(...at, 44 * (1 + beat), 0, (q, light, s) => {
          q.fillStyle = light ? '#000' : NAVY; dot(q, 0, 0, 1);
          q.strokeStyle = light ? rgba(d.glow, 0.9) : rgba(d.rgb, 1); q.lineWidth = lw * 0.8 / s; q.beginPath(); q.arc(0, 0, 1, 0, TAU); q.stroke();
          q.scale(1 / 19, 1 / 19); q.translate(-12, -12); q.lineWidth = light ? 2.6 : 2; q.strokeStyle = light ? rgba(d.glow, 0.9) : '#ffffff'; q.stroke(d.icon);
        });
      }
      const made = span(t, MADE - 0.42, 0.42);
      if (made > 0) {
        const e = inOut(made), hop = t > MADE ? 20 * Math.sin(Math.PI * span(t, MADE, 0.3)) : 0, at = when(4, 1), jump = 14 * Math.sin(Math.PI * span(t, at, 0.3));
        app(slot[0], lerp(NEW.h + 220, slot[1], e) + hop + jump, lerp(30, NEAT, e) * (1 + 0.12 * (1 - span(t, MADE, 0.3)) * (t > MADE)), 0, NEW, { lv: 1, mood: 1, icon: 1, flash: t > MADE ? 0.8 * (1 - span(t, MADE, 0.2)) : 0, w: lw * 0.75 });
        const r = span(t, MADE, 0.45); if (r > 0 && r < 1) sprite(...slot, NEAT * (1 + 0.8 * out3(r)), 0, (q, light, s) => { q.lineWidth = lw / s; q.strokeStyle = light ? rgba(NEW.glow, 1 - r) : `rgba(255,255,255,${1 - r})`; box(q, 1, 0.52); q.stroke(); });
      }

      // the chip
      const inn = back(span(t, HIT - 0.3, 0.3));
      if (inn > 0) {
        const q = (pts, k = 1) => pts.map(([x, y]) => [CHIP[0] + x * CH * inn * k, CHIP[1] - y * CH * inn * k]);
        const sq = [[0, -1], [0.8, -1], [1, -0.8], [1, 0.8], [0.8, 1], [-0.8, 1], [-1, 0.8], [-1, -0.8], [-0.8, -1], [0, -1]];
        solid(q(sq), [0, CHIP[1] - CH], [0, CHIP[1] + 5 * CH]);
        for (let i = 0; i < 12; i++) { const p = -0.66 + (i % 3) * 0.66, s = Math.floor(i / 3), [x, y] = [[p, -1], [p, 1], [-1, p], [1, p]][s], [dx, dy] = [[0, -0.2], [0, 0.2], [-0.2, 0], [0.2, 0]][s]; stroke(q([[x, y], [x + dx, y + dy]]), lw * 0.7); }
        stroke(q(sq), lw * (1 + 0.4 * wake));
        if (t >= HIT) { fill(q(CORE), GOLD, 1, 0.45); if (wake > 0) spark(...CHIP, 24 * wake ** 2 + 2, [255, 232, 190]); }
        stroke(q(CORE), lw * 0.6, INK, 0.9);
      }
      if (wake > 0) {                                      // one wave of light through the whole building
        const r = 1 - wake; dim = wake * 0.9;
        stroke([...Array(61)].map((_, i) => { const a = i / 60 * TAU, R = 120 + 1250 * out3(r); return [R * Math.cos(a), CHIP[1] + R * Math.sin(a)]; }), 5, '#ffe2ae', 1, '#ffb45a');
      }
      dim = 1;
    }

    // the base and its lit building draw together into the mark
    if (t > COLLAPSE && t < LAND + 0.2) {
      const at = (q) => { const k = inOut(span(t, COLLAPSE + 0.05 + q.late, 0.66)), z = world(...q.src); return [lerp(z[0], q.p[0], k), lerp(z[1], q.p[1], k), k]; };
      const ek = inOut(span(t, COLLAPSE + 0.05, 0.78)), B1 = BOARD.map((q) => world(...q)), W1 = WALLS.map((q) => world(...q)), chip = world(...CHIP);
      map = screen;
      stroke(B1.map((q, i) => [lerp(q[0], TILE[i][0], ek), lerp(q[1], TILE[i][1], ek)]), lerp(lw, 5, u));
      stroke(W1.map((q, i) => [lerp(q[0], BIRD[i][0], ek), lerp(q[1], BIRD[i][1], ek)]), lerp(lw, 3.8, u));
      for (const m of marks) stroke(m.map(([x, y]) => [lerp(chip[0], x, lerp(1.6, 1, ek)), lerp(y - 60, y, ek)]), 3.8, INK, span(ek, 0.55, 0.4));
      for (const q of lights) { map = world; const z = at(q); map = screen; if (z[2] > 0.001 && z[2] < 0.97) spark(z[0], z[1], 3 * (1 - z[2] * 0.6), mix(q.rgb, [235, 243, 255], z[2]).map(Math.round)); }
      spark(lerp(chip[0], LOGO.x + EYE[0] * LOGO.half, ek), lerp(chip[1], LOGO.y + EYE[1] * LOGO.half, ek), lerp(9, 4, ek), [255, 232, 190]);   // the chip's light is the penguin's eye
    }

    main.clearRect(0, 0, W, H);
    sky(t);
    main.drawImage(c.canvas, 0, 0);
    main.globalCompositeOperation = 'lighter';
    main.filter = 'blur(7px)'; main.globalAlpha = 0.8; main.drawImage(g.canvas, 0, 0);
    main.filter = 'blur(30px)'; main.globalAlpha = 1; main.drawImage(g.canvas, 0, 0);
    main.filter = 'none'; main.globalAlpha = 1; main.globalCompositeOperation = 'source-over';
  };
  return { draw, HIT, LANDS, MADE, BACK, BEST, MORE, COLLAPSE, LAND, pops: apps.map((a) => a.pop).filter((p) => p > 0) };
};
