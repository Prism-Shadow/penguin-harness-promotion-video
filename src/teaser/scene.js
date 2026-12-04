// The teaser's picture, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// Three departments, each in a closed frame, build their own apps and keep their own data; the messages they send each other
// bounce off the walls. PenguinHarness lands, the walls come down, and everything goes onto one platform, where messages
// arrive. The platform becomes the taskbar, and the middle belongs to one picture at a time: a coin rolls down and leaves
// the falling curve of what it costs; an app climbs, better each time, and leaves the rising one. Everything goes into the
// penguin tile, which becomes the logo.
window.TeaserScene = function (canvas, logo, name, B, EN) {
  const W = 1920, H = 1080;
  const clamp = (v) => Math.max(0, Math.min(1, v));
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
  const HIT = B(8), TALK = 5.42, PARK = 6.54;                        // PenguinHarness lands, everything goes onto it; a message gets through; it becomes the taskbar
  const RISE = 7.01, ROLL = 7.35, DOWN = 8.15, GONE = 8.5;          // the coin comes up, rolls, is down; the money leaves
  const GO = 8.8, START = 9.12, BETTER = [B(15.5), B(16.25)], TOP = B(17);       // the app leaves the taskbar, climbs, gets better twice, is up
  const IN = 11.3, GROW = IN + 0.27, LAND = B(19);                  // into the tile; the tile becomes the logo

  // ---------- the departments ----------
  const DEPT = [                                                    // colour, middle, the shape of its apps (how many pairs of sides; 0: round), its apps
    { rgb: [1, 93, 252], x: 320, sides: 2, apps: ['code', 'wrench', 'term', 'gear', 'layers'] },        // development
    { rgb: [214, 48, 112], x: 960, sides: 0, apps: ['line', 'gauge', 'eye', 'pie', 'chart'] },          // marketing
    { rgb: [0, 148, 127], x: 1600, sides: 3, apps: ['chat', 'ticket', 'book', 'lens', 'heart'] },       // customer service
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
  // a department's data; a message, with a cross where it did not get through or a tick where it did
  const data = (x, y, s, turn, colour, edge) => {
    c.save(); c.translate(x, y); c.rotate(turn); c.scale(s / 100, s / 100);
    const body = new Path2D('M-42-34C-42-56 42-56 42-34V34C42 56-42 56-42 34z');
    if (edge > 0) { c.lineWidth = 1400 * edge / s; c.strokeStyle = rgb(NIGHT); c.stroke(body); }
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

  // ---------- each department for itself ----------
  const ROOM = { w: 490, y: 46, b: 1034 }, HEAD = { y: 842, r: 150 };
  const COMES = (k, i) => [0.4, 0.6, 0.8, 2.95, 3.85][i] + 0.1 * k;       // when each app is there; the late ones push the others
  const TIDY = [[-112, 172], [112, 172], [-112, 398], [112, 398]];           // three apps and the data, while there is room
  const FULL = [                                                             // then: x, y, turn, for five apps and the data
    [[-158, 132, -0.5], [92, 118, 0.36], [-52, 300, 0.72], [-150, 566, -0.6], [104, 600, 0.46], [156, 372, -0.46]],
    [[-120, 120, 0.6], [128, 186, -0.5], [-160, 356, -0.44], [150, 566, 0.62], [-96, 610, 0.5], [64, 388, 0.5]],
    [[-88, 148, 0.5], [156, 122, 0.3], [-156, 372, -0.56], [78, 590, -0.5], [-146, 596, 0.4], [120, 352, 0.48]],
  ];
  const poses = (k, i, t) => {                                               // i: 0 to 4 an app, 5 the data
    const [fx, fy, fa] = FULL[k][i], [x, y] = i < 3 ? TIDY[i] : i === 5 ? TIDY[3] : [fx, fy], e = i > 2 && i < 5 ? 1 : 0.45 * move(t, COMES(k, 3) - 0.04, 0.3, back) + 0.55 * move(t, COMES(k, 4) - 0.04, 0.3, back);
    return [DEPT[k].x + lerp(x, fx, e), lerp(y, fy, e), lerp(0, fa, e)];
  };
  // the messages: from, to, when it sets out, how long it flies, where it hits the wall, where it comes to lie in between
  const MAIL = [[0, 1, 1.35, 0.65, 690, [-8, 968, -0.1]], [2, 1, 2.75, 0.45, 640, [10, 966, 0.14]], [1, 0, 3.15, 0.42, 560, [12, 862, 0.22]], [1, 2, 3.52, 0.4, 480, [-10, 858, -0.2]], [0, 1, 3.92, 0.38, 400, [-10, 752, -0.24]], [2, 1, 4.3, 0.38, 330, [8, 748, 0.28]]]
    .map(([from, to, at, d, y, rest], n) => { const s = Math.sign(to - from), gap = (DEPT[from].x + DEPT[to].x) / 2, w = n ? 146 : 190; return { from, to, at, d, hit: at + d, stay: n ? 0.1 : 0.34, y, s, w, x: DEPT[to].x - s * (ROOM.w / 2 + 12) - s * w * 0.54, rest: [gap + rest[0], rest[1], rest[2]] }; });
  const sent = (m, t) => {
    const a = clamp((t - m.at) / m.d), b = clamp((t - m.hit - m.stay) / 0.4), x0 = DEPT[m.from].x + m.s * 120, y0 = HEAD.y - 40;
    if (b <= 0) return [lerp(x0, m.x, a), lerp(y0, m.y, Math.sin(a * Math.PI / 2)), -0.08 * m.s, lerp(0.4, 1, move(t, m.at, 0.2, out3))];
    return [lerp(m.x, m.rest[0], out3(b)), lerp(m.y, m.rest[1], b * b) - 50 * Math.sin(Math.PI * b) * (1 - b), lerp(-0.08 * m.s, m.rest[2], b), 1];
  };
  const room = (k, t) => {
    const d = DEPT[k], open = move(t, -0.3 + 0.06 * k, 0.5, out3), fall = move(t, HIT - 0.02, 0.3, (u) => u * u), x = d.x - ROOM.w / 2, X = d.x + ROOM.w / 2, y = lerp(ROOM.y, ROOM.b + 60, fall), b = ROOM.b;
    if (fall >= 1 || open <= 0) return;
    const p = new Path2D(), r = 46, dent = (s) => { const m = MAIL.find((q) => q.to === k && q.s === -s && t > q.hit && t < q.hit + 0.3); return m ? [m.y, 40 * Math.cos((t - m.hit) * 13) * (1 - (t - m.hit) / 0.3)] : [500, 0]; };
    const [yr, er] = dent(1), [yl, el] = dent(-1);
    p.moveTo(x + r, y); p.lineTo(X - r, y); p.quadraticCurveTo(X, y, X, y + r);
    if (er) { p.lineTo(X, yr - 110); p.bezierCurveTo(X, yr - 50, X - er, yr - 50, X - er, yr); p.bezierCurveTo(X - er, yr + 50, X, yr + 50, X, yr + 110); }
    p.lineTo(X, b - r); p.quadraticCurveTo(X, b, X - r, b); p.lineTo(x + r, b); p.quadraticCurveTo(x, b, x, b - r);
    if (el) { p.lineTo(x, yl + 110); p.bezierCurveTo(x, yl + 50, x + el, yl + 50, x + el, yl); p.bezierCurveTo(x + el, yl - 50, x, yl - 50, x, yl - 110); }
    p.lineTo(x, y + r); p.quadraticCurveTo(x, y, x + r, y); p.closePath();
    c.save(); c.globalAlpha = open; c.fillStyle = rgb(mix(d.rgb, NIGHT, 0.8)); c.fill(p); c.lineWidth = 20; c.strokeStyle = rgb(d.rgb); c.stroke(p); c.restore();
    for (const m of MAIL) {                                                  // the knock on the other side of the wall
      const u = (t - m.hit) / 0.26; if (m.to !== k || u <= 0 || u >= 1) continue;
      c.strokeStyle = rgb(WHITE); c.lineWidth = 12 * (1 - u); c.beginPath();
      for (const w of [-0.75, 0, 0.75]) { const x0 = d.x - m.s * (ROOM.w / 2 - 38), q = 12 + 40 * out3(u); c.moveTo(x0 + m.s * Math.cos(w) * q, m.y + Math.sin(w) * (q + 42)); c.lineTo(x0 + m.s * Math.cos(w) * (q + 34), m.y + Math.sin(w) * (q + 76)); }
      c.stroke();
    }
  };

  // ---------- one platform for all of them ----------
  const BAR = { y: 944, h: 136 }, TILE = { x: 417, y: 1012, size: 100 }, DOCK = { x: 1354, y: 1012, k: 0.2486 };
  const PLATE = [100, 436, 1720, 304], CELL = { y: 233, h: 366 };            // the part with the name; the part above it, where things go
  const CELLS = [[0, 660], [-583, 450], [583, 450]];                         // apps, data, messages: middle and width
  const dock = (t) => {                                                      // the groups get small first, and come down last, clear of the name
    const e = move(t, PARK, 0.42), small = soft(clamp(e / 0.65)), bump = 0.04 * Math.sin(Math.PI * clamp((t - HIT - 0.3) / 0.22));
    return { x: lerp(960, DOCK.x, small), y: lerp(CELL.y, DOCK.y, move(t, PARK + 0.07, 0.4)), k: lerp(1, DOCK.k, small) * (1 - bump), e };
  };
  const slot = (kind, n) => kind === 'app' ? [CELLS[0][0] + (n % 5 - 2) * 124, (Math.floor(n / 5) - 1) * 116] : kind === 'data' ? [CELLS[1][0] + (n - 1) * 138, 0] : [CELLS[2][0] + (n % 3 - 1) * 140, (n > 2 ? 1 : -1) * 76];

  // ---------- what it costs ----------
  const under = (edge, to, drop, colour) => { c.fillStyle = rgb(colour); c.beginPath(); c.moveTo(0, H + drop); for (let x = 0; x < to; x += 8) c.lineTo(x, edge(x) + drop); c.lineTo(to, edge(to) + drop); c.lineTo(to, H + drop); c.fill(); };
  const fall = (x) => 870 - 705 * Math.max(0, 1 - x / W) ** 1.6, R = 140;
  const money = (t) => {                                   // the gold is there up to the coin; when the coin stops, it runs on to the edge
    const up = move(t, RISE, 0.32, out3) - move(t, GONE, 0.32); if (up <= 0) return;
    const f = (1 - Math.cos(Math.PI * clamp((t - ROLL) / (DOWN - ROLL)))) / 2, at = lerp(210, 1690, f), s = (fall(at + 1) - fall(at - 1)) / 2, n = Math.hypot(1, s), x = at + R * s / n, drop = (1 - up) * 900;
    under(fall, lerp(x, W, move(t, DOWN - 0.12, 0.24)), drop, GOLD);
    c.save(); c.translate(x, fall(at) - R / n + drop); c.rotate(4 * Math.PI * f);
    for (const [k, q] of [[1, '#4d3005'], [0.955, '#ffe0a0'], [0.8, rgb(GOLD)]]) { c.fillStyle = q; c.beginPath(); c.arc(0, 0, R * k, 0, 7); c.fill(); }
    c.scale(R / 92, R / 92); c.strokeStyle = '#4d3005'; c.lineWidth = 13;
    c.stroke(new Path2D(EN ? 'M26-20c-3-13-13-18-26-18s-26 6-26 18 11 17 26 20 27 7 27 20-13 19-27 19-25-6-27-19M0-56v112' : 'M-32-46L0-4L32-46M0-4V50M-28 8H28M-28 29H28'));
    c.restore();
  };

  // ---------- one app getting better, and the curve it leaves ----------
  const GROWN = [130, 210, 320], X0 = 90, X1 = 1690, rise = (x) => 850 - 612 * (Math.exp(5 * Math.max(0, x - X0) / (X1 - X0)) - 1) / (Math.exp(5) - 1);
  const climb = (t) => lerp(X0, X1, clamp((t - START) / (TOP - START)));
  const area = (t) => { const x = climb(t), up = move(t, START - 0.1, 0.16); if (up > 0) under(rise, lerp(x, W, move(t, TOP, 0.14, out3) - move(t, IN, 0.14)), 120 * (1 - up), SKY); };       // up to the app; when it is up, on to the edge
  const growth = (t) => {
    if (t < GO) return;
    const me = DEPT[0].apps[0], x = climb(t), out = move(t, GO, START - GO), lv = BETTER.filter((at) => t > at).length, put = (px, size, n) => icon(me, px, rise(px), size, 0, DEPT[0].rgb, n, 1);
    BETTER.slice(0, lv).forEach((at, i) => put(climb(at), GROWN[i], i));                                // the versions it has left behind
    const from = lv ? BETTER[lv - 1] : START, to = [...BETTER, TOP][lv], size = lerp(GROWN[Math.max(0, lv - 1)], GROWN[lv], clamp((t - from) / (to - from)) ** 0.7) * (1 + (lv && 0.16) * Math.sin(Math.PI * clamp((t - from) / 0.28)));
    icon(me, lerp(DOCK.x + slot('app', 0)[0] * DOCK.k, x, out), lerp(TILE.y, rise(x), out) - 170 * Math.sin(Math.PI * out), lerp(20, size, out ** 0.5), 0, DEPT[0].rgb, lv, out);
  };

  const GETS = [[0, 1, TALK], [2, 0, TALK + 0.3]];                           // from, to, when: the first one is the first that bounced
  const draw = (t) => {
    c.clearRect(0, 0, W, H);
    const into = 1 - move(t, IN, 0.36), away = 1 - move(t, GROW, 0.25), kept = 1 - move(t, IN - 0.02, 0.12, soft);
    money(t);
    const gather = (f) => { if (into <= 0) return; c.save(); c.translate(TILE.x, BAR.y); c.scale(into, into); c.translate(-TILE.x, -BAR.y); f(t); c.restore(); };       // the curve and its apps, into the tile at the end
    gather(area);
    DEPT.forEach((_, k) => room(k, t));

    // the platform: the part with the name drops in, the part above it opens; later both are the taskbar
    const D = dock(t), drop = -(1 - clamp((t - HIT + 0.2) / 0.2) ** 2) * 900 + 16 * Math.sin(Math.PI * clamp((t - HIT) / 0.16)), open = move(t, HIT, 0.2, out3);
    const box = (x, y, w, h, q) => { c.fillStyle = rgb(q); c.beginPath(); c.roundRect(lerp(x, 0, D.e), lerp(y, BAR.y, D.e), lerp(w, W, D.e), lerp(h, BAR.h, D.e), Math.max(0, 48 * (1 - D.e))); c.fill(); };
    const way = LAND - GROW, up = move(t, GROW, way - 0.05), over = move(t, GROW + 0.07, way - 0.07), g = move(t, GROW + 0.05, way - 0.05);     // to the end card: the logo up, then over, the name after it
    const size = lerp(lerp(236, TILE.size, D.e), 270, up), at = (a, b, e, u = g) => lerp(lerp(a, b, D.e), e, u), L = [at(306, TILE.x, 960, over), at(588, TILE.y, EN ? 292 : 334, up) + drop];
    const draws = move(t, PARK - 0.04, 0.26), side = (v, i) => lerp(v, L[i > 1 ? i - 2 : i] + (i > 1 ? 1 : -1) * size / 2, draws);       // left, top, right, bottom
    const [l, u, R2, b] = [PLATE[0], PLATE[1] + drop, PLATE[0] + PLATE[2], PLATE[1] + PLATE[3] + drop].map(side);
    const plate = () => { if (t < HIT - 0.2 || draws >= 1) return; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(l, u, R2 - l, b - u, 48); c.fill(); };
    if (D.e > 0 && away > 0) { c.globalAlpha = away; box(PLATE[0], PLATE[1], PLATE[2], PLATE[3], mix([24, 46, 112], INK, D.e)); c.globalAlpha = 1; }
    if (open > 0 && D.e < 1) box(PLATE[0], lerp(PLATE[1], 24, open), PLATE[2], PLATE[1] + PLATE[3] - lerp(PLATE[1], 24, open), mix([24, 46, 112], INK, D.e));
    if (D.e > 0) plate();
    c.globalAlpha = open * kept;
    if (open > 0 && kept > 0) CELLS.forEach(([x, w]) => { const k = D.k; c.fillStyle = 'rgba(146,180,255,0.15)'; c.beginPath(); c.roundRect(D.x + x * k - w * k / 2, D.y - CELL.h * k / 2, w * k, CELL.h * k, 40 * k); c.fill(); });
    c.globalAlpha = kept;

    // everything the departments have: in their rooms, then on the platform, by kind
    const order = [];
    for (let i = 0; i < 5; i++) DEPT.forEach((d, k) => order.push({ kind: 'app', k, i, n: i * 3 + k, at: COMES(k, i) }));
    DEPT.forEach((d, k) => order.push({ kind: 'data', k, i: 5, n: k, at: 0.5 + 0.1 * k }));
    MAIL.forEach((m, n) => order.push({ kind: 'mail', k: m.from, m, n, at: m.at }));
    if (kept > 0) order.forEach((q, j) => {
      if (t < q.at || (q.kind === 'app' && !q.n && t > GO)) return;
      const d = DEPT[q.k], [x, y, a, g] = q.m ? sent(q.m, t) : [...poses(q.k, q.i, t), move(t, q.at, 0.25, back)], e = move(t, HIT + 0.02 + 0.002 * j, 0.3, soft), [sx, sy] = slot(q.kind, q.n);
      const px = lerp(x, D.x + sx * D.k, e), py = lerp(y, D.y + sy * D.k, e) - 24 * Math.sin(Math.PI * e), k = D.k, size = (from, to) => lerp(from * g, to * k, e);
      if (q.kind === 'app') icon(d.apps[q.i], px, py, size(q.i > 2 ? 244 : lerp(188, 206, move(t, COMES(q.k, 4), 0.3)), 104), a * (1 - e), d.rgb, 0, (1 - e) * 0.9, d.sides, e);
      else if (q.kind === 'data') data(px, py, size(188, 134), a * (1 - e), d.rgb, 1 - e);
      else bubble(px, py, size(q.m.w, 112), a * (1 - e), d.rgb, move(t, q.m.hit, 0.14, back) * (1 - move(t, HIT, 0.2)));
    });

    c.globalAlpha = 1;
    // the people; from now on their messages get through
    const leave = move(t, PARK, 0.35), seat = (k) => { const e = move(t, HIT - 0.05, 0.3); return [lerp(DEPT[k].x, 440 + 520 * k, e), lerp(HEAD.y, 954, e) + 320 * leave, lerp(HEAD.r * move(t, -0.25 + 0.06 * k, 0.45, back), 112, e)]; };
    const plug = move(t, HIT + 0.25, 0.15) * (1 - move(t, PARK - 0.1, 0.1));
    if (plug > 0) DEPT.forEach((d, k) => { const [x] = seat(k); c.fillStyle = rgb(d.rgb); c.fillRect(x - 11, 730, 22, 130 * plug); });
    if (leave < 1) GETS.forEach(([from, to, at]) => {                // up into PenguinHarness from one, out of it to the other
      const u = move(t, at + 0.1, 0.22), v = move(t, at + 0.32, 0.3, out3), [x0] = seat(from), [x1] = seat(to); if (t < at) return;
      if (u < 1) bubble(x0 + lerp(204, 60, u), lerp(872, 640, u), 176 * move(t, at, 0.12, back), 0, DEPT[from].rgb);
      else bubble(lerp(x1 + 60, x1 + 222, v), lerp(680, 872, v) + 320 * leave, 176, 0, DEPT[from].rgb, move(t, at + 0.56, 0.12, back), true);
    });
    if (D.e <= 0) plate();
    if (leave < 1) DEPT.forEach((_, k) => person(k, ...seat(k)));
    gather(growth);

    // the logo and the name: one picture from the landing to the end card
    logo.style.opacity = name.style.opacity = t > HIT - 0.2 ? 1 : 0;
    logo.style.transform = `translate(${L[0] - 225}px, ${L[1] - 225}px) scale(${size / 450})`;
    const mid = EN ? 541.6 : 583.6, x = at(1092, 796, 960), k = at(176, 84, 136) / 136, cut = draws < 1 ? (R2 - x) / k + 960 : 0;
    name.style.transform = `translate(${x - 960}px, ${at(588, TILE.y, mid) + drop - mid}px) scale(${k})`;
    name.style.backgroundImage = `linear-gradient(90deg, ${rgb(INK)} ${cut}px, #eef3ff ${cut}px)`;
  };
  const APPS = [0, 1, 2, 3, 4].flatMap((i) => DEPT.map((_, k) => ({ t: COMES(k, i), i, k })));
  return { draw, APPS, MAIL, HIT, GETS, PARK, RISE, ROLL, DOWN, GONE, GO, BETTER, TOP, IN, LAND };
};
