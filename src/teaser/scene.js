// The teaser's picture, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// Three departments, each in its own card, build their own apps and keep their own data; the messages they send each
// other bounce off the walls. PenguinHarness lands in the middle and the walls come down; it rises to head one platform,
// where everything is sorted by kind and a message gets through. The platform becomes the dock, and the space above it
// belongs to one picture at a time: a coin rolls down and leaves the falling curve of what it costs; an app climbs,
// better each time, and leaves the rising one. Everything goes into the penguin tile, and the mark settles on the end card.
//
// The layout keeps three rules. Everything but the two curve fills stays inside SAFE, also in motion. Every size comes
// from SIZE. The mark (#mark: the tile and the name) is one element that only moves and scales, so it looks the same
// when it lands, at the head of the platform, on the dock and on the end card.
window.TeaserScene = function (canvas, lockup, B, EN) {
  const W = 1920, H = 1080, SAFE = { l: 120, r: 1800, t: 90, b: 990 };
  const SIZE = { s: 64, m: 96, l: 144, xl: 208 };                   // the only sizes there are, each about 1.45 times the one before
  const clamp = (v) => Math.max(0, Math.min(1, v)), within = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10), soft = (u) => u * u * (3 - 2 * u);
  const out3 = (u) => 1 - (1 - u) ** 3;
  const back = (u) => 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2;
  const move = (t, at, d, ease = inOut) => ease(clamp((t - at) / d));
  const c = canvas.getContext('2d');
  c.lineCap = c.lineJoin = 'round';

  const WHITE = [242, 246, 255], GOLD = [255, 200, 92], NIGHT = [5, 11, 29], SKY = [92, 154, 255], INK = [13, 26, 62];
  const rgb = (q) => `rgb(${q.map(Math.round)})`, mix = (a, b, u) => a.map((v, i) => lerp(v, b[i], u));

  // ---------- when things happen ----------
  const HIT = B(8), LIFT = HIT + 0.32, TALK = 5.8, PARK = 6.54;     // PenguinHarness lands; it rises to head the platform; a message gets through; the platform becomes the dock
  const RISE = 7.01, ROLL = 7.35, DOWN = 8.15, GONE = 8.5;          // the coin comes up, rolls, is down; the money leaves
  const GO = 8.8, START = 9.12, BETTER = [B(15.5), B(16.25)], TOP = B(17);       // the app leaves the dock, climbs, gets better twice, is up
  const IN = 11.3, GROW = IN + 0.27, LAND = B(19);                  // into the tile; the mark goes to the end card
  const SHOW = HIT - 0.14, hush = (t) => move(t, SHOW - 0.16, 0.16, out3);   // the mark shows; before that the mess is pushed back and quieter, so nothing bright is behind it

  // ---------- the departments ----------
  const DEPT = [                                                    // colour, middle, the shape of its apps (how many pairs of sides; 0: round), its apps
    { rgb: [1, 93, 252], x: 380, sides: 2, apps: ['code', 'wrench', 'term', 'gear', 'layers'] },        // development
    { rgb: [214, 48, 112], x: 960, sides: 0, apps: ['line', 'gauge', 'eye', 'pie', 'chart'] },          // marketing
    { rgb: [0, 148, 127], x: 1540, sides: 3, apps: ['chat', 'ticket', 'book', 'lens', 'heart'] },       // customer service
  ];
  const bar = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
  const sum = (...ps) => { const p = new Path2D(); ps.forEach((q) => p.addPath(typeof q === 'string' ? new Path2D(q) : q)); return p; };
  const round = (n, f) => `${[...Array(n)].map((_, i) => { const [w, r] = f(i); return `${i ? 'L' : 'M'}${r * Math.sin(w)} ${-r * Math.cos(w)}`; }).join('')}z`;
  const ring = (r) => `M${r} 0a${r} ${r} 0 1 0-${2 * r} 0a${r} ${r} 0 1 0 ${2 * r} 0z`;
  const GLYPH = {                                                   // on a grid from -50 to 50; a shape inside a shape is a hole
    code: { line: new Path2D('M-17-27L-42 0L-17 27M17-27L42 0L17 27'), width: 14 },
    wrench: { line: new Path2D('M38-14A22 22 0 1 1 14-38M1-1L-34 34'), width: 17 },
    term: { line: new Path2D('M-38-26L-12 0L-38 26M4 27H38'), width: 14 },
    gear: { fill: sum(round(32, (i) => [Math.floor(i / 4) * Math.PI / 4 + [-0.24, -0.15, 0.15, 0.24][i % 4], i % 4 % 3 ? 46 : 33]), ring(14)) },
    layers: { fill: sum('M0-44l45 24l-45 24l-45-24z'), line: new Path2D('M-40 4L0 25L40 4M-40 22L0 43L40 22'), width: 9 },
    line: { line: new Path2D('M-40 26L-14-4L8 13L38-26M14-28H39V-3'), width: 13 },
    gauge: { line: new Path2D('M-36 26A40 40 0 1 1 36 26M0 12L17-13'), width: 13 },
    eye: { fill: sum('M-48 0C-28-34 28-34 48 0C28 34-28 34-48 0z', ring(18), ring(9)) },
    pie: { fill: sum('M-6-38v44h44a44 44 0 1 1-44-44z', 'M8-46a38 38 0 0 1 38 38h-38z') },
    chart: { fill: sum(bar(-40, 4, 22, 34, 5), bar(-11, -14, 22, 52, 5), bar(18, -36, 22, 74, 5)) },
    chat: { fill: sum('M-30-38h60a16 16 0 0 1 16 16v28a16 16 0 0 1-16 16h-26l-20 18a4 4 0 0 1-7-3v-15h-7a16 16 0 0 1-16-16v-28a16 16 0 0 1 16-16z') },
    ticket: { fill: sum('M-36-30h72a8 8 0 0 1 8 8v10a12 12 0 0 0 0 24v10a8 8 0 0 1-8 8h-72a8 8 0 0 1-8-8v-10a12 12 0 0 0 0-24v-10a8 8 0 0 1 8-8z', bar(-20, -13, 40, 9, 4), bar(-20, 5, 40, 9, 4)) },
    book: { fill: sum('M-4-24C-14-34-32-35-44-32v56c12-3 30-2 40 8z', 'M4-24C14-34 32-35 44-32v56c-12-3-30-2-40 8z') },
    lens: { line: new Path2D('M18-8a26 26 0 1 0-52 0a26 26 0 1 0 52 0zM13 13L38 38'), width: 14 },
    heart: { fill: sum('M0 43c-31-20-45-38-45-57c0-15 11-26 24-26c9 0 17 5 21 13c4-8 12-13 21-13c13 0 24 11 24 26c0 19-14 37-45 57z') },
  };

  // ---------- an app; lv: 0, 1 or 2, how often it has got better ----------
  // flat; then bigger and raised on a white edge; then bigger again, a white face on a coloured edge twice as high.
  // sides: the shape it comes in; same: how far it has become the square they all have on the platform
  const form = (s, sides, same) => {
    const p = new Path2D(), reach = (w, n) => { let q = 0; for (let k = 0; k < n; k++) q += Math.abs(Math.cos(w - k * Math.PI / n)) ** 12; return n ? 1 / q ** (1 / 12) : 1.08; };
    for (let i = 0; i < 96; i++) { const w = i * Math.PI / 48, r = s / 2 * lerp(reach(w, sides) * (sides === 3 ? 1.02 : 1), reach(w, 2), same); p.lineTo(r * Math.cos(w), r * Math.sin(w)); }
    p.closePath(); return p;
  };
  const icon = (glyph, x, y, size, turn, colour, lv, edge, sides = 2, same = 1) => {
    const g = GLYPH[glyph], s = size, r = s * 0.25, step = s * 0.09, white = lv > 1;   // the new face is there at once, the pop carries it
    c.save(); c.translate(x, y - lv * step / 2); c.rotate(turn);
    const slab = (h, q) => { c.fillStyle = rgb(q); c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s + h, r); c.fill(); };
    const odd = sides !== 2 && same < 1 && form(s, sides, same);
    if (edge > 0) { c.lineWidth = 14 * edge; c.strokeStyle = rgb(NIGHT); if (odd) c.stroke(odd); else { c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, r); c.stroke(); } }
    if (lv > 0) slab(lv * step, white ? colour : WHITE);
    if (odd) { c.fillStyle = rgb(colour); c.fill(odd); } else slab(0, white ? WHITE : colour);
    const k = s * 0.0062 * (sides === 2 ? 1 : lerp(0.9, 1, same)); c.scale(k, k); c.fillStyle = c.strokeStyle = rgb(white ? colour : WHITE);
    if (g.fill) c.fill(g.fill, 'evenodd');
    if (g.line) { c.lineWidth = g.width || 10; c.stroke(g.line); }
    c.restore();
  };
  // a department's data, as high as size; a message, with a cross where it did not get through or a tick where it did
  const data = (x, y, size, turn, colour, edge) => {
    const k = size / 112;
    c.save(); c.translate(x, y); c.rotate(turn); c.scale(k, k);
    const body = new Path2D('M-42-34C-42-56 42-56 42-34V34C42 56-42 56-42 34z');
    if (edge > 0) { c.lineWidth = 14 * edge / k; c.strokeStyle = rgb(NIGHT); c.stroke(body); }
    c.fillStyle = rgb(colour); c.fill(body); c.clip(body);
    c.fillStyle = rgb(mix(colour, WHITE, 0.72)); c.beginPath(); c.ellipse(0, -34, 42, 16, 0, 0, 7); c.fill();
    c.strokeStyle = rgb(WHITE); c.lineWidth = 7; c.stroke(new Path2D('M-42-8C-42 14 42 14 42-8M-42 16C-42 38 42 38 42 16'));
    c.restore();
  };
  const mark = (x, y, r, ok) => {
    if (r < 1) return;
    c.save(); c.translate(x, y); c.scale(r / 50, r / 50);
    c.fillStyle = rgb(WHITE); c.beginPath(); c.arc(0, 0, 50, 0, 7); c.fill(); c.fillStyle = ok ? '#1fa85a' : '#f0362e'; c.beginPath(); c.arc(0, 0, 41, 0, 7); c.fill();
    c.strokeStyle = rgb(WHITE); c.lineWidth = 13; c.stroke(new Path2D(ok ? 'M-19 1L-5 16L20-13' : 'M-15-15L15 15M15-15L-15 15')); c.restore();
  };
  const bubble = (x, y, w, turn, colour, badge = 0, ok = false) => {
    c.save(); c.translate(x, y); c.rotate(turn); c.scale(w / 100, w / 100);
    const p = new Path2D('M-34-38h68a16 16 0 0 1 16 16v36a16 16 0 0 1-16 16h-32l-20 18a3 3 0 0 1-5-2v-16h-11a16 16 0 0 1-16-16v-36a16 16 0 0 1 16-16z');
    c.lineWidth = 10; c.strokeStyle = rgb(WHITE); c.stroke(p); c.fillStyle = rgb(colour); c.fill(p);
    c.fillStyle = rgb(WHITE); for (const q of [-24, 0, 24]) { c.beginPath(); c.arc(q, -4, 7.5, 0, 7); c.fill(); }
    c.restore();
    mark(x + w * 0.46, y - w * 0.36, w * 0.25 * badge, ok);
  };

  // ---------- the people: a head on a light disc, and the thing they work with ----------
  const person = (k, x, y, r) => {
    const d = DEPT[k], fill = (q, p) => { c.fillStyle = q; c.fill(typeof p === 'string' ? new Path2D(p) : p); }, line = (q, w, p) => { c.strokeStyle = q; c.lineWidth = w; c.stroke(new Path2D(p)); };
    const dark = '#141f45', skin = ['#f2c39c', '#f7d0b0', '#d9986c'][k], hair = ['#1d2748', '#7d3326', '#33221f'][k];
    c.save(); c.translate(x, y); c.scale(r / 100, r / 100);
    c.fillStyle = rgb(mix(d.rgb, WHITE, 0.74)); c.beginPath(); c.arc(0, 0, 100, 0, 7); c.fill();
    c.save(); c.clip();
    if (k === 1) fill(hair, bar(-50, -66, 92, 118, 44));
    fill(rgb(d.rgb), bar(k === 1 ? -70 : -66, 52, 132, 90, 44));
    const hx = k === 1 ? -4 : 0;
    fill(skin, bar(hx - 14, 24, 28, 42, 14)); fill(skin, bar(hx - 35, -46, 70, 86, 33));
    if (k === 0) {
      fill(hair, 'M-40-8C-46-56-18-68 4-68C32-68 46-46 39-8C36-20 32-28 26-34C8-26-14-26-28-34C-34-28-38-18-40-8z');
      fill('#ffffff', bar(-33, -16, 28, 25, 9)); fill('#ffffff', bar(5, -16, 28, 25, 9));
      line(dark, 7, 'M-24-16h10a9 9 0 0 1 9 9v7a9 9 0 0 1-9 9h-10a9 9 0 0 1-9-9v-7a9 9 0 0 1 9-9zM14-16h10a9 9 0 0 1 9 9v7a9 9 0 0 1-9 9h-10a9 9 0 0 1-9-9v-7a9 9 0 0 1 9-9zM-5-5h10');
      fill(dark, 'M-15-3a4 4 0 1 0-8 0a4 4 0 1 0 8 0zM23-3a4 4 0 1 0-8 0a4 4 0 1 0 8 0z');
      fill(dark, bar(-58, 44, 116, 80, 12)); fill('#e9efff', bar(-51, 51, 102, 80, 7)); line(rgb(d.rgb), 8, 'M-14 62L-26 72L-14 82M14 62L26 72L14 82');
    }
    if (k === 1) {
      fill(hair, 'M-42-4C-48-50-24-68-2-68C24-68 38-48 34-6C14-12-2-24-10-38C-18-22-30-10-42-4z');
      fill(dark, 'M-15 0a5 5 0 1 0-10 0a5 5 0 1 0 10 0zM17 0a5 5 0 1 0-10 0a5 5 0 1 0 10 0z');
    }
    if (k === 2) {
      fill(hair, 'M-40 2C-48-52-20-66 0-66C20-66 48-52 40 2C36-12 34-22 28-32C10-24-12-24-28-32C-34-22-36-12-40 2z');
      fill(dark, 'M-11-2a5 5 0 1 0-10 0a5 5 0 1 0 10 0zM21-2a5 5 0 1 0-10 0a5 5 0 1 0 10 0z'); line(dark, 5, 'M-8 18C-4 24 4 24 8 18');
    }
    c.restore();
    if (k === 1) {                                                  // the megaphone, at her mouth
      c.translate(19, 25); c.rotate(-0.14);
      const horn = new Path2D('M0-12h24L82-46a6 6 0 0 1 9 5V41a6 6 0 0 1-9 5L24 12H0a10 10 0 0 1-10-10v-4A10 10 0 0 1 0-12z');
      c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke(horn); line('#fff', 24, 'M18 16L24 38'); line(dark, 13, 'M18 16L24 38'); fill(rgb(d.rgb), horn); fill(dark, bar(80, -48, 14, 96, 7));
    }
    if (k === 2) { line('#fff', 17, 'M-45-4A46 50 0 0 1 45-4'); line(dark, 11, 'M-45-4A46 50 0 0 1 45-4M-44 14C-44 40-26 44-8 40'); for (const s of [-58, 34]) { fill('#fff', bar(s - 3, -18, 30, 44, 14)); fill(dark, bar(s + 1, -14, 22, 36, 10)); } fill(dark, bar(-16, 32, 20, 14, 7)); }
    c.restore();
  };

  // ---------- each department for itself: three cards of 460 by 600, 120 apart, the person at the top of each ----------
  const ROOM = { w: 460, y: 240, b: 840 }, HEAD = { y: 356, r: SIZE.l / 2 };
  const COMES = (k, i) => [0.4, 0.6, 0.8, 2.95, 3.85][i] + 0.1 * k;       // when each app is there; the late ones push the others
  const TIDY = [[-96, 540], [96, 540], [-96, 724], [96, 724]];               // three apps and the data, while there is room
  const FULL = [                                                             // then: x, y, turn, for five apps and the data
    [[-120, 520, -0.45], [110, 500, 0.36], [-20, 676, 0.62], [-150, 810, -0.5], [118, 828, 0.42], [150, 672, -0.42]],
    [[-112, 506, 0.55], [128, 540, -0.45], [-150, 688, -0.4], [138, 812, 0.6], [-88, 832, 0.5], [56, 690, 0.5]],
    [[-92, 520, 0.45], [138, 494, 0.3], [-150, 700, -0.55], [92, 822, -0.5], [-140, 832, 0.4], [128, 684, 0.48]],
  ];
  const poses = (k, i, t) => {                                               // i: 0 to 4 an app, 5 the data
    const [fx, fy, fa] = FULL[k][i], [x, y] = i < 3 ? TIDY[i] : i === 5 ? TIDY[3] : [fx, fy], e = i > 2 && i < 5 ? 1 : 0.45 * move(t, COMES(k, 3) - 0.04, 0.3, back) + 0.55 * move(t, COMES(k, 4) - 0.04, 0.3, back);
    return [DEPT[k].x + lerp(x, fx, e), lerp(y, fy, e), lerp(0, fa, e)];
  };
  // the messages: from, to, when it sets out, how long it flies, where it hits the wall, where it comes to lie in the gap;
  // the first one is the one to follow, a size larger
  const MAIL = [[0, 1, 1.35, 0.65, 380, [0, 900, -0.1]], [2, 1, 2.75, 0.45, 420, [8, 912, 0.14]], [1, 0, 3.15, 0.42, 360, [10, 800, 0.22]], [1, 2, 3.52, 0.4, 400, [-8, 820, -0.2]], [0, 1, 3.92, 0.38, 450, [-8, 712, -0.24]], [2, 1, 4.3, 0.38, 380, [6, 728, 0.28]]]
    .map(([from, to, at, d, y, rest], n) => { const s = Math.sign(to - from), gap = (DEPT[from].x + DEPT[to].x) / 2, w = n ? SIZE.m : SIZE.l; return { from, to, at, d, hit: at + d, stay: n ? 0.1 : 0.34, y, s, w, x: DEPT[to].x - s * (ROOM.w / 2 + 12) - s * w * 0.54, rest: [gap + rest[0], rest[1], rest[2]] }; });
  const sent = (m, t) => {
    const a = clamp((t - m.at) / m.d), b = clamp((t - m.hit - m.stay) / 0.4), x0 = DEPT[m.from].x + m.s * 100, y0 = HEAD.y + 10;
    if (b <= 0) return [lerp(x0, m.x, a), lerp(y0, m.y, a) - 60 * Math.sin(Math.PI * a), -0.08 * m.s, lerp(0.4, 1, move(t, m.at, 0.2, out3))];
    return [lerp(m.x, m.rest[0], out3(b)), lerp(m.y, m.rest[1], b * b) - 50 * Math.sin(Math.PI * b) * (1 - b), lerp(-0.08 * m.s, m.rest[2], b), 1];
  };
  const room = (k, t) => {
    const d = DEPT[k], open = move(t, -0.3 + 0.06 * k, 0.5, out3), fall = move(t, HIT - 0.02, 0.3, (u) => u * u), x = d.x - ROOM.w / 2, X = d.x + ROOM.w / 2, y = lerp(ROOM.y, ROOM.b + 60, fall), b = ROOM.b;
    if (fall >= 1 || open <= 0) return;
    const p = new Path2D(), r = 46, dent = (s) => { const m = MAIL.find((q) => q.to === k && q.s === -s && t > q.hit && t < q.hit + 0.3); return m ? [m.y, 36 * Math.cos((t - m.hit) * 13) * (1 - (t - m.hit) / 0.3)] : [500, 0]; };
    const [yr, er] = dent(1), [yl, el] = dent(-1);
    p.moveTo(x + r, y); p.lineTo(X - r, y); p.quadraticCurveTo(X, y, X, y + r);
    if (er) { p.lineTo(X, yr - 100); p.bezierCurveTo(X, yr - 45, X - er, yr - 45, X - er, yr); p.bezierCurveTo(X - er, yr + 45, X, yr + 45, X, yr + 100); }
    p.lineTo(X, b - r); p.quadraticCurveTo(X, b, X - r, b); p.lineTo(x + r, b); p.quadraticCurveTo(x, b, x, b - r);
    if (el) { p.lineTo(x, yl + 100); p.bezierCurveTo(x, yl + 45, x + el, yl + 45, x + el, yl); p.bezierCurveTo(x + el, yl - 45, x, yl - 45, x, yl - 100); }
    p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y); p.closePath();
    c.save(); c.globalAlpha = open * (1 - clamp(1.6 * fall)) * (1 - 0.74 * hush(t)); c.fillStyle = rgb(mix(d.rgb, NIGHT, 0.8)); c.fill(p); c.lineWidth = 16; c.strokeStyle = rgb(d.rgb); c.stroke(p); c.restore();
    for (const m of MAIL) {                                                  // the knock on the other side of the wall
      const u = (t - m.hit) / 0.26; if (m.to !== k || u <= 0 || u >= 1) continue;
      c.strokeStyle = rgb(WHITE); c.lineWidth = 10 * (1 - u); c.beginPath();
      for (const w of [-0.75, 0, 0.75]) { const x0 = d.x - m.s * (ROOM.w / 2 - 34), q = 10 + 34 * out3(u); c.moveTo(x0 + m.s * Math.cos(w) * q, m.y + Math.sin(w) * (q + 36)); c.lineTo(x0 + m.s * Math.cos(w) * (q + 30), m.y + Math.sin(w) * (q + 66)); }
      c.stroke();
    }
  };

  // ---------- one platform for all of them, and then the dock ----------
  const SEAT = { y: 210 }, CELL = { y: 706, w: 432, h: 300 }, CELLS = [496, 960, 1424];   // the people above it; its compartments: data, apps, messages
  const HEADER = { y: 448, T: SIZE.l }, PAD = 36;                                             // the mark at its head
  const DOCK = { y: 918, T: SIZE.m, pad: 24, gap: 48, step: SIZE.m + 24 };                    // on the dock: the mark, then three folders at the tile's size
  const FLOOR = DOCK.y - DOCK.T / 2 - DOCK.pad - 30;                                         // the curves stand on it, clear of the dock
  const wide = () => lockup.offsetWidth || 1350, lockW = (T) => wide() * T / SIZE.xl;          // the mark's width with a tile of size T
  const dockAt = () => {
    const lw = lockW(DOCK.T), w = 2 * DOCK.pad + lw + DOCK.gap + 2 * DOCK.step + DOCK.T, x = (W - w) / 2;
    return { mark: x + DOCK.pad + lw / 2, tile: x + DOCK.pad + DOCK.T / 2, folder: (i) => x + DOCK.pad + lw + DOCK.gap + DOCK.T / 2 + i * DOCK.step };
  };
  const SLOT = { data: SIZE.m, app: SIZE.s, mail: SIZE.m };                  // on the platform: compartment, x and y in it
  const slot = (kind, n) => kind === 'data' ? [0, (n - 1) * 120, 0] : kind === 'app' ? [1, (n % 5 - 2) * 80, (Math.floor(n / 5) - 1) * 80] : [2, (n % 3 - 1) * 128, n > 2 ? 54 : -66];
  const cell = (i, t) => {                                                   // a compartment; on the dock a folder: it gets small first, and comes down last
    const small = soft(clamp((t - PARK) / 0.19)), D = dockAt();
    return { x: lerp(CELLS[i], D.folder(i), move(t, PARK + 0.04, 0.28)), y: lerp(CELL.y, DOCK.y, move(t, PARK + 0.08, 0.26)), w: lerp(CELL.w, DOCK.T, small), h: lerp(CELL.h, DOCK.T, small), k: lerp(1, DOCK.T / CELL.w, small), r: lerp(40, 22, small) };
  };
  const pose = (t) => {                                                      // the mark: its middle and the size of its tile
    const D = dockAt(), a = [960, 540, SIZE.xl], b = [960, HEADER.y, HEADER.T], d = [D.mark, DOCK.y, DOCK.T], e = [960, EN ? 355 : 392, SIZE.xl];
    const u = move(t, LIFT, 0.3), v = move(t, PARK + 0.12, 0.3), w = move(t, GROW, LAND - GROW);
    return a.map((_, i) => lerp(lerp(lerp(a[i], b[i], u), d[i], v), e[i], w));
  };
  const panel = (t) => {                                                     // the platform hugs the mark and its compartments; on the dock it is the bar
    const L = pose(Math.min(t, IN)), p = lerp(PAD, DOCK.pad, move(t, PARK, 0.42)), lw = lockW(L[2]) / 2;
    const rs = [[L[0] - lw, L[1] - L[2] / 2, L[0] + lw, L[1] + L[2] / 2], ...[0, 1, 2].map((i) => { const q = cell(i, t); return [q.x - q.w / 2, q.y - q.h / 2, q.x + q.w / 2, q.y + q.h / 2]; })];
    const hull = [Math.min(...rs.map((r) => r[0])) - p, Math.min(...rs.map((r) => r[1])) - p, Math.max(...rs.map((r) => r[2])) + p, Math.min(SAFE.b, Math.max(...rs.map((r) => r[3])) + p)];
    const open = move(t, LIFT + 0.06, 0.3, out3), own = rs[0].map((v, i) => v + (i < 2 ? -PAD : PAD));
    return { box: hull.map((v, i) => lerp(own[i], v, open)), open };
  };

  // ---------- what it costs: down from the upper left to the lower right, above the dock ----------
  const under = (edge, to, drop, colour) => {
    c.fillStyle = rgb(colour); c.beginPath(); c.moveTo(0, FLOOR);
    for (let x = 0; x < to; x += 8) c.lineTo(x, Math.min(FLOOR, edge(x) + drop));
    c.lineTo(to, Math.min(FLOOR, edge(to) + drop)); c.lineTo(to, FLOOR); c.fill();
  };
  const fall = (x) => 800 - 670 * Math.max(0, 1 - x / W) ** 1.8, R = SIZE.xl / 2;
  const money = (t) => {                                   // the gold is there up to the coin; when the coin stops, it runs on to the edge
    const up = move(t, RISE, 0.32, out3) - move(t, GONE, 0.32), size = move(t, RISE, 0.3, back) * (1 - move(t, GONE, 0.24, (u) => u * u)); if (up <= 0) return;
    const f = (1 - Math.cos(Math.PI * clamp((t - ROLL) / (DOWN - ROLL)))) / 2, at = lerp(280, 1660, f), s = (fall(at + 1) - fall(at - 1)) / 2, n = Math.hypot(1, s), x = at + R * s / n;
    under(fall, lerp(x, W, move(t, DOWN - 0.12, 0.24)), (1 - up) * 640, GOLD);
    if (size <= 0) return;
    c.save(); c.translate(x, fall(at) - R / n); c.rotate(4 * Math.PI * f); c.scale(size, size);
    for (const [k, q] of [[1, '#4d3005'], [0.955, '#ffe0a0'], [0.8, rgb(GOLD)]]) { c.fillStyle = q; c.beginPath(); c.arc(0, 0, R * k, 0, 7); c.fill(); }
    c.scale(R / 92, R / 92); c.strokeStyle = '#4d3005'; c.lineWidth = 13;
    c.stroke(new Path2D(EN ? 'M26-20c-3-13-13-18-26-18s-26 6-26 18 11 17 26 20 27 7 27 20-13 19-27 19-25-6-27-19M0-56v112' : 'M-32-46L0-4L32-46M0-4V50M-28 8H28M-28 29H28'));
    c.restore();
  };

  // ---------- one app getting better, and the curve it leaves: up from the lower left to the upper right ----------
  const GROWN = [SIZE.m, SIZE.l, SIZE.xl], X0 = 220, X1 = 1640;
  const rise = (x) => x > X1 ? rise(X1) - 0.3 * (x - X1) : 760 - 510 * (Math.exp(3 * Math.max(0, x - X0) / (X1 - X0)) - 1) / (Math.exp(3) - 1);
  const climb = (t) => lerp(X0, X1, clamp((t - START) / (TOP - START)));
  const area = (t) => { const x = climb(t), up = move(t, START - 0.1, 0.16); if (up > 0) under(rise, lerp(x, W, move(t, TOP, 0.14, out3) - move(t, IN, 0.14)), 120 * (1 - up), SKY); };       // up to the app; when it is up, on to the edge
  const growth = (t) => {
    if (t < GO) return;
    const me = DEPT[0].apps[0], x = climb(t), out = move(t, GO, START - GO), lv = BETTER.filter((at) => t > at).length, put = (px, size, n) => icon(me, px, rise(px), size, 0, DEPT[0].rgb, n, 1);
    BETTER.slice(0, lv).forEach((at, i) => put(climb(at), GROWN[i], i));                                // the versions it has left behind
    const from = lv ? BETTER[lv - 1] : START, to = [...BETTER, TOP][lv], size = lerp(GROWN[Math.max(0, lv - 1)], GROWN[lv], clamp((t - from) / (to - from)) ** 0.7) * (1 + (lv && 0.16) * Math.sin(Math.PI * clamp((t - from) / 0.28)));
    const k = DOCK.T / CELL.w, [, sx, sy] = slot('app', 0), fx = dockAt().folder(1) + sx * k, fy = DOCK.y + sy * k;
    icon(me, lerp(fx, x, out), lerp(fy, rise(x), out) - 170 * Math.sin(Math.PI * out), lerp(SIZE.s * k, size, out ** 0.5), 0, DEPT[0].rgb, lv, out);
  };

  const GETS = [[0, 1, TALK]];                                               // from, to, when: the way the first message went, and this time it arrives
  const draw = (t) => {
    c.clearRect(0, 0, W, H);
    const into = 1 - move(t, IN, 0.36), away = 1 - move(t, GROW, 0.25), kept = 1 - move(t, IN - 0.02, 0.12, soft), D = dockAt();
    money(t);
    const gather = (f) => { if (into <= 0) return; c.save(); c.translate(D.tile, DOCK.y); c.scale(into, into); c.translate(-D.tile, -DOCK.y); f(t); c.restore(); };       // the curve and its apps, into the tile at the end
    gather(area);
    DEPT.forEach((_, k) => room(k, t));

    // the people go up, out of the way, when PenguinHarness lands; above the platform they are joined to it
    const P = panel(t), [bl, bt, br, bb] = P.box, docked = move(t, PARK, 0.42), leave = move(t, PARK, 0.3, (u) => u * u);
    const seat = (k) => { const e = move(t, SHOW - 0.16, 0.3); return [lerp(DEPT[k].x, CELLS[k], e), lerp(HEAD.y, SEAT.y, e), HEAD.r * move(t, -0.25 + 0.06 * k, 0.45, back) * (1 - leave)]; };
    const plug = move(t, LIFT + 0.28, 0.14) * (1 - move(t, PARK - 0.1, 0.12));
    if (plug > 0) DEPT.forEach((d, k) => { const [x, y] = seat(k); c.fillStyle = rgb(d.rgb); c.fillRect(x - 9, y + HEAD.r - 4, 18, (bt - y - HEAD.r + 16) * plug); });
    if (leave < 1) GETS.forEach(([from, to, at]) => {                       // down into PenguinHarness beside one, up out of it beside the other
      if (t < at) return;
      const u = move(t, at + 0.1, 0.22), v = move(t, at + 0.32, 0.3, out3), w = SIZE.l * (1 - leave);
      if (u < 1) bubble(lerp(CELLS[from] + 176, CELLS[from] + 100, u), lerp(SEAT.y, 450, u * u), w * move(t, at, 0.12, back), 0, DEPT[from].rgb);
      else bubble(lerp(CELLS[to] + 100, CELLS[to] + 176, v), lerp(450, SEAT.y, v), w, 0, DEPT[from].rgb, move(t, at + 0.56, 0.12, back), true);
    });

    // the platform opens below the mark; later it is the dock
    if (P.open > 0 && away > 0) { c.globalAlpha = P.open * away; c.fillStyle = rgb(mix([24, 46, 112], INK, docked)); c.beginPath(); c.roundRect(bl, bt, br - bl, bb - bt, lerp(48, 36, docked)); c.fill(); }
    c.globalAlpha = P.open * kept;
    if (P.open > 0 && kept > 0) [0, 1, 2].forEach((i) => { const q = cell(i, t); c.fillStyle = 'rgba(146,180,255,0.15)'; c.beginPath(); c.roundRect(q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, q.r); c.fill(); });

    // everything the departments have: in their cards; pushed back and quieter when PenguinHarness lands; then on the platform, by kind
    const order = [];
    for (let i = 0; i < 5; i++) DEPT.forEach((d, k) => order.push({ kind: 'app', k, i, n: i * 3 + k, at: COMES(k, i) }));
    DEPT.forEach((d, k) => order.push({ kind: 'data', k, i: 5, n: k, at: 0.5 + 0.1 * k }));
    MAIL.forEach((m, n) => order.push({ kind: 'mail', k: m.from, m, n, at: m.at }));
    const sh = hush(t);
    if (kept > 0) order.forEach((q, j) => {
      if (t < q.at || (q.kind === 'app' && !q.n && t > GO)) return;
      const d = DEPT[q.k], [x, y, a, g] = q.m ? sent(q.m, t) : [...poses(q.k, q.i, t), move(t, q.at, 0.25, back)], e = move(t, LIFT + 0.1 + 0.0025 * j, 0.3, soft), [ci, sx, sy] = slot(q.kind, q.n), C = cell(ci, t);
      const s0 = q.m ? q.m.w : SIZE.l, half = s0 * 0.7, dx = x - 960, dy = y - 540, dl = Math.hypot(dx, dy) || 1;
      const qx = sh ? within(x + 70 * sh * dx / dl, SAFE.l + half, SAFE.r - half) : x, qy = sh ? within(y + 70 * sh * dy / dl, SAFE.t + half, SAFE.b - half) : y;
      const px = lerp(qx, C.x + sx * C.k, e), py = lerp(qy, C.y + sy * C.k, e) - 24 * Math.sin(Math.PI * e), size = lerp(s0 * g * (1 - 0.12 * sh), SLOT[q.kind] * C.k, e);
      c.globalAlpha = kept * lerp(1 - 0.74 * sh, 1, e);
      if (q.kind === 'app') icon(d.apps[q.i], px, py, size, a * (1 - e), d.rgb, 0, (1 - e) * 0.9, d.sides, e);
      else if (q.kind === 'data') data(px, py, size, a * (1 - e), d.rgb, 1 - e);
      else bubble(px, py, size, a * (1 - e), d.rgb, move(t, q.m.hit, 0.14, back) * (1 - move(t, HIT, 0.2)));
    });
    c.globalAlpha = 1;
    if (leave < 1) DEPT.forEach((_, k) => { const [x, y, r] = seat(k); if (r > 0.5) person(k, x, y, r); });
    gather(growth);
    const L = pose(t);

    // the mark: it lands from a little nearer, settles, and from then on only moves and scales
    const show = clamp((t - SHOW) / 0.06), z = t < HIT ? lerp(1.22, 1, clamp((t - SHOW) / (HIT - SHOW)) ** 2) : 1 - 0.035 * Math.sin(Math.PI * clamp((t - HIT) / 0.16)), s = L[2] / SIZE.xl * z;
    lockup.style.opacity = show;
    lockup.style.transform = `translate(${L[0] - wide() * s / 2}px, ${L[1] - SIZE.xl * s / 2}px) scale(${s})`;
  };
  const APPS = [0, 1, 2, 3, 4].flatMap((i) => DEPT.map((_, k) => ({ t: COMES(k, i), i, k })));
  return { draw, APPS, MAIL, HIT, LIFT, GETS, PARK, RISE, ROLL, DOWN, GONE, GO, BETTER, TOP, IN, LAND };
};
