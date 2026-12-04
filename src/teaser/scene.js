// The teaser's picture, drawn on a canvas as a pure function of time, so any frame can be rendered on its own.
// Three departments, one colour each, send in their apps until these knock each other into a heap. One desktop opens and
// they sort themselves by colour. What it costs sinks; the apps get better, twice; then they go into the penguin tile in
// the dock, which becomes the logo. Flat shapes, and after the heap one thing moves at a time.
window.TeaserScene = function (canvas, logo, B, EN) {
  const W = 1920, H = 1080;
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const inOut = (u) => u * u * u * (u * (u * 6 - 15) + 10);
  const out3 = (u) => 1 - (1 - u) ** 3;
  const move = (t, at, d, ease = inOut) => ease(clamp((t - at) / d));
  const c = canvas.getContext('2d');
  c.lineCap = c.lineJoin = 'round';

  const WHITE = [242, 246, 255], GOLD = [255, 200, 92], NIGHT = '#050b1d', PANE = '#11265a';
  const rgb = (q) => `rgb(${q.map(Math.round)})`;

  // ---------- when things happen ----------
  const OPEN = B(6), ROW = [B(7), B(7.5), B(8)];           // the desktop opens; then one department after the other is in its row
  const COST = B(9), SINK = 6.47;                          // the column comes into view, then sinks
  const HOME = 7.37;                                       // the desktop is back in the middle
  const BETTER = [B(13), B(15)];                           // one icon gets better, the others follow
  const IN = 10.62, GROW = IN + 0.3, LAND = B(18);         // into the tile; the tile becomes the logo

  // ---------- the apps ----------
  const DEPT = [                                           // colour; the row it ends up in; the side it comes from; its apps
    { rgb: [0, 148, 127], row: 0, from: [960, -170], first: [960, 300], apps: ['chart', 'pie', 'page', 'calendar', 'shield'] },
    { rgb: [1, 93, 252], row: 1, from: [-170, 560], first: [440, 590], apps: ['code', 'gear', 'lens', 'folder', 'layers'] },
    { rgb: [214, 48, 112], row: 2, from: [2090, 560], first: [1480, 590], apps: ['horn', 'chat', 'bag', 'mail', 'heart'] },
  ];
  const bar = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
  const sum = (...ps) => { const p = new Path2D(); ps.forEach((q) => p.addPath(typeof q === 'string' ? new Path2D(q) : q)); return p; };
  const round = (n, f) => `${[...Array(n)].map((_, i) => { const [w, r] = f(i); return `${i ? 'L' : 'M'}${r * Math.sin(w)} ${-r * Math.cos(w)}`; }).join('')}z`;
  const GLYPH = {                                          // on a grid from -50 to 50; a shape inside a shape is a hole
    chart: { fill: sum(bar(-43, 4, 24, 38, 5), bar(-12, -18, 24, 60, 5), bar(19, -42, 24, 84, 5)) },
    pie: { fill: sum('M-6-38v44h44a44 44 0 1 1-44-44z', 'M8-46a38 38 0 0 1 38 38h-38z') },
    page: { fill: sum('M-26-46h32l28 28v56a8 8 0 0 1-8 8h-52a8 8 0 0 1-8-8v-76a8 8 0 0 1 8-8z', bar(-18, -6, 36, 10, 5), bar(-18, 16, 36, 10, 5)) },
    calendar: { fill: sum(bar(-42, -40, 84, 24, [10, 10, 3, 3]), bar(-42, -9, 84, 51, [3, 3, 10, 10])) },
    shield: { fill: sum('M0-46l38 13v28c0 24-16 41-38 51c-22-10-38-27-38-51v-28z') },
    code: { line: new Path2D('M-17-27L-42 0L-17 27M17-27L42 0L17 27'), width: 14 },
    gear: { fill: sum(round(32, (i) => [Math.floor(i / 4) * Math.PI / 4 + [-0.24, -0.15, 0.15, 0.24][i % 4], i % 4 % 3 ? 46 : 33]), 'M14 0a14 14 0 1 0-28 0a14 14 0 1 0 28 0z') },
    lens: { line: new Path2D('M18-8a26 26 0 1 0-52 0a26 26 0 1 0 52 0zM13 13L38 38'), width: 14 },
    folder: { fill: sum('M-44-28a8 8 0 0 1 8-8h22l12 13h38a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8h-72a8 8 0 0 1-8-8z') },
    layers: { fill: sum('M0-44l45 24l-45 24l-45-24z'), line: new Path2D('M-40 4L0 25L40 4M-40 22L0 43L40 22'), width: 9 },
    horn: { fill: sum('M-38-16h26l40-25a6 6 0 0 1 9 5v72a6 6 0 0 1-9 5l-40-25h-26a8 8 0 0 1-8-8v-16a8 8 0 0 1 8-8z', 'M-28 22h16l6 20a4 4 0 0 1-4 5h-11a5 5 0 0 1-5-4z') },
    chat: { fill: sum('M-30-40h60a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16h-26l-20 20a4 4 0 0 1-7-3v-17h-7a16 16 0 0 1-16-16v-30a16 16 0 0 1 16-16z') },
    bag: { fill: sum('M-32-16h64a6 6 0 0 1 6 5l5 49a7 7 0 0 1-7 8h-72a7 7 0 0 1-7-8l5-49a6 6 0 0 1 6-5z'), line: new Path2D('M-17-14v-11a17 17 0 0 1 34 0v11') },
    mail: { fill: sum('M-38-34h76a5 5 0 0 1 3 9l-41 27l-41-27a5 5 0 0 1 3-9z', 'M-45-13l45 29l45-29v41a8 8 0 0 1-8 8h-74a8 8 0 0 1-8-8z') },
    heart: { fill: sum('M0 43c-31-20-45-38-45-57c0-15 11-26 24-26c9 0 17 5 21 13c4-8 12-13 21-13c13 0 24 11 24 26c0 19-14 37-45 57z') },
  };

  // the heap: each new app slides in from its department's side into one that has been hit least. An app is moved only by
  // another one running into it; friction stops it. Worked out once, 240 steps a second.
  const FPS = 240, T0 = -0.3, DRAG = 2300, TURN = 9, SIZES = [1.04, 0.86, 1.1, 0.94, 1];
  const ENTER = [716, 374, 1131, 533, 716, 1222, 693, 778, 780, 374, 699, 440];                         // where along its side each one comes in
  const apps = [], hits = [];
  for (let i = 0; i < 5; i++) for (const k of [1, 2, 0]) {
    const d = DEPT[k], n = apps.length - 3, at = i ? 0.47 + 0.335 * n - 0.0095 * n * n : T0;   // sooner and sooner
    const p = i ? (k ? [d.from[0], ENTER[n]] : [ENTER[n], d.from[1]]) : d.from;
    apps.push({ d, i, name: d.apps[i], size: 214 * (i ? SIZES[(i + k) % 5] : 1), at, p: [...p], v: null, a: 0, w: 0, hit: 0, path: [] });
  }
  const edge = (b, w) => b.size / 2 / (Math.cos(w - b.a) ** 4 + Math.sin(w - b.a) ** 4) ** 0.25;     // from the middle to the rim
  const near = new Set();
  for (let n = 0; n <= (OPEN + 0.6 - T0) * FPS; n++) {
    const t = n / FPS + T0, on = apps.filter((b) => t >= b.at);
    for (const b of on) {
      if (!b.v) {                                          // the first ones stop in their places, the others hit at 1000 px/s
        const aim = b.i ? on.filter((q) => q.v && q.d !== b.d).sort((q, r) => (Math.hypot(...q.v) > 1) - (Math.hypot(...r.v) > 1) || q.hit - r.hit || Math.hypot(q.p[0] - 960, q.p[1] - 540) - Math.hypot(r.p[0] - 960, r.p[1] - 540))[0].p : b.d.first;
        const dx = aim[0] - b.p[0], dy = aim[1] - b.p[1], L = Math.hypot(dx, dy), v = Math.sqrt((b.i ? 1e6 : 0) + 2 * DRAG * (L - (b.i ? 200 : 0)));
        b.v = [dx / L * v, dy / L * v];
      }
      const v = Math.hypot(...b.v), slow = Math.max(0, v - DRAG / FPS) / (v || 1);
      b.v = b.v.map((q) => q * slow); b.p = b.p.map((q, j) => q + b.v[j] / FPS);
      b.w = Math.sign(b.w) * Math.max(0, Math.abs(b.w) - TURN / FPS); b.a += b.w / FPS;
    }
    on.forEach((a, i) => on.slice(i + 1).forEach((b, j) => {
      const key = i * 99 + i + 1 + j, dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], w = Math.atan2(dy, dx), L = Math.hypot(dx, dy);
      if (L > edge(a, w) + edge(b, w)) return near.delete(key);
      if (near.has(key)) return; near.add(key);            // one hit per meeting; then the one may come to lie on the other
      const [f, o] = Math.hypot(...a.v) > Math.hypot(...b.v) ? [a, b] : [b, a], s = f === a ? 1 : -1, nx = s * dx / L, ny = s * dy / L;
      const u = (f.v[0] - o.v[0]) * nx + (f.v[1] - o.v[1]) * ny; if (u < 60) return;
      const late = clamp(t - 1.4), side = (f.v[0] * ny - f.v[1] * nx) / Math.hypot(...f.v), spin = (Math.sign(side) || 1) * (0.5 + Math.abs(side)) * u / 1000 * 1.9;
      const give = u * lerp(0.8, 0.5, late), lose = u * lerp(0.6, 0.25, late);               // the late ones slide on over what they hit
      o.v = [o.v[0] + nx * give, o.v[1] + ny * give]; f.v = [f.v[0] - nx * lose, f.v[1] - ny * lose];
      o.w += spin * (Math.abs(o.a) > 0.5 && o.a * spin > 0 ? -1 : 1); f.w -= spin * lerp(0.35, 0.9, late); o.hit++;
      hits.push({ t, x: (a.p[0] + b.p[0]) / 2, by: f });
    }));
    for (const b of apps) b.path.push(t >= b.at ? [b.p[0], b.p[1], b.a] : null);
  }
  DEPT.forEach((d) => apps.filter((b) => b.d === d).sort((a, b) => a.path[a.path.length - 1][0] - b.path[b.path.length - 1][0]).forEach((b, i) => { b.slot = [960 + (i - 2) * 244, 220 + d.row * 242]; b.col = i; }));
  const heap = (b, t) => { const q = (t - T0) * FPS, n = Math.floor(q), e = b.path[Math.min(n, b.path.length - 1)], f = b.path[Math.min(n + 1, b.path.length - 1)]; return e && f.map((v, j) => lerp(e[j], v, q - n)); };

  // ---------- an icon; lv: 0, 1 or 2, how often it has got better ----------
  const SIZE = 156;
  // flat; then bigger and raised on a white edge; then bigger again, a white face on a coloured edge twice as high
  const icon = (name, x, y, size, turn, colour, lv, edge) => {
    const g = GLYPH[name], s = size, r = s * 0.25, step = s * 0.09, white = lv > 1;   // the new face is there at once, the pop carries it
    c.save(); c.translate(x, y - lv * step / 2); c.rotate(turn);
    if (edge > 0) { c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, r); c.lineWidth = 14 * edge; c.strokeStyle = NIGHT; c.stroke(); }
    const slab = (h, q) => { c.fillStyle = rgb(q); c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s + h, r); c.fill(); };
    if (lv > 0) slab(lv * step, white ? colour : WHITE);
    slab(0, white ? WHITE : colour);
    c.scale(s * 0.0062, s * 0.0062); c.fillStyle = c.strokeStyle = rgb(white ? colour : WHITE);
    if (g.fill) c.fill(g.fill, 'evenodd');
    if (g.line) { c.lineWidth = g.width || 10; c.stroke(g.line); }
    c.restore();
  };

  // ---------- the desktop, with its dock; the column ----------
  const WIN = { w: 1320, h: 920, y: 540 }, TILE = { y: 922, size: 118 }, PAN = -170;
  const desktop = (dx, open, alpha) => {
    if (open <= 0 || alpha <= 0) return;
    const k = lerp(0.6, 1, open), w = WIN.w * k, h = WIN.h * k, x = 960 + dx - w / 2, y = WIN.y - h / 2;
    c.globalAlpha = Math.min(1, open * 2) * alpha;
    c.beginPath(); c.roundRect(x, y, w, h, 56); c.fillStyle = PANE; c.fill();
    c.save(); c.clip(); c.fillStyle = '#1b3779'; c.fillRect(x, y + h - 156 * k, w, h); c.restore();
    c.globalAlpha = 1;
  };
  const column = (x, top) => {
    const w = 190, shape = (y, q) => { c.fillStyle = q; c.beginPath(); c.roundRect(x - w / 2, y, w, 1000 - y, [w / 2, w / 2, 28, 28]); c.fill(); };
    shape(80, PANE); shape(top, rgb(GOLD));                // the dark part is what it used to cost
    c.save(); c.translate(x, top + w / 2 + 6); c.strokeStyle = '#4d3005'; c.lineWidth = 14;
    c.stroke(new Path2D(EN ? 'M26-20c-3-13-13-18-26-18s-26 6-26 18 11 17 26 20 27 7 27 20-13 19-27 19-25-6-27-19M0-56v112' : 'M-32-46L0-4L32-46M0-4V50M-28 8H28M-28 29H28'));
    c.restore();
  };

  const draw = (t) => {
    c.clearRect(0, 0, W, H);
    const aside = move(t, COST, 0.4) - move(t, HOME, 0.35), dx = PAN * aside;
    desktop(dx, move(t, OPEN, 0.3, out3), 1 - move(t, GROW, 0.25));
    if (aside > 0) column(1695 + 330 * (1 - aside), lerp(80, 693, move(t, SINK, 0.48)));
    const into = 1 - move(t, IN, 0.36);                     // the whole grid goes into the tile as it stands
    const set = (b) => move(t, ROW[b.d.row] - 0.42, 0.42);  // a row that is taking its place is in front of what is still a heap
    if (into > 0) for (const b of [...apps].sort((p, q) => (set(p) > 0 ? 3 - p.d.row : 0) - (set(q) > 0 ? 3 - q.d.row : 0))) {
      const h = heap(b, t); if (!h) continue;
      const e = set(b), x = lerp(h[0], b.slot[0], e), y = lerp(h[1], b.slot[1], e);
      let lv = 0, pop = 0;                                 // the one in the middle goes first, the others follow from it
      for (const at of BETTER) { const far = Math.hypot(b.col - 2, b.d.row - 1), u = t - at - (far && 0.3 + 0.1 * far); lv += move(u, 0, 0.14, out3); pop += (far ? 0.05 : 0.16) * Math.sin(Math.PI * clamp(u / 0.28)); }
      icon(b.name, 960 + (x - 960) * into + dx, TILE.y + (y - TILE.y) * into, lerp(b.size, SIZE, e) * into * (1 + 0.1 * lv) * (1 + pop), h[2] * (1 - e), b.d.rgb, lv, 1 - e);
    }
    // the penguin tile: one picture from the dock to the end card
    const g = move(t, GROW, LAND - GROW), size = lerp(TILE.size, 270, g);
    logo.style.opacity = move(t, ROW[2], 0.15, out3);
    logo.style.transform = `translate(${960 + dx * (1 - g) - 225}px, ${lerp(TILE.y, EN ? 292 : 334, g) - 225}px) scale(${size / 450})`;
  };
  return { draw, ROW, COST, SINK, BETTER, IN, LAND, hits: hits.filter((h, i) => h.by.i && hits.findIndex((q) => q.by === h.by) === i) };   // the first hit of each newcomer
};
